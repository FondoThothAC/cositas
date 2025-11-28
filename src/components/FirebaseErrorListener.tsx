'use client';

import { useState, useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

/**
 * Un componente invisible que escucha eventos 'permission-error' emitidos globalmente.
 * Lanza cualquier error recibido para ser capturado por global-error.tsx de Next.js.
 */
export function FirebaseErrorListener() {
  // Usa el tipo de error específico para el estado para seguridad de tipos.
  const [error, setError] = useState<FirestorePermissionError | null>(null);

  useEffect(() => {
    // El callback ahora espera un error fuertemente tipado, coincidiendo con la carga útil del evento.
    const handleError = (error: FirestorePermissionError) => {
      // Establecer error en el estado para disparar un re-render.
      setError(error);
    };

    // El emisor tipado asegurará que el callback para 'permission-error'
    // coincida con el tipo de carga útil esperado (FirestorePermissionError).
    errorEmitter.on('permission-error', handleError);

    // Desuscribirse al desmontar para prevenir fugas de memoria.
    return () => {
      errorEmitter.off('permission-error', handleError);
    };
  }, []);

  // Al re-renderizar, si existe un error en el estado, lanzarlo.
  if (error) {
    throw error;
  }

  // Este componente no renderiza nada.
  return null;
}
