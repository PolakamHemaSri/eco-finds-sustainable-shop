// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your Firebase config from Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyBvniDurjnfzcsLJve0Rf4LsRa_43YKpLw",
  authDomain: "ecofinds-8d686.firebaseapp.com",
  projectId: "ecofinds-8d686",
  storageBucket: "ecofinds-8d686.appspot.com",
  messagingSenderId: "184369448849",
  appId: "1:184369448849:web:f29345fca86e5fda9f3c30",
  measurementId: "G-85T4GW0EEC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export auth to use in Signup/Login
export const auth = getAuth(app);
