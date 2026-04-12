import React from 'react';
import { X, Zap } from 'lucide-react';
import { ModalWrapper } from './CommonModals';

interface StoreModalUIProps {
  isOpen: boolean;
  onClose: () => void;
  purchaseSuccess: string | null;
}

export const StoreModalUI: React.FC<StoreModalUIProps> = ({
  isOpen,
  onClose,
  purchaseSuccess,
}) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose}>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600" />
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-black uppercase tracking-tighter text-white font-display">Store</h2>
          <p className="text-xs text-zinc-500 font-medium">Get more coins and diamonds</p>
        </div>
        <button onClick={onClose} className="p-2 rounded-full bg-white/5 text-zinc-400 hover:text-white transition-colors">
          <X size={20} />
        </button>
      </div>

      <div className="flex gap-2 p-1 bg-black/20 rounded-2xl">
        <button className="flex-1 py-3 rounded-xl bg-white/10 text-white text-xs font-black uppercase tracking-widest shadow-sm">Coins</button>
        <button className="flex-1 py-3 rounded-xl text-zinc-500 text-xs font-black uppercase tracking-widest hover:text-zinc-300 transition-colors">Diamonds</button>
        <button className="flex-1 py-3 rounded-xl text-zinc-500 text-xs font-black uppercase tracking-widest hover:text-zinc-300 transition-colors">Special</button>
      </div>

      <div className="grid grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
        {purchaseSuccess && (
          <div className="col-span-2 p-3 bg-amber-500/20 border border-amber-500/30 rounded-2xl text-center mb-2">
            <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">{purchaseSuccess}</span>
          </div>
        )}
        <div className="col-span-2 flex flex-col items-center justify-center py-12 gap-4">
          <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
            <Zap size={40} className="text-zinc-600 animate-pulse" />
          </div>
          <div className="flex flex-col items-center text-center">
            <h3 className="text-lg font-black text-white uppercase tracking-widest">Coming Soon</h3>
            <p className="text-xs text-zinc-500 max-w-[200px]">The store is currently under maintenance. Stay tuned for new items!</p>
          </div>
        </div>
      </div>
    </ModalWrapper>
  );
};
