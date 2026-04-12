import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Settings, X, Music, Volume2, Dices, Zap, ArrowRight, Trophy, 
  Vibrate, Globe, ChevronRight, Gift, HelpCircle, Shield, FileText, 
  Info, Youtube, Send, Instagram, LogOut, LogIn 
} from 'lucide-react';
import { translations, Language } from '../translations';
import { ModalWrapper } from './CommonModals';

interface SettingsModalProps {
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

import { SettingsModalUI } from './SettingsModalUI';

interface SettingsModalProps {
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

export const SettingsModal: React.FC<SettingsModalProps> = (props) => {
  return <SettingsModalUI {...props} />;
};
