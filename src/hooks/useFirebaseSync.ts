import { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { 
  doc, 
  db, 
  onSnapshot, 
  updateDoc, 
  setDoc,
  collection,
  query,
  orderBy,
  limit
} from '../firebase';
import { handleFirestoreError, OperationType } from '../services/firebaseService';
import { INITIAL_COINS, INITIAL_DIAMONDS, REFERRAL_BONUS, AVATARS } from '../utils/constants';

export const useFirebaseSync = (user: User | null, referralCode: string | null) => {
  const [userData, setUserData] = useState<any>(null);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;

    const userRef = doc(db, 'users', user.uid);
    const unsubscribe = onSnapshot(userRef, async (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        const today = new Date().toISOString().split('T')[0];
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        
        // Daily Spin and Streak Logic
        if (data.lastSpinDate !== today) {
          updateDoc(userRef, { dailySpinCount: 0, lastSpinDate: today }).catch(err => {
            handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
          });
        }

        if (data.lastCheckinDate && data.lastCheckinDate !== today && data.lastCheckinDate !== yesterday) {
          updateDoc(userRef, { checkinStreak: 0 }).catch(err => {
            handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
          });
        }

        // Referral Logic
        if (referralCode && !data.hasReceivedReferralBonus && user.uid !== referralCode) {
          const bonus = 2500;
          updateDoc(userRef, {
            coins: (data.coins || 0) + bonus,
            hasReceivedReferralBonus: true,
            referredBy: referralCode
          }).catch(err => {
            handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
          });
        }

        setUserData(data);
      } else {
        // Create new user document
        const isGuest = user.isAnonymous;
        const initialName = isGuest ? `Guest_${user.uid.slice(0, 5)}` : (user.displayName || 'Player');
        const initialPhoto = user.photoURL || AVATARS.male[0];
        const initialCoins = referralCode ? (INITIAL_COINS + REFERRAL_BONUS) : INITIAL_COINS;
        
        await setDoc(userRef, {
          id: user.uid,
          uid: user.uid,
          name: initialName,
          displayName: initialName,
          email: user.email || '',
          coins: initialCoins,
          diamonds: INITIAL_DIAMONDS,
          dailySpinCount: 0,
          lastSpinDate: null,
          checkinStreak: 0,
          lastCheckinDate: null,
          photoURL: initialPhoto,
          customAvatar: null,
          authType: isGuest ? 'guest' : (user.providerData?.[0]?.providerId === 'google.com' ? 'google' : 'facebook'),
          createdAt: new Date().toISOString(),
          hasReceivedReferralBonus: !!referralCode,
          referredBy: referralCode || null
        }, { merge: true }).catch(err => {
          handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}`);
        });
      }
    });

    return () => unsubscribe();
  }, [user, referralCode]);

  useEffect(() => {
    const q = query(collection(db, 'users'), orderBy('coins', 'desc'), limit(50));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc, index) => ({
        id: doc.id,
        ...doc.data(),
        rank: index + 1,
        isMe: doc.id === user?.uid
      }));
      setLeaderboard(data);
    });
    return () => unsubscribe();
  }, [user]);

  return { userData, leaderboard };
};
