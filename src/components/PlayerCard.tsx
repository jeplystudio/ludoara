import React from 'react';
import { motion } from 'motion/react';
import { User, Crown, Mic, MicOff } from 'lucide-react';
import { PlayerColor, colorMap } from '../utils/colorMapping';

interface PlayerCardProps {
  color: PlayerColor;
  name: string;
  photo?: string | null;
  isTurn: boolean;
  isMe: boolean;
  isOnline: boolean;
  isMicOn?: boolean;
  isMuted?: boolean;
  onToggleMute?: () => void;
  coins?: number;
  level?: number;
}

export const PlayerCard: React.FC<PlayerCardProps> = React.memo(({
  color,
  name,
  photo,
  isTurn,
  isMe,
  isOnline,
  isMicOn,
  isMuted,
  onToggleMute,
  coins,
  level
}) => {
  const colors = colorMap[color];

  return (
    <div className={`relative flex flex-col items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-3xl border-2 transition-all duration-500 ${isTurn ? 'border-white scale-105 shadow-2xl z-50' : 'border-white/20 opacity-80'}`} style={{ backgroundColor: isTurn ? colors.base : 'rgba(255,255,255,0.1)' }}>
      <div className="relative">
        <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border-2 ${isTurn ? 'border-white' : 'border-white/10'}`}>
          <img 
            src={photo || `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`} 
            alt={name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        {isTurn && (
          <motion.div 
            animate={{ y: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="absolute -top-3 -right-3 w-7 h-7 sm:w-8 sm:h-8 bg-amber-500 rounded-xl flex items-center justify-center border-2 border-white shadow-lg"
          >
            <Crown size={14} className="text-black sm:w-4 sm:h-4" />
          </motion.div>
        )}

        <div className={`absolute -bottom-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 border-black ${isOnline ? 'bg-emerald-500' : 'bg-rose-500'}`} />
      </div>

      <div className="flex flex-col items-center">
        <span className={`text-[10px] sm:text-xs font-black uppercase tracking-widest truncate max-w-[60px] sm:max-w-[80px] ${isTurn ? 'text-white' : 'text-white/60'}`}>{name}</span>
        {isMe && <span className="text-[8px] font-black text-amber-400 uppercase tracking-widest">YOU</span>}
      </div>

      {isMicOn !== undefined && (
        <button 
          onClick={onToggleMute}
          className={`absolute -top-2 -left-2 w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center border-2 border-white shadow-lg transition-all ${isMicOn ? 'bg-emerald-500 text-black' : 'bg-rose-500 text-white'}`}
        >
          {isMicOn ? <Mic size={12} className="sm:w-4 sm:h-4" /> : <MicOff size={12} className="sm:w-4 sm:h-4" />}
        </button>
      )}
    </div>
  );
});
