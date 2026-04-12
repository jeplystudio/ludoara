import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  User, 
  Globe, 
  Trophy, 
  Gift, 
  Settings, 
  Gem, 
  Coins, 
  Plus,
  Crown,
  Zap,
  HelpCircle,
  Share2
} from 'lucide-react';
import { GameModeButton } from './ui/GameModeButton';
import { Language } from '../translations';

interface HomeScreenUIProps {
  user: any;
  userCoins: number;
  userDiamonds: number;
  userName: string;
  userPhoto: string | null;
  language: Language;
  t: any;
  onSelectMode: (mode: string) => void;
  onShowProfile: () => void;
  onShowSettings: () => void;
  onShowLeaderboard: () => void;
  onShowSpin: () => void;
  onShowDailyCheckin: () => void;
  onShowRefer: () => void;
  onShowStore: () => void;
  onShowEvents: () => void;
  onShowSocial: () => void;
  onLogout: () => void;
}

export const HomeScreenUI: React.FC<HomeScreenUIProps> = ({
  userCoins,
  userDiamonds,
  userName,
  userPhoto,
  t,
  onSelectMode,
  onShowProfile,
  onShowSettings,
  onShowLeaderboard,
  onShowSpin,
  onShowDailyCheckin,
  onShowRefer,
  onShowStore,
  onShowSocial,
}) => {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 text-white relative overflow-hidden">
      {/* Fixed Top Header */}
      <header className="fixed top-0 left-0 w-full z-40 px-4 pt-[calc(var(--safe-area-inset-top)+8px)] pb-4 sm:px-6 flex items-center justify-between bg-zinc-950/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-3 sm:gap-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onShowProfile}
            className="relative group"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl overflow-hidden border-2 border-white/10 group-hover:border-amber-500/50 transition-all duration-300">
              <img 
                src={userPhoto || ''} 
                alt="Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-amber-500 rounded-lg flex items-center justify-center border-2 border-black shadow-lg">
              <Crown size={8} className="text-black sm:w-3 sm:h-3" />
            </div>
          </motion.button>
          
          <div className="flex flex-col">
            <h1 className="text-sm sm:text-base font-black text-white uppercase tracking-tight truncate max-w-[120px] sm:max-w-[150px]">{userName}</h1>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex flex-col gap-1 sm:gap-1.5">
            <button onClick={onShowStore} className="glass px-2 py-1 rounded-lg flex items-center gap-2 border border-white/5">
              <Coins size={12} className="text-amber-500" />
              <span className="text-[10px] font-black">{userCoins.toLocaleString()}</span>
            </button>
            <button onClick={onShowStore} className="glass px-2 py-1 rounded-lg flex items-center gap-2 border border-white/5">
              <Gem size={12} className="text-cyan-400" />
              <span className="text-[10px] font-black">{userDiamonds.toLocaleString()}</span>
            </button>
          </div>
          
          <div className="flex items-center gap-1.5 sm:gap-2">
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={onShowRefer}
              className="p-2 sm:p-2.5 glass rounded-xl border border-white/10"
            >
              <Share2 size={18} className="text-zinc-400" />
            </motion.button>
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={onShowSettings}
              className="p-2 sm:p-2.5 glass rounded-xl border border-white/10"
            >
              <Settings size={18} className="text-zinc-400" />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Main Content with top padding for fixed header */}
      <main className="flex-1 relative z-10 px-4 sm:px-6 pt-[calc(var(--safe-area-inset-top)+70px)] pb-24 sm:pb-32 flex flex-col gap-6 sm:gap-8 overflow-y-auto scrollbar-hide">
        {/* Banner Section */}
        <section className="mt-2 sm:mt-4">
          <div className="relative p-6 sm:p-8 bg-white/10 border border-white/20 rounded-3xl overflow-hidden">
            <div className="relative z-10 flex flex-col gap-3 sm:gap-4">
              <h2 className="text-2xl sm:text-4xl font-black text-white leading-none uppercase tracking-tighter">
                Ludoara <br /> <span className="text-amber-400">Championship</span>
              </h2>
              <p className="text-xs sm:text-sm text-white/70 font-medium max-w-[200px] sm:max-w-xs leading-relaxed">
                Compete with global players and win exclusive rewards and titles.
              </p>
            </div>
          </div>
        </section>

        {/* Game Modes Grid */}
        <section className="grid grid-cols-2 gap-4 sm:gap-6">
          <GameModeButton 
            icon={Globe}
            label={t.globalPlay}
            players="12.4k Online"
            accentColor="text-blue-500"
            isLarge={true}
            onClick={() => onSelectMode('GLOBAL PLAY')}
          />
          <GameModeButton 
            icon={Users}
            label={t.friendsClub}
            players="4.2k Active"
            accentColor="text-emerald-500"
            onClick={() => onSelectMode('FRIENDS CLUB')}
          />
          <GameModeButton 
            icon={User}
            label={t.vsAi}
            players="Practice Mode"
            accentColor="text-amber-500"
            onClick={() => onSelectMode('VS AI')}
          />
          <GameModeButton 
            icon={Users}
            label={t.localPlay}
            players="Offline"
            accentColor="text-rose-500"
            onClick={() => onSelectMode('LOCAL PLAY')}
          />
          <GameModeButton 
            icon={Trophy}
            label="Tournaments"
            players="Coming Soon"
            accentColor="text-purple-500"
            locked={true}
          />
        </section>

        {/* Quick Actions */}
        <section className="grid grid-cols-4 gap-3 sm:gap-4">
          {[
            { icon: Gift, label: 'Daily', onClick: onShowDailyCheckin, color: 'bg-rose-500/10 text-rose-500' },
            { icon: Zap, label: 'Spin', onClick: onShowSpin, color: 'bg-amber-500/10 text-amber-500' },
            { icon: Trophy, label: 'Rank', onClick: onShowLeaderboard, color: 'bg-blue-500/10 text-blue-500' },
            { icon: Share2, label: 'Refer', onClick: onShowRefer, color: 'bg-emerald-500/10 text-emerald-500' }
          ].map((action, idx) => (
            <motion.button
              key={idx}
              whileTap={{ scale: 0.9 }}
              onClick={action.onClick}
              className="flex flex-col items-center gap-2"
            >
              <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center border border-white/5 hover:bg-white/10 transition-all ${action.color}`}>
                <action.icon size={20} className="sm:w-8 sm:h-8" />
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-white/60 uppercase tracking-widest">{action.label}</span>
            </motion.button>
          ))}
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full z-50 px-4 pb-6 sm:px-6 sm:pb-8 pointer-events-none">
        <div className="max-w-md mx-auto glass rounded-3xl p-2 flex items-center justify-around border border-white/10 shadow-2xl pointer-events-auto">
          {[
            { icon: Globe, label: 'Home', active: true, onClick: () => {} },
            { icon: Users, label: 'Social', onClick: onShowSocial },
            { icon: Trophy, label: 'Store', onClick: onShowStore, className: 'opacity-60 grayscale-[0.3]' },
            { icon: HelpCircle, label: 'Help', onClick: () => {} }
          ].map((item, idx) => (
            <motion.button
              key={idx}
              whileTap={{ scale: 0.9 }}
              onClick={item.onClick}
              className={`flex flex-col items-center gap-1 p-2 sm:p-3 rounded-2xl transition-all ${item.active ? 'bg-amber-500 text-black' : 'text-white/60 hover:text-white'} ${(item as any).className || ''}`}
            >
              <item.icon size={20} className="sm:w-6 sm:h-6" />
              <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest">{item.label}</span>
            </motion.button>
          ))}
        </div>
      </nav>
    </div>
  );
};
