// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDQPtJ1B0rc3zI8GuhGNqDOqO814wHMQVs",
    authDomain: "react-exam-60fde.firebaseapp.com",
    projectId: "react-exam-60fde",
    storageBucket: "react-exam-60fde.firebasestorage.app",
    messagingSenderId: "308297575937",
    appId: "1:308297575937:web:abebf5e5a732dfa6215a00"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db = getFirestore(app)