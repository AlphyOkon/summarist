import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyApZtE3Xw2aJNmtc2kJul_OcWDpFuH7_Fo",
  authDomain: "summarist-app-f387e.firebaseapp.com",
  projectId: "summarist-app-f387e",
  storageBucket: "summarist-app-f387e.firebasestorage.app",
  messagingSenderId: "798161187003",
  appId: "1:798161187003:web:abcdb291bdedef42b5799e"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);

export default app;
