// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore, addDoc, collection } from "firebase/firestore";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut
} from "firebase/auth";
import { toast } from "react-toastify";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDzDLA26EVbLrzKmgLtYvvlAWpwHewNgs0",
  authDomain: "netflix-84d22.firebaseapp.com",
  projectId: "netflix-84d22",
  storageBucket: "netflix-84d22.firebasestorage.app",
  messagingSenderId: "92969609729",
  appId: "1:92969609729:web:5f42fe14145cc59640ee00",
  measurementId: "G-NDF51BK1KR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app); // ✅ Initialize auth

// ✅ Signup function
const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });
    console.log("User signed up successfully:", user);
  } catch (error) {
    console.error("Signup error:", error.message);
    toast.error(error.code.split('/')[1].split('-').join(" "));
  }
};

// ✅ Login function
const login = async (email, password) => {
  try {
    const res = await signInWithEmailAndPassword(auth, email, password);
    console.log("User logged in:", res.user);
  } catch (error) {
    console.error("Login error:", error.message);
    toast.error(error.code.split('/')[1].split('-').join(" "));
  }
};
const logout=async()=>{
    signOut(auth)
  
}

// Export for use in other files
export { app, analytics, db, auth, signup, login ,logout};
