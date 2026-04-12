import React from 'react';
import { motion } from 'motion/react';
import { Mic, MicOff } from 'lucide-react';

interface MicButtonProps {
  isEnabled: boolean;
  onToggle: () => void;
  disabled?: boolean;
}

export const MicButton: React.FC<MicButtonProps> = React.memo(({ isEnabled, onToggle, disabled }) => (
  <motion.button
    whileTap={disabled ? {} : { scale: 0.9 }}
    onClick={disabled ? undefined : onToggle}
    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center border border-white/10 transition-all ${disabled ? 'opacity-50 grayscale' : isEnabled ? 'bg-emerald-500 text-black border-emerald-500/50 shadow-lg shadow-emerald-500/20' : 'bg-white/5 text-zinc-400 hover:bg-white/10'}`}
  >
    {isEnabled ? <Mic size={20} className="sm:w-6 sm:h-6" /> : <MicOff size={20} className="sm:w-6 sm:h-6" />}
  </motion.button>
));
