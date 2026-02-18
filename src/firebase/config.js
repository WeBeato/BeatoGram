import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAeESwtKIodZC8XbNqSHpJYMdEJoy-xwUY",
    authDomain: "beatogram-site.firebaseapp.com",
    projectId: "beatogram-site",
    storageBucket: "beatogram-site.firebasestorage.app",
    messagingSenderId: "248744013477",
    appId: "1:248744013477:web:e0fe28203f8927f12ca74c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Initialize Storage 
const storage = getStorage(app);

export { db, storage };