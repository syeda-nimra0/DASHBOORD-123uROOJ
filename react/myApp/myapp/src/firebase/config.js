import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyDnQDryAypPs-cc7Q8anUTjcRNwc1OOV6I",
  authDomain: "myapp-17812.firebaseapp.com",
  projectId: "myapp-17812",
  storageBucket: "myapp-17812.firebasestorage.app",
  messagingSenderId: "331748867788",
  appId: "1:331748867788:web:f225ba3a8f850ecb8c4c69",
  measurementId: "G-83BP7Q4754"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export default app