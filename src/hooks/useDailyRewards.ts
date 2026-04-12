import { useState } from 'react';
import { db, doc, updateDoc, User as FirebaseUser } from '../firebase';

export function useDailyRewards(user: FirebaseUser | null, userCoins: number, setUserCoins: (coins: number | ((prev: number) => number)) => void) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState<number | null>(null);
  const [spinRotation, setSpinRotation] = useState(0);

  const rewards = [100, 200, 500, 0, 750, 1000];

  const handleSpin = (dailySpinCount: number, setDailySpinCount: (count: number) => void, setLastSpinDate: (date: string) => void) => {
    if (isSpinning || dailySpinCount >= 3) return;
    
    setIsSpinning(true);
    setSpinResult(null);
    
    const rewardIndex = Math.floor(Math.random() * rewards.length);
    const reward = rewards[rewardIndex];
    
    const extraRotations = 10;
    const newRotation = spinRotation + (extraRotations * 360) + (360 - (rewardIndex * 60) - 30);
    setSpinRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setSpinResult(reward);
      const newCount = dailySpinCount + 1;
      setDailySpinCount(newCount);
      const today = new Date().toISOString().split('T')[0];
      setLastSpinDate(today);
      
      if (user) {
        const userRef = doc(db, 'users', user.uid);
        updateDoc(userRef, { 
          dailySpinCount: newCount,
          lastSpinDate: today,
          coins: (userCoins + reward)
        });
      }
      setUserCoins(prev => prev + reward);
    }, 4000);
  };

  return {
    isSpinning,
    spinResult,
    spinRotation,
    handleSpin
  };
}
