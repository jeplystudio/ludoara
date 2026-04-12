import { useState, useEffect } from 'react';
import { 
  db, 
  doc, 
  onSnapshot, 
  updateDoc, 
  setDoc, 
  User as FirebaseUser 
} from '../firebase';
import { AVATARS, INITIAL_COINS, INITIAL_DIAMONDS, REFERRAL_BONUS } from '../constants';

export function useUserData(user: FirebaseUser | null, referralCode: string | null) {
  const [userName, setUserName] = useState('Player');
  const [userPhoto, setUserPhoto] = useState<string | null>(AVATARS.male[0]);
  const [userCoins, setUserCoins] = useState(INITIAL_COINS);
  const [userDiamonds, setUserDiamonds] = useState(INITIAL_DIAMONDS);
  const [dailySpinCount, setDailySpinCount] = useState(0);
  const [lastSpinDate, setLastSpinDate] = useState<string | null>(null);
  const [checkinStreak, setCheckinStreak] = useState(0);
  const [lastCheckinDate, setLastCheckinDate] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    const userRef = doc(db, 'users', user.uid);
    const unsubscribeUser = onSnapshot(userRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        const today = new Date().toISOString().split('T')[0];
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        
        if (data.lastSpinDate !== today) {
          setDailySpinCount(0);
          setLastSpinDate(today);
          updateDoc(userRef, { dailySpinCount: 0, lastSpinDate: today });
        } else {
          setDailySpinCount(data.dailySpinCount || 0);
          setLastSpinDate(data.lastSpinDate || null);
        }

        const finalPhoto = data.customAvatar || data.photoURL || user.photoURL || AVATARS.male[0];
        const finalName = data.name || data.displayName || user.displayName || (user.isAnonymous ? `Guest_${user.uid.slice(0, 5)}` : 'Player');

        setUserName(finalName);
        setUserPhoto(finalPhoto);
        setUserCoins(data.coins || 0);
        setUserDiamonds(data.diamonds || 0);
        
        if (data.lastCheckinDate && data.lastCheckinDate !== today && data.lastCheckinDate !== yesterday) {
          updateDoc(userRef, { checkinStreak: 0 });
          setCheckinStreak(0);
        } else {
          setCheckinStreak(data.checkinStreak || 0);
        }
        
        setLastCheckinDate(data.lastCheckinDate || null);

        if (user.isAnonymous) {
          localStorage.setItem('ludoara_guest_data', JSON.stringify({
            uid: user.uid,
            name: finalName,
            displayName: finalName,
            photoURL: data.photoURL || user.photoURL || AVATARS.male[0],
            customAvatar: data.customAvatar || null,
            coins: data.coins || 0,
            diamonds: data.diamonds || 0,
            lastUpdated: new Date().toISOString()
          }));
          localStorage.setItem('ludoara_guest_id', user.uid);
        }

        if (referralCode && !data.hasReceivedReferralBonus && user.uid !== referralCode) {
          const bonus = REFERRAL_BONUS;
          const newCoins = (data.coins || 0) + bonus;
          updateDoc(userRef, {
            coins: newCoins,
            hasReceivedReferralBonus: true,
            referredBy: referralCode
          });
          window.history.replaceState({}, document.title, window.location.pathname);
        }
      } else {
        const isGuest = user.isAnonymous;
        const initialName = isGuest ? `Guest_${user.uid.slice(0, 5)}` : (user.displayName || 'Player');
        const initialPhoto = user.photoURL || AVATARS.male[0];
        const initialCoins = referralCode ? (INITIAL_COINS + REFERRAL_BONUS) : INITIAL_COINS;
        
        const savedGuestData = localStorage.getItem('ludoara_guest_data');
        let mergedCoins = initialCoins;
        let mergedDiamonds = INITIAL_DIAMONDS;
        let mergedName = initialName;
        let mergedPhoto = initialPhoto;
        let mergedCustomAvatar = null;

        if (savedGuestData && !isGuest) {
          try {
            const gData = JSON.parse(savedGuestData);
            mergedCoins = (gData.coins || 0) > initialCoins ? gData.coins : initialCoins;
            mergedDiamonds = (gData.diamonds || 0) > INITIAL_DIAMONDS ? gData.diamonds : INITIAL_DIAMONDS;
            mergedName = gData.name || gData.displayName || initialName;
            mergedPhoto = gData.photoURL || gData.photo || initialPhoto;
            mergedCustomAvatar = gData.customAvatar || null;
          } catch (e) {
            console.error('Merge error:', e);
          }
        }

        setDoc(userRef, {
          id: user.uid,
          uid: user.uid,
          name: mergedName,
          displayName: mergedName,
          email: user.email || '',
          coins: mergedCoins,
          diamonds: mergedDiamonds,
          dailySpinCount: 0,
          lastSpinDate: null,
          checkinStreak: 0,
          lastCheckinDate: null,
          photoURL: mergedPhoto,
          customAvatar: mergedCustomAvatar,
          authType: isGuest ? 'guest' : (user.providerData?.[0]?.providerId === 'google.com' ? 'google' : 'facebook'),
          createdAt: new Date().toISOString(),
          hasReceivedReferralBonus: !!referralCode,
          referredBy: referralCode || null
        }, { merge: true });
      }
    });

    return () => unsubscribeUser();
  }, [user, referralCode]);

  return {
    userName,
    userPhoto,
    userCoins,
    userDiamonds,
    dailySpinCount,
    lastSpinDate,
    checkinStreak,
    lastCheckinDate,
    setUserName,
    setUserPhoto,
    setUserCoins,
    setUserDiamonds,
    setDailySpinCount,
    setCheckinStreak
  };
}
