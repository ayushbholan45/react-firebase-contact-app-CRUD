// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAUIQmTtUHiI857gQpbRY4dI6vYrBDRB9Q",
  authDomain: "vite-contact-449a8.firebaseapp.com",
  projectId: "vite-contact-449a8",
  storageBucket: "vite-contact-449a8.firebasestorage.app",
  messagingSenderId: "775641434068",
  appId: "1:775641434068:web:c91cf6e449928316e67841"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
