import { initializeApp, getApps, getApp } from 'firebase/app'
import {
  initializeAuth,
  browserPopupRedirectResolver,
  browserLocalPersistence,
  signInAnonymously as signInAnonymouslyFirebase,
  onAuthStateChanged as onAuthStateChangedFirebase,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  getAuth,
  Auth,
} from 'firebase/auth'
import { Firebase } from './types'

// Firebase configuration
export const firebaseConfig = {
  // Your Firebase config here
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_API_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_API_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_API_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_API_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_API_APP_ID,
}

// Initialize Firebase
const initializeFirebase = () => {
  if (!getApps().length) {
    const app = initializeApp(firebaseConfig)
    if (typeof window !== 'undefined') {
      const auth = initializeAuth(app, {
        persistence: browserLocalPersistence,
        popupRedirectResolver: browserPopupRedirectResolver,
      })
      return { app, auth }
    }
    return { app, auth: null }
  } else {
    const app = getApp()
    const auth = getAuth(app)
    return { app, auth }
  }
}

const { app, auth } = initializeFirebase()

// Ensure auth is available
const getFirebaseAuth = (): Auth => {
  if (!auth) {
    throw new Error('Firebase Auth is not initialized. Are you on the server?')
  }
  return auth
}

const googleProvider = new GoogleAuthProvider()
googleProvider.setCustomParameters({
  prompt: 'select_account',
})

const getIsSignedIn = () => {
  const auth = getFirebaseAuth()
  return Boolean(auth.currentUser)
}

const signIn = async (email: string, password: string) => {
  const auth = getFirebaseAuth()
  return await signInWithEmailAndPassword(auth, email, password)
}

const signInWithGoogle = async () => {
  const auth = getFirebaseAuth()
  try {
    return await signInWithPopup(auth, googleProvider)
  } catch (error) {
    console.error('Error during Google sign in:', error)
    throw error
  }
}

const signUp = async (email: string, password: string) => {
  const auth = getFirebaseAuth()
  return await createUserWithEmailAndPassword(auth, email, password)
}

const signOut: Firebase['signOut'] = async () => {
  const auth = getFirebaseAuth()
  return await auth.signOut()
}

const signInAnonymously: Firebase['signInAnonymously'] = async () => {
  const auth = getFirebaseAuth()
  return (await signInAnonymouslyFirebase(auth)).user
}

const onAuthStateChanged: Firebase['onAuthStateChanged'] = (callback) => {
  const auth = getFirebaseAuth()
  return onAuthStateChangedFirebase(auth, callback)
}

const getCurrentUser: Firebase['getCurrentUser'] = () => {
  const auth = getFirebaseAuth()
  return auth.currentUser
}

export {
  getIsSignedIn,
  signInAnonymously,
  signOut,
  onAuthStateChanged,
  getCurrentUser,
  signIn,
  signUp,
  signInWithGoogle,
}
