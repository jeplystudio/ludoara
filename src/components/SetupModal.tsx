import React from 'react';
import { Target, Users, Zap, Search, Copy, Share2, ArrowRight, X, Check, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COLORS } from '../constants';
import { Language, translations } from '../translations';

interface SetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  selectedMode: string | null;
  selectedAmount: number;
  setSelectedAmount: (amount: number) => void;
  playerCount: number;
  setPlayerCount: (count: number) => void;
  userColor: 'red' | 'blue' | 'yellow' | 'green';
  setUserColor: (color: 'red' | 'blue' | 'yellow' | 'green') => void;
  isSearching: boolean;
  searchingTime: number;
  setupError: string | null;
  handleGlobalArenaMatch: () => void;
  privateClubTab: 'create' | 'join';
  setPrivateClubTab: (tab: 'create' | 'join') => void;
  roomCode: string | null;
  inputRoomCode: string;
  setInputRoomCode: (code: string) => void;
  isCreatingRoom: boolean;
  isJoiningRoom: boolean;
  handleCreateRoom: () => void;
  handleJoinRoom: () => void;
  copySuccess: boolean;
  handleCopyCode: () => void;
  handleShareCode: () => void;
  roomData: any;
  handleStartGame: () => void;
  handleLeaveRoom: () => void;
}

export const SetupModal = ({
  isOpen,
  onClose,
  language,
  selectedMode,
  selectedAmount,
  setSelectedAmount,
  playerCount,
  setPlayerCount,
  userColor,
  setUserColor,
  isSearching,
  searchingTime,
  setupError,
  handleGlobalArenaMatch,
  privateClubTab,
  setPrivateClubTab,
  roomCode,
  inputRoomCode,
  setInputRoomCode,
  isCreatingRoom,
  isJoiningRoom,
  handleCreateRoom,
  handleJoinRoom,
  copySuccess,
  handleCopyCode,
  handleShareCode,
  roomData,
  handleStartGame,
  handleLeaveRoom
}: SetupModalProps) => {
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
                  {selectedMode === "FRIENDS CLUB" ? <Users size={20} /> : (selectedMode === "GLOBAL ARENA" ? <Target size={20} /> : <Zap size={20} />)}
                </div>
                <h2 className="text-xl font-black tracking-tight text-white font-display uppercase">{selectedMode}</h2>
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 text-zinc-500 hover:text-white transition-all"
              >
                <X size={20} />
              </motion.button>
            </div>

            <div className="flex flex-col gap-6 overflow-y-auto max-h-[70vh] pr-2 scrollbar-hide">
              {isSearching ? (
                <div className="flex flex-col items-center gap-8 py-12">
                  <div className="relative w-32 h-32 flex items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 border-4 border-amber-500/20 border-t-amber-500 rounded-full"
                    />
                    <Search className="text-amber-500" size={40} />
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-xl font-black text-white uppercase tracking-tighter font-display">Searching...</span>
                    <span className="text-zinc-500 font-mono text-sm">{searchingTime}s elapsed</span>
                  </div>
                  <button
                    onClick={onClose}
                    className="px-8 py-3 bg-zinc-800 text-zinc-400 rounded-xl font-black uppercase tracking-widest hover:text-white hover:bg-zinc-700 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  {selectedMode === "FRIENDS CLUB" ? (
                    <div className="flex flex-col gap-6">
                      <div className="flex bg-zinc-800 p-1 rounded-xl border border-white/5">
                        <button 
                          onClick={() => setPrivateClubTab('create')}
                          className={`flex-1 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${privateClubTab === 'create' ? 'bg-amber-500 text-black shadow-lg' : 'text-zinc-500 hover:text-white'}`}
                        >
                          Create
                        </button>
                        <button 
                          onClick={() => setPrivateClubTab('join')}
                          className={`flex-1 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${privateClubTab === 'join' ? 'bg-amber-500 text-black shadow-lg' : 'text-zinc-500 hover:text-white'}`}
                        >
                          Join
                        </button>
                      </div>

                      {privateClubTab === 'create' ? (
                        <div className="flex flex-col gap-6">
                          {roomCode ? (
                            <div className="flex flex-col gap-6 items-center">
                              <div className="flex flex-col items-center gap-2">
                                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Room Code</span>
                                <div className="flex items-center gap-2">
                                  <span className="text-4xl font-black text-white tracking-[0.2em] font-mono">{roomCode}</span>
                                  <button onClick={handleCopyCode} className="p-2 bg-white/5 text-zinc-400 rounded-lg hover:text-white">
                                    {copySuccess ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
                                  </button>
                                </div>
                              </div>

                              <div className="w-full flex flex-col gap-3">
                                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest text-center">Players in Room ({roomData?.players?.length || 0}/4)</span>
                                <div className="grid grid-cols-4 gap-2">
                                  {[0, 1, 2, 3].map(i => {
                                    const player = roomData?.players?.[i];
                                    return (
                                      <div key={i} className={`aspect-square rounded-xl border-2 flex items-center justify-center relative overflow-hidden ${player ? 'border-amber-500/50 bg-amber-500/10' : 'border-white/5 bg-zinc-800/50'}`}>
                                        {player ? (
                                          <img src={player.photo} className="w-full h-full object-cover" alt={player.name} />
                                        ) : (
                                          <Users size={20} className="text-zinc-700" />
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>

                              <div className="w-full flex flex-col gap-3">
                                <button
                                  onClick={handleStartGame}
                                  disabled={!roomData || roomData.players.length < 2}
                                  className="w-full py-4 bg-emerald-500 text-black rounded-2xl font-black uppercase tracking-widest hover:bg-emerald-400 transition-all disabled:opacity-50 disabled:grayscale flex items-center justify-center gap-2"
                                >
                                  <Zap size={18} />
                                  Start Match
                                </button>
                                <div className="flex gap-2">
                                  <button
                                    onClick={handleShareCode}
                                    className="flex-1 py-4 bg-zinc-800 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-zinc-700 transition-all flex items-center justify-center gap-2"
                                  >
                                    <Share2 size={18} />
                                    Share
                                  </button>
                                  <button
                                    onClick={handleLeaveRoom}
                                    className="flex-1 py-4 bg-rose-500/10 text-rose-500 rounded-2xl font-black uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all"
                                  >
                                    Close
                                  </button>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <>
                              <div className="flex flex-col gap-3">
                                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Entry Fee</span>
                                <div className="grid grid-cols-3 gap-2">
                                  {[100, 500, 1000].map(amount => (
                                    <button
                                      key={amount}
                                      onClick={() => setSelectedAmount(amount)}
                                      className={`py-3 rounded-xl border font-black transition-all ${selectedAmount === amount ? 'bg-amber-500 border-amber-500 text-black shadow-lg shadow-amber-500/20' : 'bg-zinc-800 border-white/5 text-zinc-500 hover:text-white'}`}
                                    >
                                      {amount}
                                    </button>
                                  ))}
                                </div>
                              </div>
                              <button
                                onClick={handleCreateRoom}
                                disabled={isCreatingRoom}
                                className="w-full py-4 bg-amber-500 text-black rounded-2xl font-black uppercase tracking-widest hover:bg-amber-400 transition-all disabled:opacity-50"
                              >
                                {isCreatingRoom ? "Creating..." : "Create Room"}
                              </button>
                            </>
                          )}
                        </div>
                      ) : (
                        <div className="flex flex-col gap-6">
                          <div className="flex flex-col gap-3">
                            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Enter Room Code</span>
                            <input
                              type="text"
                              placeholder="EX: A1B2C3"
                              value={inputRoomCode}
                              onChange={(e) => setInputRoomCode(e.target.value.toUpperCase())}
                              className="w-full py-4 px-6 bg-zinc-800 border border-white/10 rounded-2xl text-white text-center text-2xl font-mono tracking-widest focus:outline-none focus:border-amber-500"
                              maxLength={6}
                            />
                          </div>
                          <button
                            onClick={handleJoinRoom}
                            disabled={isJoiningRoom || inputRoomCode.length < 6}
                            className="w-full py-4 bg-amber-500 text-black rounded-2xl font-black uppercase tracking-widest hover:bg-amber-400 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                          >
                            {isJoiningRoom ? "Joining..." : "Join Room"}
                            <ArrowRight size={18} />
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-col gap-6">
                      <div className="flex flex-col gap-3">
                        <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest font-display">Select Players</span>
                        <div className="grid grid-cols-2 gap-2">
                          {[2, 4].map(count => (
                            <button
                              key={count}
                              onClick={() => setPlayerCount(count)}
                              className={`py-4 rounded-2xl border font-black transition-all flex items-center justify-center gap-3 ${playerCount === count ? 'bg-amber-500 border-amber-500 text-black shadow-lg shadow-amber-500/20' : 'bg-zinc-800 border-white/5 text-zinc-500 hover:text-white'}`}
                            >
                              <Users size={18} />
                              {count} Players
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col gap-3">
                        <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest font-display">Entry Fee</span>
                        <div className="grid grid-cols-3 gap-2">
                          {[100, 500, 1000, 2500, 5000, 10000].map(amount => (
                            <button
                              key={amount}
                              onClick={() => setSelectedAmount(amount)}
                              className={`py-3 rounded-xl border font-black transition-all ${selectedAmount === amount ? 'bg-amber-500 border-amber-500 text-black shadow-lg shadow-amber-500/20' : 'bg-zinc-800 border-white/5 text-zinc-500 hover:text-white'}`}
                            >
                              {amount}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col gap-3">
                        <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest font-display">Your Color</span>
                        <div className="grid grid-cols-4 gap-2">
                          {Object.entries(COLORS).map(([key, color]) => (
                            <button
                              key={color}
                              onClick={() => setUserColor(color as any)}
                              className={`aspect-square rounded-xl border-2 transition-all flex items-center justify-center ${userColor === color ? `border-${color}-500 bg-${color}-500/20 scale-95` : 'border-white/5 bg-zinc-800/50 hover:bg-zinc-800'}`}
                            >
                              <div className={`w-4 h-4 rounded-full bg-${color}-500 shadow-lg shadow-${color}-500/50`} />
                            </button>
                          ))}
                        </div>
                      </div>

                      {setupError && (
                        <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-500 text-[10px] font-black text-center uppercase tracking-widest">
                          {setupError}
                        </div>
                      )}

                      <button
                        onClick={handleGlobalArenaMatch}
                        className="w-full py-4 bg-amber-500 text-black rounded-2xl font-black uppercase tracking-widest hover:bg-amber-400 transition-all flex items-center justify-center gap-2"
                      >
                        <Zap size={18} />
                        Start Match
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
