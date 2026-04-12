import { 
  auth, 
  googleProvider, 
  facebookProvider, 
  signInWithPopup, 
  signInAnonymously, 
  signOut, 
  signInWithPhoneNumber, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  RecaptchaVerifier,
  onAuthStateChanged,
  signInWithRedirect,
  linkWithPopup,
  linkWithRedirect,
  getRedirectResult as firebaseGetRedirectResult,
  sendPasswordResetEmail as firebaseSendPasswordResetEmail
} from '../../firebase';
import { User as FirebaseUser, GoogleAuthProvider, signInWithCredential, linkWithCredential } from 'firebase/auth';
import { Capacitor } from '@capacitor/core';

export const loginWithEmail = (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password);
};

export const signUpWithEmail = (email: string, password: string) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

export const sendPasswordReset = (email: string) => {
  return firebaseSendPasswordResetEmail(auth, email);
};

export const loginAnonymously = () => {
  return signInAnonymously(auth);
};

export const logout = () => {
  return signOut(auth);
};

export const subscribeToAuthChanges = (callback: (user: FirebaseUser | null) => void) => {
  return onAuthStateChanged(auth, callback);
};

export const loginWithGoogle = async (isNative: boolean, user: FirebaseUser | null) => {
  // Use native Google Sign-In on Android/iOS (shows device's account picker)
  if (Capacitor.isNativePlatform()) {
    try {
      // Dynamically import to avoid errors on web build
      const { GoogleAuth } = await import('@codetrix-studio/capacitor-google-auth');
      
      // Initialize the plugin (required before first sign-in)
      await GoogleAuth.initialize();
      
      // Opens native Google account picker — NO BROWSER!
      const googleUser = await GoogleAuth.signIn();
      
      if (!googleUser.authentication?.idToken) {
        throw new Error('No ID token received from Google Sign-In');
      }
      
      // Create Firebase credential from native Google ID token
      const credential = GoogleAuthProvider.credential(googleUser.authentication.idToken);
      
      // Link anonymous account OR sign in fresh
      if (user && user.isAnonymous) {
        return linkWithCredential(user, credential);
      } else {
        return signInWithCredential(auth, credential);
      }
    } catch (error: any) {
      // User cancelled or error - propagate
      console.error('Native Google Sign-In failed:', error);
      throw error;
    }
  }
  
  // Web fallback: use popup
  if (user && user.isAnonymous) {
    return linkWithPopup(user, googleProvider);
  } else {
    return signInWithPopup(auth, googleProvider);
  }
};

export const loginWithFacebook = (isNative: boolean, user: FirebaseUser | null) => {
  if (isNative) {
    if (user && user.isAnonymous) {
      return linkWithRedirect(user, facebookProvider);
    } else {
      return signInWithRedirect(auth, facebookProvider);
    }
  } else {
    if (user && user.isAnonymous) {
      return linkWithPopup(user, facebookProvider);
    } else {
      return signInWithPopup(auth, facebookProvider);
    }
  }
};

export const setupRecaptcha = (containerId: string) => {
  return new RecaptchaVerifier(auth, containerId, {
    'size': 'invisible'
  });
};

export const sendOtp = (phoneNumber: string, appVerifier: any) => {
  return signInWithPhoneNumber(auth, phoneNumber, appVerifier);
};

export const getAuthRedirectResult = () => {
  return firebaseGetRedirectResult(auth);
};

