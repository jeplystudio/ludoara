import React from 'react';
import { Home, Trophy, RotateCw, Gift, Users, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, translations } from '../translations';

interface NavigationProps {
  language: Language;
  setShowSpinModal: (show: boolean) => void;
  setShowDailyCheckinModal: (show: boolean) => void;
  setShowReferModal: (show: boolean) => void;
  setShowEventsModal: (show: boolean) => void;
  setShowSocialModal: (show: boolean) => void;
}

export const Navigation = ({
  language,
  setShowSpinModal,
  setShowDailyCheckinModal,
  setShowReferModal,
  setShowEventsModal,
  setShowSocialModal
}: NavigationProps) => (
  <div className="fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))] sm:bottom-[calc(2rem+env(safe-area-inset-bottom,0px))] left-1/2 -translate-x-1/2 w-[94%] sm:w-[90%] max-w-lg z-30">
    <nav className="glass px-4 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-3xl flex justify-between items-center shadow-2xl border-white/10">
      <NavButton icon={Home} label={translations[language].home} active />
      <NavButton icon={RotateCw} label={translations[language].spin} onClick={() => setShowSpinModal(true)} />
      <NavButton icon={Gift} label={translations[language].checkin} onClick={() => setShowDailyCheckinModal(true)} />
      <NavButton icon={Share2} label={translations[language].refer} onClick={() => setShowReferModal(true)} />
      <NavButton icon={Trophy} label={translations[language].events} onClick={() => setShowEventsModal(true)} />
      <NavButton icon={Users} label={translations[language].social} onClick={() => setShowSocialModal(true)} />
    </nav>
  </div>
);

const NavButton = ({ icon: Icon, label, active = false, onClick }: any) => (
  <motion.button 
    whileTap={{ scale: 0.9 }}
    onClick={onClick}
    className={`flex flex-col items-center gap-1 sm:gap-1.5 group transition-all ${active ? 'text-amber-500' : 'text-zinc-500 hover:text-white'}`}
  >
    <Icon size={18} className="sm:w-5 sm:h-5" strokeWidth={active ? 2.5 : 1.5} />
    <span className={`text-[7px] sm:text-[9px] font-black uppercase tracking-widest transition-all ${active ? 'opacity-100' : 'opacity-50 group-hover:opacity-100'}`}>{label}</span>
  </motion.button>
);
