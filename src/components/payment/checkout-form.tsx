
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
      // Stripe.js aún no se ha cargado.
      return;
    }

    setIsLoading(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        // IMPORTANTE: Asegúrate de cambiar esto a tu página de finalización de pago
        return_url: `${window.location.origin}/deposit/success`,
      },
    });

    // Este punto solo se alcanzará si hay un error inmediato al
    // confirmar el pago. De lo contrario, tu cliente será redirigido a
    // tu `return_url`.
    if (error.type === "card_error" || error.type === "validation_error") {
      setMessage(error.message || 'Ocurrió un error inesperado.');
    } else {
      setMessage("Ocurrió un error inesperado.");
    }

    // Esto solo sucederá si hay un error.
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

      {/* Mostrar cualquier mensaje de error o éxito */}
      {message && <div id="payment-message" className="text-sm text-destructive">{message}</div>}
    </form>
  );
}
