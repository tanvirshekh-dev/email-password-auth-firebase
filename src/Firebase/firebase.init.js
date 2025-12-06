// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// Do not share this approach link
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDMCi-LAVKoYb2tR6hklnPw2HwgofW6izY",
  authDomain: "email-password-auth-ff506.firebaseapp.com",
  projectId: "email-password-auth-ff506",
  storageBucket: "email-password-auth-ff506.firebasestorage.app",
  messagingSenderId: "764467072404",
  appId: "1:764467072404:web:5c1fa7a3c8834ac6b79381"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);