// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC9BGZ1lRzNdta2fyyFFnHdybp6VADITb8",
  authDomain: "innovators-hub-music-848a7.firebaseapp.com",
  projectId: "innovators-hub-music-848a7",
  storageBucket: "innovators-hub-music-848a7.firebasestorage.app",
  messagingSenderId: "1007410698841",
  appId: "1:1007410698841:web:30ae27f30f9b0be831ef48"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
export const __AUTH= getAuth(firebaseApp)
export const __DB=getFirestore(firebaseApp)