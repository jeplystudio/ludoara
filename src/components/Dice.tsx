import React from 'react';
import { motion } from 'motion/react';
import { Dices } from 'lucide-react';

interface DiceProps {
  value: number;
  isRolling: boolean;
  onClick: () => void;
  disabled: boolean;
  color: string;
}

export const Dice: React.FC<DiceProps> = React.memo(({ value, isRolling, onClick, disabled, color }) => {
  const renderDots = (val: number) => {
    const dotPositions: Record<number, number[]> = {
      1: [4],
      2: [0, 8],
      3: [0, 4, 8],
      4: [0, 2, 6, 8],
      5: [0, 2, 4, 6, 8],
      6: [0, 2, 3, 5, 6, 8]
    };

    const activeDots = dotPositions[val] || [];
    
    return Array.from({ length: 9 }).map((_, i) => (
      <div key={i} className="w-1.5 h-1.5 sm:w-2 sm:h-2 flex items-center justify-center">
        {activeDots.includes(i) && (
          <div className="w-full h-full rounded-full bg-black shadow-inner" />
        )}
      </div>
    ));
  };

  return (
    <motion.button
      whileTap={disabled ? {} : { scale: 0.9 }}
      onClick={disabled ? undefined : onClick}
      className={`relative w-14 h-14 sm:w-18 sm:h-18 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-2xl transition-all ${disabled ? 'opacity-50 grayscale' : 'hover:scale-105'}`}
      style={{ 
        backgroundColor: color,
        perspective: '1000px'
      }}
    >
      <motion.div
        animate={isRolling ? { 
          rotateX: [0, 180, 360, 540, 720],
          rotateY: [0, 90, 270, 450, 720],
          rotateZ: [0, 45, 135, 225, 360],
          scale: [1, 1.15, 0.9, 1.1, 1],
          y: [0, -15, 5, -5, 0],
          filter: ['blur(0px)', 'blur(1px)', 'blur(2px)', 'blur(1px)', 'blur(0px)']
        } : { 
          rotateX: 0, 
          rotateY: 0, 
          rotateZ: 0, 
          scale: 1, 
          y: 0,
          filter: 'blur(0px)'
        }}
        transition={isRolling ? { 
          duration: 0.8,
          ease: "easeOut",
          times: [0, 0.2, 0.5, 0.8, 1]
        } : {
          type: "spring",
          stiffness: 300,
          damping: 20
        }}
        className="w-full h-full flex items-center justify-center bg-white/10 rounded-xl sm:rounded-2xl shadow-inner border-2 border-white/30"
      >
        <div className="grid grid-cols-3 gap-1 p-2 sm:p-3">
          {renderDots(value)}
        </div>
      </motion.div>
      
      {/* Glossy overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none rounded-xl sm:rounded-2xl" />
    </motion.button>
  );
});
