import React from 'react';
import { RotateCw, Coins, Zap, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, translations } from '../translations';

interface DailySpinModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  isSpinning: boolean;
  spinRotation: number;
  handleSpin: () => void;
  dailySpinCount: number;
  spinResult: number | null;
}

export const DailySpinModal = ({
  isOpen,
  onClose,
  language,
  isSpinning,
  spinRotation,
  handleSpin,
  dailySpinCount,
  spinResult
}: DailySpinModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-zinc-900 rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl border border-white/10 overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-orange-600" />
            
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
                  <RotateCw size={20} />
                </div>
                <h2 className="text-xl font-black tracking-tight text-white font-display uppercase">{translations[language].luckySpin}</h2>
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 text-zinc-500 hover:text-white transition-all"
              >
                <X size={20} />
              </motion.button>
            </div>

            <div className="w-full flex flex-col items-center gap-8 py-4">
              <div className="relative w-64 h-64 flex items-center justify-center">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 w-8 h-8 bg-amber-500 rounded-full border-4 border-zinc-900 shadow-lg flex items-center justify-center">
                  <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[10px] border-t-white" />
                </div>
                
                <motion.div
                  animate={{ rotate: spinRotation }}
                  transition={{ duration: 4, ease: [0.15, 0, 0.15, 1] }}
                  className="w-full h-full rounded-full border-8 border-zinc-800 relative overflow-hidden shadow-2xl shadow-amber-500/10"
                >
                  {[100, 200, 500, 0, 750, 1000].map((reward, i) => (
                    <div
                      key={i}
                      className={`absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-full origin-bottom flex flex-col items-center pt-2 z-10 ${i % 2 === 0 ? 'bg-zinc-800' : 'bg-zinc-700'}`}
                      style={{ transform: `translateX(-50%) rotate(${i * 60}deg)` }}
                    >
                      <div className="flex flex-col items-center gap-0.5 bg-black/40 px-2 py-1 rounded-lg border border-white/5 shadow-md">
                        <span className="text-sm font-black text-white drop-shadow-lg">{reward}</span>
                        <Coins size={12} className="text-amber-500 drop-shadow-lg" />
                      </div>
                    </div>
                  ))}
                </motion.div>
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-zinc-900 rounded-full border-4 border-amber-500 shadow-lg z-10 flex items-center justify-center">
                    <Zap className="text-amber-500" size={20} />
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-2">
                <span className="text-xs font-black text-zinc-500 uppercase tracking-widest">{translations[language].spinsRemaining}: {3 - dailySpinCount}/3</span>
                {spinResult !== null && !isSpinning && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-500 font-black uppercase tracking-widest text-sm"
                  >
                    You Won {spinResult} Coins!
                  </motion.div>
                )}
              </div>

              <button
                onClick={handleSpin}
                disabled={isSpinning || dailySpinCount >= 3}
                className="w-full py-4 bg-amber-500 text-black rounded-2xl font-black uppercase tracking-widest hover:bg-amber-400 transition-all disabled:opacity-50 disabled:grayscale flex items-center justify-center gap-2"
              >
                {isSpinning ? "Spinning..." : "Spin Now"}
                <RotateCw size={18} />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
