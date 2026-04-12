import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Zap } from 'lucide-react';
import { ModalWrapper } from './CommonModals';

interface SocialModalProps {
  isOpen: boolean;
  onClose: () => void;
  handleAddFriend: () => void;
  friendRequestSent: string | null;
}

export const SocialModal: React.FC<SocialModalProps> = ({
  isOpen,
  onClose,
  handleAddFriend,
  friendRequestSent,
}) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose}>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500 to-pink-600" />
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-black uppercase tracking-tighter text-white font-display">Social</h2>
          <p className="text-xs text-zinc-500 font-medium">Connect with your friends</p>
        </div>
        <button onClick={onClose} className="p-2 rounded-full bg-white/5 text-zinc-400 hover:text-white transition-colors">
          <X size={20} />
        </button>
      </div>

      <div className="flex gap-2 p-1 bg-black/20 rounded-2xl">
        <button className="flex-1 py-3 rounded-xl bg-white/10 text-white text-xs font-black uppercase tracking-widest shadow-sm">Friends</button>
        <button className="flex-1 py-3 rounded-xl text-zinc-500 text-xs font-black uppercase tracking-widest hover:text-zinc-300 transition-colors">Recent</button>
        <button className="flex-1 py-3 rounded-xl text-zinc-500 text-xs font-black uppercase tracking-widest hover:text-zinc-300 transition-colors">Requests</button>
      </div>

      <div className="flex flex-col gap-2 max-h-[350px] overflow-y-auto pr-2 scrollbar-hide">
        {[
          { name: 'Rahul K', status: 'online', color: 'bg-emerald-500' },
          { name: 'Priya S', status: 'in-game', color: 'bg-amber-500' },
          { name: 'Amit M', status: 'offline', color: 'bg-zinc-500' },
          { name: 'Sonia V', status: 'online', color: 'bg-emerald-500' },
        ].map((friend, i) => (
          <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center border border-white/10">
                  <User size={24} className="text-zinc-600" />
                </div>
                <div className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-zinc-900 ${friend.color}`} />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">{friend.name}</span>
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{friend.status}</span>
              </div>
            </div>
            <button className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white transition-all">
              <Zap size={16} />
            </button>
          </div>
        ))}
      </div>

      <button 
        onClick={handleAddFriend}
        className="w-full py-4 bg-gradient-to-r from-rose-500 to-pink-600 rounded-2xl text-white font-black uppercase tracking-widest shadow-lg shadow-rose-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
      >
        Add New Friend
      </button>
      {friendRequestSent && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 px-4 py-2 bg-emerald-500 text-white text-[10px] font-black rounded-full shadow-lg whitespace-nowrap">
          {friendRequestSent}
        </div>
      )}
    </ModalWrapper>
  );
};
