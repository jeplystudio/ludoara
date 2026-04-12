import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { onSnapshot, doc, db } from '../firebase';
import { AVATARS } from '../utils/constants';
import { OperationType, handleFirestoreError } from '../services/firebaseService';

export const usePlayer = (user: User | null) => {
  const [userData, setUserData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setUserData(null);
      setIsLoading(false);
      return;
    }

    const userRef = doc(db, 'users', user.uid);
    const unsubscribe = onSnapshot(userRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setUserData({
          ...data,
          displayName: data.name || data.displayName || user.displayName || (user.isAnonymous ? `Guest_${user.uid.slice(0, 5)}` : 'Player'),
          photoURL: data.customAvatar || data.photoURL || user.photoURL || AVATARS.male[0]
        });
      }
      setIsLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, `users/${user.uid}`);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  return { userData, isLoading };
};
