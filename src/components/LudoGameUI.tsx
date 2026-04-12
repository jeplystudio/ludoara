import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Trophy, 
  User, 
  Coins, 
  Zap, 
  Crown, 
  MessageCircle, 
  Send, 
  X, 
  Volume2, 
  VolumeX, 
  Mic, 
  MicOff, 
  AlertTriangle 
} from 'lucide-react';

type PlayerColor = 'red' | 'blue' | 'yellow' | 'green';

interface LudoGameUIProps {
  // Props from original component
  mode: string;
  amount: number;
  userCoins: number;
  userColor: PlayerColor;
  playerCount: number;
  displayName: string;
  photoURL?: string | null;
  isSfxEnabled: boolean;
  setIsSfxEnabled: (val: boolean) => void;
  isVsAI: boolean;
  isMultiplayer: boolean;
  t: any;
  onExit: () => void;
  
  // State and Logic from original component
  diceValue: number;
  isRolling: boolean;
  turn: PlayerColor;
  gameState: 'rolling' | 'moving' | 'finished';
  winner: PlayerColor | null;
  gameEndReason: string | null;
  turnTimer: number;
  messages: any[];
  playerMessages: Record<PlayerColor, { text: string, timestamp: number } | null>;
  newMessage: string;
  setNewMessage: (val: string) => void;
  isChatOpen: boolean;
  setIsChatOpen: (val: boolean) => void;
  isMicEnabled: boolean;
  setIsMicEnabled: (val: boolean) => void;
  playerMutes: Record<PlayerColor, boolean>;
  setPlayerMutes: (val: any) => void;
  showExitWarning: boolean;
  setShowExitWarning: (val: boolean) => void;
  isOnline: boolean;
  tokenPositions: Record<PlayerColor, number[]>;
  aiProfiles: Record<PlayerColor, any>;
  
  // Functions
  rollDice: () => void;
  handleBackClick: () => void;
  confirmExit: () => void;
  sendMessage: (e?: React.FormEvent, iconText?: string, costType?: 'coins' | 'diamonds') => void;
  onTokenClick: (color: PlayerColor, index: number) => void;
  
  // UI Helpers
  renderDiceDots: (value: number) => React.ReactNode;
  renderPlayerProfile: (color: PlayerColor) => React.ReactNode;
  renderTokensInBase: (color: PlayerColor) => React.ReactNode;
  renderCell: (col: number, row: number) => React.ReactNode;
  renderFinishedTokens: (color: PlayerColor) => React.ReactNode;
  
  // Constants/Data
  colorMap: any;
  profileSlots: any;
  activePlayers: PlayerColor[];
}

export const LudoGameUI: React.FC<LudoGameUIProps> = React.memo(({
  mode,
  amount,
  userColor,
  playerCount,
  isSfxEnabled,
  setIsSfxEnabled,
  isVsAI,
  isMultiplayer,
  t,
  diceValue,
  isRolling,
  turn,
  gameState,
  winner,
  gameEndReason,
  turnTimer,
  messages,
  playerMessages,
  newMessage,
  setNewMessage,
  isChatOpen,
  setIsChatOpen,
  isMicEnabled,
  setIsMicEnabled,
  playerMutes,
  showExitWarning,
  setShowExitWarning,
  isOnline,
  tokenPositions,
  aiProfiles,
  rollDice,
  handleBackClick,
  confirmExit,
  sendMessage,
  renderPlayerProfile,
  renderTokensInBase,
  renderCell,
  renderFinishedTokens,
  colorMap,
  profileSlots,
  activePlayers,
  chatEndRef
}: any) => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-zinc-950 text-white font-sans overflow-hidden">
      <header className="px-4 pt-[calc(var(--safe-area-inset-top)+4px)] pb-3 flex items-center justify-between border-b border-white/5 bg-black/40 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleBackClick}
            className="p-2 rounded-xl bg-white/5 text-zinc-400 hover:text-white"
          >
            <ArrowLeft size={20} />
          </motion.button>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black text-cyan-500 uppercase tracking-widest leading-none">{mode}</span>
              {!isOnline && (
                <span className="px-1.5 py-0.5 rounded-full bg-rose-500/20 text-rose-500 text-[8px] font-black border border-rose-500/20">
                  OFFLINE
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-1">
              <Coins size={14} className="text-amber-500" />
              <span className="text-sm font-black tracking-tight">Pot: {(amount * playerCount).toLocaleString()}</span>
            </div>
          </div>
        </div>
        
        {winner && (
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="absolute left-1/2 -translate-x-1/2 bg-emerald-500 px-6 py-2 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.4)] z-50 flex flex-col items-center"
          >
            <span className="text-xs font-black uppercase tracking-widest text-white">
              {winner === userColor ? 'You Won!' : (isVsAI && winner ? `${aiProfiles[winner].name} Won!` : `${winner?.toUpperCase()} Won!`)}
            </span>
            {gameEndReason && (
              <span className="text-[8px] font-bold text-white/80 uppercase tracking-tighter mt-0.5 whitespace-nowrap">
                {gameEndReason}
              </span>
            )}
          </motion.div>
        )}

        <div className="flex items-center gap-2 sm:gap-4">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsSfxEnabled(!isSfxEnabled)}
            className={`p-2 rounded-xl transition-all duration-300 ${isSfxEnabled ? 'bg-amber-500/10 text-amber-500' : 'bg-white/5 text-zinc-500'}`}
            title={isSfxEnabled ? "Mute SFX" : "Unmute SFX"}
          >
            {isSfxEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </motion.button>

          {/* Chat button - only for online multiplayer modes */}
          {(mode === 'GLOBAL ARENA' || mode === 'FRIENDS CLUB') && (
            <div className="flex items-center gap-2">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsChatOpen(true)}
                className="p-2 rounded-xl bg-white/5 text-zinc-400 hover:text-white transition-colors relative"
              >
                <MessageCircle size={20} />
                {messages.length > 0 && (
                  <div className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full ring-2 ring-black" />
                )}
              </motion.button>
            </div>
          )}

          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Match ID</span>
            <span className="text-[10px] font-mono text-zinc-400">#LD-{Math.floor(Math.random() * 90000) + 10000}</span>
          </div>
          <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-500'}`} />
            <span className={`text-[10px] font-black uppercase ${isOnline ? 'text-emerald-500' : 'text-zinc-500'}`}>
              {isOnline ? 'Live' : 'Offline'}
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-0.5 sm:p-1 overflow-hidden relative">
        {/* Top Profiles */}
        <div className="w-full max-w-[min(98vw,85vh)] lg:max-w-[min(95vw,90vh)] flex justify-between mb-3 px-1">
          {renderPlayerProfile(profileSlots.tl as PlayerColor)}
          {renderPlayerProfile(profileSlots.tr as PlayerColor)}
        </div>

        <div 
          className="relative aspect-square w-full max-w-[min(98vw,85vh)] lg:max-w-[min(95vw,90vh)] bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.8)] border-4 sm:border-8 border-zinc-900 grid grid-cols-15 grid-rows-15 p-0.5 sm:p-1"
        >
          {/* Top-Left Base */}
          <div 
            className={`col-span-6 row-span-6 rounded-2xl relative z-10 border-4 shadow-lg transition-all duration-500 ${!activePlayers.includes(profileSlots.tl as PlayerColor) ? 'opacity-20 grayscale bg-zinc-800' : turn === profileSlots.tl ? `border-white scale-[1.02] shadow-[0_0_30px_${colorMap[profileSlots.tl as PlayerColor].base}88]` : 'border-white/20'}`}
            style={{ background: activePlayers.includes(profileSlots.tl as PlayerColor) ? `linear-gradient(135deg, ${colorMap[profileSlots.tl as PlayerColor].base}, ${colorMap[profileSlots.tl as PlayerColor].dark})` : '' }}
          >
            <div className="absolute inset-0 flex items-center justify-center opacity-10">
              {isVsAI && activePlayers.includes(profileSlots.tl as PlayerColor) && userColor !== profileSlots.tl ? <Zap size={80} className="text-white" /> : <User size={80} className="text-white" />}
            </div>
            {activePlayers.includes(profileSlots.tl as PlayerColor) && renderTokensInBase(profileSlots.tl as PlayerColor)}
          </div>

          {/* Top Path */}
          <div className="col-span-3 row-span-6 grid grid-cols-3 grid-rows-6 gap-0 bg-zinc-200 p-[0.5px] relative z-20">
            {Array.from({ length: 18 }).map((_, i) => {
              const col = 6 + (i % 3);
              const row = Math.floor(i / 3);
              return renderCell(col, row);
            })}
          </div>

          {/* Top-Right Base */}
          <div 
            className={`col-span-6 row-span-6 rounded-2xl relative z-10 border-4 shadow-lg transition-all duration-500 ${!activePlayers.includes(profileSlots.tr as PlayerColor) ? 'opacity-20 grayscale bg-zinc-800' : turn === profileSlots.tr ? `border-white scale-[1.02] shadow-[0_0_30px_${colorMap[profileSlots.tr as PlayerColor].base}88]` : 'border-white/20'}`}
            style={{ background: activePlayers.includes(profileSlots.tr as PlayerColor) ? `linear-gradient(135deg, ${colorMap[profileSlots.tr as PlayerColor].base}, ${colorMap[profileSlots.tr as PlayerColor].dark})` : '' }}
          >
             <div className="absolute inset-0 flex items-center justify-center opacity-10">
              {isVsAI && activePlayers.includes(profileSlots.tr as PlayerColor) && userColor !== profileSlots.tr ? <Zap size={80} className="text-white" /> : <User size={80} className="text-white" />}
            </div>
            {activePlayers.includes(profileSlots.tr as PlayerColor) && renderTokensInBase(profileSlots.tr as PlayerColor)}
          </div>
          
          {/* Left Path */}
          <div className="col-span-6 row-span-3 grid grid-cols-6 grid-rows-3 gap-0 bg-zinc-200 p-[0.5px] relative z-20">
             {Array.from({ length: 18 }).map((_, i) => {
              const col = i % 6;
              const row = 6 + Math.floor(i / 6);
              return renderCell(col, row);
            })}
          </div>

          {/* Center Home */}
          <div className="col-span-3 row-span-3 bg-white flex items-center justify-center relative z-10 border-2 border-zinc-300">
            <div className="absolute inset-0" style={{ background: activePlayers.includes(profileSlots.tl as PlayerColor) ? `linear-gradient(to right, ${colorMap[profileSlots.tl as PlayerColor].base}, ${colorMap[profileSlots.tl as PlayerColor].dark})` : '#f4f4f5', clipPath: 'polygon(0 0, 50% 50%, 0 100%)' }} />
            <div className="absolute inset-0" style={{ background: activePlayers.includes(profileSlots.tr as PlayerColor) ? `linear-gradient(to bottom, ${colorMap[profileSlots.tr as PlayerColor].base}, ${colorMap[profileSlots.tr as PlayerColor].dark})` : '#f4f4f5', clipPath: 'polygon(0 0, 50% 50%, 100% 0)' }} />
            <div className="absolute inset-0" style={{ background: activePlayers.includes(profileSlots.br as PlayerColor) ? `linear-gradient(to left, ${colorMap[profileSlots.br as PlayerColor].base}, ${colorMap[profileSlots.br as PlayerColor].dark})` : '#f4f4f5', clipPath: 'polygon(100% 0, 50% 50%, 100% 100%)' }} />
            <div className="absolute inset-0" style={{ background: activePlayers.includes(profileSlots.bl as PlayerColor) ? `linear-gradient(to top, ${colorMap[profileSlots.bl as PlayerColor].base}, ${colorMap[profileSlots.bl as PlayerColor].dark})` : '#f4f4f5', clipPath: 'polygon(0 100%, 50% 50%, 100% 100%)' }} />
            
            <div className="z-10 bg-white/30 backdrop-blur-md rounded-full p-2 border border-white/40 shadow-xl">
              <Crown size={20} className="text-white drop-shadow-md" />
            </div>
            
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-40">
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2">{renderFinishedTokens(profileSlots.bl as PlayerColor)}</div>
              <div className="absolute top-1 left-1/2 -translate-x-1/2">{renderFinishedTokens(profileSlots.tr as PlayerColor)}</div>
              <div className="absolute left-1 top-1/2 -translate-y-1/2">{renderFinishedTokens(profileSlots.tl as PlayerColor)}</div>
              <div className="absolute right-1 top-1/2 -translate-y-1/2">{renderFinishedTokens(profileSlots.br as PlayerColor)}</div>
            </div>
          </div>

          {/* Right Path */}
          <div className="col-span-6 row-span-3 grid grid-cols-6 grid-rows-3 gap-0 bg-zinc-200 p-[0.5px] relative z-20">
             {Array.from({ length: 18 }).map((_, i) => {
              const col = 9 + (i % 6);
              const row = 6 + Math.floor(i / 6);
              return renderCell(col, row);
            })}
          </div>

          {/* Bottom-Left Base */}
          <div 
            className={`col-span-6 row-span-6 rounded-2xl relative z-10 border-4 shadow-lg transition-all duration-500 ${!activePlayers.includes(profileSlots.bl as PlayerColor) ? 'opacity-20 grayscale bg-zinc-800' : turn === profileSlots.bl ? `border-white scale-[1.02] shadow-[0_0_30px_${colorMap[profileSlots.bl as PlayerColor].base}88]` : 'border-white/20'}`}
            style={{ background: activePlayers.includes(profileSlots.bl as PlayerColor) ? `linear-gradient(135deg, ${colorMap[profileSlots.bl as PlayerColor].base}, ${colorMap[profileSlots.bl as PlayerColor].dark})` : '' }}
          >
             <div className="absolute inset-0 flex items-center justify-center opacity-10">
              {isVsAI && activePlayers.includes(profileSlots.bl as PlayerColor) && userColor !== profileSlots.bl ? <Zap size={80} className="text-white" /> : <User size={80} className="text-white" />}
            </div>
            {activePlayers.includes(profileSlots.bl as PlayerColor) && renderTokensInBase(profileSlots.bl as PlayerColor)}
          </div>

          {/* Bottom Path */}
          <div className="col-span-3 row-span-6 grid grid-cols-3 grid-rows-6 gap-0 bg-zinc-200 p-[0.5px] relative z-20">
            {Array.from({ length: 18 }).map((_, i) => {
              const col = 6 + (i % 3);
              const row = 9 + Math.floor(i / 3);
              return renderCell(col, row);
            })}
          </div>

          {/* Bottom-Right Base */}
          <div 
            className={`col-span-6 row-span-6 rounded-2xl relative z-10 border-4 shadow-lg transition-all duration-500 ${!activePlayers.includes(profileSlots.br as PlayerColor) ? 'opacity-20 grayscale bg-zinc-800' : turn === profileSlots.br ? `border-white scale-[1.02] shadow-[0_0_30px_${colorMap[profileSlots.br as PlayerColor].base}88]` : 'border-white/20'}`}
            style={{ background: activePlayers.includes(profileSlots.br as PlayerColor) ? `linear-gradient(135deg, ${colorMap[profileSlots.br as PlayerColor].base}, ${colorMap[profileSlots.br as PlayerColor].dark})` : '' }}
          >
             <div className="absolute inset-0 flex items-center justify-center opacity-10">
              {isVsAI && activePlayers.includes(profileSlots.br as PlayerColor) && userColor !== profileSlots.br ? <Zap size={80} className="text-white" /> : <User size={80} className="text-white" />}
            </div>
            {activePlayers.includes(profileSlots.br as PlayerColor) && renderTokensInBase(profileSlots.br as PlayerColor)}
          </div>
        </div>

        {/* Bottom Profiles */}
        <div className="w-full max-w-[min(98vw,85vh)] lg:max-w-[min(95vw,90vh)] flex justify-between mt-3 px-1">
          {renderPlayerProfile(profileSlots.bl as PlayerColor)}
          {renderPlayerProfile(profileSlots.br as PlayerColor)}
        </div>
      </main>

      <footer className="px-4 py-2 bg-black/80 border-t border-white/10 backdrop-blur-xl mt-auto">
        <div className="max-w-5xl mx-auto flex items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full bg-${turn === 'yellow' ? 'amber' : turn}-500 animate-pulse`} />
            <span className="text-[10px] font-black uppercase tracking-widest text-white/60">
              {turn.toUpperCase()}'S TURN
            </span>
          </div>
        </div>
      </footer>

      {/* Floating Chat Toggle - only for online multiplayer modes */}
      {(mode === 'GLOBAL ARENA' || mode === 'FRIENDS CLUB') && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-24 right-4 w-12 h-12 bg-zinc-900/90 backdrop-blur-md border-2 border-white/20 rounded-full flex items-center justify-center shadow-2xl z-40 hover:scale-110 active:scale-95 transition-transform"
        >
          <MessageCircle size={20} className="text-white" />
          {messages.length > 0 && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[9px] font-bold flex items-center justify-center border-2 border-zinc-900">
              {messages.length}
            </div>
          )}
        </button>
      )}

      {/* Chat Panel - Pop Style & Transparent */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-[calc(10rem+env(safe-area-inset-bottom,0px))] right-[calc(1.5rem+env(safe-area-inset-right,0px))] w-[calc(100vw-3rem)] sm:w-80 h-[400px] bg-zinc-900/60 backdrop-blur-xl border border-white/20 z-50 flex flex-col shadow-2xl rounded-3xl overflow-hidden md:bottom-[calc(7rem+env(safe-area-inset-bottom,0px))] md:right-[calc(2.5rem+env(safe-area-inset-right,0px))]"
          >
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-2">
                <MessageCircle size={18} className="text-cyan-400" />
                <h3 className="font-bold text-sm uppercase tracking-wider">{t.chat}</h3>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
                <X size={20} className="text-zinc-400" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-2 opacity-50">
                  <MessageCircle size={32} className="text-zinc-700" />
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest">{t.noMessages}</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <motion.div 
                    key={msg.id} 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={`flex flex-col ${msg.senderColor === userColor ? 'items-end' : 'items-start'}`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold text-zinc-500">{msg.senderName}</span>
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colorMap[msg.senderColor as PlayerColor]?.base || '#fff' }} />
                    </div>
                    <div className={`px-3 py-2 rounded-2xl text-sm max-w-[85%] ${msg.senderColor === userColor ? 'bg-cyan-600/80 text-white rounded-tr-none' : 'bg-white/10 text-zinc-200 rounded-tl-none'}`}>
                      {msg.text}
                    </div>
                  </motion.div>
                ))
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="p-4 border-t border-white/10 bg-zinc-900/50">
              <div className="flex flex-wrap gap-2 mb-4">
                {['🔥', '😎', '😂', '👏', '🤝', '🎲'].map((icon) => (
                  <motion.button
                    key={icon}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => sendMessage(undefined, icon, 'coins')}
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xl hover:bg-white/10 transition-colors relative group"
                  >
                    {icon}
                    <div className="absolute -top-2 -right-2 bg-amber-500 text-[8px] font-black text-black px-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      10
                    </div>
                  </motion.button>
                ))}
                {['💎', '👑'].map((icon) => (
                  <motion.button
                    key={icon}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => sendMessage(undefined, icon, 'diamonds')}
                    className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-xl hover:bg-cyan-500/20 transition-colors relative group"
                  >
                    {icon}
                    <div className="absolute -top-2 -right-2 bg-cyan-500 text-[8px] font-black text-white px-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      5
                    </div>
                  </motion.button>
                ))}
              </div>
              <form onSubmit={(e) => sendMessage(e)} className="relative">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder={t.typeMessage}
                  className="w-full bg-zinc-800 border border-white/10 rounded-full py-2 pl-4 pr-10 text-sm focus:outline-none focus:border-cyan-500/50 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="absolute right-1 top-1 w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center hover:bg-cyan-400 transition-colors disabled:opacity-50 disabled:hover:bg-cyan-500"
                >
                  <Send size={14} className="text-white" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Exit Warning Modal */}
      <AnimatePresence>
        {showExitWarning && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-zinc-900 border border-white/10 p-8 rounded-3xl max-w-sm w-full shadow-2xl text-center"
            >
              <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertTriangle size={40} className="text-red-500" />
              </div>
              <h3 className="text-2xl font-black text-white mb-3 uppercase tracking-tight font-display">
                {mode === 'GLOBAL ARENA' || mode === 'FRIENDS CLUB' ? 'Abandon Match?' : 'Exit Game?'}
              </h3>
              <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
                {mode === 'GLOBAL ARENA' || mode === 'FRIENDS CLUB'
                  ? (
                    <>
                      If you leave now, you will <span className="text-red-500 font-bold uppercase">LOSE YOUR ENTRY FEE</span> of <span className="text-amber-500 font-black">{amount.toLocaleString()} coins</span>. This action cannot be undone.
                    </>
                  )
                  : 'Are you sure you want to exit the current game? Your progress will not be saved.'
                }
              </p>
              <div className="flex flex-col gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={confirmExit}
                  className="w-full py-4 rounded-2xl bg-red-500 text-white font-black uppercase tracking-widest text-sm shadow-lg shadow-red-500/20"
                >
                  Yes, Abandon Match
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowExitWarning(false)}
                  className="w-full py-4 rounded-2xl bg-white/5 text-zinc-400 font-black uppercase tracking-widest text-sm hover:bg-white/10 transition-colors"
                >
                  No, Keep Playing
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
});

export const Token = React.memo(({ color, tokenIdx, size, isValid, tokenStyle, onTokenClick, colorMap, pos, isReturning }: any) => {
  const colors = colorMap[color as PlayerColor];
  const pinSize = size === 'small' ? 'w-[16px] h-[21.5px] sm:w-[19px] sm:h-[26px]' : 'w-[28px] h-[36px] sm:w-[32px] sm:h-[42px]';

  return (
    <motion.div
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
        // Jump effect on each step, disabled during return
        animate={isValid ? { 
          y: [0, -8, 0],
          scale: [1, 1.05, 1],
          filter: [`drop-shadow(0 0 0px ${colors.base})`, `drop-shadow(0 0 8px ${colors.base})`, `drop-shadow(0 0 0px ${colors.base})`]
        } : { 
          // Use pos as a key to trigger jump animation on every step, but skip if returning
          y: (pos >= 0 && !isReturning) ? [0, -12, 0] : 0,
          scale: (pos >= 0 && !isReturning) ? [1, 1.15, 1] : 1,
          filter: `drop-shadow(0 0 0px ${colors.base})`
        }}
        transition={isValid ? { 
          repeat: Infinity, 
          duration: 1.5, 
          ease: "easeInOut" 
        } : {
          duration: 0.2,
          ease: "easeOut"
        }}
        key={pos} // This triggers the animation when pos changes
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
            <div className="w-full h-full rounded-lg border-2 border-white shadow-lg overflow-hidden bg-zinc-900 flex items-center justify-center">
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
