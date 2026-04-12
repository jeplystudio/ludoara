import React from 'react';
import { motion } from 'motion/react';
import { 
  Settings, X, Music, Volume2, Dices, Zap, ArrowRight, Trophy, 
  Vibrate, Globe, ChevronRight, Gift, HelpCircle, Shield, FileText, 
  Info, Youtube, Send, Instagram, LogOut, LogIn 
} from 'lucide-react';
import { translations, Language } from '../translations';
import { ModalWrapper } from './CommonModals';

interface SettingsModalUIProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  isMusicEnabled: boolean;
  setIsMusicEnabled: (v: boolean) => void;
  isSfxEnabled: boolean;
  setIsSfxEnabled: (v: boolean) => void;
  isDiceRollEnabled: boolean;
  setIsDiceRollEnabled: (v: boolean) => void;
  diceRollVolume: number;
  setDiceRollVolume: (v: number) => void;
  isKillSoundEnabled: boolean;
  setIsKillSoundEnabled: (v: boolean) => void;
  killSoundVolume: number;
  setKillSoundVolume: (v: number) => void;
  isTokenMoveEnabled: boolean;
  setIsTokenMoveEnabled: (v: boolean) => void;
  tokenMoveVolume: number;
  setTokenMoveVolume: (v: number) => void;
  isWinSoundEnabled: boolean;
  setIsWinSoundEnabled: (v: boolean) => void;
  winSoundVolume: number;
  setWinSoundVolume: (v: number) => void;
  isVibrationEnabled: boolean;
  setIsVibrationEnabled: (v: boolean) => void;
  gameSpeed: 'normal' | 'fast';
  setGameSpeed: (v: 'normal' | 'fast') => void;
  user: any;
  setShowLanguageModal: (v: boolean) => void;
  setShowReferModal: (v: boolean) => void;
  setShowHelpModal: (v: boolean) => void;
  setShowPrivacyModal: (v: boolean) => void;
  setShowTermsModal: (v: boolean) => void;
  setShowAboutModal: (v: boolean) => void;
  setShowLogoutConfirm: (v: boolean) => void;
  setShowLoginModal: (v: boolean) => void;
}

export const SettingsModalUI: React.FC<SettingsModalUIProps> = ({
  isOpen,
  onClose,
  language,
  isMusicEnabled,
  setIsMusicEnabled,
  isSfxEnabled,
  setIsSfxEnabled,
  isDiceRollEnabled,
  setIsDiceRollEnabled,
  diceRollVolume,
  setDiceRollVolume,
  isKillSoundEnabled,
  setIsKillSoundEnabled,
  killSoundVolume,
  setKillSoundVolume,
  isTokenMoveEnabled,
  setIsTokenMoveEnabled,
  tokenMoveVolume,
  setTokenMoveVolume,
  isWinSoundEnabled,
  setIsWinSoundEnabled,
  winSoundVolume,
  setWinSoundVolume,
  isVibrationEnabled,
  setIsVibrationEnabled,
  gameSpeed,
  setGameSpeed,
  user,
  setShowLanguageModal,
  setShowReferModal,
  setShowHelpModal,
  setShowPrivacyModal,
  setShowTermsModal,
  setShowAboutModal,
  setShowLogoutConfirm,
  setShowLoginModal,
}) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose}>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-orange-600" />
      
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
            <Settings size={20} />
          </div>
          <h2 className="text-xl font-black tracking-tight text-white font-display">Settings</h2>
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="p-2 rounded-xl bg-white/5 text-zinc-500 hover:text-white transition-all"
        >
          <X size={20} />
        </motion.button>
      </div>

      <div className="flex flex-col gap-6 overflow-y-auto max-h-[60vh] pr-2 scrollbar-hide">
        {/* Audio Settings */}
        <div className="flex flex-col gap-3">
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest font-display">{translations[language].audioHaptics}</span>
          <div className="grid grid-cols-1 gap-2">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
              <div className="flex items-center gap-3">
                <Music size={18} className="text-amber-500" />
                <span className="text-sm font-bold text-white">{translations[language].music}</span>
              </div>
              <button 
                onClick={() => setIsMusicEnabled(!isMusicEnabled)}
                className={`w-12 h-6 rounded-full transition-all relative ${isMusicEnabled ? 'bg-amber-500' : 'bg-zinc-700'}`}
              >
                <motion.div 
                  animate={{ x: isMusicEnabled ? 26 : 4 }}
                  className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
                />
              </button>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
              <div className="flex items-center gap-3">
                <Volume2 size={18} className="text-amber-500" />
                <span className="text-sm font-bold text-white">{translations[language].soundEffects}</span>
              </div>
              <button 
                onClick={() => setIsSfxEnabled(!isSfxEnabled)}
                className={`w-12 h-6 rounded-full transition-all relative ${isSfxEnabled ? 'bg-amber-500' : 'bg-zinc-700'}`}
              >
                <motion.div 
                  animate={{ x: isSfxEnabled ? 26 : 4 }}
                  className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
                />
              </button>
            </div>

            {/* Dice Roll Specific Settings */}
            <div className="flex flex-col gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Dices size={18} className="text-amber-500" />
                  <span className="text-sm font-bold text-white">{translations[language].diceRollSound}</span>
                </div>
                <button 
                  onClick={() => setIsDiceRollEnabled(!isDiceRollEnabled)}
                  className={`w-12 h-6 rounded-full transition-all relative ${isDiceRollEnabled ? 'bg-amber-500' : 'bg-zinc-700'}`}
                >
                  <motion.div 
                    animate={{ x: isDiceRollEnabled ? 26 : 4 }}
                    className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
                  />
                </button>
              </div>
              
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{translations[language].diceVolume}</span>
                  <span className="text-[10px] font-black text-amber-500">{Math.round(diceRollVolume * 100)}%</span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={diceRollVolume}
                  onChange={(e) => setDiceRollVolume(parseFloat(e.target.value))}
                  disabled={!isDiceRollEnabled}
                  className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-500 disabled:opacity-30 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            {/* Kill Sound Specific Settings */}
            <div className="flex flex-col gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Zap size={18} className="text-amber-500" />
                  <span className="text-sm font-bold text-white">{translations[language].killSound}</span>
                </div>
                <button 
                  onClick={() => setIsKillSoundEnabled(!isKillSoundEnabled)}
                  className={`w-12 h-6 rounded-full transition-all relative ${isKillSoundEnabled ? 'bg-amber-500' : 'bg-zinc-700'}`}
                >
                  <motion.div 
                    animate={{ x: isKillSoundEnabled ? 26 : 4 }}
                    className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
                  />
                </button>
              </div>
              
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{translations[language].killVolume}</span>
                  <span className="text-[10px] font-black text-amber-500">{Math.round(killSoundVolume * 100)}%</span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={killSoundVolume}
                  onChange={(e) => setKillSoundVolume(parseFloat(e.target.value))}
                  disabled={!isKillSoundEnabled}
                  className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-500 disabled:opacity-30 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            {/* Token Move Specific Settings */}
            <div className="flex flex-col gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ArrowRight size={18} className="text-amber-500" />
                  <span className="text-sm font-bold text-white">{translations[language].tokenMoveSound}</span>
                </div>
                <button 
                  onClick={() => setIsTokenMoveEnabled(!isTokenMoveEnabled)}
                  className={`w-12 h-6 rounded-full transition-all relative ${isTokenMoveEnabled ? 'bg-amber-500' : 'bg-zinc-700'}`}
                >
                  <motion.div 
                    animate={{ x: isTokenMoveEnabled ? 26 : 4 }}
                    className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
                  />
                </button>
              </div>
              
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{translations[language].tokenMoveVolume}</span>
                  <span className="text-[10px] font-black text-amber-500">{Math.round(tokenMoveVolume * 100)}%</span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={tokenMoveVolume}
                  onChange={(e) => setTokenMoveVolume(parseFloat(e.target.value))}
                  disabled={!isTokenMoveEnabled}
                  className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-500 disabled:opacity-30 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            {/* Win Sound Specific Settings */}
            <div className="flex flex-col gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Trophy size={18} className="text-amber-500" />
                  <span className="text-sm font-bold text-white">{translations[language].winSound}</span>
                </div>
                <button 
                  onClick={() => setIsWinSoundEnabled(!isWinSoundEnabled)}
                  className={`w-12 h-6 rounded-full transition-all relative ${isWinSoundEnabled ? 'bg-amber-500' : 'bg-zinc-700'}`}
                >
                  <motion.div 
                    animate={{ x: isWinSoundEnabled ? 26 : 4 }}
                    className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
                  />
                </button>
              </div>
              
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{translations[language].winVolume}</span>
                  <span className="text-[10px] font-black text-amber-500">{Math.round(winSoundVolume * 100)}%</span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={winSoundVolume}
                  onChange={(e) => setWinSoundVolume(parseFloat(e.target.value))}
                  disabled={!isWinSoundEnabled}
                  className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-500 disabled:opacity-30 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
              <div className="flex items-center gap-3">
                <Vibrate size={18} className="text-amber-500" />
                <span className="text-sm font-bold text-white">{translations[language].vibration}</span>
              </div>
              <button 
                onClick={() => setIsVibrationEnabled(!isVibrationEnabled)}
                className={`w-12 h-6 rounded-full transition-all relative ${isVibrationEnabled ? 'bg-amber-500' : 'bg-zinc-700'}`}
              >
                <motion.div 
                  animate={{ x: isVibrationEnabled ? 26 : 4 }}
                  className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Game Settings */}
        <div className="flex flex-col gap-3">
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest font-display">{translations[language].gameplay}</span>
          <div className="grid grid-cols-1 gap-2">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
              <div className="flex items-center gap-3">
                <Globe size={18} className="text-cyan-500" />
                <span className="text-sm font-bold text-white">Language</span>
              </div>
              <button 
                onClick={() => setShowLanguageModal(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all"
              >
                <span className="text-xs font-bold">{translations[language].languageName}</span>
                <ChevronRight size={14} className="text-zinc-500" />
              </button>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
              <div className="flex items-center gap-3">
                <Zap size={18} className="text-cyan-500" />
                <span className="text-sm font-bold text-white">{translations[language].gameSpeed}</span>
              </div>
              <div className="flex p-1 bg-black/20 rounded-lg">
                <button 
                  onClick={() => setGameSpeed('normal')}
                  className={`px-3 py-1 rounded-md text-[10px] font-black transition-all ${gameSpeed === 'normal' ? 'bg-white/10 text-white shadow-sm' : 'text-zinc-500'}`}
                >
                  {translations[language].normal}
                </button>
                <button 
                  onClick={() => setGameSpeed('fast')}
                  className={`px-3 py-1 rounded-md text-[10px] font-black transition-all ${gameSpeed === 'fast' ? 'bg-white/10 text-white shadow-sm' : 'text-zinc-500'}`}
                >
                  {translations[language].fast}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Account & Info */}
        <div className="flex flex-col gap-3">
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest font-display">{translations[language].accountSupport}</span>
          <div className="grid grid-cols-1 gap-2">
            <button 
              onClick={() => setShowReferModal(true)}
              className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all"
            >
              <div className="flex items-center gap-3">
                <Gift size={18} className="text-amber-500" />
                <span className="text-sm font-bold text-white">{translations[language].referEarn}</span>
              </div>
              <ChevronRight size={16} className="text-zinc-600" />
            </button>
            <button 
              onClick={() => setShowHelpModal(true)}
              className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all"
            >
              <div className="flex items-center gap-3">
                <HelpCircle size={18} className="text-cyan-500" />
                <span className="text-sm font-bold text-white">{translations[language].helpContact}</span>
              </div>
              <ChevronRight size={16} className="text-zinc-600" />
            </button>
            <button 
              onClick={() => setShowPrivacyModal(true)}
              className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all"
            >
              <div className="flex items-center gap-3">
                <Shield size={18} className="text-emerald-500" />
                <span className="text-sm font-bold text-white">{translations[language].privacyPolicy}</span>
              </div>
              <ChevronRight size={16} className="text-zinc-600" />
            </button>
            <button 
              onClick={() => setShowTermsModal(true)}
              className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all"
            >
              <div className="flex items-center gap-3">
                <FileText size={18} className="text-amber-500" />
                <span className="text-sm font-bold text-white">{translations[language].termsOfService}</span>
              </div>
              <ChevronRight size={16} className="text-zinc-600" />
            </button>
            <button 
              onClick={() => setShowAboutModal(true)}
              className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all"
            >
              <div className="flex items-center gap-3">
                <Info size={18} className="text-emerald-500" />
                <span className="text-sm font-bold text-white">{translations[language].aboutLudoara}</span>
              </div>
              <ChevronRight size={16} className="text-zinc-600" />
            </button>

            {/* Social Links */}
            <div className="flex flex-col gap-3 mt-2">
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest font-display">{translations[language].followUs}</span>
              <div className="grid grid-cols-3 gap-2">
                <motion.a 
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://youtube.com/@ludoara" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-red-500/10 hover:border-red-500/20 transition-all group"
                >
                  <Youtube size={20} className="text-zinc-500 group-hover:text-red-500 transition-colors" />
                  <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest group-hover:text-white transition-colors">YouTube</span>
                </motion.a>
                <motion.a 
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://t.me/ludoara" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-sky-500/10 hover:border-sky-500/20 transition-all group"
                >
                  <Send size={20} className="text-zinc-500 group-hover:text-sky-500 transition-colors" />
                  <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest group-hover:text-white transition-colors">Telegram</span>
                </motion.a>
                <motion.a 
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://instagram.com/ludoara" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-pink-500/10 hover:border-pink-500/20 transition-all group"
                >
                  <Instagram size={20} className="text-zinc-500 group-hover:text-pink-500 transition-colors" />
                  <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest group-hover:text-white transition-colors">Instagram</span>
                </motion.a>
              </div>
            </div>

            {user && !user.isAnonymous ? (
              <button 
                onClick={() => {
                  setShowLogoutConfirm(true);
                }}
                className="flex items-center justify-between p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-rose-500/10 text-rose-500 group-hover:scale-110 transition-transform">
                    <LogOut size={18} />
                  </div>
                  <span className="text-sm font-bold text-rose-500">Log Out</span>
                </div>
                <ChevronRight size={16} className="text-rose-500/50" />
              </button>
            ) : (
              <button 
                onClick={() => {
                  setShowLoginModal(true);
                  onClose();
                }}
                className="flex items-center justify-between p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500 group-hover:scale-110 transition-transform">
                    <LogIn size={18} />
                  </div>
                  <span className="text-sm font-bold text-emerald-500">Login / Sign Up</span>
                </div>
                <ChevronRight size={16} className="text-emerald-500/50" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mt-auto pt-4 border-t border-white/5 flex flex-col items-center gap-2">
        <span className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">v1.0.0</span>
        <span className="text-[9px] font-black text-zinc-700 uppercase tracking-widest">Developed by Ajay</span>
        <div className="flex gap-4">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-500/40" />
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/40" />
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/40" />
        </div>
      </div>
    </ModalWrapper>
  );
};
