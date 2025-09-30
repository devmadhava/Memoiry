// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence} from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAyj4WCjHub72RAQhhKSeG1RV0p3a88XPg",
  authDomain: "journal-app-bfd86.firebaseapp.com",
  projectId: "journal-app-bfd86",
  storageBucket: "journal-app-bfd86.firebasestorage.app",
  messagingSenderId: "668183366389",
  appId: "1:668183366389:web:a6e585569f699b1fcd53bc",
  measurementId: "G-Y3383P69B9"
};

// Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);
initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});


export default app;