
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBMhV_3RQZvkvdDtPsdKT_PQ4rlTUefpuU",
  authDomain: "hungtops.firebaseapp.com",
  projectId: "hungtops",
  storageBucket: "hungtops.firebasestorage.app",
  messagingSenderId: "815343353258",
  appId: "1:815343353258:web:00958a598c8b21fdbbbfd3",
  measurementId: "G-DSM6ZCNGVP"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export const analyticsReady = isSupported().then((supported) =>
  supported ? getAnalytics(app) : null
);

export default app;
