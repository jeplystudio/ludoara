import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Users, 
  Coins, 
  Check, 
  Crown,
  Palette,
  Dices
} from 'lucide-react';

interface LobbyScreenUIProps {
  mode: string;
  selectedAmount: number;
  playerCount: number;
  userColor: 'red' | 'blue' | 'yellow' | 'green';
  tokenStyle: 'classic' | 'anime1' | 'anime2';
  userCoins: number;
  onBack: () => void;
  onStart: () => void;
  onSetAmount: (amount: number) => void;
  onSetPlayerCount: (count: number) => void;
  onSetUserColor: (color: 'red' | 'blue' | 'yellow' | 'green') => void;
  onSetTokenStyle: (style: 'classic' | 'anime1' | 'anime2') => void;
  amounts: number[];
  colors: ('red' | 'blue' | 'yellow' | 'green')[];
  styles: ('classic' | 'anime1' | 'anime2')[];
}

export const LobbyScreenUI: React.FC<LobbyScreenUIProps> = ({
  mode,
  selectedAmount,
  playerCount,
  userColor,
  tokenStyle,
  userCoins,
  onBack,
  onStart,
  onSetAmount,
  onSetPlayerCount,
  onSetUserColor,
  onSetTokenStyle,
  amounts,
  colors,
  styles
}) => {
  return (
    <div className="min-h-screen bg-mesh text-white relative overflow-hidden flex flex-col pt-safe pb-safe pl-safe pr-safe">
      {/* Header */}
      <header className="relative z-10 p-4 sm:p-6 flex items-center justify-between">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="w-10 h-10 sm:w-12 sm:h-12 glass rounded-2xl flex items-center justify-center border border-white/20 hover:bg-white/20 transition-all"
        >
          <ArrowLeft size={20} className="text-white sm:w-6 sm:h-6" />
        </motion.button>
        
        <div className="flex flex-col items-center">
          <span className="text-[10px] sm:text-xs font-black text-white/60 uppercase tracking-[0.2em] mb-0.5">Game Setup</span>
          <h1 className="text-sm sm:text-base font-black text-white uppercase tracking-tight">{mode}</h1>
        </div>

        <div className="w-10 h-10 sm:w-12 sm:h-12" />
      </header>

      {/* Main Content */}
      <main className="flex-1 relative z-10 px-4 sm:px-6 pb-24 sm:pb-32 flex flex-col gap-6 sm:gap-8 overflow-y-auto scrollbar-hide">
        {/* Amount Selection */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs sm:text-sm font-black text-white/60 uppercase tracking-widest">Select Entry Fee</h3>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20">
              <Coins size={12} className="text-amber-400" />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">Balance: {userCoins.toLocaleString()}</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {amounts.map((amt) => (
              <motion.button
                key={amt}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSetAmount(amt)}
                className={`relative p-4 sm:p-6 rounded-2xl border transition-all flex flex-col items-center gap-2 ${selectedAmount === amt ? 'bg-amber-500 border-amber-500 text-black shadow-xl shadow-amber-500/20' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'}`}
              >
                <Coins size={16} className={selectedAmount === amt ? 'text-black' : 'text-amber-400'} />
                <span className="text-xs sm:text-sm font-black uppercase tracking-widest">{amt}</span>
                {selectedAmount === amt && (
                  <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <Check size={12} className="text-amber-500" />
                  </div>
                )}
              </motion.button>
            ))}
          </div>
        </section>

        {/* Player Count */}
        <section className="flex flex-col gap-4">
          <h3 className="text-xs sm:text-sm font-black text-white/60 uppercase tracking-widest">Player Count</h3>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {[2, 3, 4].map((count) => (
              <motion.button
                key={count}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSetPlayerCount(count)}
                className={`p-4 sm:p-6 rounded-2xl border transition-all flex flex-col items-center gap-2 ${playerCount === count ? 'bg-amber-500 border-amber-500 text-black shadow-xl shadow-amber-500/20' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'}`}
              >
                <Users size={16} className={playerCount === count ? 'text-black' : 'text-white/60'} />
                <span className="text-xs sm:text-sm font-black uppercase tracking-widest">{count} Players</span>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Color Selection */}
        <section className="flex flex-col gap-4">
          <h3 className="text-xs sm:text-sm font-black text-white/60 uppercase tracking-widest">Choose Your Color</h3>
          <div className="grid grid-cols-4 gap-3 sm:gap-4">
            {colors.map((color) => (
              <motion.button
                key={color}
                whileTap={{ scale: 0.9 }}
                onClick={() => onSetUserColor(color)}
                className={`aspect-square rounded-2xl border-4 transition-all flex items-center justify-center ${userColor === color ? 'border-white scale-110 shadow-2xl' : 'border-transparent opacity-60 hover:opacity-100'}`}
                style={{ backgroundColor: color === 'red' ? '#ef4444' : color === 'blue' ? '#3b82f6' : color === 'yellow' ? '#eab308' : '#22c55e' }}
              >
                {userColor === color && <Crown size={20} className="text-white" />}
              </motion.button>
            ))}
          </div>
        </section>

        {/* Token Style */}
        <section className="flex flex-col gap-4">
          <h3 className="text-xs sm:text-sm font-black text-white/60 uppercase tracking-widest">Token Style</h3>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {styles.map((style) => (
              <motion.button
                key={style}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSetTokenStyle(style)}
                className={`p-4 sm:p-6 rounded-2xl border transition-all flex flex-col items-center gap-3 ${tokenStyle === style ? 'bg-amber-500 border-amber-500 text-black shadow-xl shadow-amber-500/20' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'}`}
              >
                <Palette size={16} className={tokenStyle === style ? 'text-black' : 'text-white/60'} />
                <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest">{style}</span>
              </motion.button>
            ))}
          </div>
        </section>
      </main>

      {/* Start Button */}
      <div className="fixed bottom-0 left-0 w-full z-50 px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] sm:px-6 sm:pb-[calc(2rem+env(safe-area-inset-bottom,0px))]">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={onStart}
          disabled={userCoins < selectedAmount}
          className={`w-full max-w-md mx-auto py-4 sm:py-5 rounded-2xl font-display font-black uppercase tracking-[0.2em] text-sm sm:text-base flex items-center justify-center gap-3 shadow-2xl transition-all ${userCoins < selectedAmount ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' : 'bg-amber-500 text-black hover:bg-amber-400 shadow-amber-500/20'}`}
        >
          <Dices size={20} />
          {userCoins < selectedAmount ? 'Insufficient Coins' : 'Start Game'}
        </motion.button>
      </div>
    </div>
  );
};
