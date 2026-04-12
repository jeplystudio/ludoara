import React from 'react';
import { motion } from 'motion/react';
import { X, Trophy, Coins } from 'lucide-react';
import { ModalWrapper } from './CommonModals';

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  leaderboardData: any[];
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  isOpen,
  onClose,
  leaderboardData,
}) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose}>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-orange-600" />
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
            <Trophy size={20} />
          </div>
          <div className="flex flex-col">
            <h2 className="text-xl font-black tracking-tight text-white font-display uppercase">Leaderboard</h2>
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Top players of the week</p>
          </div>
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="p-2 rounded-xl bg-white/5 text-zinc-500 hover:text-white transition-all"
        >
          <X size={20} />
        </motion.button>
      </div>

      <div className="flex flex-col gap-2 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
        {leaderboardData.map((player, i) => (
          <div key={i} className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${player.isMe ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-white/5 border-white/5'}`}>
            <div className="flex items-center gap-4">
              <span className={`text-lg font-black w-8 ${player.rank === 1 ? 'text-amber-500' : player.rank === 2 ? 'text-zinc-400' : player.rank === 3 ? 'text-amber-700' : 'text-zinc-500'}`}>{player.rank}</span>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center border border-white/10 overflow-hidden">
                  <img src={player.photo} alt={player.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white">{player.name}</span>
                  <span className="text-[10px] font-black text-zinc-500 uppercase">Level {Math.floor(player.coins / 1000) + 1}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/20">
              <Coins size={14} className="text-amber-500" />
              <span className="text-xs font-black text-white">{player.coins.toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </ModalWrapper>
  );
};
