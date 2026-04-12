import React from 'react';
import { motion } from 'motion/react';
import { Zap } from 'lucide-react';
import { colorMap, PlayerColor } from '../utils/colorMapping';

interface TokenProps {
  color: PlayerColor;
  tokenIdx: number;
  size?: 'small' | 'large';
  isValid: boolean;
  tokenStyle: 'classic' | 'anime1' | 'anime2';
  onTokenClick: (color: PlayerColor, tokenIdx: number) => void;
  pos: number;
}

export const Token = React.memo(({ color, tokenIdx, size, isValid, tokenStyle, onTokenClick, pos }: TokenProps) => {
  const colors = colorMap[color];
  const pinSize = size === 'small' ? 'w-4 h-6 sm:w-5 sm:h-7' : 'w-7 h-10 sm:w-9 sm:h-12';

  return (
    <motion.div
      key={`${color}-token-${tokenIdx}`}
      layoutId={`${color}-token-${tokenIdx}`}
      layout
      transition={{ 
        type: "spring", 
        stiffness: 300,
        damping: 25,
        duration: 0.3
      }}
      className={`relative group cursor-pointer ${isValid ? 'z-[150]' : 'z-20'}`}
      onClick={(e) => {
        e.stopPropagation();
        onTokenClick(color, tokenIdx);
      }}
      whileHover={isValid ? { scale: 1.15, y: -4 } : { scale: 1.05 }}
      whileTap={{ scale: 0.9 }}
    >
      <motion.div 
        className="flex flex-col items-center justify-center"
        animate={isValid ? { 
          y: [0, -8, 0],
          scale: [1, 1.05, 1],
          filter: [`drop-shadow(0 0 0px ${colors.base})`, `drop-shadow(0 0 8px ${colors.base})`, `drop-shadow(0 0 0px ${colors.base})`]
        } : { 
          y: 0, 
          scale: 1,
          filter: `drop-shadow(0 0 0px ${colors.base})`
        }}
        transition={isValid ? { repeat: Infinity, duration: 1.5, ease: "easeInOut" } : {}}
      >
        <div className="absolute -inset-2 z-0" />
        
        {tokenStyle === 'classic' ? (
          <div className={`${pinSize} relative flex items-center justify-center drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] z-10`}>
            <svg viewBox="0 0 24 32" className="w-full h-full">
              <path 
                d="M12 0C5.37 0 0 5.37 0 12c0 9 12 20 12 20s12-11 12-20c0-6.63-5.37-12-12-12z" 
                className="fill-white stroke-black/5 stroke-[0.5]"
              />
            </svg>
            <div 
              className="absolute top-[12%] w-[65%] aspect-square rounded-full border-[1.5px] border-black/10 shadow-inner flex items-center justify-center overflow-hidden"
              style={{ 
                background: `radial-gradient(circle at 30% 30%, ${colors.light}, ${colors.base} 70%, ${colors.dark})`
              }}
            >
              <div className="absolute top-0.5 left-0.5 w-1/2 h-1/2 bg-white/30 rounded-full blur-[0.5px]" />
            </div>
          </div>
        ) : tokenStyle === 'anime1' ? (
          <div className={`${pinSize} relative flex items-center justify-center z-10`}>
            <div className="w-full h-full rounded-full border-2 border-white shadow-lg overflow-hidden bg-white">
              <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=ludo&backgroundColor=${colors.base.replace('#', '')}`} 
                alt="Anime Token"
                className="w-full h-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-1 w-3 h-1 bg-black/40 blur-[1px] rounded-full" />
          </div>
        ) : (
          <div className={`${pinSize} relative flex items-center justify-center z-10`}>
            <div className="w-full h-full rounded-lg border-2 border-white shadow-lg overflow-hidden bg-white flex items-center justify-center">
              <Zap size={size === 'small' ? 10 : 18} className="text-white" style={{ color: colors.base }} />
            </div>
            <div className="absolute -bottom-1 w-3 h-1 bg-black/40 blur-[1px] rounded-full" />
          </div>
        )}

        {isValid && (
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.8, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="absolute -inset-2 border-2 border-white rounded-full pointer-events-none z-20 blur-[1px]"
            style={{ borderColor: colors.light }}
          />
        )}
      </motion.div>
    </motion.div>
  );
});
