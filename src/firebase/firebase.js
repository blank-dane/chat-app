import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const fireConfig = {
  apiKey: "AIzaSyB_EsDNBUoASz1x3c979duex8XD_cYudtA",
  authDomain: "chat-app-14b88.firebaseapp.com",
  projectId: "chat-app-14b88",
  storageBucket: "chat-app-14b88.firebasestorage.app",
  messagingSenderId: "98685122880",
  appId: "1:98685122880:web:071bdd08977d370035e2a5",
  measurementId: "G-T5YGRRKGH5"
};

const fireApp = initializeApp(fireConfig);
const fireAuth = getAuth(fireApp);
const fireDB = getFirestore(fireApp);

export { fireApp, fireAuth, fireDB };