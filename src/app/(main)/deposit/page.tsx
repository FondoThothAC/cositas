
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PaymentForm } from '@/components/payment/payment-form';
import { CreditCard } from 'lucide-react';

export default function DepositPage() {
  const [amount, setAmount] = useState<number | null>(null);
  const [showPaymentForm, setShowPaymentForm] = useState(false);

  const handleAmountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount && amount > 0) {
      setShowPaymentForm(true);
    }
  };

  return (
    <div className="container max-w-lg mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <CreditCard />
            Depositar Fondos
          </CardTitle>
          <CardDescription>Añade saldo a tu billetera de Cositas para empezar a comprar.</CardDescription>
        </CardHeader>
        
        {!showPaymentForm ? (
          <form onSubmit={handleAmountSubmit}>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="amount" className="text-lg">Monto a Depositar (MXN)</Label>
                <div className="relative mt-2">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="500.00"
                    className="pl-7 text-2xl h-14 font-bold"
                    value={amount || ''}
                    onChange={(e) => setAmount(parseFloat(e.target.value))}
                    min="10" // Example minimum deposit
                    step="0.01"
                    required
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full text-lg py-6" disabled={!amount || amount <= 0}>
                Continuar al Pago
              </Button>
            </CardFooter>
          </form>
        ) : (
          <CardContent>
            <PaymentForm amount={amount!} onBack={() => setShowPaymentForm(false)} />
          </CardContent>
        )}
      </Card>
    </div>
  );
}
