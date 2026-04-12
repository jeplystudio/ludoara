import React from 'react';
import { motion } from 'motion/react';
import { RotateCw, Coins } from 'lucide-react';
import { ModalWrapper } from './CommonModals';

interface SpinModalProps {
  isOpen: boolean;
  onClose: () => void;
  isSpinning: boolean;
  spinRotation: number;
  dailySpinCount: number;
  DAILY_SPIN_LIMIT: number;
  rewards: number[];
  spinResult: number | null;
  handleSpin: () => void;
}

export const SpinModal: React.FC<SpinModalProps> = ({
  isOpen,
  onClose,
  isSpinning,
  spinRotation,
  dailySpinCount,
  DAILY_SPIN_LIMIT,
  rewards,
  spinResult,
  handleSpin,
}) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose}>
      <div className="flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-1">
          <h2 className="text-2xl font-black tracking-tight text-white font-display uppercase">Lucky Spin</h2>
          <p className="text-sm font-medium text-zinc-500">Spin the wheel to win free coins!</p>
        </div>

        <div className="flex items-center justify-center gap-2">
          <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
            {DAILY_SPIN_LIMIT - dailySpinCount} Spins Left Today
          </span>
        </div>

        <div className="relative w-48 h-48 sm:w-64 sm:h-64 flex-shrink-0 flex items-center justify-center aspect-square">
          <motion.div
            animate={{ rotate: spinRotation }}
            transition={{ duration: 4, ease: "circOut" }}
            className="w-full h-full rounded-full border-8 border-zinc-800 relative overflow-hidden shadow-2xl will-change-transform"
            style={{ 
              background: 'conic-gradient(from 0deg, #f59e0b 0deg 60deg, #d97706 60deg 120deg, #f59e0b 120deg 180deg, #d97706 180deg 240deg, #f59e0b 240deg 300deg, #d97706 300deg 360deg)',
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'hidden'
            }}
          >
            {rewards.map((val, i) => (
              <div
                key={i}
                className="absolute inset-0 w-full h-full flex flex-col items-center pt-2 sm:pt-4 z-10"
                style={{ transform: `rotate(${i * 60 + 30}deg)` }}
              >
                <div className="flex flex-col items-center gap-0.5">
                  <span className="text-white font-black text-[14px] sm:text-[18px] drop-shadow-lg whitespace-nowrap uppercase tracking-tighter">
                    {val === 0 ? '0' : val}
                  </span>
                  {val > 0 ? (
                    <Coins size={14} className="text-amber-400 drop-shadow-lg" />
                  ) : (
                    <span className="text-[10px] font-bold text-zinc-300 uppercase">Sad</span>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
          {/* Arrow / Pin */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 w-6 h-10 bg-white rounded-b-full shadow-xl z-30 flex items-center justify-center border-2 border-zinc-800">
             <div className="w-1.5 h-6 bg-zinc-200 rounded-full" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-12 h-12 bg-zinc-900 rounded-full border-4 border-amber-500 shadow-xl z-20 flex items-center justify-center">
              <RotateCw className={`text-amber-500 ${isSpinning ? 'animate-spin' : ''}`} size={24} />
            </div>
          </div>
        </div>

        {spinResult !== null && !isSpinning && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-2"
          >
            {spinResult > 0 ? (
              <>
                <span className="text-amber-500 font-black text-xl">CONGRATULATIONS!</span>
                <div className="flex items-center gap-2 bg-amber-500/10 px-4 py-2 rounded-full border border-amber-500/20">
                  <Coins className="text-amber-500" size={20} />
                  <span className="text-white font-black">+{spinResult} Coins</span>
                </div>
              </>
            ) : (
              <>
                <span className="text-zinc-500 font-black text-xl">OH NO!</span>
                <div className="flex items-center gap-2 bg-zinc-500/10 px-4 py-2 rounded-full border border-zinc-500/20">
                  <span className="text-zinc-400 font-black">Better Luck Next Time!</span>
                </div>
              </>
            )}
          </motion.div>
        )}

        <button
          disabled={isSpinning || dailySpinCount >= DAILY_SPIN_LIMIT}
          onClick={handleSpin}
          className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl text-white font-black uppercase tracking-widest shadow-lg shadow-amber-500/20 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          {isSpinning ? 'Spinning...' : dailySpinCount >= DAILY_SPIN_LIMIT ? 'Limit Reached' : 'Spin Now'}
        </button>
      </div>
    </ModalWrapper>
  );
};
