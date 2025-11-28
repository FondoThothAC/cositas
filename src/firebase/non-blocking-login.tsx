'use client';
import {
  Auth, // Import Auth type for type hinting
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  // Assume getAuth and app are initialized elsewhere
} from 'firebase/auth';

/** Iniciar inicio de sesión anónimo (no bloqueante). */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  // CRÍTICO: Llamar a signInAnonymously directamente. NO usar 'await signInAnonymously(...)'.
  signInAnonymously(authInstance);
  // El código continúa inmediatamente. El cambio de estado de Auth es manejado por el listener onAuthStateChanged.
}

/** Iniciar registro con email/contraseña (no bloqueante). */
export function initiateEmailSignUp(authInstance: Auth, email: string, password: string): void {
  // CRÍTICO: Llamar a createUserWithEmailAndPassword directamente. NO usar 'await createUserWithEmailAndPassword(...)'.
  createUserWithEmailAndPassword(authInstance, email, password);
  // El código continúa inmediatamente. El cambio de estado de Auth es manejado por el listener onAuthStateChanged.
}

/** Iniciar inicio de sesión con email/contraseña (no bloqueante). */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string): void {
  // CRÍTICO: Llamar a signInWithEmailAndPassword directamente. NO usar 'await signInWithEmailAndPassword(...)'.
  signInWithEmailAndPassword(authInstance, email, password);
  // El código continúa inmediatamente. El cambio de estado de Auth es manejado por el listener onAuthStateChanged.
}
