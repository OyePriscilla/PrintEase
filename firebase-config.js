// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAHB1ePmFXvoMZp_t_d9_jFA64IUrWLR_o",
  authDomain: "printease-bebd6.firebaseapp.com",
  projectId: "printease-bebd6",
  storageBucket: "printease-bebd6.firebasestorage.app",
  messagingSenderId: "96450607080",
  appId: "1:96450607080:web:7b15238bdc32833725565d",
  measurementId: "G-W4M08ZEEYV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);