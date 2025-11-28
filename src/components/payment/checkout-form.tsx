
'use client';

import { FormEvent, useState } from 'react';
import {
  PaymentElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';
import { Button } from '../ui/button';
import { Loader2, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CheckoutFormProps {
    amount: number;
    onBack: () => void;
}

export function CheckoutForm({ amount, onBack }: CheckoutFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();

  const [message, setMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      // Stripe.js has not yet loaded.
      return;
    }

    setIsLoading(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        // IMPORTANT: Make sure to change this to your payment completion page
        return_url: `${window.location.origin}/deposit/success`,
      },
    });

    // This point will only be reached if there is an immediate error when
    // confirming the payment. Otherwise, your customer will be redirected to
    // your `return_url`.
    if (error.type === "card_error" || error.type === "validation_error") {
      setMessage(error.message || 'Ocurrió un error inesperado.');
    } else {
      setMessage("Ocurrió un error inesperado.");
    }
    
    // This will only happen if there's an error.
    toast({
        variant: "destructive",
        title: "Error en el pago",
        description: error.message
    });

    setIsLoading(false);
  };

  return (
    <form id="payment-form" onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement id="payment-element" />
      
      <div className="space-y-2">
        <Button disabled={isLoading || !stripe || !elements} id="submit" className="w-full">
          <span id="button-text">
            {isLoading ? <Loader2 className="animate-spin" /> : `Pagar $${amount.toFixed(2)} MXN`}
          </span>
        </Button>
        
        <Button variant="ghost" onClick={onBack} className="w-full" type="button">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Cambiar monto
        </Button>
      </div>

      {/* Show any error or success messages */}
      {message && <div id="payment-message" className="text-sm text-destructive">{message}</div>}
    </form>
  );
}
