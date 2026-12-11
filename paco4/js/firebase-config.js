// Configuración web de Firebase (no es secreta: la seguridad la dan las reglas de Firestore
// y restringir la API key por dominio en Google Cloud Console).
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA0QgQTEpEmK6NxzRjTvlL6Fo8jxjns9uo",
  authDomain: "paco-4fc8e.firebaseapp.com",
  projectId: "paco-4fc8e",
  storageBucket: "paco-4fc8e.firebasestorage.app",
  messagingSenderId: "99990153833",
  appId: "1:99990153833:web:96bd6e498023858ebbd0f8",
  measurementId: "G-7PQG3LP2LF"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
