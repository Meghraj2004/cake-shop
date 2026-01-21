import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyBy1ljcwxrDlghw7bK4bXKz2ZRF6UwyCIU",
  authDomain: "cake-shop-145b6.firebaseapp.com",
  projectId: "cake-shop-145b6",
  storageBucket: "cake-shop-145b6.firebasestorage.app",
  messagingSenderId: "301227658452",
  appId: "1:301227658452:web:ee68a699414f2f7dc4bf41",
  measurementId: "G-X6JTDS681Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);

export default app;
