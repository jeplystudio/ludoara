import React from 'react';
import { motion } from 'motion/react';
import { Gift, Coins, Gem } from 'lucide-react';
import { translations, Language } from '../translations';
import { ModalWrapper } from './CommonModals';

interface DailyCheckinModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  dailyRewards: any[];
  lastCheckinDate: string | null;
  checkinStreak: number;
  userCoins: number;
  userDiamonds: number;
  setUserCoins: (v: number) => void;
  setUserDiamonds: (v: number) => void;
  setCheckinStreak: (v: number) => void;
  setLastCheckinDate: (v: string) => void;
  user: any;
  updateDoc: any;
  doc: any;
  db: any;
}

export const DailyCheckinModal: React.FC<DailyCheckinModalProps> = ({
  isOpen,
  onClose,
  language,
  dailyRewards,
  lastCheckinDate,
  checkinStreak,
  userCoins,
  userDiamonds,
  setUserCoins,
  setUserDiamonds,
  setCheckinStreak,
  setLastCheckinDate,
  user,
  updateDoc,
  doc,
  db,
}) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose}>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-600" />
      
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-black uppercase tracking-tighter text-white font-display">{translations[language].dailyCheckin}</h2>
          <p className="text-xs text-zinc-500 font-medium">{(translations[language].missedADay || '').split(',')[0]}</p>
        </div>
        <div className="p-3 rounded-2xl bg-emerald-500/20">
          <Gift className="text-emerald-500" size={24} />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {dailyRewards.map((reward, i) => {
          const today = new Date().toISOString().split('T')[0];
          const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
          
          const isMissed = lastCheckinDate && lastCheckinDate !== today && lastCheckinDate !== yesterday;
          const effectiveStreak = isMissed ? 0 : checkinStreak;
          
          const currentStreakDay = (effectiveStreak - 1) % 7;
          const claimedThisCycle = lastCheckinDate === today ? currentStreakDay : -1;
          
          const isActuallyClaimed = i <= claimedThisCycle && lastCheckinDate === today;
          const isCurrentDay = i === (effectiveStreak % 7) && lastCheckinDate !== today;
          const isLocked = i > (effectiveStreak % 7) || (lastCheckinDate === today && i > currentStreakDay);
          
          return (
            <motion.button
              key={i}
              whileHover={isCurrentDay ? { scale: 1.05 } : {}}
              whileTap={isCurrentDay ? { scale: 0.95 } : {}}
              disabled={!isCurrentDay}
              onClick={() => {
                if (!isCurrentDay) return;
                
                let finalStreak = effectiveStreak;
                if (isMissed) {
                  finalStreak = 0;
                }

                const newStreak = finalStreak + 1;
                const newCoins = userCoins + reward.coins;
                const newDiamonds = userDiamonds + reward.diamonds;
                
                setUserCoins(newCoins);
                setUserDiamonds(newDiamonds);
                setCheckinStreak(newStreak);
                setLastCheckinDate(today);
                
                localStorage.setItem('lastCheckinDate', today);
                localStorage.setItem('checkinStreak', newStreak.toString());
                
                if (user) {
                  const userRef = doc(db, 'users', user.uid);
                  updateDoc(userRef, { 
                    coins: newCoins,
                    diamonds: newDiamonds,
                    checkinStreak: newStreak,
                    lastCheckinDate: today 
                  });
                }
                onClose();
              }}
              className={`flex flex-col items-center gap-1 p-2 rounded-2xl border transition-all ${
                isActuallyClaimed
                  ? 'bg-zinc-800 border-zinc-700 opacity-50 cursor-not-allowed' 
                  : isCurrentDay
                    ? 'bg-emerald-500/20 border-emerald-500/30 ring-2 ring-emerald-500/20' 
                    : isLocked
                      ? 'bg-white/5 border-white/10 opacity-40 grayscale'
                      : 'bg-emerald-500/10 border-emerald-500/20 opacity-60'
              } ${i === 6 ? 'col-span-2' : ''}`}
            >
              <span className="text-[8px] font-black text-zinc-500 uppercase">{translations[language].day} {i + 1}</span>
              <div className="flex flex-col items-center gap-0.5">
                <div className="flex items-center gap-1">
                  <Coins className="text-amber-500" size={12} />
                  <span className="text-[10px] font-black text-white">{reward.coins}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Gem className="text-cyan-500" size={12} />
                  <span className="text-[10px] font-black text-white">{reward.diamonds}</span>
                </div>
              </div>
              {isActuallyClaimed ? (
                <span className="text-[8px] font-bold text-emerald-500 uppercase">{translations[language].claimed}</span>
              ) : isCurrentDay ? (
                <span className="text-[8px] font-bold text-amber-500 uppercase">{translations[language].claim}</span>
              ) : (
                <span className="text-[8px] font-bold text-zinc-600 uppercase">{translations[language].locked}</span>
              )}
            </motion.button>
          );
        })}
      </div>

      <button
        onClick={onClose}
        className="w-full py-4 bg-zinc-800 rounded-2xl text-white font-black uppercase tracking-widest hover:bg-zinc-700 transition-colors"
      >
        {translations[language].close}
      </button>
    </ModalWrapper>
  );
};
