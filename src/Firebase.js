// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";
import { exp } from "firebase/firestore/pipelines";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAuYie1bWshwa2aglINKmFzhs2HpglaZDQ",
  authDomain: "clone-a33fe.firebaseapp.com",
  projectId: "clone-a33fe",
  storageBucket: "clone-a33fe.firebasestorage.app",
  messagingSenderId: "546047283767",
  appId: "1:546047283767:web:dba302e26222acf94de5b2",
  measurementId: "G-0YVL5Y8LKM"
};

// Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

const firebaseApp = firebase.initializeApp(firebaseConfig);
const db = firebaseApp.firestore();
const auth = firebase.auth();

export { db, auth };