// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "real-estate-9a146.firebaseapp.com",
  projectId: "real-estate-9a146",
  storageBucket: "real-estate-9a146.firebasestorage.app",
  messagingSenderId: "426382037715",
  appId: "1:426382037715:web:73759f2d44a8114eb17a26",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
