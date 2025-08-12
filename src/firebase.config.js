// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCB0iNS9DGX_VPGtB3O7GnHwir6Dmms8N0",
  authDomain: "react-auth-43cd6.firebaseapp.com",
  projectId: "react-auth-43cd6",
  storageBucket: "react-auth-43cd6.firebasestorage.app",
  messagingSenderId: "913758043171",
  appId: "1:913758043171:web:f2d102f20d7493cf7b8596"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app