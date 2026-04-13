/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, Suspense, lazy, Component } from 'react';
import {
  Settings,
  Mail,
  Plus,
  Users,
  User,
  Calendar,
  Mic,
  Briefcase,
  MessageCircle,
  Home,
  Target,
  Zap,
  ChevronRight,
  ChevronLeft,
  Crown,
  Bell,
  Gem,
  Coins,
  X,
  Check,
  Smartphone,
  LogIn,
  Music,
  Volume2,
  VolumeX,
  Copy,
  Share2,
  ArrowRight,
  Edit2,
  Globe,
  Shield,
  FileText,
  Info,
  LogOut,
  Vibrate,
  RotateCw,
  Search,
  Gift,
  Trophy,
  Dices,
  Twitter,
  Facebook,
  Youtube,
  Send,
  Instagram,
  HelpCircle,
  MicOff,
  Lock,
  RotateCcw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useRef, useCallback } from 'react';
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { App as CapacitorApp } from '@capacitor/app';
import { translations, Language } from './translations';
const LudoGame = lazy(() => import('./components/LudoGame').then(module => ({ default: module.LudoGame })));
const Header = lazy(() => import('./components/Header').then(module => ({ default: module.Header })));
const Navigation = lazy(() => import('./components/Navigation').then(module => ({ default: module.Navigation })));
const GameModes = lazy(() => import('./components/GameModes').then(module => ({ default: module.GameModes })));
const LoginModal = lazy(() => import('./components/LoginModal').then(module => ({ default: module.LoginModal })));
const ProfileModal = lazy(() => import('./components/ProfileModal').then(module => ({ default: module.ProfileModal })));
const SettingsModal = lazy(() => import('./components/SettingsModal').then(module => ({ default: module.SettingsModal })));
const StoreModal = lazy(() => import('./components/StoreModal').then(module => ({ default: module.StoreModal })));
const Splash = lazy(() => import('./components/Splash').then(module => ({ default: module.Splash })));
const SetupModal = lazy(() => import('./components/SetupModal').then(module => ({ default: module.SetupModal })));
const LeaderboardModal = lazy(() => import('./components/LeaderboardModal').then(module => ({ default: module.LeaderboardModal })));
const SpinModal = lazy(() => import('./components/SpinModal').then(module => ({ default: module.SpinModal })));
const DailyCheckinModal = lazy(() => import('./components/DailyCheckinModal').then(module => ({ default: module.DailyCheckinModal })));
const PrivacyModal = lazy(() => import('./components/CommonModals').then(module => ({ default: module.PrivacyModal })));
const TermsModal = lazy(() => import('./components/CommonModals').then(module => ({ default: module.TermsModal })));
const AboutModal = lazy(() => import('./components/CommonModals').then(module => ({ default: module.AboutModal })));
const HelpModal = lazy(() => import('./components/CommonModals').then(module => ({ default: module.HelpModal })));
const LogoutConfirmModal = lazy(() => import('./components/CommonModals').then(module => ({ default: module.LogoutConfirmModal })));
const ReferModal = lazy(() => import('./components/CommonModals').then(module => ({ default: module.ReferModal })));
const SocialModal = lazy(() => import('./components/CommonModals').then(module => ({ default: module.SocialModal })));
const ConnectivityModal = lazy(() => import('./components/CommonModals').then(module => ({ default: module.ConnectivityModal })));
const NotificationsModal = lazy(() => import('./components/NotificationsModal').then(module => ({ default: module.NotificationsModal })));
import { Notification } from './components/NotificationsModal';
import { useNetworkStatus } from './hooks/useNetworkStatus';
import {
  auth
} from './firebase';
import * as authService from './services/firebase/authService';
import * as userService from './services/firebase/userService';
import * as gameService from './services/firebase/gameService';
import { User as FirebaseUser } from 'firebase/auth';
import { SOUNDS } from './game/constants';

class ErrorBoundary extends React.Component<any, any> {
  constructor(props: any) {
    super(props);
    (this as any).state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if ((this as any).state.hasError) {
      let errorMessage = "Something went wrong.";
      try {
        const parsedError = JSON.parse((this as any).state.error.message);
        if (parsedError.error) {
          errorMessage = `Firestore Error: ${parsedError.error} (${parsedError.operationType} on ${parsedError.path})`;
        }
      } catch (e) {
        errorMessage = (this as any).state.error.message || errorMessage;
      }

      return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4 text-center">
          <div className="card-premium p-8 max-w-md w-full">
            <X className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-display font-black text-white mb-2 uppercase tracking-widest">Application Error</h1>
            <p className="text-zinc-400 mb-6 font-display text-sm leading-relaxed">
              {errorMessage}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="w-full py-4 bg-amber-500 text-black font-display font-black uppercase tracking-widest rounded-2xl hover:bg-amber-400 transition-all"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    return (this as any).props.children;
  }
}

const INITIAL_COINS = 2500;
const INITIAL_DIAMONDS = 50;
const REFERRAL_BONUS = 500;
const DAILY_SPIN_LIMIT = 3;

const AVATARS = {
  male: [
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Max",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Jack",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Oliver",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Liam",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Noah",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Ethan",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Mason",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Lucas"
  ],
  female: [
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Aria",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Bella",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Chloe",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Daisy",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Mia",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Isabella",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Ava",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily"
  ],
  fantasy: [
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Dragon",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Knight",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Wizard",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Elf",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Orc",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Rogue",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Paladin",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Mage",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Archer",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Healer"
  ],
  abstract: [
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract1",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract2",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract3",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract4",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract5",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract6",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract7",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract8",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract9",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract10"
  ]
};

const PremiumCard = React.memo(({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`glass rounded-2xl overflow-hidden ${className}`}>
    {children}
  </div>
));

const Modal = ({ isOpen, onClose, children, title, description, icon: Icon, accentColor = "from-amber-500 to-orange-600", maxWidth = "max-w-sm", centered = true }: any) => (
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
          className={`relative w-full ${maxWidth} max-h-[85vh] bg-zinc-900 rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl border border-white/10 overflow-y-auto scrollbar-hide ${centered ? 'items-center text-center' : ''}`}
        >
          <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${accentColor}`} />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors z-10"
          >
            <X size={20} />
          </button>

          {Icon && (
            <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center border border-amber-500/20">
              <Icon className="text-amber-500" size={40} />
            </div>
          )}

          <div className="flex flex-col gap-2">
            {title && <h2 className="text-2xl font-black uppercase tracking-tighter text-white font-display">{title}</h2>}
            {description && <p className="text-xs text-zinc-500 font-medium">{description}</p>}
          </div>

          {children}
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const GameModeButton = React.memo(({ icon: Icon, label, players, accentColor, isLarge = false, onClick, disabled = false, locked = false }: any) => (
  <motion.button
    whileTap={disabled || locked ? {} : { scale: 0.98 }}
    onClick={disabled || locked ? undefined : onClick}
    className={`card-premium group relative flex flex-col items-center justify-center transition-all duration-300 hover:bg-white/[0.02] ${isLarge ? 'col-span-2 p-6 sm:p-8' : 'p-4 sm:p-6'} ${disabled || locked ? 'opacity-50 grayscale cursor-not-allowed' : ''}`}
  >
    <div className={`mb-3 sm:mb-4 p-3 sm:p-4 rounded-2xl bg-white/5 group-hover:bg-white/10 transition-all duration-300 ${accentColor}`}>
      <Icon size={isLarge ? 24 : 20} className="sm:w-8 sm:h-8" strokeWidth={1.5} />
    </div>
    <span className={`font-display font-bold tracking-widest text-zinc-400 group-hover:text-white transition-colors uppercase ${isLarge ? 'text-xs sm:text-sm' : 'text-[10px] sm:text-xs'}`}>{label}</span>
    {players && (
      <div className="mt-1.5 flex items-center gap-1.5 sm:gap-2">
        <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${disabled || locked ? 'bg-rose-500' : 'bg-emerald-500'}`} />
        <span className="text-[9px] sm:text-[11px] font-bold text-zinc-500 uppercase tracking-widest">{disabled || locked ? (disabled ? 'Offline' : 'Locked') : players}</span>
      </div>
    )}
    {disabled && (
      <div className="absolute top-2 right-2 bg-rose-500/20 text-rose-500 text-[6px] sm:text-[8px] font-black px-1.5 py-0.5 rounded-full border border-rose-500/20">
        OFFLINE
      </div>
    )}
    {locked && (
      <div className="absolute top-2 right-2 bg-amber-500/20 text-amber-500 text-[6px] sm:text-[8px] font-black px-1.5 py-0.5 rounded-full border border-amber-500/20 flex items-center gap-1">
        <Lock size={8} /> LOCKED
      </div>
    )}
  </motion.button>
));

function App() {
  const [isUserDocReady, setIsUserDocReady] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [phoneAuthStep, setPhoneAuthStep] = useState<'options' | 'phone' | 'otp'>('options');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<any>(null);
  const [phoneError, setPhoneError] = useState('');
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [showSetupModal, setShowSetupModal] = useState(false);
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [resumableRoom, setResumableRoom] = useState<{ roomId: string, roomData: any, color: string } | null>(null);

  useEffect(() => {
    const handleUnload = () => localStorage.setItem('ludoara_disconnect_time', Date.now().toString());
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        localStorage.setItem('ludoara_disconnect_time', Date.now().toString());
      }
    };
    window.addEventListener('beforeunload', handleUnload);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('beforeunload', handleUnload);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);
  const [selectedAmount, setSelectedAmount] = useState<number>(100);
  const [isGameActive, setIsGameActive] = useState(false);
  const [userCoins, setUserCoins] = useState(2000);
  const [userDiamonds, setUserDiamonds] = useState(50);
  const [tokenStyle, setTokenStyle] = useState<'classic' | 'anime1' | 'anime2'>('classic');
  const [userColor, setUserColor] = useState<'red' | 'blue' | 'yellow' | 'green'>('red');
  const [playerCount, setPlayerCount] = useState<number>(4);
  const [isMusicEnabled, setIsMusicEnabled] = useState(true);
  const [isSfxEnabled, setIsSfxEnabled] = useState(true);
  const [isDiceRollEnabled, setIsDiceRollEnabled] = useState(true);
  const [diceRollVolume, setDiceRollVolume] = useState(1.0);
  const [isKillSoundEnabled, setIsKillSoundEnabled] = useState(true);
  const [killSoundVolume, setKillSoundVolume] = useState(1.0);
  const [isTokenMoveEnabled, setIsTokenMoveEnabled] = useState(true);
  const [tokenMoveVolume, setTokenMoveVolume] = useState(1.0);
  const [isWinSoundEnabled, setIsWinSoundEnabled] = useState(true);
  const [winSoundVolume, setWinSoundVolume] = useState(1.0);
  const [musicVolume, setMusicVolume] = useState(1.0);
  const isMusicEnabledRef = useRef(isMusicEnabled);
  
  useEffect(() => {
    isMusicEnabledRef.current = isMusicEnabled;
  }, [isMusicEnabled]);

  const playSfx = useCallback((url: string, volume: number = 0.5) => {
    if (!isSfxEnabled) return;
    const audio = new Audio(url);
    audio.volume = volume;
    audio.play().catch(e => console.log('SFX play failed:', e));
  }, [isSfxEnabled]);

  const isOnline = useNetworkStatus();
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [leaderboardData, setLeaderboardData] = useState<any[]>([]);

  useEffect(() => {
    if (!user) {
      setLeaderboardData([]);
      return;
    }
    const unsubscribe = userService.subscribeToLeaderboard((data) => {
      const formattedData = data.map((item) => ({
        id: item.id,
        name: item.displayName || 'Player',
        coins: item.coins || 0,
        photo: item.customAvatar || item.photoURL || AVATARS.male[0],
        rank: item.rank,
        isMe: item.id === user?.uid
      }));
      setLeaderboardData(formattedData);
    }, (error) => {
      // Error handled by service
    });

    return () => unsubscribe();
  }, [user]);
  const [userName, setUserName] = useState('Player');
  const [userPhoto, setUserPhoto] = useState<string | null>(AVATARS.male[0]);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const showProfileModalRef = useRef(showProfileModal);
  const isSavingProfileRef = useRef(isSavingProfile);
  const isEditingNameRef = useRef(isEditingName);

  useEffect(() => {
    showProfileModalRef.current = showProfileModal;
    isSavingProfileRef.current = isSavingProfile;
    isEditingNameRef.current = isEditingName;
  }, [showProfileModal, isSavingProfile, isEditingName]);
  const [showConfirmSave, setShowConfirmSave] = useState(false);
  const [tempAvatar, setTempAvatar] = useState<string | null>(null);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showSpinModal, setShowSpinModal] = useState(false);
  const [showDailyCheckinModal, setShowDailyCheckinModal] = useState(false);
  const [showEventsModal, setShowEventsModal] = useState(false);
  const [showSocialModal, setShowSocialModal] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showConnectivityModal, setShowConnectivityModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showReferModal, setShowReferModal] = useState(false);
  const [isReferring, setIsReferring] = useState(false);
  const [referralCode, setReferralCode] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('ludoara_notifications');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('ludoara_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    const isFirstTime = !localStorage.getItem('ludoara_has_visited');
    const hasShownWelcomeThisSession = sessionStorage.getItem('ludoara_shown_welcome');

    if (!hasShownWelcomeThisSession) {
      const type = isFirstTime ? 'welcome' : 'welcome_back';
      const message = isFirstTime
        ? (translations[language].welcomeMessage || "Welcome to Ludoara!")
        : (translations[language].welcomeBackMessage || "Welcome back to Ludoara!");

      const welcomeId = `welcome-${type}-${new Date().toDateString()}`;

      // Check if this specific welcome message already exists and isn't deleted
      const exists = notifications.find(n => n.id === welcomeId);

      if (!exists) {
        const newNotification: Notification = {
          id: welcomeId,
          message,
          type,
          isRead: false,
          isDeleted: false,
          timestamp: Date.now()
        };
        setNotifications(prev => [newNotification, ...prev]);
      }

      localStorage.setItem('ludoara_has_visited', 'true');
      sessionStorage.setItem('ludoara_shown_welcome', 'true');
    }
  }, [language]);

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isDeleted: true } : n));
  };

  const hasUnreadNotifications = notifications.some(n => !n.isRead && !n.isDeleted);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const ref = urlParams.get('ref');
    if (ref) {
      setReferralCode(ref);
    }
  }, []);
  const [isMicEnabled, setIsMicEnabled] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [friendRequestSent, setFriendRequestSent] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState<number | null>(null);
  const [dailySpinCount, setDailySpinCount] = useState(0);
  const [lastSpinDate, setLastSpinDate] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);

    // Capacitor Mobile Setup
    const setupMobile = async () => {
      try {
        await StatusBar.setOverlaysWebView({ overlay: true });
        await StatusBar.setBackgroundColor({ color: '#00000000' });
        await StatusBar.setStyle({ style: Style.Dark });
      } catch (e) {
        console.log('StatusBar not available');
      }

      CapacitorApp.addListener('backButton', ({ canGoBack }) => {
        if (!canGoBack) {
          CapacitorApp.exitApp();
        } else {
          window.history.back();
        }
      });

      CapacitorApp.addListener('appStateChange', ({ isActive }) => {
        if (!isActive) {
          musicRef.current?.pause();
        } else if (isMusicEnabledRef.current) {
          musicRef.current?.play().catch(e => console.log('Resume music failed:', e));
        }
      });
    };
    setupMobile();

    return () => {
      clearTimeout(timer);
      CapacitorApp.removeAllListeners();
    };
  }, []);

  const handleAddFriend = () => {
    setFriendRequestSent("FRIEND REQUEST SENT!");
    setTimeout(() => setFriendRequestSent(null), 3000);
  };
  const [showStoreModal, setShowStoreModal] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState<string | null>(null);

  const handlePurchase = async (amount: string, price: string) => {
    setPurchaseSuccess("STORE COMING SOON!");
    setTimeout(() => setPurchaseSuccess(null), 3000);
    return;
  };
  const [lastCheckinDate, setLastCheckinDate] = useState<string | null>(localStorage.getItem('lastCheckinDate'));
  const [checkinStreak, setCheckinStreak] = useState<number>(parseInt(localStorage.getItem('checkinStreak') || '0'));
  const [spinRotation, setSpinRotation] = useState(0);

  const dailyRewards = [
    { coins: 100, diamonds: 2 },
    { coins: 250, diamonds: 5 },
    { coins: 500, diamonds: 8 },
    { coins: 750, diamonds: 10 },
    { coins: 1000, diamonds: 12 },
    { coins: 1500, diamonds: 15 },
    { coins: 2000, diamonds: 20 },
  ];

  const rewards = [100, 200, 500, 0, 750, 1000];

  const handleSpin = () => {
    if (isSpinning || dailySpinCount >= 3) return;

    // Start sound if SFX is enabled
    if (isSfxEnabled) {
      if (!spinAudioRef.current) {
        spinAudioRef.current = new Audio(SOUNDS.spin);
      }
      spinAudioRef.current.volume = 1.0;
      spinAudioRef.current.loop = true;
      spinAudioRef.current.currentTime = 0;
      spinAudioRef.current.play().catch(e => console.log('Spin SFX failed:', e));
    }

    setIsSpinning(true);
    setSpinResult(null);

    const rewardIndex = Math.floor(Math.random() * rewards.length);
    const reward = rewards[rewardIndex];

    const extraRotations = 10;
    const newRotation = spinRotation + (extraRotations * 360) + (360 - (rewardIndex * 60) - 30);
    setSpinRotation(newRotation);

    setTimeout(() => {
      // Stop sound when spin finishes
      if (spinAudioRef.current) {
        spinAudioRef.current.pause();
        spinAudioRef.current.currentTime = 0;
      }

      setIsSpinning(false);
      setSpinResult(reward);
      const newCount = dailySpinCount + 1;
      setDailySpinCount(newCount);
      const today = new Date().toISOString().split('T')[0];
      setLastSpinDate(today);

      if (user) {
        userService.updateUserData(user.uid, {
          dailySpinCount: newCount,
          lastSpinDate: today,
          coins: (userCoins + reward)
        });
      }
      setUserCoins(prev => prev + reward);
    }, 4000);
  };
  const [isSearching, setIsSearching] = useState(false);
  const isSearchingRef = useRef(isSearching);
  useEffect(() => {
    isSearchingRef.current = isSearching;
  }, [isSearching]);
  const [searchingTime, setSearchingTime] = useState(0);
  const [isVibrationEnabled, setIsVibrationEnabled] = useState(true);
  const [gameSpeed, setGameSpeed] = useState<'normal' | 'fast'>('normal');

  // Guest Data Persistence
  useEffect(() => {
    const savedData = localStorage.getItem('ludoara_guest_data');
    if (savedData && (!user || user.isAnonymous)) {
      try {
        const data = JSON.parse(savedData);
        if (data.coins !== undefined) setUserCoins(data.coins);
        if (data.diamonds !== undefined) setUserDiamonds(data.diamonds);
        if (data.name !== undefined) setUserName(data.name);
        else if (data.displayName !== undefined) setUserName(data.displayName);

        if (data.customAvatar !== undefined) setUserPhoto(data.customAvatar);
        else if (data.photoURL !== undefined) setUserPhoto(data.photoURL);

        if (data.language !== undefined) setLanguage(data.language);
        if (data.isMusicEnabled !== undefined) setIsMusicEnabled(data.isMusicEnabled);
        if (data.isSfxEnabled !== undefined) setIsSfxEnabled(data.isSfxEnabled);
        if (data.isVibrationEnabled !== undefined) setIsVibrationEnabled(data.isVibrationEnabled);
        if (data.gameSpeed !== undefined) setGameSpeed(data.gameSpeed);
        if (data.tokenStyle !== undefined) setTokenStyle(data.tokenStyle);
        if (data.userColor !== undefined) setUserColor(data.userColor);
        if (data.dailySpinCount !== undefined) setDailySpinCount(data.dailySpinCount);
        if (data.lastSpinDate !== undefined) setLastSpinDate(data.lastSpinDate);
        if (data.checkinStreak !== undefined) setCheckinStreak(data.checkinStreak);
        if (data.lastCheckinDate !== undefined) setLastCheckinDate(data.lastCheckinDate);
      } catch (e) {
        console.error('Failed to parse guest data', e);
      }
    }
  }, [user]);

  useEffect(() => {
    // ALWAYS save to local storage for persistence across restarts (for both guest and logged-in users)
    const localData = {
      id: user?.uid || localStorage.getItem('ludoara_guest_id'),
      coins: userCoins,
      diamonds: userDiamonds,
      name: userName,
      displayName: userName,
      photoURL: userPhoto,
      customAvatar: userPhoto,
      language,
      isMusicEnabled,
      isSfxEnabled,
      isVibrationEnabled,
      gameSpeed,
      tokenStyle,
      userColor,
      dailySpinCount,
      lastSpinDate,
      checkinStreak,
      lastCheckinDate
    };
    localStorage.setItem('ludoara_guest_data', JSON.stringify(localData));
    if (user?.uid) localStorage.setItem('ludoara_guest_id', user.uid);
  }, [
    user, userCoins, userDiamonds, userName, userPhoto, language,
    isMusicEnabled, isSfxEnabled, isVibrationEnabled, gameSpeed,
    tokenStyle, userColor, dailySpinCount, lastSpinDate,
    checkinStreak, lastCheckinDate
  ]);
  const [newDisplayName, setNewDisplayName] = useState('');
  const [privateClubTab, setPrivateClubTab] = useState<'create' | 'join'>('create');
  const [roomCode, setRoomCode] = useState<string | null>(null);
  const [roomId, setRoomId] = useState<string | null>(null);
  const [roomData, setRoomData] = useState<any | null>(null);
  const [inputRoomCode, setInputRoomCode] = useState('');
  const [isCreatingRoom, setIsCreatingRoom] = useState(false);
  const [showConfirmClose, setShowConfirmClose] = useState(false);
  const [joinSuccess, setJoinSuccess] = useState<string | null>(null);
  const [isJoiningRoom, setIsJoiningRoom] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const musicRef = useRef<HTMLAudioElement | null>(null);
  const spinAudioRef = useRef<HTMLAudioElement | null>(null);

  const [authError, setAuthError] = useState<string | null>(null);
  const [authMode, setAuthMode] = useState<'options' | 'email' | 'signup' | 'forgot'>('options');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpMethod, setOtpMethod] = useState<'sms' | 'whatsapp'>('sms');

  useEffect(() => {
    // Handle redirect result for mobile platforms
    if (Capacitor.isNativePlatform()) {
      authService.getAuthRedirectResult().then((result) => {
        if (result) {
          console.log('Redirect login successful:', result.user.email);
          setShowLoginModal(false);
        }
      }).catch((error) => {
        console.error('Redirect login error:', error);
      });

      // Listen for app URL opens (deep links)
      CapacitorApp.addListener('appUrlOpen', (event: any) => {
        console.log('App opened with URL:', event.url);
      });

      return () => {
        CapacitorApp.removeAllListeners();
      };
    }
  }, []);

  // Guest System: Persistence and Identity
  useEffect(() => {
    const storedGuestData = localStorage.getItem('ludoara_guest_data');
    if (storedGuestData) {
      try {
        const data = JSON.parse(storedGuestData);
        if (data.id && !user) {
          // If we have a guest ID but no user, we'll wait for onAuthStateChanged to handle it
          // or we can pre-set some UI state if needed.
        }
      } catch (e) {
        console.error('Error parsing guest data', e);
      }
    }
  }, [user]);

  useEffect(() => {
    let unsubscribeUser: (() => void) | null = null;

    const unsubscribeAuth = authService.subscribeToAuthChanges(async (firebaseUser) => {
      if (!firebaseUser) {
        setIsUserDocReady(false);
        if (unsubscribeUser) {
          unsubscribeUser();
          unsubscribeUser = null;
        }
        setUser(null);
        try {
          await authService.loginAnonymously();
        } catch (error) {
          console.error('Anonymous sign-in failed:', error);
        }
        return;
      }

      setUser(firebaseUser);
      setIsUserDocReady(false);
      setAuthError(null);

      try {
        if (unsubscribeUser) unsubscribeUser();
        unsubscribeUser = userService.subscribeToUserData(firebaseUser.uid, (data) => {
          if (data) {
            setIsUserDocReady(true);
            const today = new Date().toISOString().split('T')[0];
            const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

            // Daily Spin and Streak Logic
            if (data.lastSpinDate !== today) {
              setDailySpinCount(0);
              setLastSpinDate(today);
              userService.updateUserData(firebaseUser.uid, { dailySpinCount: 0, lastSpinDate: today });
            } else {
              setDailySpinCount(data.dailySpinCount || 0);
              setLastSpinDate(data.lastSpinDate || null);
            }

            // Profile Priority: customAvatar > photoURL > defaultAvatar
            const finalPhoto = data.customAvatar || data.photoURL || firebaseUser.photoURL || AVATARS.male[0];
            const finalName = data.name || data.displayName || firebaseUser.displayName || (firebaseUser.isAnonymous ? `Guest_${firebaseUser.uid.slice(0, 5)}` : 'Player');

            setUserName(finalName);
            setUserPhoto(finalPhoto);
            setUserCoins(data.coins || 0);
            setUserDiamonds(data.diamonds || 0);

            if (data.lastCheckinDate && data.lastCheckinDate !== today && data.lastCheckinDate !== yesterday) {
              userService.updateUserData(firebaseUser.uid, { checkinStreak: 0 });
              setCheckinStreak(0);
            } else {
              setCheckinStreak(data.checkinStreak || 0);
            }

            setLastCheckinDate(data.lastCheckinDate || null);
            if (!showProfileModalRef.current && !isSavingProfileRef.current && !isEditingNameRef.current) {
              setNewDisplayName(finalName);
              setTempAvatar(finalPhoto);
            }

            // Persistence for Guest
            if (firebaseUser.isAnonymous) {
              localStorage.setItem('ludoara_guest_data', JSON.stringify({
                uid: firebaseUser.uid,
                name: finalName,
                displayName: finalName,
                photoURL: data.photoURL || firebaseUser.photoURL || AVATARS.male[0],
                customAvatar: data.customAvatar || null,
                coins: data.coins || 0,
                diamonds: data.diamonds || 0,
                lastUpdated: new Date().toISOString()
              }));
              localStorage.setItem('ludoara_guest_id', firebaseUser.uid);
            }

            // Referral Logic
            if (referralCode && !data.hasReceivedReferralBonus && firebaseUser.uid !== referralCode) {
              const bonus = 2500;
              const newCoins = (data.coins || 0) + bonus;
              userService.updateUserData(firebaseUser.uid, {
                coins: newCoins,
                hasReceivedReferralBonus: true,
                referredBy: referralCode
              });
              window.history.replaceState({}, document.title, window.location.pathname);
            }
          } else {
            // Create new user document
            const isGuest = firebaseUser.isAnonymous;
            const initialName = isGuest ? `Guest_${firebaseUser.uid.slice(0, 5)}` : (firebaseUser.displayName || 'Player');
            const initialPhoto = firebaseUser.photoURL || AVATARS.male[0];
            const initialCoins = referralCode ? (INITIAL_COINS + REFERRAL_BONUS) : INITIAL_COINS;

            // Check if we have guest data to merge
            const savedGuestData = localStorage.getItem('ludoara_guest_data');
            let mergedCoins = initialCoins;
            let mergedDiamonds = INITIAL_DIAMONDS;
            let mergedName = initialName;
            let mergedPhoto = initialPhoto;
            let mergedCustomAvatar = null;

            if (savedGuestData && !isGuest) {
              try {
                const gData = JSON.parse(savedGuestData);
                mergedCoins = (gData.coins || 0) > initialCoins ? gData.coins : initialCoins;
                mergedDiamonds = (gData.diamonds || 0) > INITIAL_DIAMONDS ? gData.diamonds : INITIAL_DIAMONDS;
                mergedName = gData.name || gData.displayName || initialName;
                mergedPhoto = gData.photoURL || gData.photo || initialPhoto;
                mergedCustomAvatar = gData.customAvatar || null;
              } catch (e) {
                console.error('Merge error:', e);
              }
            }

            userService.createUser(firebaseUser.uid, {
              id: firebaseUser.uid,
              uid: firebaseUser.uid,
              name: mergedName,
              displayName: mergedName,
              email: firebaseUser.email || '',
              coins: mergedCoins,
              diamonds: mergedDiamonds,
              dailySpinCount: 0,
              lastSpinDate: null,
              checkinStreak: 0,
              lastCheckinDate: null,
              photoURL: mergedPhoto,
              customAvatar: mergedCustomAvatar,
              authType: isGuest ? 'guest' : (firebaseUser.providerData?.[0]?.providerId === 'google.com' ? 'google' : 'facebook'),
              hasReceivedReferralBonus: !!referralCode,
              referredBy: referralCode || null
            }).then(() => {
              setIsUserDocReady(true);
              if (!showProfileModalRef.current && !isSavingProfileRef.current && !isEditingNameRef.current) {
                setUserName(mergedName);
                setUserPhoto(mergedCustomAvatar || mergedPhoto);
                setUserCoins(mergedCoins);
                setUserDiamonds(mergedDiamonds);
                setNewDisplayName(mergedName);
                setTempAvatar(mergedCustomAvatar || mergedPhoto);
              }
              if (referralCode) {
                window.history.replaceState({}, document.title, window.location.pathname);
              }
            });
          }
        }, (error) => {
          // Error handled by service
        });
        return () => unsubscribeUser();
      } catch (error) {
        console.error('Error syncing user data:', error);
      }
    });
    return () => {
      unsubscribeAuth();
      if (unsubscribeUser) unsubscribeUser();
    };
  }, []);

  // Game Resume Logic
  useEffect(() => {
    const resumeGame = async () => {
      const activeRoomId = localStorage.getItem('activeRoomId');
      if (activeRoomId && user) {
        try {
          const roomData = await gameService.getRoomData(activeRoomId);
          if (roomData) {
            if (roomData.status === 'playing' && roomData.players.some((p: any) => p.uid === user.uid)) {
              const myPlayer = roomData.players.find((p: any) => p.uid === user.uid);
              const missed = roomData.gameData?.missedTurns?.[myPlayer.color] || 0;

              if (missed < 5) {
                console.log('Found resumable game for lobby:', activeRoomId);
                setResumableRoom({ roomId: activeRoomId, roomData, color: myPlayer.color });
              } else {
                console.log('Game cannot be resumed: too many missed turns');
                localStorage.removeItem('activeRoomId');
              }
            } else {
              localStorage.removeItem('activeRoomId');
            }
          }
        } catch (err) {
          console.error('Failed to resume game:', err);
        }
      }
    };

    if (user) {
      resumeGame();
    }
  }, [user]);

  useEffect(() => {
    if (roomId && user) {
      const unsubscribe = gameService.subscribeToRoom(roomId, (data) => {
        if (data) {
          setRoomData(data);

          // If room is now playing, start the game for everyone
          if (data.status === 'playing' && !isGameActive) {
            console.log('Room is now playing, starting game...');
            setShowSetupModal(false);
            setIsGameActive(true);
          }
        } else {
          // Room was deleted (e.g., host left)
          setRoomId(null);
          setRoomCode(null);
          setRoomData(null);
          setIsGameActive(false);
          setSetupError("ROOM HAS BEEN CLOSED BY HOST");
        }
      }, (error) => {
        // Error handled by service
      });
      return () => unsubscribe();
    }
  }, [roomId, isGameActive, user]);

  useEffect(() => {
    if (selectedMode === "FRIENDS CLUB" && roomCode && privateClubTab === 'create' && !roomId && user) {
      const unsubscribe = gameService.subscribeToRoomsInPlayingState(roomCode, (snapshot) => {
        if (!snapshot.empty) {
          console.log('Room is now playing, starting game...');
          setShowSetupModal(false);
          setIsGameActive(true);
        }
      }, (error) => {
        // Error handled by service
      });
      return () => unsubscribe();
    }
  }, [selectedMode, roomCode, privateClubTab, user, roomId, isGameActive]);

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsAuthLoading(true);
    setAuthError(null);
    try {
      await authService.sendPasswordReset(email);
      alert("Password reset link sent to your email!");
      setAuthMode('email');
    } catch (error: any) {
      console.error('Password reset error:', error);
      setAuthError(error.message);
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setIsAuthLoading(true);
    setAuthError(null);
    try {
      await authService.loginWithEmail(email, password);
      setShowLoginModal(false);
      setAuthMode('options');
      setEmail('');
      setPassword('');
    } catch (error: any) {
      console.error('Email login error:', error);
      setAuthError(error.message);
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setIsAuthLoading(true);
    setAuthError(null);
    try {
      const savedGuestData = localStorage.getItem('ludoara_guest_data');
      const userCredential = await authService.signUpWithEmail(email, password);

      // Initialize user in Firestore
      const initialName = email.split('@')[0];
      const updateData: any = {
        id: userCredential.user.uid,
        uid: userCredential.user.uid,
        name: initialName,
        displayName: initialName,
        email: email,
        coins: INITIAL_COINS,
        diamonds: INITIAL_DIAMONDS,
        authType: 'email'
      };

      // Merge guest data if available
      if (savedGuestData) {
        try {
          const gData = JSON.parse(savedGuestData);
          if (gData.coins > 0) updateData.coins = userService.getIncrement(gData.coins);
          if (gData.diamonds > 0) updateData.diamonds = userService.getIncrement(gData.diamonds);
          if (gData.customAvatar) updateData.customAvatar = gData.customAvatar;
          if (gData.name && gData.name !== 'Player' && !gData.name.startsWith('Guest_')) {
            updateData.name = gData.name;
            updateData.displayName = gData.name;
          }
        } catch (e) {
          console.error('Merge error:', e);
        }
      }

      await userService.createUser(userCredential.user.uid, updateData);
      localStorage.removeItem('ludoara_guest_data');
      localStorage.removeItem('ludoara_guest_id');

      setShowLoginModal(false);
      setAuthMode('options');
      setEmail('');
      setPassword('');
    } catch (error: any) {
      console.error('Email signup error:', error);
      setAuthError(error.message);
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleGuestLogin = () => {
    setShowLoginModal(false);
  };

  const handleGoogleLogin = async () => {
    try {
      setIsAuthLoading(true);
      let result;

      // Store guest data before login for merging
      const savedGuestData = localStorage.getItem('ludoara_guest_data');

      result = await authService.loginWithGoogle(Capacitor.isNativePlatform(), user);
      if (!Capacitor.isNativePlatform()) {
        setShowLoginModal(false);
      }

      if (result?.user) {
        const existingData = await userService.getUserData(result.user.uid);

        const updateData: any = {
          id: result.user.uid,
          uid: result.user.uid,
          authType: 'google',
          photoURL: result.user.photoURL,
          displayName: result.user.displayName,
          name: result.user.displayName,
          email: result.user.email
        };

        // Merge guest data if available and it's a new user or we want to merge coins
        if (savedGuestData) {
          try {
            const gData = JSON.parse(savedGuestData);
            if (gData.coins > 0) updateData.coins = userService.getIncrement(gData.coins);
            if (gData.diamonds > 0) updateData.diamonds = userService.getIncrement(gData.diamonds);
            if (gData.customAvatar) updateData.customAvatar = gData.customAvatar;
            if (gData.name && gData.name !== 'Player' && !gData.name.startsWith('Guest_')) {
              updateData.name = gData.name;
              updateData.displayName = gData.name;
            }
          } catch (e) {
            console.error('Merge error:', e);
          }
        }

        if (!existingData) {
          // New user: ensure they get the full initial amount even if guest data merge result was lower
          updateData.coins = Math.max(updateData.coins || 0, INITIAL_COINS);
          updateData.diamonds = Math.max(updateData.diamonds || 0, INITIAL_DIAMONDS);
          await userService.createUser(result.user.uid, updateData);
        } else {
          // Existing user: just update profile info
          await userService.updateUserData(result.user.uid, updateData);
        }

        localStorage.removeItem('ludoara_guest_data');
        localStorage.removeItem('ludoara_guest_id');
      }
    } catch (error: any) {
      if (error.code === 'auth/operation-not-allowed') {
        alert("Google sign-in is not enabled in your Firebase project. Please enable it in the Firebase Console under Authentication > Sign-in method.");
        console.error('Login failed:', error);
      } else if (error.code === 'auth/credential-already-in-use') {
        // If linking fails (e.g. account already exists), just sign in
        try {
          const result = await authService.loginWithGoogle(false, null);
          if (result?.user) {
            await userService.updateUserData(result.user.uid, {
              id: result.user.uid,
              uid: result.user.uid,
              authType: 'google',
              photoURL: result.user.photoURL,
              displayName: result.user.displayName,
              name: result.user.displayName,
              email: result.user.email
            });
          }
          setShowLoginModal(false);
        } catch (innerError) {
          console.error('Inner login failed:', innerError);
        }
      } else {
        console.error('Login failed:', error);
      }
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleFacebookLogin = async () => {
    try {
      setIsAuthLoading(true);
      let result;

      // Store guest data before login for merging
      const savedGuestData = localStorage.getItem('ludoara_guest_data');

      result = await authService.loginWithFacebook(Capacitor.isNativePlatform(), user);
      if (!Capacitor.isNativePlatform()) {
        setShowLoginModal(false);
      }

      if (result?.user) {
        const existingData = await userService.getUserData(result.user.uid);

        const updateData: any = {
          id: result.user.uid,
          uid: result.user.uid,
          authType: 'facebook',
          photoURL: result.user.photoURL,
          displayName: result.user.displayName,
          name: result.user.displayName,
          email: result.user.email
        };

        // Merge guest data if available
        if (savedGuestData) {
          try {
            const gData = JSON.parse(savedGuestData);
            if (gData.coins > 0) updateData.coins = userService.getIncrement(gData.coins);
            if (gData.diamonds > 0) updateData.diamonds = userService.getIncrement(gData.diamonds);
            if (gData.customAvatar) updateData.customAvatar = gData.customAvatar;
            if (gData.name && gData.name !== 'Player' && !gData.name.startsWith('Guest_')) {
              updateData.name = gData.name;
              updateData.displayName = gData.name;
            }
          } catch (e) {
            console.error('Merge error:', e);
          }
        }

        if (!existingData) {
          // New user: ensure they get the full initial amount even if guest data merge result was lower
          updateData.coins = Math.max(updateData.coins || 0, INITIAL_COINS);
          updateData.diamonds = Math.max(updateData.diamonds || 0, INITIAL_DIAMONDS);
          await userService.createUser(result.user.uid, updateData);
        } else {
          // Existing user
          await userService.updateUserData(result.user.uid, updateData);
        }

        localStorage.removeItem('ludoara_guest_data');
        localStorage.removeItem('ludoara_guest_id');
      }
    } catch (error: any) {
      if (error.code === 'auth/operation-not-allowed') {
        alert("Facebook sign-in is not enabled in your Firebase project. Please enable it in the Firebase Console under Authentication > Sign-in method.");
        console.error('Facebook login failed:', error);
      } else if (error.code === 'auth/credential-already-in-use') {
        try {
          const result = await authService.loginWithFacebook(false, null);
          if (result?.user) {
            await userService.updateUserData(result.user.uid, {
              id: result.user.uid,
              uid: result.user.uid,
              authType: 'facebook',
              photoURL: result.user.photoURL,
              displayName: result.user.displayName,
              name: result.user.displayName,
              email: result.user.email
            });
          }
          setShowLoginModal(false);
        } catch (innerError) {
          console.error('Inner Facebook login failed:', innerError);
        }
      } else {
        console.error('Facebook login failed:', error);
      }
    } finally {
      setIsAuthLoading(false);
    }
  };

  const setupRecaptcha = () => {
    if (!(window as any).recaptchaVerifier) {
      try {
        (window as any).recaptchaVerifier = authService.setupRecaptcha('recaptcha-container');
      } catch (error) {
        console.error("Recaptcha Setup Error:", error);
      }
    }
  };

  const handleSendOtp = async () => {
    if (!phoneNumber) return;
    try {
      setIsAuthLoading(true);
      setPhoneError('');
      setupRecaptcha();
      const appVerifier = (window as any).recaptchaVerifier;
      // Ensure phone number starts with + and has country code
      const fullNumber = phoneNumber.startsWith('+') ? phoneNumber : `${countryCode}${phoneNumber.replace(/^0+/, '')}`;

      if (otpMethod === 'whatsapp') {
        console.log(`[WhatsApp OTP] Sending code to ${fullNumber} via WhatsApp...`);
        // In a real production app, you would call a WhatsApp API here (e.g., Twilio, Interakt)
        // For now, we continue with Firebase SMS as the primary verification mechanism
        // but the UI reflects the user's choice.
      }

      const confirmation = await authService.sendOtp(fullNumber, appVerifier);
      setConfirmationResult(confirmation);
      setPhoneAuthStep('otp');
    } catch (error: any) {
      console.error("Send OTP Error:", error);
      let errorMessage = error.message || "Failed to send OTP. Please check the number format (e.g., +919876543210).";
      if (error.code === 'auth/operation-not-allowed') {
        errorMessage = "Phone sign-in is not enabled in your Firebase project. Please enable it in the Firebase Console under Authentication > Sign-in method.";
      }
      setPhoneError(errorMessage);
      if ((window as any).recaptchaVerifier) {
        (window as any).recaptchaVerifier.clear();
        (window as any).recaptchaVerifier = null;
      }
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp || !confirmationResult) return;
    try {
      setIsAuthLoading(true);
      setPhoneError('');
      await confirmationResult.confirm(otp);
      setShowLoginModal(false);
      setPhoneAuthStep('options');
      setPhoneNumber('');
      setOtp('');
    } catch (error: any) {
      console.error("Verify OTP Error:", error);
      setPhoneError(error.message || "Invalid OTP. Please try again.");
    } finally {
      setIsAuthLoading(false);
    }
  };

  useEffect(() => {
    let timer: any;
    if (isSearching) {
      timer = setInterval(() => {
        setSearchingTime(prev => prev + 1);
      }, 1000);
    } else {
      setSearchingTime(0);
    }
    return () => clearInterval(timer);
  }, [isSearching]);

  const handleGlobalArenaMatch = async () => {
    if (!isOnline) {
      setSetupError("NO INTERNET CONNECTION");
      return;
    }
    if (!isUserDocReady) {
      setSetupError("INITIALIZING USER DATA...");
      return;
    }

    if (userCoins < selectedAmount) {
      setSetupError("NOT ENOUGH COINS");
      return;
    }

    setIsSearching(true);
    setSetupError(null);
    setSearchingTime(0);

    // Clear any previous active room ID
    localStorage.removeItem('activeRoomId');

    // Simulate a quick search for 2 seconds then start with AI
    setTimeout(async () => {
      if (!isSearchingRef.current) return;

      // Deduct coins
      if (user) {
        await userService.incrementUserCoins(user.uid, -selectedAmount);
      }

      // Set room data to null for Global Arena AI mode
      setRoomId(null);
      setRoomData(null);
      setRoomCode(null);

      setIsSearching(false);
      setIsGameActive(true);
      setShowSetupModal(false);
    }, 2000);
  };

  const handleUpdateProfile = async () => {
    if (!user || !newDisplayName.trim()) return;
    setShowConfirmSave(true);
  };

  const confirmUpdateProfile = async () => {
    if (!user) return;
    setIsSavingProfile(true);
    try {
      const isCustomAvatar = AVATARS.male.includes(tempAvatar || '') ||
        AVATARS.female.includes(tempAvatar || '') ||
        AVATARS.fantasy.includes(tempAvatar || '') ||
        AVATARS.abstract.includes(tempAvatar || '');

      const updateData: any = {
        name: newDisplayName.trim(),
        displayName: newDisplayName.trim()
      };

      if (isCustomAvatar) {
        updateData.customAvatar = tempAvatar;
        updateData.photoURL = tempAvatar;
      } else {
        // If not a custom avatar, it's either social photo or default
        updateData.customAvatar = null;
        if (tempAvatar) {
          updateData.photoURL = tempAvatar;
        }
      }

      // Use setDoc with merge: true to handle guest users who might not have a doc yet
      await userService.setUserData(user.uid, updateData);

      // Update local state
      setUserName(newDisplayName.trim());
      setUserPhoto(tempAvatar);

      // Update guest data in localStorage if anonymous
      if (user.isAnonymous) {
        const guestData = {
          uid: user.uid,
          name: newDisplayName.trim(),
          displayName: newDisplayName.trim(),
          photoURL: tempAvatar,
          customAvatar: isCustomAvatar ? tempAvatar : null,
          coins: userCoins,
          diamonds: userDiamonds,
          lastUpdated: new Date().toISOString()
        };
        localStorage.setItem('ludoara_guest_data', JSON.stringify(guestData));
        localStorage.setItem('ludoara_guest_id', user.uid);
      }

      // If in a room, update room player data
      if (roomId && roomData) {
        const updatedPlayers = roomData.players.map((p: any) => {
          if (p.uid === user.uid) {
            return { ...p, name: newDisplayName.trim(), photo: tempAvatar };
          }
          return p;
        });
        await gameService.updateRoomPlayers(roomId, updatedPlayers);
      }

      setIsEditingName(false);
      setShowConfirmSave(false);
      // Keep isSavingProfile true for a short moment to let snapshot propagate
      setTimeout(() => setIsSavingProfile(false), 1000);
    } catch (error) {
      console.error('Error updating profile:', error);
      setIsSavingProfile(false);
    }
  };

  const handleStartGame = async () => {
    if (!roomId || !roomData || !user) return;
    if (roomData.creatorId !== user.uid) return;

    try {
      await gameService.updateRoomStatus(roomId, 'playing');
      // The onSnapshot listener will handle the UI transition
    } catch (error) {
      console.error('Error starting game:', error);
      setSetupError("FAILED TO START GAME");
    }
  };

  const handleLeaveRoom = async () => {
    if (!roomId || !roomData || !user) return;

    const isHost = roomData.creatorId === user.uid;

    if (isHost && !showConfirmClose) {
      setShowConfirmClose(true);
      return;
    }

    try {
      setShowConfirmClose(false);

      if (isHost) {
        // Host leaves: delete the room
        await gameService.deleteRoom(roomId);
        // Refund coins
        await userService.updateUserData(user.uid, { coins: userCoins + roomData.entryFee });
        setUserCoins(prev => prev + roomData.entryFee);
      } else {
        // Player leaves: remove from players array
        const result = await gameService.leaveRoomWithTransaction(roomId, user.uid, roomData.entryFee);
        if (result?.success) {
          setUserCoins(prev => prev + roomData.entryFee);
        }
      }

      // Reset local state
      setRoomId(null);
      setRoomCode(null);
      setRoomData(null);
      setPrivateClubTab('create');
      setSetupError(null);
    } catch (error) {
      console.error('Error leaving room:', error);
      setSetupError("FAILED TO LEAVE ROOM");
    }
  };

  const roomDataRef = useRef<any>(null);
  const isGameActiveRef = useRef(false);
  const selectedModeRef = useRef<string | null>(null);

  useEffect(() => { roomDataRef.current = roomData; }, [roomData]);
  useEffect(() => { isGameActiveRef.current = isGameActive; }, [isGameActive]);
  useEffect(() => { selectedModeRef.current = selectedMode; }, [selectedMode]);

  useEffect(() => {
    if (!roomId || !user) return;

    const unsubscribe = gameService.subscribeToRoom(roomId, (data) => {
      if (data) {
        setRoomData(data);
        if (data.isMicEnabled !== undefined) {
          setIsMicEnabled(data.isMicEnabled);
        }

        if (user?.uid) {
          const me = data.players.find((p: any) => p.uid === user.uid);
          if (me) setUserColor(me.color);
        }

        if (data.status === 'playing') {
          setIsGameActive(true);
          setShowSetupModal(false);
        }
      } else {
        // Room deleted
        if (selectedModeRef.current === "FRIENDS CLUB" && !isGameActiveRef.current) {
          const lastData = roomDataRef.current;
          if (user && lastData && lastData.creatorId !== user.uid) {
            // Refund for non-host
            userService.incrementUserCoins(user.uid, lastData.entryFee);
            setUserCoins(prev => prev + lastData.entryFee);
          }

          setRoomId(null);
          setRoomCode(null);
          setRoomData(null);
          setSetupError("ROOM CLOSED BY HOST");
        }
      }
    }, (error) => {
      // Error handled by service
    });

    return () => unsubscribe();
  }, [roomId, user]);

  useEffect(() => {
    if (!musicRef.current) {
      musicRef.current = new Audio(SOUNDS.bgMusic);
      musicRef.current.loop = true;
    }

    musicRef.current.volume = musicVolume;

    const playMusic = () => {
      if (isMusicEnabled && musicRef.current) {
        musicRef.current.play().catch(e => console.log('Music play failed:', e));
      }
    };

    if (isMusicEnabled) {
      playMusic();
      // Add a one-time click listener to handle autoplay restrictions
      window.addEventListener('click', playMusic, { once: true });
      window.addEventListener('touchstart', playMusic, { once: true });
    } else {
      musicRef.current.pause();
    }

    return () => {
      if (musicRef.current) {
        musicRef.current.pause();
      }
      window.removeEventListener('click', playMusic);
      window.removeEventListener('touchstart', playMusic);
    };
  }, [isMusicEnabled, musicVolume]);

  const [setupError, setSetupError] = useState<string | null>(null);

  const handleModeClick = (mode: string) => {
    const isOnlineMode = mode === "GLOBAL ARENA" || mode === "FRIENDS CLUB";
    
    if (isOnlineMode && !isOnline) {
      setShowConnectivityModal(true);
      return;
    }

    if (mode === "FRIENDS CLUB" && (!user || user.isAnonymous)) {
      setSetupError("PLEASE LOGIN TO PLAY FRIENDS CLUB!");
      setShowLoginModal(true);
      return;
    }

    if (resumableRoom && resumableRoom.roomData.mode === mode) {
      const disconnectTimeStr = localStorage.getItem('ludoara_disconnect_time');
      const disconnectTime = disconnectTimeStr ? parseInt(disconnectTimeStr) : 0;
      const timeDiff = Date.now() - disconnectTime;

      // 2 minutes = 120,000 milliseconds
      if (timeDiff <= 120000) {
        // Resume active game
        setRoomId(resumableRoom.roomId);
        setRoomData(resumableRoom.roomData);
        setUserColor(resumableRoom.color);
        setPlayerCount(resumableRoom.roomData.playerCount);
        setSelectedMode(resumableRoom.roomData.mode);
        setSelectedAmount(resumableRoom.roomData.entryFee);
        setIsGameActive(true);
        setResumableRoom(null);
        return;
      } else {
        // Abandon stale game locally (Firebase handles actual timeout payout)
        console.log("Game abandoned due to 2 min timeout");
        localStorage.removeItem('activeRoomId');
        setResumableRoom(null);
      }
    }

    // Reset player count to 2 if 3 was selected and we're entering a mode that doesn't support 3 players
    if ((mode === "GLOBAL ARENA" || mode === "VS AI") && playerCount === 3) {
      setPlayerCount(2);
    }

    setSelectedMode(mode);
    setSelectedAmount(100);
    setSetupError(null);
    setPrivateClubTab('create');
    setRoomCode(null);
    setInputRoomCode('');
    setShowSetupModal(true);
  };

  const generateRoomCode = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const handleCreateRoom = async () => {
    if (!isOnline) {
      setSetupError("NO INTERNET CONNECTION");
      return;
    }
    if (!isUserDocReady) {
      setSetupError("INITIALIZING USER DATA...");
      return;
    }
    if (!user || user.isAnonymous) {
      setSetupError("PLEASE LOGIN TO CREATE ROOM!");
      setShowLoginModal(true);
      return;
    }
    const currentUserId = user.uid;
    const currentUserDisplayName = userName || 'Player';
    const currentUserPhoto = userPhoto || AVATARS.male[0];

    if (userCoins < selectedAmount) {
      setSetupError("NOT ENOUGH COINS!");
      return;
    }

    setIsCreatingRoom(true);
    setSetupError(null);
    setShowConfirmClose(false);
    try {
      console.log('Creating room with data:', { selectedAmount, playerCount, uid: currentUserId });
      const code = generateRoomCode();
      setUserColor('red');
      const roomData = {
        code,
        creatorId: currentUserId,
        creatorName: currentUserDisplayName,
        entryFee: selectedAmount,
        playerCount,
        isMicEnabled,
        status: 'waiting',
        players: [{
          id: currentUserId,
          uid: currentUserId,
          name: currentUserDisplayName,
          photo: currentUserPhoto,
          color: 'red',
          isAI: false
        }],
        gameData: {
          turn: 'red',
          gameState: 'rolling',
          diceValue: 1,
          tokenPositions: {
            red: [-1, -1, -1, -1],
            blue: [-1, -1, -1, -1],
            yellow: [-1, -1, -1, -1],
            green: [-1, -1, -1, -1]
          }
        }
      };

      const result = await gameService.createRoomWithTransaction(currentUserId, roomData, selectedAmount);
      if (result?.success) {
        console.log('Room created with ID:', result.roomId);
        setRoomId(result.roomId);
        setRoomCode(code);
        setRoomData(roomData);
        setSelectedMode("FRIENDS CLUB");
        setUserCoins(prev => prev - selectedAmount);
      }
    } catch (error: any) {
      console.error('Error creating room:', error);
      setSetupError(`FAILED TO CREATE ROOM: ${error.message || 'Unknown error'}`);
    } finally {
      setIsCreatingRoom(false);
    }
  };

  const handleJoinRoom = async () => {
    if (!isOnline) {
      setSetupError("NO INTERNET CONNECTION");
      return;
    }
    if (!isUserDocReady) {
      setSetupError("INITIALIZING USER DATA...");
      return;
    }
    if (!user) {
      setSetupError("PLEASE LOGIN TO JOIN ROOM!");
      return;
    }
    const currentUserId = user.uid;
    const currentUserDisplayName = userName || 'Player';
    const currentUserPhoto = userPhoto || AVATARS.male[0];

    if (!inputRoomCode || inputRoomCode.length !== 6) {
      setSetupError("ENTER VALID 6-DIGIT CODE");
      return;
    }

    setIsJoiningRoom(true);
    setSetupError(null);
    setShowConfirmClose(false);
    try {
      const querySnapshot = await gameService.findRoomByCode(inputRoomCode);

      if (querySnapshot.empty) {
        setSetupError("ROOM NOT FOUND OR ALREADY STARTED");
        return;
      }

      const roomDoc = querySnapshot.docs[0];
      const currentRoomData = roomDoc.data();

      if (userCoins < currentRoomData.entryFee) {
        setSetupError("NOT ENOUGH COINS!");
        return;
      }

      const existingPlayer = currentRoomData.players.find((p: any) => p.uid === currentUserId);
      if (existingPlayer) {
        // Already in room
        setSelectedAmount(currentRoomData.entryFee);
        setPlayerCount(currentRoomData.playerCount);
        setRoomId(roomDoc.id);
        setRoomCode(currentRoomData.code);
        setRoomData(currentRoomData);
        setSelectedMode("FRIENDS CLUB");
        setJoinSuccess("ALREADY IN THIS ROOM!");
        setTimeout(() => setJoinSuccess(null), 3000);
        return;
      }

      if (currentRoomData.players.length >= currentRoomData.playerCount) {
        setSetupError("ROOM IS FULL");
        return;
      }

      const colors: ('red' | 'blue' | 'yellow' | 'green')[] = ['red', 'blue', 'yellow', 'green'];
      const usedColors = currentRoomData.players.map((p: any) => p.color);
      const assignedColor = colors.find(c => !usedColors.includes(c)) || colors[currentRoomData.players.length % 4];
      setUserColor(assignedColor);

      const newPlayer = {
        id: currentUserId,
        uid: currentUserId,
        name: currentUserDisplayName,
        photo: currentUserPhoto,
        color: assignedColor
      };

      try {
        const result = await gameService.joinRoomWithTransaction(roomDoc.id, currentUserId, newPlayer, currentRoomData.entryFee);
        if (result?.success) {
          const updatedPlayers = result.updatedPlayers;
          setSelectedAmount(currentRoomData.entryFee);
          setPlayerCount(currentRoomData.playerCount);
          setRoomId(roomDoc.id);
          setRoomCode(currentRoomData.code);
          setRoomData({ ...currentRoomData, players: updatedPlayers });

          if (result.alreadyInRoom) {
            setJoinSuccess("ALREADY IN THIS ROOM!");
          } else {
            setUserCoins(prev => prev - currentRoomData.entryFee);
            setJoinSuccess("JOINED SUCCESSFULLY!");
          }

          setSelectedMode("FRIENDS CLUB");
          setTimeout(() => setJoinSuccess(null), 3000);
        }
      } catch (error: any) {
        throw error;
      }
    } catch (error) {
      console.error('Error joining room:', error);
      setSetupError("FAILED TO JOIN ROOM");
    } finally {
      setIsJoiningRoom(false);
    }
  };

  const handleCopyCode = () => {
    if (roomCode) {
      navigator.clipboard.writeText(roomCode);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  const handleShare = (platform: string) => {
    if (!roomCode) return;
    const text = `Join my Ludo Private Club! Room Code: ${roomCode}`;
    const url = window.location.href;

    let shareUrl = '';
    switch (platform) {
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`;
        break;
      case 'instagram':
        // Instagram doesn't have a direct share URL for web, usually just copy
        handleCopyCode();
        return;
      case 'snapchat':
        shareUrl = `https://www.snapchat.com/scan?attachmentUrl=${encodeURIComponent(url)}`;
        break;
    }
    if (shareUrl) window.open(shareUrl, '_blank');
  };

  return (
    <div className="h-[100dvh] w-full bg-mesh flex flex-col relative overflow-hidden font-sans text-white">
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-zinc-950 flex flex-col items-center justify-center gap-6"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 12 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-amber-500/20 blur-3xl rounded-full" />
              <div className="relative w-32 h-32 bg-gradient-to-br from-amber-400 to-amber-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-amber-500/20 border-4 border-white/20">
                <motion.div
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <Dices size={64} className="text-white" strokeWidth={2.5} />
                </motion.div>
              </div>
            </motion.div>

            <div className="flex flex-col items-center gap-2">
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-5xl font-black tracking-tighter text-white uppercase"
              >
                Ludo<span className="text-amber-500">ara</span>
              </motion.h1>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="h-1 w-32 bg-amber-500 rounded-full origin-center"
              />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-zinc-500 font-bold tracking-[0.3em] uppercase text-[10px]"
              >
                Unlimited Game Experience
              </motion.p>
            </div>

            <div className="absolute bottom-12 flex flex-col items-center gap-4">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 1, 0.3]
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 1,
                      delay: i * 0.2
                    }}
                    className="w-1.5 h-1.5 bg-emerald-500 rounded-full"
                  />
                ))}
              </div>
              <p className="text-zinc-600 text-[10px] font-black uppercase tracking-widest">Loading Experience</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isGameActive && selectedMode && (
          <Suspense fallback={
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90">
              <div className="w-16 h-16 sm:w-24 sm:h-24 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin" />
            </div>
          }>
            <LudoGame
              mode={selectedMode}
              amount={selectedAmount}
              userCoins={userCoins}
              userColor={userColor}
              playerCount={roomData?.playerCount || playerCount}
              displayName={userName}
              photoURL={userPhoto}
              isSfxEnabled={isSfxEnabled}
              setIsSfxEnabled={setIsSfxEnabled}
              isDiceRollEnabled={isDiceRollEnabled}
              diceRollVolume={diceRollVolume}
              isKillSoundEnabled={isKillSoundEnabled}
              killSoundVolume={killSoundVolume}
              isTokenMoveEnabled={isTokenMoveEnabled}
              tokenMoveVolume={tokenMoveVolume}
              isWinSoundEnabled={isWinSoundEnabled}
              winSoundVolume={winSoundVolume}
              isMusicEnabled={isMusicEnabled}
              musicVolume={musicVolume}
              isVibrationEnabled={isVibrationEnabled}
              isMicEnabled={isMicEnabled}
              setIsMicEnabled={setIsMicEnabled}
              gameSpeed={gameSpeed}
              language={language}
              tokenStyle={tokenStyle}
              roomId={roomId}
              initialRoomData={roomData}
              onExit={() => {
                setIsGameActive(false);
                setRoomId(null);
                setRoomCode(null);
                setRoomData(null);
                // Reset some matchmaking states
                setIsSearching(false);
                setSetupError(null);
                setJoinSuccess(null);
                // Clear active room from storage
                localStorage.removeItem('activeRoomId');
                // Don't reset userColor here as it might be used for the next game setup
              }}
            />
          </Suspense>
        )}
      </AnimatePresence>

      {/* Notifications Modal */}
      <Suspense fallback={null}>
        <NotificationsModal
          isOpen={showNotificationsModal}
          onClose={() => setShowNotificationsModal(false)}
          notifications={notifications}
          onMarkAsRead={handleMarkAsRead}
          onDelete={handleDeleteNotification}
          language={language}
        />
      </Suspense>

      {/* Top Navigation Bar */}
      <header className="px-3 sm:px-6 py-2 sm:py-4 pt-[calc(var(--safe-area-inset-top)+0.5rem)] flex flex-col gap-2 sm:gap-4 z-20 border-b border-white/5 bg-black/80 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setTempAvatar(userPhoto);
                setNewDisplayName(userName);
                setShowProfileModal(true);
              }}
              className="relative cursor-pointer"
            >
              <div className="w-9 h-9 sm:w-14 sm:h-14 rounded-lg sm:rounded-[1.25rem] bg-zinc-900 border border-white/10 overflow-hidden shadow-sm ring-4 ring-amber-500/10">
                <img
                  src={userPhoto || "https://picsum.photos/seed/ludo-pro/100/100"}
                  alt="Profile"
                  className="w-full h-full object-cover opacity-80 transition-transform duration-700 hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              {user && !user.isAnonymous && (
                <div className="absolute -bottom-0.5 -right-0.5 sm:-bottom-1.5 sm:-right-1.5 bg-gradient-to-br from-amber-400 to-amber-600 text-[6px] sm:text-[10px] font-black text-white px-1 sm:px-2 py-0.5 rounded-lg border-2 border-black shadow-md">
                  LVL 1
                </div>
              )}
            </motion.div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1 sm:gap-1.5">
                <Crown size={6} className={`sm:w-2.5 sm:h-2.5 ${user && !user.isAnonymous ? 'text-amber-500' : 'text-zinc-500'}`} fill="currentColor" />
                <span className={`text-[6px] sm:text-[10px] font-black uppercase tracking-[0.1em] sm:tracking-[0.3em] ${user && !user.isAnonymous ? 'text-amber-500' : 'text-zinc-500'}`}>
                  {user && !user.isAnonymous ? 'Elite Member' : 'Player'}
                </span>
              </div>
              <span className="text-[10px] sm:text-base font-black tracking-tight text-white font-display uppercase">
                {userName}
              </span>
              {(!user || user.isAnonymous) && (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="text-[8px] sm:text-[10px] font-bold text-cyan-500 text-left hover:underline"
                >
                  Login / Sign Up
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            {!isOnline && (
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-rose-500/10 border border-rose-500/20 mr-2">
                <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                <span className="text-[8px] sm:text-[10px] font-black text-rose-500 uppercase tracking-widest">Offline Mode</span>
              </div>
            )}
            <IconButton
              icon={Bell}
              badge={hasUnreadNotifications}
              onClick={() => setShowNotificationsModal(true)}
            />
            <IconButton
              icon={Settings}
              onClick={() => setShowSettingsModal(true)}
            />
          </div>
        </div>

        {/* Currency System - Professional Style */}
        <div className="flex gap-1.5 sm:gap-4">
          <div className="hover:scale-105 transition-transform cursor-default">
            <StatBadge icon={Gem} value={userDiamonds.toLocaleString()} color="text-cyan-500" bgColor="bg-cyan-500/10" />
          </div>
          <div className="hover:scale-105 transition-transform cursor-default">
            <StatBadge icon={Coins} value={userCoins.toLocaleString()} color="text-amber-500" bgColor="bg-amber-500/10" />
          </div>
        </div>
      </header>

      {/* Main Dashboard */}
      <main className="flex-1 px-4 sm:px-6 py-4 sm:py-8 flex flex-col justify-center gap-4 sm:gap-8 z-10 pb-24 sm:pb-32 overflow-y-auto scrollbar-hide pt-2">
        {/* Hero Section */}
        <section className="flex flex-col items-center text-center gap-2 sm:gap-4">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-4 sm:gap-6 mb-1 sm:mb-2">
              <div className="h-[1px] w-8 sm:w-16 bg-amber-500/30" />
              <span className="text-[8px] sm:text-[11px] font-black text-amber-500 uppercase tracking-[0.3em] font-display">{translations[language].ultimateExperience}</span>
              <div className="h-[1px] w-8 sm:w-16 bg-amber-500/30" />
            </div>
            <h1
              className="text-4xl sm:text-7xl font-black tracking-tighter text-white font-display uppercase leading-[0.85] drop-shadow-2xl select-none"
            >
              Ludo<span className="text-amber-500">ara</span>
            </h1>
            <p className="text-[10px] sm:text-[13px] font-medium text-zinc-500 uppercase tracking-[0.3em] mt-2">{translations[language].connectPlayWin}</p>
          </div>

          {/* Minimalist Dice Animation */}
          <div className="mt-4 sm:mt-6 relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 sm:w-24 sm:h-24 rounded-2xl sm:rounded-3xl bg-white border border-zinc-200 shadow-2xl flex items-center justify-center"
            >
              <div className="grid grid-cols-3 gap-1 sm:gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                  <div key={i} className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${[1, 3, 5, 7, 9].includes(i) ? 'bg-amber-500' : 'bg-zinc-100'}`} />
                ))}
              </div>
            </motion.div>
            <div className="absolute -inset-8 bg-amber-500/10 blur-3xl rounded-full -z-10" />
          </div>
        </section>

        {/* Game Modes Grid */}
        <section className="flex flex-col items-center gap-4 sm:gap-8 w-full max-w-lg mx-auto">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full">
            <GameModeButton
              icon={Zap}
              label={translations[language].globalArena}
              players={translations[language].online}
              accentColor="text-cyan-500"
              disabled={!isOnline}
              onClick={() => handleModeClick("GLOBAL ARENA")}
            />
            <GameModeButton
              icon={Users}
              label={translations[language].friendsClub}
              players={translations[language].online}
              accentColor="text-rose-500"
              disabled={!isOnline}
              onClick={() => handleModeClick("FRIENDS CLUB")}
            />
            <GameModeButton
              icon={Target}
              label={translations[language].vsAi}
              players="Offline"
              accentColor="text-amber-500"
              onClick={() => handleModeClick("VS AI")}
            />
            <GameModeButton
              icon={User}
              label={translations[language].localPlay}
              players="Offline"
              accentColor="text-zinc-400"
              onClick={() => handleModeClick("LOCAL PLAY")}
            />
          </div>
        </section>
      </main>

      {/* Bottom Navigation - Floating Style */}
      <div className="fixed bottom-6 sm:bottom-8 mb-safe left-1/2 -translate-x-1/2 w-[94%] sm:w-[90%] max-w-lg z-30">
        <nav className="glass px-4 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-3xl flex justify-between items-center shadow-2xl border-white/10">
          <NavItem icon={Home} label={translations[language].home} active />
          <NavItem icon={RotateCw} label={translations[language].spin} onClick={() => setShowSpinModal(true)} />
          <NavItem icon={Gift} label={translations[language].checkin} onClick={() => setShowDailyCheckinModal(true)} />
          <NavItem icon={Share2} label={translations[language].refer} onClick={() => setShowReferModal(true)} />
          <NavItem icon={Trophy} label={translations[language].events} onClick={() => setShowEventsModal(true)} />
          <NavItem icon={Users} label={translations[language].social} onClick={() => setShowSocialModal(true)} />
        </nav>
      </div>

      {/* Refer & Earn Modal */}
      <AnimatePresence>
        {showReferModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowReferModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md max-h-[85vh] bg-zinc-900 rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl border border-white/10 overflow-y-auto scrollbar-hide"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-orange-600" />

              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
                    <Share2 size={20} />
                  </div>
                  <h2 className="text-xl font-black tracking-tight text-white font-display">Refer & Earn</h2>
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowReferModal(false)}
                  className="p-2 rounded-xl bg-white/5 text-zinc-500 hover:text-white transition-all"
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-20 h-20 rounded-full bg-amber-500/10 flex items-center justify-center">
                  <Gift size={40} className="text-amber-500" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-black text-white uppercase tracking-tight">Invite Friends</h3>
                  <p className="text-xs font-medium text-zinc-500 leading-relaxed">
                    Share your referral link and earn <span className="text-amber-500 font-black">2,500 COINS</span> for every new user who joins!
                  </p>
                </div>

                <div className="w-full bg-white/5 p-4 rounded-2xl border border-white/5 flex flex-col gap-3">
                  <div className="flex flex-col items-start gap-1">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Your Referral Link</span>
                    <div className="w-full flex items-center gap-2 bg-black/40 p-3 rounded-xl border border-white/5">
                      <span className="flex-1 text-[10px] font-mono text-zinc-400 truncate">
                        {window.location.origin}/?ref={user?.uid || 'guest'}
                      </span>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(`${window.location.origin}/?ref=${user?.uid || 'guest'}`);
                          setCopySuccess(true);
                          setTimeout(() => setCopySuccess(false), 2000);
                        }}
                        className="p-1.5 rounded-lg bg-amber-500/20 text-amber-500 hover:bg-amber-500/30 transition-colors"
                      >
                        {copySuccess ? <Check size={14} /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => {
                        const text = `Play Ludoara with me and get 2,500 bonus coins! Join here: ${window.location.origin}/?ref=${user?.uid || 'guest'}`;
                        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
                      }}
                      className="flex flex-col items-center gap-2 p-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 transition-all group"
                    >
                      <div className="p-2 rounded-lg bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
                        <MessageCircle size={16} />
                      </div>
                      <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">WhatsApp</span>
                    </button>
                    <button
                      onClick={() => {
                        const text = `Play Ludoara with me and get 2,500 bonus coins! Join here: ${window.location.origin}/?ref=${user?.uid || 'guest'}`;
                        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank');
                      }}
                      className="flex flex-col items-center gap-2 p-3 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 transition-all group"
                    >
                      <div className="p-2 rounded-lg bg-cyan-500 text-white shadow-lg shadow-cyan-500/20 group-hover:scale-110 transition-transform">
                        <Twitter size={16} />
                      </div>
                      <span className="text-[8px] font-black text-cyan-500 uppercase tracking-widest">Twitter</span>
                    </button>
                    <button
                      onClick={() => {
                        const text = `Play Ludoara with me and get 2,500 bonus coins! Join here: ${window.location.origin}/?ref=${user?.uid || 'guest'}`;
                        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.origin + '/?ref=' + (user?.uid || 'guest'))}`, '_blank');
                      }}
                      className="flex flex-col items-center gap-2 p-3 rounded-xl bg-blue-600/10 hover:bg-blue-600/20 transition-all group"
                    >
                      <div className="p-2 rounded-lg bg-blue-600 text-white shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform">
                        <Facebook size={16} />
                      </div>
                      <span className="text-[8px] font-black text-blue-600 uppercase tracking-widest">Facebook</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  Bonus coins added instantly on registration
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showSettingsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSettingsModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md max-h-[85vh] bg-zinc-900 rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl border border-white/10 overflow-y-auto scrollbar-hide"
            >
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
                  onClick={() => setShowSettingsModal(false)}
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
                          href="https://youtube.com/@jerrykvideo?si=-b7ypDdq_VWAaYVi"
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
                          href="https://www.instagram.com/__crazy__jerry?igsh=MTkzcmY1eDgyOXZlNA=="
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
                          setShowSettingsModal(false);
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
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Spin Modal */}
      <Modal
        isOpen={showSpinModal}
        onClose={() => !isSpinning && setShowSpinModal(false)}
        title="Lucky Spin"
      >
        <div className="flex items-center justify-center gap-2 -mt-4 mb-4">
          <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
            {DAILY_SPIN_LIMIT - dailySpinCount} Spins Left Today
          </span>
        </div>

        <div className="relative w-48 h-48 sm:w-64 sm:h-64 flex-shrink-0 flex items-center justify-center aspect-square mx-auto">
          <motion.div
            animate={{ rotate: spinRotation }}
            transition={{ duration: 4, ease: "circOut" }}
            className="w-full h-full rounded-full border-8 border-zinc-800 relative overflow-hidden shadow-2xl will-change-transform"
            style={{
              background: 'conic-gradient(from 0deg, #f59e0b 0deg 60deg, #d97706 60deg 120deg, #f59e0b 120deg 180deg, #d97706 180deg 240deg, #f59e0b 240deg 300deg, #d97706 300deg 360deg)',
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'hidden'
            }}
          >
            {rewards.map((val, i) => (
              <div
                key={i}
                className="absolute inset-0 w-full h-full flex flex-col items-center pt-2 sm:pt-4 z-10"
                style={{ transform: `rotate(${i * 60 + 30}deg)` }}
              >
                <div className="flex flex-col items-center gap-0.5">
                  <span className="text-white font-black text-[14px] sm:text-[18px] drop-shadow-lg whitespace-nowrap uppercase tracking-tighter">
                    {val === 0 ? '0' : val}
                  </span>
                  {val > 0 ? (
                    <Coins size={14} className="text-amber-400 drop-shadow-lg" />
                  ) : (
                    <span className="text-[10px] font-bold text-zinc-300 uppercase">Sad</span>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
          {/* Arrow / Pin */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 w-6 h-10 bg-white rounded-b-full shadow-xl z-30 flex items-center justify-center border-2 border-zinc-800">
            <div className="w-1.5 h-6 bg-zinc-200 rounded-full" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-12 h-12 bg-zinc-900 rounded-full border-4 border-amber-500 shadow-xl z-20 flex items-center justify-center">
              <RotateCw className={`text-amber-500 ${isSpinning ? 'animate-spin' : ''}`} size={24} />
            </div>
          </div>
        </div>

        {spinResult !== null && !isSpinning && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-2"
          >
            {spinResult > 0 ? (
              <>
                <span className="text-amber-500 font-black text-xl">CONGRATULATIONS!</span>
                <div className="flex items-center gap-2 bg-amber-500/10 px-4 py-2 rounded-full border border-amber-500/20">
                  <Coins className="text-amber-500" size={20} />
                  <span className="text-white font-black">+{spinResult} Coins</span>
                </div>
              </>
            ) : (
              <>
                <span className="text-zinc-500 font-black text-xl">OH NO!</span>
                <div className="flex items-center gap-2 bg-zinc-500/10 px-4 py-2 rounded-full border border-zinc-500/20">
                  <span className="text-zinc-400 font-black">Better Luck Next Time!</span>
                </div>
              </>
            )}
          </motion.div>
        )}

        <button
          disabled={isSpinning || dailySpinCount >= DAILY_SPIN_LIMIT}
          onClick={handleSpin}
          className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl text-white font-black uppercase tracking-widest shadow-lg shadow-amber-500/20 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98] transition-all mt-4"
        >
          {isSpinning ? 'Spinning...' : dailySpinCount >= DAILY_SPIN_LIMIT ? 'Limit Reached' : 'Spin Now'}
        </button>
      </Modal>

      {/* Refer & Earn Modal */}
      <Modal
        isOpen={showReferModal}
        onClose={() => setShowReferModal(false)}
        title="Refer & Earn"
        description={`Invite friends and get ${REFERRAL_BONUS} bonus coins!`}
        icon={Share2}
      >
        <div className="w-full bg-white/5 p-4 rounded-2xl border border-white/10 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Your Refer Link</span>
          </div>
          <div className="flex items-center gap-2 bg-black/40 p-3 rounded-xl border border-white/5 overflow-hidden">
            <span className="text-xs text-white font-medium truncate flex-1">
              {window.location.origin}/?ref={user?.uid || 'guest'}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 w-full">
          <button
            onClick={async () => {
              const url = `${window.location.origin}/?ref=${user?.uid || 'guest'}`;
              const text = `Join me on Ludoara and get ${REFERRAL_BONUS} coins bonus! Play the ultimate Ludo experience.`;

              if (navigator.share) {
                try {
                  await navigator.share({
                    title: 'Ludoara Referral',
                    text: text,
                    url: url,
                  });
                } catch (err) {
                  console.error('Share failed:', err);
                }
              } else {
                navigator.clipboard.writeText(`${text} ${url}`);
                alert('Referral link copied to clipboard!');
              }
            }}
            className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl text-white font-black uppercase tracking-widest shadow-lg shadow-amber-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <Share2 size={20} />
            Share Now
          </button>

          <div className="grid grid-cols-3 gap-3 w-full">
            <button
              onClick={() => {
                const url = `${window.location.origin}/?ref=${user?.uid || 'guest'}`;
                const text = `Join me on Ludoara and get ${REFERRAL_BONUS} coins bonus!`;
                window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
              }}
              className="py-3 bg-[#25D366]/10 border border-[#25D366]/20 rounded-xl flex items-center justify-center text-[#25D366] hover:bg-[#25D366]/20 transition-all"
            >
              <MessageCircle size={20} />
            </button>
            <button
              onClick={() => {
                const url = `${window.location.origin}/?ref=${user?.uid || 'guest'}`;
                const text = `Join me on Ludoara and get ${REFERRAL_BONUS} coins bonus!`;
                window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
              }}
              className="py-3 bg-[#1DA1F2]/10 border border-[#1DA1F2]/20 rounded-xl flex items-center justify-center text-[#1DA1F2] hover:bg-[#1DA1F2]/20 transition-all"
            >
              <Twitter size={20} />
            </button>
            <button
              onClick={() => {
                const url = `${window.location.origin}/?ref=${user?.uid || 'guest'}`;
                window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
              }}
              className="py-3 bg-[#4267B2]/10 border border-[#4267B2]/20 rounded-xl flex items-center justify-center text-[#4267B2] hover:bg-[#4267B2]/20 transition-all"
            >
              <Facebook size={20} />
            </button>
          </div>
        </div>
      </Modal>

      {/* Leaderboard Modal */}
      <Modal
        isOpen={showEventsModal}
        onClose={() => setShowEventsModal(false)}
        title="Leaderboard"
        description="Top players of the week"
        maxWidth="max-w-md"
        centered={false}
      >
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
      </Modal>

      {/* Social Modal (Friends) */}
      <AnimatePresence>
        {showSocialModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSocialModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-zinc-900 rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl border border-white/10 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500 to-pink-600" />
              <div className="flex justify-between items-center">
                <div className="flex flex-col gap-1">
                  <h2 className="text-2xl font-black uppercase tracking-tighter text-white font-display">Social</h2>
                  <p className="text-xs text-zinc-500 font-medium">Connect with your friends</p>
                </div>
                <button onClick={() => setShowSocialModal(false)} className="p-2 rounded-full bg-white/5 text-zinc-400 hover:text-white transition-colors">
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
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showStoreModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowStoreModal(false)}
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
                <div className="flex flex-col gap-1">
                  <h2 className="text-2xl font-black uppercase tracking-tighter text-white font-display">Store</h2>
                  <p className="text-xs text-zinc-500 font-medium">Get more coins and diamonds</p>
                </div>
                <button onClick={() => setShowStoreModal(false)} className="p-2 rounded-full bg-white/5 text-zinc-400 hover:text-white transition-colors">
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
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showDailyCheckinModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDailyCheckinModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md max-h-[85vh] bg-zinc-900 rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl border border-white/10 overflow-y-auto scrollbar-hide"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-600" />

              <div className="flex justify-between items-center">
                <div className="flex flex-col gap-1">
                  <h2 className="text-2xl font-black uppercase tracking-tighter text-white font-display">{translations[language].dailyCheckin}</h2>
                  <p className="text-xs text-zinc-500 font-medium">{(translations[language].missedADay || '').split(',')[0]}</p>
                </div>
                <div className="p-3 rounded-2xl bg-emerald-500/20">
                  <Gift className="text-emerald-500" size={24} />
                </div>
              </div>

              <div className="grid grid-cols-4 gap-3">
                {dailyRewards.map((reward, i) => {
                  const today = new Date().toISOString().split('T')[0];
                  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

                  // Streak reset logic if missed a day
                  const isMissed = lastCheckinDate && lastCheckinDate !== today && lastCheckinDate !== yesterday;
                  const effectiveStreak = isMissed ? 0 : checkinStreak;

                  const isClaimed = lastCheckinDate === today && i < (effectiveStreak % 7 || 7) && i < (effectiveStreak % 7 === 0 ? 7 : effectiveStreak % 7);
                  // More precise isClaimed: if we checked in today, the current day in the streak is claimed.
                  const currentStreakDay = (effectiveStreak - 1) % 7;
                  const claimedThisCycle = lastCheckinDate === today ? currentStreakDay : -1;

                  const isActuallyClaimed = i <= claimedThisCycle && lastCheckinDate === today;
                  const isPastDay = i < (effectiveStreak % 7) && !isActuallyClaimed;
                  const isCurrentDay = i === (effectiveStreak % 7) && lastCheckinDate !== today;
                  const isLocked = i > (effectiveStreak % 7) || (lastCheckinDate === today && i > currentStreakDay);

                  return (
                    <motion.button
                      key={i}
                      whileHover={isCurrentDay ? { scale: 1.05 } : {}}
                      whileTap={isCurrentDay ? { scale: 0.95 } : {}}
                      disabled={!isCurrentDay}
                      onClick={() => {
                        if (!isCurrentDay) return;

                        // Double check streak reset on click
                        let finalStreak = effectiveStreak;
                        if (isMissed) {
                          finalStreak = 0;
                        }

                        const newStreak = finalStreak + 1;
                        const newCoins = userCoins + reward.coins;
                        const newDiamonds = userDiamonds + reward.diamonds;

                        setUserCoins(newCoins);
                        setUserDiamonds(newDiamonds);
                        setCheckinStreak(newStreak);
                        setLastCheckinDate(today);

                        localStorage.setItem('lastCheckinDate', today);
                        localStorage.setItem('checkinStreak', newStreak.toString());

                        if (user) {
                          userService.updateUserData(user.uid, {
                            coins: newCoins,
                            diamonds: newDiamonds,
                            checkinStreak: newStreak,
                            lastCheckinDate: today
                          });
                        }
                        setShowDailyCheckinModal(false);
                      }}
                      className={`flex flex-col items-center gap-1 p-2 rounded-2xl border transition-all ${isActuallyClaimed
                          ? 'bg-zinc-800 border-zinc-700 opacity-50 cursor-not-allowed'
                          : isCurrentDay
                            ? 'bg-emerald-500/20 border-emerald-500/30 ring-2 ring-emerald-500/20'
                            : isLocked
                              ? 'bg-white/5 border-white/10 opacity-40 grayscale'
                              : 'bg-emerald-500/10 border-emerald-500/20 opacity-60'
                        } ${i === 6 ? 'col-span-2' : ''}`}
                    >
                      <span className="text-[8px] font-black text-zinc-500 uppercase">{translations[language].day} {i + 1}</span>
                      <div className="flex flex-col items-center gap-0.5">
                        <div className="flex items-center gap-1">
                          <Coins className="text-amber-500" size={12} />
                          <span className="text-[10px] font-black text-white">{reward.coins}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Gem className="text-cyan-500" size={12} />
                          <span className="text-[10px] font-black text-white">{reward.diamonds}</span>
                        </div>
                      </div>
                      {isActuallyClaimed ? (
                        <span className="text-[8px] font-bold text-emerald-500 uppercase">{translations[language].claimed}</span>
                      ) : isCurrentDay ? (
                        <span className="text-[8px] font-bold text-amber-500 uppercase">{translations[language].claim}</span>
                      ) : (
                        <span className="text-[8px] font-bold text-zinc-600 uppercase">{translations[language].locked}</span>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              <button
                onClick={() => setShowDailyCheckinModal(false)}
                className="w-full py-4 bg-zinc-800 rounded-2xl text-white font-black uppercase tracking-widest hover:bg-zinc-700 transition-colors"
              >
                {translations[language].close}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Profile Modal */}
      <AnimatePresence>
        {showProfileModal && user && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowProfileModal(false);
                setIsEditingName(false);
              }}
              className="absolute inset-0 bg-black/80"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md max-h-[85vh] sm:max-h-[90vh] bg-zinc-900 rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col gap-4 sm:gap-6 overflow-y-auto scrollbar-hide shadow-2xl border border-white/10"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-amber-500" />

              <div className="flex justify-between items-center">
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white font-display uppercase">Profile</h2>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setShowProfileModal(false);
                    setIsEditingName(false);
                  }}
                  className="p-2 sm:p-3 rounded-xl bg-white/5 text-zinc-500 hover:text-white transition-all duration-300"
                >
                  <X size={20} className="sm:w-6 sm:h-6" />
                </motion.button>
              </div>

              <div className="flex items-center gap-4 sm:gap-6">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-zinc-800 border border-white/10 overflow-hidden shadow-xl relative group">
                  <img
                    src={tempAvatar || userPhoto || "https://picsum.photos/seed/ludo-pro/100/100"}
                    alt="Profile"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {isEditingName && tempAvatar !== (user?.isAnonymous ? AVATARS.male[0] : user?.photoURL) && (
                    <button
                      onClick={() => setTempAvatar(user?.isAnonymous ? AVATARS.male[0] : user?.photoURL)}
                      className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <RotateCcw size={20} className="text-white" />
                      <span className="text-[8px] font-bold text-white uppercase">Reset</span>
                    </button>
                  )}
                  {!isEditingName && (
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Edit2 size={20} className="text-white" />
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    {isEditingName ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={newDisplayName}
                          onChange={(e) => setNewDisplayName(e.target.value)}
                          className="bg-white/5 border border-white/20 rounded-lg px-3 py-1 text-white font-bold text-sm focus:outline-none focus:border-amber-500"
                          autoFocus
                        />
                        <button
                          onClick={handleUpdateProfile}
                          className="p-1.5 bg-amber-500 text-black rounded-lg hover:bg-amber-400 transition-colors"
                        >
                          <Check size={16} />
                        </button>
                        <button
                          onClick={() => {
                            setIsEditingName(false);
                            setNewDisplayName(userName);
                            setTempAvatar(userPhoto);
                          }}
                          className="p-1.5 bg-white/5 text-zinc-400 rounded-lg hover:bg-white/10 transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="text-xl sm:text-2xl font-black text-white uppercase font-display">{userName}</span>
                        <button
                          onClick={() => setIsEditingName(true)}
                          className="p-1.5 text-zinc-500 hover:text-amber-500 transition-colors"
                        >
                          <Edit2 size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-zinc-500">{user.email || 'Guest Account'}</span>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1.5 bg-amber-500/10 px-2 py-1 rounded-lg border border-amber-500/20">
                      <Coins size={14} className="text-amber-500" />
                      <span className="text-xs sm:text-sm font-black text-amber-500">{userCoins.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {isEditingName && (
                <div className="flex flex-col gap-4">
                  {!user?.isAnonymous && user?.photoURL && (
                    <div>
                      <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Social Profile</span>
                      <button
                        onClick={() => setTempAvatar(user.photoURL)}
                        className={`w-full flex items-center gap-3 p-2 rounded-xl border-2 transition-all ${tempAvatar === user.photoURL ? 'border-amber-500 bg-amber-500/10' : 'border-white/10 hover:border-white/30 bg-white/5'}`}
                      >
                        <img src={user.photoURL} alt="Social" className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                        <div className="flex flex-col items-start">
                          <span className="text-xs font-bold text-white">Use Original DP</span>
                          <span className="text-[10px] text-zinc-500">Revert to social profile picture</span>
                        </div>
                      </button>
                    </div>
                  )}

                  {user?.isAnonymous && (
                    <div>
                      <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Default Profile</span>
                      <button
                        onClick={() => setTempAvatar(AVATARS.male[0])}
                        className={`w-full flex items-center gap-3 p-2 rounded-xl border-2 transition-all ${tempAvatar === AVATARS.male[0] ? 'border-amber-500 bg-amber-500/10' : 'border-white/10 hover:border-white/30 bg-white/5'}`}
                      >
                        <img src={AVATARS.male[0]} alt="Default" className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                        <div className="flex flex-col items-start">
                          <span className="text-xs font-bold text-white">Use Default Avatar</span>
                          <span className="text-[10px] text-zinc-500">Standard guest profile picture</span>
                        </div>
                      </button>
                    </div>
                  )}

                  <div>
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Male Avatars</span>
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                      {AVATARS.male.map((url, idx) => (
                        <button
                          key={`male-${idx}`}
                          onClick={() => setTempAvatar(url)}
                          className={`flex-shrink-0 w-12 h-12 rounded-xl border-2 transition-all ${tempAvatar === url ? 'border-amber-500 scale-110' : 'border-white/10 hover:border-white/30'}`}
                        >
                          <img src={url} alt="Avatar" className="w-full h-full object-cover rounded-lg" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Female Avatars</span>
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                      {AVATARS.female.map((url, idx) => (
                        <button
                          key={`female-${idx}`}
                          onClick={() => setTempAvatar(url)}
                          className={`flex-shrink-0 w-12 h-12 rounded-xl border-2 transition-all ${tempAvatar === url ? 'border-amber-500 scale-110' : 'border-white/10 hover:border-white/30'}`}
                        >
                          <img src={url} alt="Avatar" className="w-full h-full object-cover rounded-lg" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Fantasy Avatars</span>
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                      {AVATARS.fantasy.map((url, idx) => (
                        <button
                          key={`fantasy-${idx}`}
                          onClick={() => setTempAvatar(url)}
                          className={`flex-shrink-0 w-12 h-12 rounded-xl border-2 transition-all ${tempAvatar === url ? 'border-amber-500 scale-110' : 'border-white/10 hover:border-white/30'}`}
                        >
                          <img src={url} alt="Avatar" className="w-full h-full object-cover rounded-lg" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Abstract Avatars</span>
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                      {AVATARS.abstract.map((url, idx) => (
                        <button
                          key={`abstract-${idx}`}
                          onClick={() => setTempAvatar(url)}
                          className={`flex-shrink-0 w-12 h-12 rounded-xl border-2 transition-all ${tempAvatar === url ? 'border-amber-500 scale-110' : 'border-white/10 hover:border-white/30'}`}
                        >
                          <img src={url} alt="Avatar" className="w-full h-full object-cover rounded-lg" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-1">Level</span>
                  <span className="text-2xl font-black text-white font-display">1</span>
                </div>
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-1">Wins</span>
                  <span className="text-2xl font-black text-white font-display">0</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  if (user?.isAnonymous) {
                    setShowLoginModal(true);
                    setShowProfileModal(false);
                  } else {
                    setShowLogoutConfirm(true);
                  }
                }}
                className={`w-full py-4 font-black uppercase tracking-widest rounded-2xl transition-all duration-300 ${user?.isAnonymous
                    ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 hover:bg-emerald-500/20'
                    : 'bg-rose-500/10 border border-rose-500/20 text-rose-500 hover:bg-rose-500/20'
                  }`}
              >
                {user?.isAnonymous ? 'Login Account' : 'Logout Account'}
              </motion.button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Confirm Save Modal */}
      <Modal
        isOpen={showConfirmSave}
        onClose={() => setShowConfirmSave(false)}
        title="Save Changes?"
        description="Are you sure you want to update your profile?"
        icon={Edit2}
      >
        <div className="flex gap-4 w-full">
          <button
            onClick={confirmUpdateProfile}
            className="flex-1 py-4 bg-amber-500 text-black font-black uppercase tracking-widest rounded-2xl hover:bg-amber-400 transition-all"
          >
            Yes, Save
          </button>
          <button
            onClick={() => setShowConfirmSave(false)}
            className="flex-1 py-4 bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all"
          >
            No, Cancel
          </button>
        </div>
      </Modal>

      {/* Logout Confirm Modal */}
      <Modal
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        title="Logout Account?"
        description="Are you sure you want to logout from your account?"
        icon={LogOut}
      >
        <div className="flex gap-4 w-full">
          <button
            onClick={() => {
              authService.logout();
              setShowLogoutConfirm(false);
              setShowSettingsModal(false);
              setShowProfileModal(false);
            }}
            className="flex-1 py-4 bg-rose-500 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-rose-400 transition-all"
          >
            Yes, Logout
          </button>
          <button
            onClick={() => setShowLogoutConfirm(false)}
            className="flex-1 py-4 bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all"
          >
            No, Cancel
          </button>
        </div>
      </Modal>

      {/* Privacy Policy Modal */}
      <AnimatePresence>
        {showPrivacyModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPrivacyModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-zinc-900 rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl border border-white/10 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500" />
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-black uppercase tracking-tighter text-white font-display">Privacy Policy</h2>
                <button onClick={() => setShowPrivacyModal(false)} className="p-2 rounded-full bg-white/5 text-zinc-400 hover:text-white transition-colors">
                  <X size={20} />
                </button>
              </div>
              <div className="overflow-y-auto max-h-[60vh] pr-4 space-y-4 text-zinc-400 text-sm leading-relaxed scrollbar-hide">
                <p className="text-white font-bold">Effective Date: April 10, 2026</p>
                <p>Welcome to Ludoara. Your privacy is paramount. This detailed policy outlines how we handle data to ensure a world-class gaming experience while maintaining strict Play Store safety standards.</p>

                <h3 className="text-white font-bold uppercase tracking-widest text-xs">1. Information We Collect</h3>
                <p>We collect display names, profile pictures, and game statistics. When utilizing Google, Facebook, or Phone authentication, we retrieve unique identifiers to sync your progress across devices via Firebase.</p>

                <h3 className="text-white font-bold uppercase tracking-widest text-xs">2. Advanced Data Safety</h3>
                <p>Your data is encrypted both in transit and at rest. We utilize AES-256 encryption protocols and SSL layers to prevent unauthorized access. Guest data remains exclusively on your physical device.</p>

                <h3 className="text-white font-bold uppercase tracking-widest text-xs">3. Virtual Currency Standards</h3>
                <p>Coins and Diamonds in Ludoara are virtual rewards with **no real-world monetary value**. They cannot be purchased with real money (except via official store channels) and are non-convertible to cash.</p>

                <h3 className="text-white font-bold uppercase tracking-widest text-xs">4. Third-Party Analytics</h3>
                <p>We use Firebase Analytics to track crashes and performance metrics. No personally identifiable information (PII) is sold or shared with any external marketing brokers.</p>

                <h3 className="text-white font-bold uppercase tracking-widest text-xs">5. Data Deletion</h3>
                <p>Users can request account deletion at any time. Sending an email to support will result in the permanent removal of all cloud-synced game progress and social identifiers within 48 hours.</p>

                <h3 className="text-white font-bold uppercase tracking-widest text-xs">6. Child Safety</h3>
                <p>Ludoara is designed for a general audience. We do not knowingly collect information from children under the age of 13 without appropriate parental safeguards.</p>

                <h3 className="text-white font-bold uppercase tracking-widest text-xs">7. Contact Policy</h3>
                <p>For transparency or legal inquiries, reach out to our Developer Ajay at: <span className="text-emerald-500 font-bold">ajaysi8445@gmail.com</span></p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Terms of Service Modal */}
      <AnimatePresence>
        {showTermsModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowTermsModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-zinc-900 rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl border border-white/10 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-amber-500" />
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-black uppercase tracking-tighter text-white font-display">Terms of Service</h2>
                <button onClick={() => setShowTermsModal(false)} className="p-2 rounded-full bg-white/5 text-zinc-400 hover:text-white transition-colors">
                  <X size={20} />
                </button>
              </div>
              <div className="overflow-y-auto max-h-[60vh] pr-4 space-y-4 text-zinc-400 text-sm leading-relaxed scrollbar-hide">
                <p className="text-white font-bold">Last Updated: April 10, 2026</p>
                <p>By using Ludoara, you agree to these comprehensive terms. Ludoara provides a social gaming platform intended for entertainment purposes only.</p>

                <h3 className="text-white font-bold uppercase tracking-widest text-xs">1. Fair Play Integrity</h3>
                <p>Cheating, using mods, or utilizing scripts to manipulate dice rolls is strictly forbidden. We use automated detection; violations result in a permanent ban and forfeiture of all virtual balances.</p>

                <h3 className="text-white font-bold uppercase tracking-widest text-xs">2. Virtual Assets & Economy</h3>
                <p>Coins and Diamonds represent in-game progress. They have no cash value and are non-transferable between accounts. Developer Ajay reserves the right to reset or adjust balances for technical balance.</p>

                <h3 className="text-white font-bold uppercase tracking-widest text-xs">3. User Responsibility</h3>
                <p>You are responsible for the security of your login credentials. We are not responsible for coin loss due to shared accounts or device theft.</p>

                <h3 className="text-white font-bold uppercase tracking-widest text-xs">4. Prohibited Behavior</h3>
                <p>Toxic behavior, hate speech, or harassment in the Friends Club voice chat or Global chat will result in immediate social feature restriction or account termination.</p>

                <h3 className="text-white font-bold uppercase tracking-widest text-xs">5. Intellectual Property</h3>
                <p>All designs, animations, and the 'Ludoara' brand are the intellectual property of developer Ajay. Unauthorized distribution or cloning is prohibited.</p>

                <h3 className="text-white font-bold uppercase tracking-widest text-xs">6. In-App Purchases</h3>
                <p>Any purchases made via official store channels are subject to Play Store refund policies. Completed matches or consumed virtual items are non-refundable.</p>

                <h3 className="text-white font-bold uppercase tracking-widest text-xs">7. Governing Law</h3>
                <p>These terms are governed by the laws applicable to Global Play Store distribution and international software standards.</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* About Modal */}
      <AnimatePresence>
        {showAboutModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAboutModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-zinc-900 rounded-3xl p-6 sm:p-8 flex flex-col items-center gap-6 shadow-2xl border border-white/10 overflow-hidden text-center"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-amber-500" />
              <div className="w-20 h-20 bg-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/20">
                <Dices size={40} className="text-black" />
              </div>
              <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-black uppercase tracking-tighter text-white font-display">Ludoara</h2>
                <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.3em]">v1.0.0</span>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Ludoara is a premium online multiplayer game designed to bring friends and family together. Experience the classic board game with modern graphics, real-time voice chat, and global competition.
              </p>
              <div className="w-full h-[1px] bg-white/5" />
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Developed By</span>
                <span className="text-lg font-black text-white font-display">Ajay</span>
              </div>
              <button
                onClick={() => setShowAboutModal(false)}
                className="w-full py-4 bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Help & Contact Modal */}
      <AnimatePresence>
        {showHelpModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHelpModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md max-h-[85vh] bg-zinc-900 rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl border border-white/10 overflow-y-auto scrollbar-hide"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-amber-500" />
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-black uppercase tracking-tighter text-white font-display">{translations[language].helpContact}</h2>
                <button onClick={() => setShowHelpModal(false)} className="p-2 rounded-full bg-white/5 text-zinc-400 hover:text-white transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col gap-6 items-center text-center py-4">
                <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500 shadow-lg shadow-amber-500/10">
                  <HelpCircle size={40} />
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-black text-white font-display uppercase tracking-widest">Need Assistance?</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Our support team is available 24/7 to help you with any issues, feedback, or inquiries.
                  </p>
                </div>

                <div className="w-full grid grid-cols-1 gap-3">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-2 items-start text-left">
                    <span className="text-[9px] font-black text-amber-500 uppercase tracking-widest">How to play?</span>
                    <p className="text-[10px] text-zinc-500">Pick a game mode, enter the required coins, and roll the dice. Move all 4 tokens to the home to win the total prize pool!</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-2 items-start text-left">
                    <span className="text-[9px] font-black text-cyan-500 uppercase tracking-widest">What are Diamonds?</span>
                    <p className="text-[10px] text-zinc-500">Diamonds permit you to use Special Spins or purchase premium Goti styles in the Match Setup menu.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-2 items-start text-left">
                    <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Global Arena?</span>
                    <p className="text-[10px] text-zinc-500">Global Arena matches you with real players worldwide instantly. Ensure a stable internet connection for smooth play.</p>
                  </div>
                </div>

                <div className="w-full p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Official Support</span>
                    <a
                      href="mailto:ajaysi8445@gmail.com"
                      className="text-lg font-black text-amber-500 hover:text-amber-400 transition-colors font-display"
                    >
                      ajaysi8445@gmail.com
                    </a>
                  </div>

                  <div className="h-px bg-white/5 w-full" />

                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Developer Credits</span>
                    <span className="text-sm font-black text-white uppercase tracking-widest italic font-display">AJAY</span>
                    <span className="text-[8px] text-zinc-600 font-bold uppercase">Ludoara Build v1.0.0</span>
                  </div>
                </div>

                <button
                  onClick={() => setShowHelpModal(false)}
                  className="w-full py-4 bg-gradient-to-r from-amber-600 to-orange-700 text-white font-black uppercase tracking-widest rounded-2xl hover:opacity-90 transition-all shadow-lg shadow-amber-500/20"
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <Suspense fallback={null}>
        <LoginModal
          isOpen={showLoginModal}
          onClose={() => {
            setShowLoginModal(false);
            setPhoneAuthStep('options');
            setPhoneError('');
          }}
          authMode={authMode}
          setAuthMode={setAuthMode}
          phoneAuthStep={phoneAuthStep}
          setPhoneAuthStep={setPhoneAuthStep}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          phoneNumber={phoneNumber}
          setPhoneNumber={setPhoneNumber}
          countryCode={countryCode}
          setCountryCode={setCountryCode}
          otp={otp}
          setOtp={setOtp}
          phoneError={phoneError}
          authError={authError}
          isAuthLoading={isAuthLoading}
          handleEmailLogin={handleEmailLogin}
          handleEmailSignUp={handleEmailSignUp}
          handlePasswordReset={handlePasswordReset}
          handleGoogleLogin={handleGoogleLogin}
          handleFacebookLogin={handleFacebookLogin}
          handleSendOtp={handleSendOtp}
          handleVerifyOtp={handleVerifyOtp}
          handleGuestLogin={handleGuestLogin}
          otpMethod={otpMethod}
          setOtpMethod={setOtpMethod}
        />
      </Suspense>

      {/* Auth Error Banner */}
      <AnimatePresence>
        {authError && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 left-4 right-4 z-[10000] flex justify-center pointer-events-none"
          >
            <div className="bg-red-500/90 backdrop-blur-md text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/20 pointer-events-auto">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <X size={16} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-70">Login Error</span>
                <span className="text-xs font-bold">{authError}</span>
              </div>
              <button
                onClick={() => setAuthError(null)}
                className="ml-2 p-1 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showSetupModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSetupModal(false)}
              className="absolute inset-0 bg-black/80"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-zinc-900 rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col gap-4 sm:gap-6 overflow-y-auto max-h-[90vh] shadow-2xl border border-white/10 scrollbar-hide"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-amber-500" />

              <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-[9px] sm:text-[11px] font-black text-amber-500 uppercase tracking-widest font-display">{selectedMode}</span>
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white font-display">Match Setup</h2>
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setShowSetupModal(false);
                    setShowConfirmClose(false);
                  }}
                  className="p-2 rounded-xl bg-white/5 text-zinc-500 hover:text-white transition-all duration-300"
                >
                  <X size={20} className="sm:w-6 sm:h-6" />
                </motion.button>
              </div>

              <div className="flex flex-col gap-5 sm:gap-6">
                {selectedMode === "FRIENDS CLUB" && (
                  <div className="flex flex-col gap-4">
                    {/* Tab Selector */}
                    {!roomCode && (
                      <div className="flex p-1 bg-white/5 rounded-xl border border-white/5">
                        <button
                          onClick={() => setPrivateClubTab('create')}
                          className={`flex-1 py-2 rounded-lg font-display font-black text-[10px] uppercase tracking-widest transition-all ${privateClubTab === 'create' ? 'bg-amber-500 text-white shadow-lg' : 'text-zinc-500 hover:text-white'
                            }`}
                        >
                          Create Room
                        </button>
                        <button
                          onClick={() => setPrivateClubTab('join')}
                          className={`flex-1 py-2 rounded-lg font-display font-black text-[10px] uppercase tracking-widest transition-all ${privateClubTab === 'join' ? 'bg-amber-500 text-white shadow-lg' : 'text-zinc-500 hover:text-white'
                            }`}
                        >
                          Join Room
                        </button>
                      </div>
                    )}

                    {privateClubTab === 'join' && !roomCode && !roomId && (
                      <div className="flex flex-col gap-6 py-2">
                        <div className="flex flex-col gap-3">
                          <span className="text-[9px] sm:text-[11px] font-black text-zinc-500 uppercase tracking-widest font-display">Enter Room Code</span>
                          <div className="relative">
                            <input
                              type="text"
                              maxLength={6}
                              value={inputRoomCode}
                              onChange={(e) => setInputRoomCode(e.target.value.replace(/\D/g, ''))}
                              placeholder="000000"
                              className="w-full bg-white/5 border-2 border-white/10 rounded-xl py-4 px-6 text-center text-3xl font-black font-display tracking-[0.5em] focus:border-amber-500 outline-none transition-all placeholder:text-zinc-800"
                            />
                          </div>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          disabled={isJoiningRoom}
                          onClick={handleJoinRoom}
                          className="w-full py-4 bg-gradient-to-r from-amber-600 to-orange-600 rounded-xl font-black text-white font-display tracking-widest uppercase shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2"
                        >
                          {isJoiningRoom ? (
                            <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                          ) : (
                            <>
                              Join Room <ArrowRight size={18} />
                            </>
                          )}
                        </motion.button>
                      </div>
                    )}

                    {(roomCode || roomId) && (
                      <div className="flex flex-col gap-6 py-2 items-center text-center">
                        <div className="flex flex-col gap-2">
                          <span className="text-[10px] sm:text-[12px] font-black text-emerald-500 uppercase tracking-widest font-display">
                            {roomData?.creatorId === (user?.uid || '') ? 'Room Created Successfully!' : 'Joined Room Successfully!'}
                          </span>
                          <p className="text-zinc-400 text-xs">
                            {roomData?.creatorId === (user?.uid || '') ? 'Share this code with your friends to start the game.' : 'Waiting for host to start the game...'}
                          </p>
                        </div>

                        <div className="w-full bg-white/5 border-2 border-emerald-500/20 rounded-2xl p-6 flex flex-col gap-6">
                          <div className="flex flex-col gap-2">
                            <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Room Code</span>
                            <div className="flex items-center justify-center gap-3">
                              <span className="text-5xl font-black font-display text-white tracking-[0.2em]">{roomCode || roomData?.code}</span>
                              <motion.button
                                whileTap={{ scale: 0.9 }}
                                onClick={handleCopyCode}
                                className="p-2 rounded-lg bg-white/10 text-zinc-400 hover:text-white transition-all"
                              >
                                {copySuccess ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
                              </motion.button>
                            </div>
                          </div>

                          <div className="flex flex-col gap-4">
                            <div className="flex justify-between items-center px-2">
                              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Players Joined</span>
                              <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">{roomData?.players.length} / {roomData?.playerCount}</span>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                              {roomData?.players.map((player: any, idx: number) => (
                                <motion.div
                                  key={player.uid}
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: idx * 0.1 }}
                                  className="bg-white/5 rounded-xl p-3 border border-white/10 flex items-center gap-3"
                                >
                                  <div className="relative">
                                    <div className="w-10 h-10 rounded-lg overflow-hidden border-2 border-white/10">
                                      <img src={player.photo} alt={player.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                    </div>
                                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-zinc-900 shadow-lg`} style={{ backgroundColor: player.color === 'yellow' ? '#eab308' : player.color === 'red' ? '#ef4444' : player.color === 'blue' ? '#3b82f6' : '#22c55e' }}></div>
                                  </div>
                                  <div className="flex flex-col items-start overflow-hidden">
                                    <span className="text-[10px] font-black text-white uppercase truncate w-full text-left">{player.name}</span>
                                    <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">{player.uid === roomData?.creatorId ? 'Host' : 'Player'}</span>
                                  </div>
                                </motion.div>
                              ))}
                              {/* Empty slots */}
                              {Array.from({ length: (roomData?.playerCount || 0) - (roomData?.players.length || 0) }).map((_, idx) => (
                                <div key={`empty-${idx}`} className="bg-white/5 rounded-xl p-3 border border-dashed border-white/5 flex items-center gap-3 opacity-40">
                                  <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center">
                                    <Users size={16} className="text-zinc-600" />
                                  </div>
                                  <span className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Waiting...</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Voice Chat Toggle for Friends Club Lobby */}
                          <div className="w-full flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/5">
                            <div className="flex items-center gap-3">
                              <div className={`p-2 rounded-xl ${isMicEnabled ? 'bg-emerald-500/20 text-emerald-500' : 'bg-zinc-800 text-zinc-500'}`}>
                                {isMicEnabled ? <Mic size={20} /> : <MicOff size={20} />}
                              </div>
                              <div className="flex flex-col text-left">
                                <span className="text-xs font-black text-white uppercase tracking-wider">Voice Chat</span>
                                <span className="text-[10px] font-bold text-zinc-500 uppercase">Real-time Audio</span>
                              </div>
                            </div>
                            <button
                              onClick={async () => {
                                if (roomData?.creatorId === (user?.uid || '')) {
                                  const newMicState = !isMicEnabled;
                                  setIsMicEnabled(newMicState);
                                  if (roomId) {
                                    await gameService.updateRoomSettings(roomId, { isMicEnabled: newMicState });
                                  }
                                }
                              }}
                              disabled={roomData?.creatorId !== (user?.uid || '')}
                              className={`w-12 h-6 rounded-full relative transition-all duration-300 ${isMicEnabled ? 'bg-emerald-500' : 'bg-zinc-800'} ${roomData?.creatorId !== (user?.uid || '') ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                              <motion.div
                                animate={{ x: isMicEnabled ? 24 : 4 }}
                                className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                              />
                            </button>
                          </div>

                          <div className="flex gap-2">
                            <motion.button
                              whileTap={{ scale: 0.95 }}
                              onClick={handleCopyCode}
                              className="flex-1 flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all"
                            >
                              {copySuccess ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
                              <span className="text-[10px] font-black uppercase tracking-widest">{copySuccess ? 'Copied' : 'Copy'}</span>
                            </motion.button>
                            <motion.button
                              whileTap={{ scale: 0.95 }}
                              onClick={() => {
                                const text = `Join my Ludo Private Club! Room Code: ${roomCode || roomData?.code}`;
                                const url = window.location.href;
                                if (navigator.share) {
                                  navigator.share({ title: 'Ludo Private Club', text, url });
                                } else {
                                  handleCopyCode();
                                }
                              }}
                              className="flex-1 flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all"
                            >
                              <Share2 size={18} />
                              <span className="text-[10px] font-black uppercase tracking-widest">Share</span>
                            </motion.button>
                          </div>
                        </div>

                        {roomData?.creatorId === (user?.uid || '') ? (
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleStartGame}
                            disabled={roomData?.players.length < roomData?.playerCount}
                            className={`w-full py-4 rounded-xl font-black text-white font-display tracking-widest uppercase shadow-lg transition-all flex items-center justify-center gap-2 ${roomData?.players.length >= roomData?.playerCount
                                ? 'bg-gradient-to-r from-emerald-600 to-green-600 shadow-emerald-500/20'
                                : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                              }`}
                          >
                            <Zap size={18} /> Start Game
                          </motion.button>
                        ) : (
                          <div className="w-full py-4 bg-zinc-800/50 rounded-xl border border-white/5 flex items-center justify-center gap-3">
                            <div className="w-4 h-4 border-2 border-amber-500/20 border-t-amber-500 rounded-full animate-spin" />
                            <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Waiting for Host to Start...</span>
                          </div>
                        )}

                        <motion.button
                          whileTap={{ scale: 0.98 }}
                          onClick={handleLeaveRoom}
                          className={`w-full py-3 rounded-xl border font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${showConfirmClose
                              ? 'bg-red-500 text-white border-red-500'
                              : 'bg-red-500/10 hover:bg-red-500/20 text-red-500 border-red-500/20'
                            }`}
                        >
                          <X size={14} />
                          {showConfirmClose
                            ? 'Confirm Close Room'
                            : (roomData?.creatorId === (user?.uid || '') ? 'Close Room' : 'Leave Room')}
                        </motion.button>
                        {showConfirmClose && (
                          <button
                            onClick={() => setShowConfirmClose(false)}
                            className="text-[9px] font-black text-zinc-500 uppercase tracking-widest hover:text-white transition-colors"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Standard Setup UI (Only if not in Join/Created state) */}
                {(!selectedMode || (selectedMode !== "FRIENDS CLUB") || (privateClubTab === 'create' && !roomCode)) && (
                  <>
                    {/* Color Selection */}
                    <div className="flex flex-col gap-2 sm:gap-3">
                      <span className="text-[9px] sm:text-[11px] font-black text-zinc-500 uppercase tracking-widest font-display">Choice Goti (Color)</span>
                      <div className="grid grid-cols-4 gap-2 sm:gap-3">
                        {(['red', 'blue', 'yellow', 'green'] as const).map((color) => (
                          <motion.button
                            key={color}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setUserColor(color)}
                            className={`aspect-square rounded-xl border-2 flex items-center justify-center transition-all duration-300 ${userColor === color
                                ? `border-${color === 'yellow' ? 'amber' : color}-500 bg-${color === 'yellow' ? 'amber' : color}-500/20 shadow-[0_0_15px_rgba(var(--${color}-rgb),0.3)]`
                                : 'border-white/5 bg-white/5 grayscale opacity-40'
                              }`}
                          >
                            <div className={`w-5 h-5 sm:w-8 sm:h-8 rounded-full shadow-lg ${color === 'red' ? 'bg-red-500' :
                                color === 'blue' ? 'bg-blue-500' :
                                  color === 'yellow' ? 'bg-amber-500' :
                                    'bg-emerald-500'
                              }`} />
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    {/* Player Count Selection */}
                    <div className="flex flex-col gap-2 sm:gap-3">
                      <span className="text-[9px] sm:text-[11px] font-black text-zinc-500 uppercase tracking-widest font-display">Number of Players</span>
                      <div className={`grid gap-2 sm:gap-3 ${(selectedMode === "GLOBAL ARENA" || selectedMode === "VS AI") ? 'grid-cols-2' : 'grid-cols-3'
                        }`}>
                        {[2, 3, 4].filter(count => !((selectedMode === "GLOBAL ARENA" || selectedMode === "VS AI") && count === 3)).map((count) => (
                          <motion.button
                            key={count}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setPlayerCount(count)}
                            className={`py-2 sm:py-3 rounded-xl border-2 flex flex-col items-center justify-center gap-0.5 sm:gap-1 transition-all duration-300 ${playerCount === count
                                ? 'border-amber-500 bg-amber-500/10 text-white'
                                : 'border-white/5 bg-white/5 text-zinc-500'
                              }`}
                          >
                            <span className="text-lg sm:text-xl font-black font-display">{count}</span>
                            <span className="text-[7px] sm:text-[8px] font-bold uppercase tracking-wider">Players</span>
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    {/* Entry Fee Selection - Only for Online Modes */}
                    {selectedMode !== "VS AI" && selectedMode !== "LOCAL PLAY" && (
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-2 sm:gap-3">
                          <span className="text-[9px] sm:text-[11px] font-black text-zinc-500 uppercase tracking-widest font-display">Select Entry Fee</span>
                          <div className="bg-white/5 rounded-2xl p-3 sm:p-4 border border-white/5">
                            <div className="flex items-center justify-between mb-3 sm:mb-4">
                              <motion.button
                                whileTap={{ scale: 0.8 }}
                                onClick={() => {
                                  const amounts = [100, 500, 1000, 5000, 10000, 50000];
                                  const currentIdx = amounts.indexOf(selectedAmount);
                                  const prevIdx = (currentIdx - 1 + amounts.length) % amounts.length;
                                  setSelectedAmount(amounts[prevIdx]);
                                }}
                                className="p-1.5 sm:p-2 rounded-full bg-white/5 text-zinc-400 hover:text-white transition-colors"
                              >
                                <ChevronLeft size={20} />
                              </motion.button>

                              <div className="flex flex-col items-center">
                                <div className="flex items-center gap-2">
                                  <Coins size={16} className="text-amber-500 sm:w-5 sm:h-5" />
                                  <span className="text-xl sm:text-3xl font-black font-display text-white tracking-tight">
                                    {selectedAmount.toLocaleString()}
                                  </span>
                                </div>
                                <span className="text-[8px] sm:text-[10px] font-bold text-emerald-500 uppercase tracking-wider mt-1">
                                  Win {(selectedAmount * playerCount).toLocaleString()}
                                </span>
                              </div>

                              <motion.button
                                whileTap={{ scale: 0.8 }}
                                onClick={() => {
                                  const amounts = [100, 500, 1000, 5000, 10000, 50000];
                                  const currentIdx = amounts.indexOf(selectedAmount);
                                  const nextIdx = (currentIdx + 1) % amounts.length;
                                  setSelectedAmount(amounts[nextIdx]);
                                }}
                                className="p-1.5 sm:p-2 rounded-full bg-white/5 text-zinc-400 hover:text-white transition-colors"
                              >
                                <ChevronRight size={20} />
                              </motion.button>
                            </div>

                            <div className="flex gap-1.5 justify-center">
                              {[100, 500, 1000, 5000, 10000, 50000].map((amt) => (
                                <div
                                  key={amt}
                                  className={`h-1 rounded-full transition-all duration-300 ${amt === selectedAmount ? 'w-6 bg-amber-500' : 'w-1 bg-white/10'}`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Voice Chat Toggle */}
                        <div className="flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/5">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-xl ${isMicEnabled ? 'bg-emerald-500/20 text-emerald-500' : 'bg-zinc-800 text-zinc-500'}`}>
                              {isMicEnabled ? <Mic size={20} /> : <MicOff size={20} />}
                            </div>
                            <div className="flex flex-col">
                              <span className="text-xs font-black text-white uppercase tracking-wider">Voice Chat</span>
                              <span className="text-[10px] font-bold text-zinc-500 uppercase">Real-time Audio</span>
                            </div>
                          </div>
                          <button
                            onClick={() => setIsMicEnabled(!isMicEnabled)}
                            className={`w-12 h-6 rounded-full relative transition-all duration-300 ${isMicEnabled ? 'bg-emerald-500' : 'bg-zinc-800'}`}
                          >
                            <motion.div
                              animate={{ x: isMicEnabled ? 24 : 4 }}
                              className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                            />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Goti & Board Style Selection */}
                    <div className="flex flex-col gap-4 sm:gap-6">
                      <div className="flex flex-col gap-2 sm:gap-3">
                        <span className="text-[9px] sm:text-[11px] font-black text-zinc-500 uppercase tracking-widest font-display">Goti Style</span>
                        <div className="grid grid-cols-3 gap-2 sm:gap-3">
                          {(['classic', 'anime1', 'anime2'] as const).map((style) => (
                            <motion.button
                              key={style}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setTokenStyle(style)}
                              className={`py-2 sm:py-3 rounded-xl border-2 flex flex-col items-center justify-center gap-1 transition-all duration-300 ${tokenStyle === style
                                  ? 'border-amber-500 bg-amber-500/10 text-white'
                                  : 'border-white/5 bg-white/5 text-zinc-500'
                                }`}
                            >
                              <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                                {style === 'classic' ? (
                                  <div className="w-5 h-7 sm:w-6 sm:h-8 relative flex items-center justify-center drop-shadow-md">
                                    <svg viewBox="0 0 24 32" className="w-full h-full">
                                      <path
                                        d="M12 0C5.37 0 0 5.37 0 12c0 9 12 20 12 20s12-11 12-20c0-6.63-5.37-12-12-12z"
                                        className="fill-white stroke-black/5 stroke-[0.5]"
                                      />
                                    </svg>
                                    <div
                                      className="absolute top-[12%] w-[65%] aspect-square rounded-full border-[1.5px] border-black/10 shadow-inner"
                                      style={{
                                        background: userColor === 'red' ? 'radial-gradient(circle at 30% 30%, #f87171, #ef4444 70%, #b91c1c)' :
                                          userColor === 'blue' ? 'radial-gradient(circle at 30% 30%, #60a5fa, #3b82f6 70%, #1d4ed8)' :
                                            userColor === 'yellow' ? 'radial-gradient(circle at 30% 30%, #facc15, #eab308 70%, #a16207)' :
                                              'radial-gradient(circle at 30% 30%, #4ade80, #22c55e 70%, #15803d)'
                                      }}
                                    />
                                  </div>
                                ) : (
                                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full overflow-hidden border border-white/10 shadow-lg bg-white">
                                    <img
                                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=ludo&backgroundColor=${(userColor === 'red' ? 'ef4444' : userColor === 'blue' ? '3b82f6' : userColor === 'yellow' ? 'eab308' : '22c55e')}`}
                                      alt={style}
                                      className="w-full h-full object-cover"
                                      referrerPolicy="no-referrer"
                                    />
                                  </div>
                                )}
                              </div>
                              <span className="text-[7px] sm:text-[9px] font-black uppercase tracking-widest">{style}</span>
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {setupError && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="px-4 py-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-500 text-[10px] sm:text-xs font-bold text-center"
                >
                  {setupError}
                </motion.div>
              )}

              {joinSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] sm:text-xs font-bold text-center"
                >
                  {joinSuccess}
                </motion.div>
              )}

              {selectedMode !== "FRIENDS CLUB" && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={async () => {
                    const isOfflineMode = selectedMode === "VS AI" || selectedMode === "LOCAL PLAY";
                    if (!isOfflineMode && !isUserDocReady) {
                      setSetupError("INITIALIZING USER DATA...");
                      return;
                    }
                    if (!isOfflineMode && userCoins < selectedAmount) {
                      setSetupError("NOT ENOUGH COINS TO START THIS MATCH!");
                      return;
                    }

                    if (selectedMode === "GLOBAL ARENA") {
                      await handleGlobalArenaMatch();
                      return;
                    }

                    if (!isOfflineMode) {
                      setUserCoins(prev => prev - selectedAmount);
                      if (user) {
                        userService.updateUserData(user.uid, { coins: userCoins - selectedAmount });
                      }
                    }
                    setShowSetupModal(false);
                    setIsGameActive(true);
                  }}
                  className="w-full py-3.5 sm:py-5 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl sm:rounded-2xl font-black text-xs sm:text-base text-white font-display tracking-widest uppercase shadow-lg shadow-amber-500/20 mt-2 flex items-center justify-center gap-2"
                >
                  Start Game
                </motion.button>
              )}

              {selectedMode === "FRIENDS CLUB" && privateClubTab === 'create' && !roomCode && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCreateRoom}
                  disabled={isCreatingRoom}
                  className="w-full py-3.5 sm:py-5 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl sm:rounded-2xl font-black text-xs sm:text-base text-white font-display tracking-widest uppercase shadow-lg shadow-amber-500/20 mt-2 flex items-center justify-center gap-2"
                >
                  {isCreatingRoom ? (
                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  ) : (
                    'Create Room'
                  )}
                </motion.button>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Searching Overlay */}
      <AnimatePresence>
        {isSearching && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/90 backdrop-blur-md">
            <div className="flex flex-col items-center gap-8 text-center p-8">
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="w-32 h-32 rounded-full border-4 border-amber-500/20 border-t-amber-500"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Search className="text-cyan-500 animate-pulse" size={40} />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <h2 className="text-2xl font-black text-white uppercase tracking-tighter font-display">Searching for Players</h2>
                <p className="text-zinc-500 text-sm font-medium">Finding the best match for you...</p>
              </div>

              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-white font-bold text-sm font-mono">{searchingTime}s</span>
                </div>

                <button
                  onClick={() => setIsSearching(false)}
                  className="text-zinc-500 hover:text-white text-xs font-black uppercase tracking-widest transition-colors"
                >
                  Cancel Search
                </button>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
      {/* Language Modal */}
      <AnimatePresence>
        {showLanguageModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLanguageModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-sm bg-zinc-900 rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl border border-white/10 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-orange-600" />
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-black tracking-tight text-white font-display uppercase">Select Language</h2>
                <button onClick={() => setShowLanguageModal(false)} className="p-2 rounded-xl bg-white/5 text-zinc-500 hover:text-white transition-all">
                  <X size={20} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
                {(Object.keys(translations) as Language[]).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setLanguage(lang);
                      setShowLanguageModal(false);
                    }}
                    className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${language === lang ? 'bg-amber-500/10 border-amber-500 text-amber-500' : 'bg-white/5 border-white/5 text-zinc-400 hover:bg-white/10'}`}
                  >
                    <span className="font-bold">{translations[lang].languageName}</span>
                    {language === lang && <Zap size={16} className="fill-current" />}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <Suspense fallback={null}>
        <ConnectivityModal
          isOpen={showConnectivityModal}
          onClose={() => setShowConnectivityModal(false)}
          language={language}
        />
      </Suspense>
    </div>
  );
}

const SocialShareBtn = ({ icon, onClick }: { icon: string, onClick: () => void }) => {
  const icons: any = {
    whatsapp: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.067 2.877 1.215 3.076.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.631 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
    instagram: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.805.249 2.227.412.558.217.957.477 1.377.896.419.42.679.819.896 1.377.163.422.358 1.057.412 2.227.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.054 1.17-.249 1.805-.412 2.227-.217.558-.477.957-.896 1.377-.42.419-.819.679-1.377.896-.422.163-1.057.358-2.227.412-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.054-1.805-.249-2.227-.412-.558-.217-.957-.477-1.377-.896-.419-.42-.679-.819-.896-1.377-.163-.422-.358-1.057-.412-2.227-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.054-1.17.249-1.805.412-2.227.217-.558.477-.957.896-1.377.42-.419.819-.679 1.377-.896.422-.163 1.057-.358 2.227-.412 1.266-.058 1.646-.07 4.85-.07M12 0C8.741 0 8.333.014 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.741 0 12s.014 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126s1.384 1.078 2.126 1.384c.766.296 1.636.499 2.913.558C8.333 23.986 8.741 24 12 24s3.667-.014 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384s1.078-1.384 1.384-2.126c.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.014-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126s-1.384-1.078-2.126-1.384c-.765-.296-1.636-.499-2.913-.558C15.667.012 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
    snapchat: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-.39 0-.77.03-1.14.09-3.23.51-5.77 3.05-6.28 6.28-.06.37-.09.75-.09 1.14 0 1.2.29 2.33.81 3.32-.19.12-.37.26-.54.42-.66.62-1.05 1.5-1.05 2.47 0 .97.39 1.85 1.05 2.47.17.16.35.3.54.42-.52.99-.81 2.12-.81 3.32 0 .39.03.77.09 1.14.51 3.23 3.05 5.77 6.28 6.28.37.06.75.09 1.14.09.39 0 .77-.03 1.14-.09 3.23-.51 5.77-3.05 6.28-6.28.06-.37.09-.75.09-1.14 0-1.2-.29-2.33-.81-3.32.19-.12.37-.26.54-.42.66-.62 1.05-1.5 1.05-2.47 0-.97-.39-1.85-1.05-2.47-.17-.16-.35-.3-.54-.42.52-.99.81-2.12.81-3.32 0-.39-.03-.77-.09-1.14-.51-3.23-3.05-5.77-6.28-6.28-.37-.06-.75-.09-1.14-.09z" />
      </svg>
    )
  };
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-400 hover:text-white transition-all"
    >
      {icons[icon]}
    </motion.button>
  );
};

const StatBadge = React.memo(({ icon: Icon, value, color, bgColor }: any) => (
  <div className={`card-premium px-2 sm:px-5 py-1.5 sm:py-3 flex items-center justify-between flex-1 border-white/5 shadow-sm`}>
    <div className="flex items-center gap-1.5 sm:gap-3">
      <div className={`p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl ${bgColor}`}>
        <Icon size={14} className={`${color} sm:w-5 sm:h-5`} fill="currentColor" fillOpacity={0.2} />
      </div>
      <span className="text-[10px] sm:text-base font-black tracking-tight text-white font-display">{value}</span>
    </div>
    <motion.button
      whileTap={{ scale: 0.9 }}
      className="ml-1 sm:ml-2 p-1 sm:p-1.5 rounded-lg bg-white/5 text-zinc-400"
    >
      <Plus size={10} className="sm:w-4 sm:h-4" />
    </motion.button>
  </div>
));

const IconButton = React.memo(({ icon: Icon, badge, onClick, className, active }: any) => (
  <motion.button
    whileTap={{ scale: 0.9 }}
    onClick={onClick}
    className={`card-premium p-2.5 sm:p-3.5 transition-all duration-300 relative shadow-sm ${className || 'text-zinc-400 hover:text-white'} ${active ? 'shadow-[0_0_15px_rgba(245,158,11,0.3)] border-amber-500/50' : ''}`}
  >
    <Icon size={20} className="sm:w-6 sm:h-6" strokeWidth={active ? 2.5 : 1.5} />
    {badge && <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-2 h-2 sm:w-2.5 sm:h-2.5 bg-amber-500 rounded-full ring-2 ring-black" />}
  </motion.button>
));

const NavItem = React.memo(({ icon: Icon, label, active = false, onClick }: any) => (
  <motion.button
    whileTap={{ scale: 0.9 }}
    onClick={onClick}
    className="flex flex-col items-center gap-1 sm:gap-2 group relative"
  >
    <div className={`transition-all duration-300 ${active ? 'text-amber-500' : 'text-zinc-600'}`}>
      <Icon size={20} className="sm:w-6 sm:h-6" strokeWidth={active ? 2.5 : 1.5} />
    </div>
    <span className={`text-[8px] sm:text-[10px] font-black tracking-widest uppercase font-display ${active ? 'text-amber-500' : 'text-zinc-600'}`}>
      {label}
    </span>
    {active && (
      <motion.div
        layoutId="nav-glow"
        className="absolute -bottom-3 sm:-bottom-4 w-8 sm:w-10 h-1 sm:h-2 bg-amber-500/40 rounded-full"
      />
    )}
  </motion.button>
));

const AppWithErrorBoundary = () => (
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);

export default AppWithErrorBoundary;

