import { initializeApp } from "firebase/app";
import { initializeFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBDPtY947Y7GIWEGAD62tS-Sf8lZ8tkMJc",
  authDomain: "gen-lang-client-0532896682.firebaseapp.com",
  projectId: "gen-lang-client-0532896682",
  storageBucket: "gen-lang-client-0532896682.firebasestorage.app",
  messagingSenderId: "793106204615",
  appId: "1:793106204615:web:643e7895b4abbcc371bbe2"
};

let app: any;
let auth: any;
let googleProvider: any;
let db: any;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  googleProvider = new GoogleAuthProvider();
  db = initializeFirestore(app, {}, "ai-studio-1ca6827a-649c-44ad-9aaa-7dd6905c8f19");
} catch (error) {
  console.warn("[Firebase] Failed to initialize Firestore/Auth. Creating safe mocks to prevent script/application load crashing.", error);
  
  // Safe mock for Auth instance
  auth = {
    currentUser: null,
    onAuthStateChanged: (callback: any) => {
      // Simulate auth check completion with no user logged in
      const timer = setTimeout(() => {
        try {
          callback(null);
        } catch (e) {
          console.error(e);
        }
      }, 100);
      return () => clearTimeout(timer);
    },
    signInWithPopup: () => Promise.reject(new Error("Firebase Auth is currently restricted in this environment")),
    signOut: () => Promise.resolve(),
  };

  googleProvider = {};

  // Safe mock for DB (Firestore) instance so modular collection/doc utilities don't break during initial function wrapping
  db = {
    _databaseId: { projectId: "gen-lang-client-0532896682", database: "ai-studio-1ca6827a-649c-44ad-9aaa-7dd6905c8f19" },
    type: "firestore",
  };
}

export { auth, db, googleProvider };
