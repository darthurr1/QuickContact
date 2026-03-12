/// <reference types="vite/client" />
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Check if config is provided to avoid crashing the app if .env is missing
const isConfigured = !!firebaseConfig.apiKey;

export const app = isConfigured && !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

// Export standard instances
export const db = isConfigured ? getFirestore(app) : null;
export const storage = isConfigured ? getStorage(app) : null;

if (!isConfigured) {
  console.warn('Firebase is not configured. Please add your credentials to the .env file. Running in local/mock mode.');
}
