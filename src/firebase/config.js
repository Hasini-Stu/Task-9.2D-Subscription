import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "AIzaSyAGQw5Gn7a8JxM43EMyUs7O8Af4YFnYvo8",
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || "dev-deakin-auth-5d77e.firebaseapp.com",
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || "dev-deakin-auth-5d77e",
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || "dev-deakin-auth-5d77e.firebasestorage.app",
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "679393817577",
  appId: process.env.REACT_APP_FIREBASE_APP_ID || "1:679393817577:web:9bc517fccd0f115f381178",
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID || "G-10TQ2KZXV5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

console.log('Firebase initialized successfully');

export { db, auth, storage };
export default app;
