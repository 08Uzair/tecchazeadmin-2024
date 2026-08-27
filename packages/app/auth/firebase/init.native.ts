import auth from '@react-native-firebase/auth'
import { GoogleSignin } from '@react-native-google-signin/google-signin'
import { Firebase } from './types'

// Initialize Google Sign-In
GoogleSignin.configure({
  // You would need to get your own web client ID from Google Cloud Console
  webClientId: process.env.NEXT_PUBLIC_FIREBASE_WEB_CLIENT_ID,
})

const getIsSignedIn: Firebase['getIsSignedIn'] = () =>
  Boolean(auth().currentUser)

const signOut: Firebase['signOut'] = async () => {
  try {
    const user = auth().currentUser

    if (user) {
      // Loop through the providerData to handle Google sign-out
      for (const provider of user.providerData) {
        if (provider.providerId === 'google.com') {
          // If signed in with Google, revoke access and sign out from Google services
          await GoogleSignin.revokeAccess()
          await GoogleSignin.signOut()
          console.log('Google sign-out complete.')
        } else if (provider.providerId === 'password') {
          // If signed in with email/password, no additional steps are required
          console.log(
            'Signed in with Email/Password, no extra provider sign-out needed.',
          )
        }
      }

      // Sign out from Firebase (regardless of provider)
      await auth().signOut()
      console.log('Firebase sign-out complete.')
    } else {
      console.log('No user is currently signed in.')
    }

    return
  } catch (error) {
    console.error('Error during sign out:', error)
    throw error
  }
}

const signInAnonymously: Firebase['signInAnonymously'] = async () => {
  return (await auth().signInAnonymously()).user
}

const signIn = async (email: string, password: string) => {
  return await auth().signInWithEmailAndPassword(email, password)
}

const signUp = async (email: string, password: string) => {
  return await auth().createUserWithEmailAndPassword(email, password)
}

const signInWithGoogle = async () => {
  try {
    // Check if your device supports Google Play
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true })

    // Get the user's ID token
    const someData = await GoogleSignin.signIn()

    // Check if idToken is valid
    if (!someData?.data?.idToken) {
      throw new Error('Google Sign-In failed, no ID token returned.')
    }

    // Create a Google credential with the token
    const googleCredential = auth.GoogleAuthProvider.credential(
      someData?.data?.idToken,
    )

    // Sign-in the user with the credential
    return auth().signInWithCredential(googleCredential)
  } catch (error) {
    console.error('Error during Google sign in:', error)
    throw error
  }
}

const onAuthStateChanged: Firebase['onAuthStateChanged'] = (callback) => {
  return auth().onAuthStateChanged(callback)
}

const getCurrentUser: Firebase['getCurrentUser'] = () => auth().currentUser

export {
  getIsSignedIn,
  signOut,
  signInAnonymously,
  onAuthStateChanged,
  getCurrentUser,
  signIn,
  signUp,
  signInWithGoogle,
}
