import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Tu configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCCMacMoYKYh_vUlAKR9311-yW1RzdanNY",
  authDomain: "aplicacionmovil-eaa26.firebaseapp.com",
  projectId: "aplicacionmovil-eaa26",
  storageBucket: "aplicacionmovil-eaa26.firebasestorage.app",
  messagingSenderId: "972908122357",
  appId: "1:972908122357:web:909881abf6aacf994235bc",
  measurementId: "G-6L3VR94F1L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

export { db };