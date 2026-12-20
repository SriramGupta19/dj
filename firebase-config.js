import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, addDoc, collection, deleteDoc, query, where, onSnapshot, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDGypzKnmbvNVzJwq9QXZ4NiTr5k0M18I8",
  authDomain: "dj-attendance-147cf.firebaseapp.com",
  projectId: "dj-attendance-147cf",
  storageBucket: "dj-attendance-147cf.firebasestorage.app",
  messagingSenderId: "28875029028",
  appId: "1:28875029028:web:65fb6ec17f00336c1236b1"
};

export const SUPER_ADMIN_EMAIL = "sriramgupta21@gmail.com";

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const provider = new GoogleAuthProvider();
export {
  collection, doc, setDoc, deleteDoc, onSnapshot, serverTimestamp,
  query, orderBy, limit, where, getDocs, Timestamp
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

export {
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  doc,
  getDoc,
  setDoc,
  addDoc,
  collection,
  deleteDoc,
  query,
  where,
  onSnapshot,
  serverTimestamp
};
