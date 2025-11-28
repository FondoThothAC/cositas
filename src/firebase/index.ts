
'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, getIdToken } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore'

// IMPORTANTE: NO MODIFICAR ESTA FUNCIÓN
// Inicializa la aplicación de Firebase. Intenta usar la configuración automática, y si falla, usa la configuración explícita.
export function initializeFirebase() {
  if (!getApps().length) {
    let firebaseApp;
    try {
      firebaseApp = initializeApp();
    } catch (e) {
      if (process.env.NODE_ENV === "production") {
        console.warn('Automatic initialization failed. Falling back to firebase config object.', e);
      }
      firebaseApp = initializeApp(firebaseConfig);
    }
    return getSdks(firebaseApp);
  }
  return getSdks(getApp());
}

// Obtiene las instancias de los SDKs de Firebase (Auth, Firestore)
export function getSdks(firebaseApp: FirebaseApp) {
  const auth = getAuth(firebaseApp);

  // Sincroniza el token de autenticación con una cookie para el manejo de sesiones
  if (typeof window !== 'undefined') {
    auth.onAuthStateChanged(async (user) => {
      if (user) {
        const token = await user.getIdToken();
        document.cookie = `firebase-auth-token=${token}; path=/; max-age=31536000`;
      } else {
        document.cookie = `firebase-auth-token=; path=/; max-age=0`;
      }
    });
  }

  return {
    firebaseApp,
    auth,
    firestore: getFirestore(firebaseApp)
  };
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './auth/use-user';
export * from './non-blocking-updates';
export * from './non-blocking-login';
export * from './errors';
export * from './error-emitter';
