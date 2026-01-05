import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"


const firebaseConfig = {
  apiKey: "AIzaSyDvthvqzkU3rAZZt33a-F_4A5qBACG5XOs",
  authDomain: "comision-81690.firebaseapp.com",
  projectId: "comision-81690",
  storageBucket: "comision-81690.firebasestorage.app",
  messagingSenderId: "827278358144",
  appId: "1:827278358144:web:c63adabe82c78d8805d865"
};



const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);