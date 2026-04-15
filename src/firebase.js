import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAaiRBEvxaEz6o-0AGj2v7T0s6yHwL-Rko",
  authDomain: "safewalk-efbd7.firebaseapp.com",
  projectId: "safewalk-efbd7",
  storageBucket: "safewalk-efbd7.firebasestorage.app",
  messagingSenderId: "668624880366",
  appId: "1:668624880366:web:ced69f20a28c417816e9ff"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();