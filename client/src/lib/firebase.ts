import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Mismo proyecto Firebase "delucco" que usa el portal de clientes — la
// config web no es secreta (viaja en el bundle del navegador de cualquier
// forma), la seguridad la da firestore.rules, no esto.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
