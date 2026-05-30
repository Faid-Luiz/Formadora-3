import { initializeApp, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";

interface FirebaseConfigType {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId?: string;
}

const firebaseConfig: FirebaseConfigType = {
  apiKey: "AIzaSyAlj93z8wPpb3A4zA9JE9UIUUzX_8qC2wU",
  authDomain: "formadora-3-fd4b3.firebaseapp.com",
  projectId: "formadora-3-fd4b3",
  storageBucket: "formadora-3-fd4b3.firebasestorage.app",
  messagingSenderId: "938755975595",
  appId: "1:938755975595:web:24f7d508712e0831de0aee",
  measurementId: "G-V860RE90P4"
};

const app: FirebaseApp = initializeApp(firebaseConfig);
export const db: Firestore = getFirestore(app);