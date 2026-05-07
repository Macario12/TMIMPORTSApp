import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Configuración de Firebase
// IMPORTANTE: Reemplazar con tus credenciales reales de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBz1DNQGkwtIz_YNjXttdraMtcbMZPng7w",
  authDomain: "tm-imports.firebaseapp.com",
  projectId: "tm-imports",
  storageBucket: "tm-imports.firebasestorage.app",
  messagingSenderId: "257931272429",
  appId: "1:257931272429:web:eb0b466b08e9ff7c63ace4",
  measurementId: "G-V34Y47G3WL"
};

// Inicializar Firebase 
const app = initializeApp(firebaseConfig);

// Servicios de Firebase
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

export { app };
export default app;
