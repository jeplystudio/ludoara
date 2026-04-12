import React from 'react';
import { motion } from 'motion/react';
import { Lock } from 'lucide-react';

interface GameModeButtonProps {
  icon: any;
  label: string;
  players?: string;
  accentColor: string;
  isLarge?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  locked?: boolean;
}

export const GameModeButton = React.memo(({ 
  icon: Icon, 
  label, 
  players, 
  accentColor, 
  isLarge = false, 
  onClick, 
  disabled = false, 
  locked = false 
}: GameModeButtonProps) => (
    <motion.button
    whileTap={disabled || locked ? {} : { scale: 0.98 }}
    onClick={disabled || locked ? undefined : onClick}
    className={`card-premium group relative flex flex-col items-center justify-center transition-all duration-300 hover:bg-white/[0.02] ${isLarge ? 'col-span-2 p-6 sm:p-8' : 'p-4 sm:p-6'} ${disabled || locked ? 'opacity-50 grayscale cursor-not-allowed' : ''}`}
  >
    <div className={`mb-3 sm:mb-4 p-3 sm:p-4 rounded-2xl bg-white/5 group-hover:bg-white/10 transition-all duration-300 ${accentColor}`}>
      <Icon size={isLarge ? 24 : 20} className="sm:w-8 sm:h-8" strokeWidth={1.5} />
    </div>
    <span className={`font-display font-bold tracking-widest text-zinc-400 group-hover:text-white transition-colors uppercase ${isLarge ? 'text-xs sm:text-sm' : 'text-[10px] sm:text-xs'}`}>{label}</span>
    {players && (
      <div className="mt-1.5 flex items-center gap-1.5 sm:gap-2">
        <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${disabled || locked ? 'bg-rose-500' : 'bg-emerald-500'}`} />
        <span className="text-[9px] sm:text-[11px] font-bold text-zinc-500 uppercase tracking-widest">{disabled || locked ? (disabled ? 'Offline' : 'Locked') : players}</span>
      </div>
    )}
    {disabled && (
      <div className="absolute top-2 right-2 bg-rose-500/20 text-rose-500 text-[6px] sm:text-[8px] font-black px-1.5 py-0.5 rounded-full border border-rose-500/20">
        OFFLINE
      </div>
    )}
    {locked && (
      <div className="absolute top-2 right-2 bg-amber-500/20 text-amber-500 text-[6px] sm:text-[8px] font-black px-1.5 py-0.5 rounded-full border border-amber-500/20 flex items-center gap-1">
        <Lock size={8} /> LOCKED
      </div>
    )}
  </motion.button>
));
