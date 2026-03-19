// Firebase Configuration Template
// Replace these values with your actual Firebase project credentials
// Get these from Firebase Console > Project Settings > General > Your apps > Web app

import { initializeApp, getApps, getApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "YOUR_API_KEY",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "YOUR_PROJECT.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "YOUR_PROJECT_ID",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "YOUR_PROJECT.appspot.com",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "YOUR_SENDER_ID",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "YOUR_APP_ID"
}

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)
const auth = getAuth(app)

export { app, auth }

/*
 * SETUP INSTRUCTIONS:
 * 
 * 1. Go to Firebase Console: https://console.firebase.google.com/
 * 2. Create a new project or select existing one
 * 3. Enable Authentication:
 *    - Go to Build > Authentication > Get started
 *    - Enable Email/Password provider
 *    - (Optional) Enable Google, GitHub providers
 * 4. Get your config:
 *    - Go to Project Settings (gear icon)
 *    - Scroll to "Your apps" section
 *    - Click "Add app" and select Web
 *    - Copy the config values
 * 5. Add environment variables:
 *    - Create .env.local file
 *    - Add the following:
 *      NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
 *      NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
 *      NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
 *      NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
 *      NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
 *      NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
 * 
 * USAGE IN COMPONENTS:
 * 
 * import { auth } from '@/lib/firebase'
 * import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth'
 * 
 * // Sign in
 * await signInWithEmailAndPassword(auth, email, password)
 * 
 * // Sign up
 * await createUserWithEmailAndPassword(auth, email, password)
 * 
 * // Sign out
 * await signOut(auth)
 * 
 * // Get current user
 * const user = auth.currentUser
 */
