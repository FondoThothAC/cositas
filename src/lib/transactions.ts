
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
 * Handles a payment transaction between a buyer and a seller.
 *
 * This function executes a Firestore transaction to ensure atomic updates:
 * 1. It reads the buyer's and seller's current balances.
 * 2. It verifies that the buyer has sufficient funds.
 * 3. It creates a new document in the `transacciones` collection.
 * 4. It deducts the amount from the buyer's balance.
 * 5. It adds the amount to the seller's balance.
 *
 * If any step fails, the entire transaction is rolled back.
 *
 * @param {Firestore} db - The Firestore database instance.
 * @param {PaymentDetails} details - The details of the payment.
 * @returns {Promise<TransactionResult>} A promise that resolves with the new transaction's ID and data.
 * @throws {Error} Throws an error if the buyer's balance is insufficient or if any Firestore operation fails.
 */
export async function handlePayment(db: Firestore, details: PaymentDetails): Promise<TransactionResult> {
  const { compradorId, vendedorId, monto, concepto, codigo_producto } = details;

  if (monto < 0) { // Allow 0 for "cash" payments, etc.
    throw new Error("El monto del pago no puede ser negativo.");
  }

  const compradorRef = doc(db, "usuarios", compradorId);
  const vendedorRef = doc(db, "usuarios", vendedorId);
  const transaccionRef = doc(collection(db, "transacciones"));

  // The transaction logic is wrapped in a promise that we can attach a .catch to.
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
    
    // Only perform balance operations if the amount is greater than 0
    if (monto > 0) {
        const compradorData = compradorDoc.data();
        const saldoComprador = compradorData.saldo_mxn || 0;

        if (saldoComprador < monto) {
          throw new Error("Saldo insuficiente para realizar la compra.");
        }

        // 2. Update buyer's balance
        const nuevoSaldoComprador = saldoComprador - monto;
        transaction.update(compradorRef, { saldo_mxn: nuevoSaldoComprador });

        // 3. Update seller's balance
        const vendedorData = vendedorDoc.data();
        const saldoVendedor = vendedorData.saldo_mxn || 0;
        const nuevoSaldoVendedor = saldoVendedor + monto;
        transaction.update(vendedorRef, { saldo_mxn: nuevoSaldoVendedor });
    }

    // 1. Create the transaction record
    transaction.set(transaccionRef, newTransactionData);

    return { id: transaccionRef.id, data: newTransactionData };
  }).catch((error) => {
    // If it's a known error (like insufficient funds), just re-throw it.
    if (error.message.includes("Saldo insuficiente") || error.message.includes("no existen")) {
        throw error;
    }

    // Otherwise, assume it's a permissions error and emit a detailed error.
    const permissionError = new FirestorePermissionError({
        // We can't know which specific operation failed, so we report a general write operation.
        // We use the new transaction's path as the primary context.
        path: transaccionRef.path,
        operation: 'write', 
        requestResourceData: {
            comprador: compradorRef.path,
            vendedor: vendedorRef.path,
            monto: monto,
        },
    });

    errorEmitter.emit('permission-error', permissionError);

    // Re-throw the original error to be caught by the calling component's catch block
    throw new Error(`La transacción falló: ${error.message}`);
  });
}

