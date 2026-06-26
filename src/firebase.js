// Import the functions we need from Firebase
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your project's unique Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyANMZr1TbgWdzEfkJSvmJElYNfn-QxnDLQ",
  authDomain: "bloodlink-m.firebaseapp.com",
  projectId: "bloodlink-m",
  storageBucket: "bloodlink-m.firebasestorage.app",
  messagingSenderId: "323393672435",
  appId: "1:323393672435:web:51f3b5d4766ab85f095386"
};

// Initialize Firebase — connects this app to OUR specific project
const app = initializeApp(firebaseConfig);

// Set up the services we need
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);