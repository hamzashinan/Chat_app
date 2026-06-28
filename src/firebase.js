import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDmBxz6tBwvNccXlJf3d9e-ahL5A3GBROs",
  authDomain: "chat-app-bc715.firebaseapp.com",
  projectId: "chat-app-bc715",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);