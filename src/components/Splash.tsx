import React from 'react';
import { Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SplashProps {
  show: boolean;
}

export const Splash = ({ show }: SplashProps) => (
  <AnimatePresence>
    {show && (
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center gap-8"
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative"
        >
          <div className="w-32 h-32 bg-amber-500 rounded-[2.5rem] flex items-center justify-center shadow-[0_0_100px_rgba(245,158,11,0.2)]">
            <Zap size={64} className="text-black fill-black" />
          </div>
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-xl"
          >
            <span className="text-2xl font-black text-black italic">A</span>
          </motion.div>
        </motion.div>

        <div className="flex flex-col items-center gap-2">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="text-5xl font-black text-white uppercase tracking-tighter italic font-display"
          >
            LudoAra <span className="text-amber-500">Pro</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="text-[10px] font-black text-white uppercase tracking-[0.5em] ml-2"
          >
            Unlimited Game Experience
          </motion.p>
        </div>

        <div className="absolute bottom-[calc(3rem+env(safe-area-inset-bottom,0px))] flex flex-col items-center gap-4">
          <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="w-full h-full bg-gradient-to-r from-amber-500 to-orange-600"
            />
          </div>
          <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">Powered by Ara Games Studio</span>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);
