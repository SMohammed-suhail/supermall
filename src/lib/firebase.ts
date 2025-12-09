import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBvg8rhu2QXyZXyigu8Km2fw09_5Y-gxSw",
  authDomain: "mall-e954d.firebaseapp.com",
  projectId: "mall-e954d",
  storageBucket: "mall-e954d.firebasestorage.app",
  messagingSenderId: "267168985174",
  appId: "1:267168985174:web:6301ef83e00f9beb698bf7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
