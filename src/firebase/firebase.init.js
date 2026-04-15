// DANGER !!!!!!!!!
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAaEIPtqb7OjJUAspjDtlISIk_kTKyKeT8",
  authDomain: "react-firebase-auth-52143.firebaseapp.com",
  projectId: "react-firebase-auth-52143",
  storageBucket: "react-firebase-auth-52143.firebasestorage.app",
  messagingSenderId: "926647889766",
  appId: "1:926647889766:web:117ff17af05e66d63562a7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);