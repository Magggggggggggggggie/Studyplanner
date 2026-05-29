import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAqid5_8C2BwF18cfDmwMwXQTClfpEOp9E",
  authDomain: "study-planner-f84e9.firebaseapp.com",
  projectId: "study-planner-f84e9",
  storageBucket: "study-planner-f84e9.firebasestorage.app",
  messagingSenderId: "989031380703",
  appId: "1:989031380703:web:012e0459ef7e9e7e679b6a",
  measurementId: "G-FVY1YE8KZ0",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);
