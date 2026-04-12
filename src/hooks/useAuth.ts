import { useState, useEffect } from 'react';
import { 
  auth, 
  signInAnonymously, 
  onAuthStateChanged, 
  User as FirebaseUser 
} from '../firebase';

export function useAuth() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        try {
          await signInAnonymously(auth);
        } catch (error) {
          console.error('Anonymous sign-in failed:', error);
        }
        setIsAuthLoading(false);
        return;
      }

      setUser(firebaseUser);
      setIsAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { user, isAuthLoading };
}
