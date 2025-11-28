
"use client";

import { useState, type ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { type Seller } from "@/lib/data";
import { handlePayment } from "@/lib/transactions";
import { Loader2, CheckCircle, Wallet, CreditCard, DollarSign, MessageSquare } from "lucide-react";
import Image from "next/image";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "../ui/input";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface PaymentDialogProps {
  seller: Seller;
  amount: number;
  concepto: string;
  imageUrl?: string;
  children: ReactNode;
  onSuccess?: () => void;
}

export function PaymentDialog({ seller, amount, concepto, imageUrl, children, onSuccess }: PaymentDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [tipPercentage, setTipPercentage] = useState("0");
  const [customTip, setCustomTip] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("wallet");
  const [transactionId, setTransactionId] = useState<string | null>(null);

  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();

  const userProfileRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'usuarios', user.uid);
  }, [firestore, user]);

  const { data: userProfile } = useDoc(userProfileRef);

  const subtotal = amount;
  
  let tipAmount = 0;
  if (tipPercentage === "custom") {
    tipAmount = customTip;
  } else if (tipPercentage === "round") {
    const totalWithPotentialTip = subtotal; // Start with subtotal
    const roundedTotal = Math.ceil(totalWithPotentialTip / 5) * 5;
    tipAmount = roundedTotal > subtotal ? roundedTotal - subtotal : 0;
  }
  else {
    tipAmount = subtotal * (parseFloat(tipPercentage) / 100);
  }

  const totalAmount = subtotal + tipAmount;

  const onPayment = async () => {
    if (!user || !userProfile || !firestore) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Debes iniciar sesión para realizar una compra.",
      });
      return;
    }

    setIsLoading(true);

    const finalConcepto = tipAmount > 0 
      ? `${concepto} + Propina`
      : concepto;

    try {
      const newTransaction = await handlePayment(firestore, {
        compradorId: user.uid,
        vendedorId: seller.id,
        monto: totalAmount,
        concepto: finalConcepto,
      });
      
      setTransactionId(newTransaction.id);
      setIsLoading(false);
      setIsSuccess(true);
      
      onSuccess?.();

    } catch (error: any) {
      console.error("Payment failed: ", error);
      setIsLoading(false);
      
      let description = "No se pudo completar la transacción.";
      
      if (error.message.includes("Saldo insuficiente")) {
        description = "No tienes saldo suficiente en tu billetera para completar esta compra.";
      } else if (error.message.includes("El comprador o el vendedor no existen")) {
        description = "Hubo un problema al verificar los usuarios. Intenta de nuevo más tarde.";
      } else if (error.message.includes("La transacción falló")) {
        description = "La transacción falló. Revisa tus permisos o inténtalo más tarde."
      }

      toast({
        variant: "destructive",
        title: "Error en el Pago",
        description: description,
      });
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (isLoading) return;
    setIsOpen(open);
    if (!open) {
      setTimeout(() => {
        setIsSuccess(false);
        setTipPercentage("0");
        setCustomTip(0);
        setPaymentMethod("wallet");
        setTransactionId(null);
      }, 500);
    }
  };

  const currentBalance = userProfile?.saldo_mxn ?? 0;
  const isWalletPayment = paymentMethod === 'wallet';
  const hasSufficientBalance = currentBalance >= totalAmount;
  const isButtonDisabled = isLoading || (isWalletPayment && !hasSufficientBalance);

  // Genera un chat ID predecible para que el enlace funcione
  const chatID = user ? [user.uid, seller.id].sort().join('_') : '';

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Confirmar Pago</DialogTitle>
           {!isSuccess && (
                <DialogDescription>
                    Estás a punto de pagar a <span className="font-semibold">{seller.name}</span>.
                </DialogDescription>
           )}
        </DialogHeader>

        {isSuccess ? (
          <div className="flex flex-col items-center justify-center py-6 space-y-4">
            <CheckCircle className="h-16 w-16 text-green-500 mb-2" />
            <p className="text-xl font-semibold">¡Pago Realizado!</p>
            <p className="text-sm text-muted-foreground text-center">Se ha generado un recibo digital de tu compra.</p>
            <div className="bg-muted p-4 rounded-lg w-full flex flex-col items-center space-y-3">
                <Image src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=txn_12345" alt="Código QR" width={120} height={120}/>
                <div className="text-center">
                    <p className="text-xs text-muted-foreground">ID de Transacción</p>
                    <p className="font-mono text-xs">{transactionId}</p>
                </div>
            </div>
            <div className="w-full space-y-2 pt-4">
                 <Button asChild className="w-full">
                    <Link href={`/chat/${chatID}`}>
                        <MessageSquare className="mr-2 h-4 w-4"/>
                        Ver recibo en el chat
                    </Link>
                </Button>
                <Button variant="outline" className="w-full" onClick={() => handleOpenChange(false)}>Cerrar</Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4 py-4">
            {/* Product and Quantity */}
            <div className="flex items-center gap-4">
              {imageUrl && <Image src={imageUrl} alt={concepto} width={80} height={80} className="rounded-md object-cover" />}
              <div className="flex-1">
                <p className="font-semibold">{concepto}</p>
                <p className="text-sm text-primary font-bold">${subtotal.toFixed(2)}</p>
              </div>
            </div>

            {/* Tip Section */}
            <div className="space-y-2">
              <Label>Añadir propina (opcional)</Label>
              <RadioGroup value={tipPercentage} onValueChange={setTipPercentage} className="grid grid-cols-5 gap-2">
                {["0", "10", "15"].map(p => (
                  <Label key={p} className={cn("border rounded-md p-2 text-center cursor-pointer hover:bg-muted text-xs", tipPercentage === p && "bg-muted border-primary")}>
                    <RadioGroupItem value={p} id={`tip-${p}`} className="sr-only" />
                    {p}%
                  </Label>
                ))}
                 <Label className={cn("border rounded-md p-2 text-center cursor-pointer hover:bg-muted text-xs", tipPercentage === 'round' && "bg-muted border-primary")}>
                    <RadioGroupItem value="round" id="tip-round" className="sr-only" />
                    Redondear
                  </Label>
                   <Label className={cn("border rounded-md p-2 text-center cursor-pointer hover:bg-muted text-xs", tipPercentage === 'custom' && "bg-muted border-primary")}>
                    <RadioGroupItem value="custom" id="tip-custom" className="sr-only" />
                    Otro
                  </Label>
              </RadioGroup>
               {tipPercentage === "custom" && (
                <div className="flex items-center space-x-2 mt-2">
                    <Input 
                        type="number"
                        className="h-8 w-24"
                        placeholder="MXN"
                        value={customTip || ''}
                        onChange={(e) => setCustomTip(parseFloat(e.target.value) || 0)}
                    />
                </div>
                )}
            </div>

            {/* Payment Method */}
            <div className="space-y-2">
                <Label>Método de pago</Label>
                <Select defaultValue={paymentMethod} onValueChange={setPaymentMethod}>
                    <SelectTrigger>
                        <SelectValue placeholder="Selecciona un método" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="wallet">
                            <div className="flex items-center gap-2">
                                <Wallet className="h-4 w-4"/>
                                Billetera Cositas (${currentBalance.toFixed(2)})
                            </div>
                        </SelectItem>
                        <SelectItem value="card">
                            <div className="flex items-center gap-2">
                                <CreditCard className="h-4 w-4" />
                                Pagar con Tarjeta
                            </div>
                        </SelectItem>
                         <SelectItem value="cash">
                            <div className="flex items-center gap-2">
                                <DollarSign className="h-4 w-4" />
                                Efectivo contra entrega
                            </div>
                        </SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Totals */}
            <div className="border-t pt-4 space-y-1 text-sm">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal:</span>
                    <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Propina:</span>
                    <span>${tipAmount.toFixed(2)}</span>
                </div>
              <div className="flex justify-between font-bold text-lg mt-2">
                <span>Total a pagar:</span>
                <span className="text-primary">${totalAmount.toFixed(2)}</span>
              </div>
               {isWalletPayment && !hasSufficientBalance && (
                <p className="text-sm text-destructive text-center pt-2">No tienes saldo suficiente en tu billetera.</p>
              )}
            </div>
          </div>
        )}

        {!isSuccess && (
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsOpen(false)} disabled={isLoading}>Cancelar</Button>
            <Button onClick={onPayment} disabled={isButtonDisabled}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Procesando...
                </>
              ) : `Pagar $${totalAmount.toFixed(2)}`}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
