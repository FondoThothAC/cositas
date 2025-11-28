
import {
  Firestore,
  doc,
  collection,
  serverTimestamp,
  runTransaction,
  Timestamp,
} from "firebase/firestore";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

interface PaymentDetails {
  compradorId: string;
  vendedorId: string;
  monto: number;
  concepto: string;
  codigo_producto?: string;
}

interface TransactionResult {
  id: string;
  data: any;
}

/**
 * Maneja una transacción de pago entre un comprador y un vendedor.
 *
 * Esta función ejecuta una transacción de Firestore para asegurar actualizaciones atómicas:
 * 1. Lee los saldos actuales del comprador y del vendedor.
 * 2. Verifica que el comprador tenga fondos suficientes.
 * 3. Crea un nuevo documento en la colección `transacciones`.
 * 4. Deduce el monto del saldo del comprador.
 * 5. Agrega el monto al saldo del vendedor.
 *
 * Si algún paso falla, toda la transacción se revierte.
 *
 * @param {Firestore} db - La instancia de la base de datos Firestore.
 * @param {PaymentDetails} details - Los detalles del pago.
 * @returns {Promise<TransactionResult>} Una promesa que se resuelve con el ID y datos de la nueva transacción.
 * @throws {Error} Lanza un error si el saldo del comprador es insuficiente o si falla alguna operación de Firestore.
 */
export async function handlePayment(db: Firestore, details: PaymentDetails): Promise<TransactionResult> {
  const { compradorId, vendedorId, monto, concepto, codigo_producto } = details;

  if (monto < 0) { // Allow 0 for "cash" payments, etc.
    throw new Error("El monto del pago no puede ser negativo.");
  }

  const compradorRef = doc(db, "usuarios", compradorId);
  const vendedorRef = doc(db, "usuarios", vendedorId);
  const transaccionRef = doc(collection(db, "transacciones"));

  // La lógica de la transacción está envuelta en una promesa para poder adjuntar un .catch
  return runTransaction(db, async (transaction) => {
    const compradorDoc = await transaction.get(compradorRef);
    const vendedorDoc = await transaction.get(vendedorRef);

    if (!compradorDoc.exists() || !vendedorDoc.exists()) {
      throw new Error("El comprador o el vendedor no existen.");
    }

    const newTransactionData = {
      id_comprador: compradorId,
      id_vendedor: vendedorId,
      monto: monto,
      concepto: concepto,
      codigo_producto: codigo_producto || null,
      fecha: serverTimestamp(),
      estado: "completada",
    };

    // Solo realizar operaciones de saldo si el monto es mayor a 0
    if (monto > 0) {
      const compradorData = compradorDoc.data();
      const saldoComprador = compradorData.saldo_mxn || 0;

      if (saldoComprador < monto) {
        throw new Error("Saldo insuficiente para realizar la compra.");
      }

      // 2. Actualizar saldo del comprador
      const nuevoSaldoComprador = saldoComprador - monto;
      transaction.update(compradorRef, { saldo_mxn: nuevoSaldoComprador });

      // 3. Actualizar saldo del vendedor
      const vendedorData = vendedorDoc.data();
      const saldoVendedor = vendedorData.saldo_mxn || 0;
      const nuevoSaldoVendedor = saldoVendedor + monto;
      transaction.update(vendedorRef, { saldo_mxn: nuevoSaldoVendedor });
    }

    // 1. Crear el registro de transacción
    transaction.set(transaccionRef, newTransactionData);

    return { id: transaccionRef.id, data: newTransactionData };
  }).catch((error) => {
    // Si es un error conocido (como fondos insuficientes), simplemente relanzarlo.
    if (error.message.includes("Saldo insuficiente") || error.message.includes("no existen")) {
      throw error;
    }

    // De lo contrario, asumir que es un error de permisos y emitir un error detallado.
    const permissionError = new FirestorePermissionError({
      // No podemos saber qué operación específica falló, así que reportamos una operación de escritura general.
      // Usamos la ruta de la nueva transacción como contexto primario.
      path: transaccionRef.path,
      operation: 'write',
      requestResourceData: {
        comprador: compradorRef.path,
        vendedor: vendedorRef.path,
        monto: monto,
      },
    });

    errorEmitter.emit('permission-error', permissionError);

    // Relanzar el error original para ser capturado por el bloque catch del componente llamador
    throw new Error(`La transacción falló: ${error.message}`);
  });
}

