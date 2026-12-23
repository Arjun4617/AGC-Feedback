import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js';
// "lite" fails straight away when offline, so the form never shows a false success
import { getFirestore, collection, addDoc, serverTimestamp }
  from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore-lite.js';

const firebaseConfig = {
  apiKey: "AIzaSyBG8QYSAUv7NgLl8vILI8dFawUuaqXrGb4",
  authDomain: "agcwarranty.firebaseapp.com",
  projectId: "agcwarranty",
  storageBucket: "agcwarranty.firebasestorage.app",
  messagingSenderId: "926398637702",
  appId: "1:926398637702:web:c5c2e9659139eea50a9307"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export function saveFeedback(data) {
  return addDoc(collection(db, 'feedback'), { ...data, createdAt: serverTimestamp() });
}
