
'use client';

import { useEffect, useState } from 'react';
import {
  Elements,
} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { CheckoutForm } from './checkout-form';
import { Skeleton } from '../ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Terminal } from 'lucide-react';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "");

interface PaymentFormProps {
  amount: number;
  onBack: () => void;
}

export function PaymentForm({ amount, onBack }: PaymentFormProps) {
  const [clientSecret, setClientSecret] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const createPaymentIntent = async () => {
      setIsLoading(true);
      setError(null);
      try {
        console.log(`Simulating creation of PaymentIntent for $${amount} MXN.`);
        
        // This is a FAKE client secret. Stripe's frontend will detect this and show an error,
        // which is the expected behavior until we connect a real backend.
        const fakeClientSecret = `pi_3P..._secret_FAKE_SECRET_${Date.now()}`;
        setClientSecret(fakeClientSecret);

      } catch (err: any) {
        setError(err.message || 'Failed to initialize payment.');
      } finally {
        setIsLoading(false);
      }
    };
    
    createPaymentIntent();
  }, [amount]);

  const appearance = {
    theme: 'stripe',
  };
  
  const options = {
    clientSecret,
    appearance,
  };

  if (isLoading) {
    return (
        <div className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-10 w-full" />
        </div>
    );
  }

  if (error || !process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
     return (
      <Alert variant="destructive">
        <Terminal className="h-4 w-4" />
        <AlertTitle>Error de Configuración de Stripe</AlertTitle>
        <AlertDescription>
          No se ha proporcionado una clave publicable de Stripe. Por favor, configura la variable de entorno `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` para usar este componente.
        </AlertDescription>
      </Alert>
    );
  }

  // Only render the Elements provider if the clientSecret is available
  if (!clientSecret) {
    return (
      <Alert variant="destructive">
        <Terminal className="h-4 w-4" />
        <AlertTitle>Error de Configuración</AlertTitle>
        <AlertDescription>
          No se pudo inicializar el formulario de pago. Esto es esperado si aún no se ha conectado el backend para crear un `PaymentIntent` real.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="w-full">
      <Elements options={options} stripe={stripePromise}>
        <CheckoutForm amount={amount} onBack={onBack} />
      </Elements>
    </div>
  );
}
