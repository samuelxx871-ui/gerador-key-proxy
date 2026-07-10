import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCQpIl4Z-yjQM3PCzcG1wKrAGZVpfDZJ2w",
  authDomain: "gerador-proxy-android.firebaseapp.com",
  projectId: "gerador-proxy-android",
  storageBucket: "gerador-proxy-android.firebasestorage.app",
  messagingSenderId: "719373724827",
  appId: "1:719373724827:web:9b9f9fca865f1b8f1a6a3e",
  measurementId: "G-Q8CZ1TLLX4"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {
  db,
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp
};