
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC_R9Swxyi_YpSpjlxWUuXWXmvKphQ7yvk",
  authDomain: "prepverse-a4ee3.firebaseapp.com",
  projectId: "prepverse-a4ee3",
  storageBucket: "prepverse-a4ee3.firebasestorage.app",
  messagingSenderId: "808387230346",
  appId: "1:808387230346:web:6ae20c63706a9236078b73",
  measurementId: "G-1TFDF5L273"
};

const app = !getApps.length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app)