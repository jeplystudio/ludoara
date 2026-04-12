import React from 'react';
import { Settings, Plus, Coins, Gem, Bell } from 'lucide-react';
import { motion } from 'motion/react';
import { AVATARS } from '../constants';
import { Language, translations } from '../translations';

interface HeaderProps {
  userPhoto: string | null;
  userName: string;
  userCoins: number;
  userDiamonds: number;
  language: Language;
  setShowProfileModal: (show: boolean) => void;
  setShowStoreModal: (show: boolean) => void;
  setShowSettingsModal: (show: boolean) => void;
}

export const Header = ({
  userPhoto,
  userName,
  userCoins,
  userDiamonds,
  language,
  setShowProfileModal,
  setShowStoreModal,
  setShowSettingsModal
}: HeaderProps) => (
  <header className="fixed top-0 left-0 w-full z-40 px-4 pt-[calc(var(--safe-area-inset-top)+0.75rem)] pb-3 sm:px-6 sm:pt-[calc(var(--safe-area-inset-top)+1rem)] sm:pb-4 flex items-center justify-between bg-black/50 backdrop-blur-md border-b border-white/5">
    <div className="flex items-center gap-3 sm:gap-4">
      <motion.button 
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowProfileModal(true)}
        className="relative group"
      >
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-amber-500/20 group-hover:border-amber-500 transition-all shadow-lg shadow-amber-500/10">
          <img 
            src={userPhoto || AVATARS.male[0]} 
            alt="Profile" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute -bottom-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-emerald-500 rounded-full border-2 border-zinc-900 flex items-center justify-center">
          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full animate-pulse" />
        </div>
      </motion.button>
      
      <div className="flex flex-col">
        <span className="text-[10px] sm:text-xs font-black text-zinc-500 uppercase tracking-widest leading-none mb-1">{translations[language].welcome}</span>
        <h2 className="text-sm sm:text-base font-black text-white uppercase tracking-tighter leading-none font-display">{userName}</h2>
      </div>
    </div>

    <div className="flex items-center gap-2 sm:gap-4">
      <div className="flex items-center gap-1.5 sm:gap-2">
        <motion.button 
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowStoreModal(true)}
          className="glass-premium flex items-center gap-2 sm:gap-3 px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl group hover:bg-white/10 transition-all border border-white/5 opacity-60 grayscale-[0.3]"
        >
          <div className="p-1 sm:p-1.5 bg-amber-500/10 rounded-lg group-hover:bg-amber-500/20 transition-all">
            <Coins size={14} className="text-amber-500 sm:w-4 sm:h-4" />
          </div>
          <span className="text-xs sm:text-sm font-black text-white font-mono">{userCoins.toLocaleString()}</span>
          <div className="p-0.5 sm:p-1 bg-amber-500 rounded-md text-black group-hover:scale-110 transition-all">
            <Plus size={10} className="sm:w-3 sm:h-3" />
          </div>
        </motion.button>

        <motion.button 
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowStoreModal(true)}
          className="glass-premium flex items-center gap-2 sm:gap-3 px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl group hover:bg-white/10 transition-all border border-white/5 opacity-60 grayscale-[0.3]"
        >
          <div className="p-1 sm:p-1.5 bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 transition-all">
            <Gem size={14} className="text-cyan-400 sm:w-4 sm:h-4" />
          </div>
          <span className="text-xs sm:text-sm font-black text-white font-mono">{userDiamonds.toLocaleString()}</span>
          <div className="p-0.5 sm:p-1 bg-cyan-400 rounded-md text-black group-hover:scale-110 transition-all">
            <Plus size={10} className="sm:w-3 sm:h-3" />
          </div>
        </motion.button>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        <motion.button 
          whileTap={{ scale: 0.95 }}
          className="p-2 sm:p-3 bg-white/5 text-zinc-400 rounded-xl hover:text-white hover:bg-white/10 transition-all relative"
        >
          <Bell size={18} className="sm:w-5 sm:h-5" />
          <div className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border border-zinc-900" />
        </motion.button>
        
        <motion.button 
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowSettingsModal(true)}
          className="p-2 sm:p-3 bg-white/5 text-zinc-400 rounded-xl hover:text-white hover:bg-white/10 transition-all"
        >
          <Settings size={18} className="sm:w-5 sm:h-5" />
        </motion.button>
      </div>
    </div>
  </header>
);
