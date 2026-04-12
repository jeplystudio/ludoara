import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Dices, Trophy, User, Coins, Zap, Crown, Diamond, Star, ArrowDown, ArrowUp, ArrowRight, MessageCircle, Send, X, LogIn, Volume2, VolumeX, Mic, MicOff, Palette, AlertTriangle, WifiOff, Bug } from 'lucide-react';
import { LudoGameUI, Token } from './LudoGameUI';
import { auth, db } from '../firebase';
import * as userService from '../services/firebase/userService';
import * as gameService from '../services/firebase/gameService';
import { PlayerColor, ChatMessage } from '../game/types';
import { 
  SOUNDS, 
  START_INDICES, 
  HOME_PATHS, 
  SAFE_ZONES, 
  STAR_CELLS, 
  START_CELLS, 
  AI_NAMES, 
  BOARD_PATH,
  colorMap
} from '../game/constants';
import { 
  getAbsoluteIndex as getAbsoluteIndexUtil, 
  getCoords as getCoordsUtil, 
  getValidMoves as getValidMovesUtil, 
  handleKill as handleKillUtil 
} from '../game/utils';
import { 
  animateKill as animateKillEngine, 
  moveToken as moveTokenEngine,
  rollDice as rollDiceEngine,
  handleTimeout as handleTimeoutEngine,
  onTokenClick as onTokenClickEngine
} from '../game/engine';
import { handleAIAction as handleAIActionEngine } from '../game/ai';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { doc, onSnapshot, getDoc, updateDoc } from 'firebase/firestore';
import { io, Socket } from 'socket.io-client';
import confetti from 'canvas-confetti';

import { useNetworkStatus } from '../hooks/useNetworkStatus';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

interface LudoGameProps {
  mode: string;
  amount: number;
  userCoins: number;
  userColor: PlayerColor;
  playerCount: number;
  displayName: string;
  photoURL?: string | null;
  isSfxEnabled: boolean;
  setIsSfxEnabled: (val: boolean) => void;
  isDiceRollEnabled: boolean;
  diceRollVolume: number;
  isKillSoundEnabled: boolean;
  killSoundVolume: number;
  isTokenMoveEnabled: boolean;
  tokenMoveVolume: number;
  isWinSoundEnabled: boolean;
  winSoundVolume: number;
  isMusicEnabled: boolean;
  musicVolume: number;
  isVibrationEnabled: boolean;
  isMicEnabled: boolean;
  setIsMicEnabled: (val: boolean) => void;
  gameSpeed: 'normal' | 'fast';
  language: 'en' | 'hi';
  tokenStyle: 'classic' | 'anime1' | 'anime2';
  roomId?: string | null;
  initialRoomData?: any;
  onExit: () => void;
}

const translations = {
  en: {
    rolling: 'Rolling...',
    moving: 'Moving...',
    finished: 'Game Finished!',
    turn: "'s Turn",
    win: 'Wins!',
    miss: 'Miss',
    chat: 'Game Chat',
    noMessages: 'No live messages',
    typeMessage: 'Type a message...',
    notEnough: 'Not enough',
    wait: 'Wait',
    roll: 'Roll',
    move: 'Move',
  },
  hi: {
    rolling: 'पासा चल रहा है...',
    moving: 'गोटी चल रही है...',
    finished: 'खेल समाप्त!',
    turn: 'की बारी',
    win: 'जीत गया!',
    miss: 'छूटा',
    chat: 'गेम चैट',
    noMessages: 'कोई संदेश नहीं',
    typeMessage: 'संदेश लिखें...',
    notEnough: 'पर्याप्त नहीं है',
    wait: 'प्रतीक्षा करें',
    roll: 'पासा चलें',
    move: 'गोटी चलें',
  }
};

export const LudoGame: React.FC<LudoGameProps> = ({ 
  mode, 
  amount, 
  userCoins, 
  userColor, 
  playerCount, 
  displayName, 
  photoURL,
  isSfxEnabled, 
  setIsSfxEnabled, 
  isDiceRollEnabled,
  diceRollVolume,
  isKillSoundEnabled,
  killSoundVolume,
  isTokenMoveEnabled,
  tokenMoveVolume,
  isWinSoundEnabled,
  winSoundVolume,
  isMusicEnabled,
  musicVolume,
  isVibrationEnabled, 
  isMicEnabled,
  setIsMicEnabled,
  gameSpeed,
  language,
  tokenStyle,
  roomId,
  initialRoomData,
  onExit 
}) => {
  const isOnline = useNetworkStatus();
  const t = translations[language as keyof typeof translations] || translations.en;
  const isVsAI = mode.toLowerCase().includes('ai') || (mode.toLowerCase().includes('global') && !roomId);
  const isGlobal = mode.toLowerCase().includes('global');
  const isFriends = mode === 'FRIENDS CLUB';
  const isMultiplayer = (isGlobal || isFriends) && !!roomId;

  const [aiProfiles] = useState(() => {
    const profiles: Record<string, any> = {};
    const colors: PlayerColor[] = ['red', 'blue', 'yellow', 'green'];
    const shuffledNames = [...AI_NAMES].sort(() => Math.random() - 0.5);
    
    colors.forEach((color, index) => {
      // Local placeholder avatar if offline
      const avatarColor = colorMap[color].base.replace('#', '');
      profiles[color] = {
        name: shuffledNames[index % shuffledNames.length],
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${shuffledNames[index % shuffledNames.length]}&backgroundColor=${avatarColor}`,
        localAvatar: `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#${avatarColor}"/><text x="50" y="65" font-family="Arial" font-size="50" fill="white" text-anchor="middle">${shuffledNames[index % shuffledNames.length].charAt(0)}</text></svg>`)}`,
        coins: Math.floor(Math.random() * 50000) + 5000,
        level: Math.floor(Math.random() * 50) + 5
      };
    });
    return profiles;
  });

  const vibrate = useCallback(async (pattern: number | number[] = 50) => {
    if (isVibrationEnabled) {
      try {
        await Haptics.impact({ style: ImpactStyle.Medium });
      } catch (e) {
        if (navigator.vibrate) {
          navigator.vibrate(pattern);
        }
      }
    }
  }, [isVibrationEnabled]);

  const audioRefs = useRef<Record<string, HTMLAudioElement>>({});
  const bgMusicRef = useRef<HTMLAudioElement | null>(null);

  // Pre-load sounds on mount - optimized for faster launch
  useEffect(() => {
    Object.entries(SOUNDS).forEach(([key, url]) => {
      if (key !== 'bgMusic') {
        const audio = new Audio(url);
        audio.load();
        audioRefs.current[key] = audio;
      }
    });

    // One-time interaction listener to unlock audio
    const unlockAudio = () => {
      document.removeEventListener('mousedown', unlockAudio);
      document.removeEventListener('touchstart', unlockAudio);
    };
    document.addEventListener('mousedown', unlockAudio);
    document.addEventListener('touchstart', unlockAudio);

    // Cleanup on unmount
    return () => {
      document.removeEventListener('mousedown', unlockAudio);
      document.removeEventListener('touchstart', unlockAudio);
    };
  }, []);


  const playSfx = useCallback((type: keyof typeof SOUNDS) => {
    if (!isSfxEnabled) return;
    if (type === 'dice' && !isDiceRollEnabled) return;
    if (type === 'kill' && !isKillSoundEnabled) return;
    if (type === 'move' && !isTokenMoveEnabled) return;
    if (type === 'win' && !isWinSoundEnabled) return;
    
    const originalAudio = audioRefs.current[type];
    if (originalAudio) {
      // For rapid sounds like 'move' or 'dice', clone the node so multiple instances can play overlapping/rapidly
      const audio = (type === 'move' || type === 'dice') ? originalAudio.cloneNode(true) as HTMLAudioElement : originalAudio;
      
      audio.currentTime = 0;
      if (type === 'dice') {
        audio.volume = diceRollVolume;
      } else if (type === 'kill') {
        audio.volume = killSoundVolume;
      } else if (type === 'move') {
        audio.volume = tokenMoveVolume;
      } else if (type === 'win') {
        audio.volume = winSoundVolume;
      } else {
        audio.volume = 1.0;
      }
      
      audio.play().catch(e => console.log('SFX play failed:', e));
      
      // If it's a clone, we don't need to keep it in refs, it will be GCed after play
    }
  }, [isSfxEnabled, isDiceRollEnabled, diceRollVolume, isKillSoundEnabled, killSoundVolume, isTokenMoveEnabled, tokenMoveVolume, isWinSoundEnabled, winSoundVolume]);

  const [removedPlayers, setRemovedPlayers] = useState<PlayerColor[]>([]);
  const [roomData, setRoomData] = useState<any>(initialRoomData);
  const [currentAssignedColor, setCurrentAssignedColor] = useState<PlayerColor>(userColor);
  const rewardGivenRef = useRef(false);

  // Visual Color Mapping Logic
  const assignedColor = useMemo(() => {
    if (!roomData?.players) return userColor;
    const me = roomData.players.find((p: any) => p.uid === auth.currentUser?.uid);
    return me?.color || userColor;
  }, [roomData, userColor]);

  const { logicalToVisual, visualToLogical } = useMemo(() => {
    const colors: PlayerColor[] = ['red', 'blue', 'yellow', 'green'];
    const l2v: Record<PlayerColor, PlayerColor> = { red: 'red', blue: 'blue', yellow: 'yellow', green: 'green' };
    const v2l: Record<PlayerColor, PlayerColor> = { red: 'red', blue: 'blue', yellow: 'yellow', green: 'green' };

    if (assignedColor !== userColor) {
      // Swap assignedColor and userColor
      l2v[assignedColor] = userColor;
      l2v[userColor] = assignedColor;
      
      v2l[userColor] = assignedColor;
      v2l[assignedColor] = userColor;
    }

    return { logicalToVisual: l2v, visualToLogical: v2l };
  }, [assignedColor, userColor]);

  const activePlayers = useMemo(() => {
    const colors: PlayerColor[] = ['red', 'blue', 'yellow', 'green'];
    let initialActive: PlayerColor[] = [];
    
    if (playerCount === 4) initialActive = colors;
    else if (playerCount === 2) {
      // In 2 player mode, we should show the user and whoever else is in the room
      const otherPlayer = roomData?.players?.find((p: any) => p.uid !== auth.currentUser?.uid);
      if (otherPlayer) {
        initialActive = [assignedColor, otherPlayer.color];
      } else {
        // Fallback to standard pairs if room data not yet synced
        if (assignedColor === 'red' || assignedColor === 'yellow') initialActive = ['red', 'yellow'];
        else initialActive = ['green', 'blue'];
      }
    }
    else if (playerCount === 3) {
      const idx = colors.indexOf(assignedColor);
      initialActive = [
        colors[idx],
        colors[(idx + 1) % 4],
        colors[(idx + 2) % 4]
      ];
    } else {
      initialActive = colors;
    }

    return initialActive.filter(p => !removedPlayers.includes(p));
  }, [userColor, playerCount, removedPlayers]);
  
  const [diceValue, setDiceValue] = useState<number>(1);
  const [isRolling, setIsRolling] = useState(false);
  const [turn, setTurn] = useState<PlayerColor>('red');
  const [gameState, setGameState] = useState<'rolling' | 'moving' | 'finished'>('rolling');
  const [winner, setWinner] = useState<PlayerColor | null>(null);
  const [gameEndReason, setGameEndReason] = useState<string | null>(null);
  const [turnTimer, setTurnTimer] = useState(30);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [missedTurns, setMissedTurns] = useState<Record<PlayerColor, number>>({
    red: 0, blue: 0, yellow: 0, green: 0
  });

  const isHost = useMemo(() => {
    if (!isMultiplayer) return true;
    return auth.currentUser?.uid === roomData?.creatorId;
  }, [isMultiplayer, roomData?.creatorId]);

  const isAITurn = useMemo(() => {
    if (isVsAI) return turn !== assignedColor;
    if (mode === "LOCAL PLAY") return false; // All turns are local in this mode
    if (!roomData?.players) return false;
    const currentPlayer = roomData.players.find((p: any) => p.color === turn);
    return currentPlayer?.isAI === true;
  }, [isVsAI, turn, assignedColor, roomData?.players, mode]);

  const shouldTriggerAI = useMemo(() => {
    if (isVsAI) return true;
    if (isMultiplayer && isAITurn && isHost) return true;
    return false;
  }, [isVsAI, isMultiplayer, isAITurn, isHost]);

  const updateRoomState = useCallback(async (updates: any) => {
    if (!roomId || !isMultiplayer) return;
    
    try {
      const roomRef = doc(db, 'rooms', roomId);
      const updatePayload: any = {};
      Object.keys(updates).forEach(key => {
        if (updates[key] !== undefined) {
          updatePayload[`gameData.${key}`] = updates[key];
        }
      });
      await updateDoc(roomRef, updatePayload);
    } catch (error) {
      console.error('Failed to update room state:', error);
    }
  }, [roomId, isMultiplayer]);
  
  // Firestore Room Sync
  useEffect(() => {
    if (!roomId || !isMultiplayer || !auth.currentUser) return;
    const unsubscribe = onSnapshot(doc(db, 'rooms', roomId), (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        setRoomData(data);

        const me = data.players?.find((p: any) => p.uid === auth.currentUser?.uid);
        const assigned = me?.color || userColor;
        setCurrentAssignedColor(assigned);

        // Handle forfeited players
        if (data.players) {
          const forfeitedColors: PlayerColor[] = data.players
            .filter((p: any) => p.isForfeited)
            .map((p: any) => p.color);
          
          if (forfeitedColors.length > 0) {
            setRemovedPlayers(prev => {
              const newRemoved = [...prev];
              let changed = false;
              forfeitedColors.forEach(c => {
                if (!newRemoved.includes(c)) {
                  newRemoved.push(c);
                  changed = true;
                }
              });
              return changed ? newRemoved : prev;
            });

            // Calculate active players locally to avoid stale memo
            const colors: PlayerColor[] = ['yellow', 'green', 'red', 'blue'];
            let initialActive: PlayerColor[] = [];

            if (playerCount === 4) initialActive = colors;
            else if (playerCount === 2) {
              const otherPlayer = data.players?.find((p: any) => p.uid !== auth.currentUser?.uid);
              if (otherPlayer) {
                initialActive = [assigned, otherPlayer.color];
              } else {
                if (assigned === 'red' || assigned === 'yellow') initialActive = ['red', 'yellow'];
                else initialActive = ['green', 'blue'];
              }
            }
            else if (playerCount === 3) {
              const idx = assigned ? colors.indexOf(assigned) : -1;
              if (idx !== -1) {
                initialActive = [colors[idx], colors[(idx + 1) % 4], colors[(idx + 2) % 4]];
              } else {
                initialActive = colors.slice(0, 3);
              }
            } else initialActive = colors;

            const remainingActive = initialActive.filter(p => !forfeitedColors.includes(p));
            if (remainingActive.length === 1 && !winner) {
              const winColor = remainingActive[0];
              setWinner(winColor);
              setGameEndReason(`OTHER PLAYERS FORFEITED`);
              setGameState('finished');
              localStorage.removeItem('activeRoomId');
              if (isHost) {
                updateRoomState({
                  winner: winColor,
                  gameState: 'finished',
                  gameEndReason: `OTHER PLAYERS FORFEITED`
                });
              }
            }
          }
        }

        if (data.gameData) {
          const remoteGameData = data.gameData;
          
          // Only sync if it's not our turn
          if (data.turn !== assigned) {
            // Use functional updates to avoid stale closures and unnecessary re-renders
            if (remoteGameData.tokenPositions) {
              setTokenPositions(prev => {
                const prevStr = JSON.stringify(prev);
                const nextStr = JSON.stringify(remoteGameData.tokenPositions);
                return prevStr === nextStr ? prev : remoteGameData.tokenPositions;
              });
            }
            if (remoteGameData.turn) {
              setTurn(prev => prev === remoteGameData.turn ? prev : remoteGameData.turn);
            }
            if (remoteGameData.diceValue) {
              setDiceValue(prev => prev === remoteGameData.diceValue ? prev : remoteGameData.diceValue);
            }
            if (remoteGameData.gameState) {
              setGameState(prev => prev === remoteGameData.gameState ? prev : remoteGameData.gameState);
            }
            if (remoteGameData.winner) {
              setWinner(prev => prev === remoteGameData.winner ? prev : remoteGameData.winner);
            }
          }
        }
      }
    }, (error) => {
      const errInfo = {
        error: error.message,
        operationType: 'get',
        path: `rooms/${roomId}`,
        authInfo: {
          userId: auth.currentUser?.uid,
          email: auth.currentUser?.email,
          emailVerified: auth.currentUser?.emailVerified,
          isAnonymous: auth.currentUser?.isAnonymous,
        }
      };
      console.error('Firestore Error: ', JSON.stringify(errInfo));
      // In LudoGame, we might not want to crash the whole app with a throw, 
      // but the instructions say we MUST throw a specific JSON object.
      // However, App.tsx has an ErrorBoundary that handles this.
      throw new Error(JSON.stringify(errInfo));
    });

    return () => unsubscribe();
  }, [roomId, isMultiplayer, userColor, playerCount, isHost, winner]);

  // Network Status Sync
  useEffect(() => {
    if (!roomId || !isMultiplayer || !auth.currentUser) return;

    const updateStatus = async (online: boolean) => {
      try {
        if (!auth.currentUser) return;
        const roomRef = doc(db, 'rooms', roomId);
        const roomDoc = await getDoc(roomRef);
        if (roomDoc.exists()) {
          const data = roomDoc.data();
          const players = data.players || [];
          const playerIdx = players.findIndex((p: any) => p.uid === auth.currentUser?.uid);
          
          if (playerIdx !== -1 && players[playerIdx].isOnline !== online) {
            const updatedPlayers = [...players];
            updatedPlayers[playerIdx] = { ...players[playerIdx], isOnline: online };
            await updateDoc(roomRef, { players: updatedPlayers });
          }
        }
      } catch (err) {
        console.error('Failed to update online status:', err);
      }
    };

    const handleOnline = () => updateStatus(true);
    const handleOffline = () => updateStatus(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Initial status
    updateStatus(navigator.onLine);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [roomId, isMultiplayer]);

  useEffect(() => {
    if (roomId && isMultiplayer) {
      localStorage.setItem('activeRoomId', roomId);
    }
  }, [roomId, isMultiplayer]);

  // Coin Reward Logic for Global Arena / AI Wins
  useEffect(() => {
    if (winner && winner === assignedColor && (isVsAI || isGlobal) && !rewardGivenRef.current) {
      rewardGivenRef.current = true;
      const winAmount = Math.floor(amount * playerCount * 0.9); // 10% commission
      if (auth.currentUser) {
        userService.incrementUserCoins(auth.currentUser.uid, winAmount);
        console.log(`User won! Awarded ${winAmount} coins.`);
      }
    }
  }, [winner, assignedColor, isVsAI, isGlobal, amount, playerCount]);

  const payoutDoneRef = useRef(false);

  useEffect(() => {
    if (winner === assignedColor && !payoutDoneRef.current && !isVsAI && mode !== 'LOCAL PLAY') {
      const handlePayout = async () => {
        if (!auth.currentUser) return;
        payoutDoneRef.current = true;
        
        // Total pot is entry fee * number of players
        const winAmount = amount * playerCount;
        
        try {
          const result = await gameService.payoutWinnerWithTransaction(roomId!, auth.currentUser.uid, winAmount);
          if (result?.success) {
            console.log("Payout successful!");
          }
        } catch (error) {
          console.error("Payout failed:", error);
          payoutDoneRef.current = false; // Allow retry if it failed
        }
      };
      handlePayout();
    }
  }, [winner, assignedColor, amount, playerCount, isVsAI, mode]);

  useEffect(() => {
    if (winner) {
      playSfx('win');
      
      // Trigger multiple confetti bursts
      const duration = 5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 200 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [winner, playSfx]);
  
  // Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [playerMessages, setPlayerMessages] = useState<Record<PlayerColor, { text: string, timestamp: number } | null>>({
    red: null, blue: null, yellow: null, green: null
  });
  const [newMessage, setNewMessage] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [playerMutes, setPlayerMutes] = useState<Record<PlayerColor, boolean>>({
    red: false, blue: false, yellow: false, green: false
  });
  const [showExitWarning, setShowExitWarning] = useState(false);
  const socketRef = useRef<Socket | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
  // Initialize Socket.io only if online and not in local/AI mode
    const isOfflineMode = isVsAI || mode === 'LOCAL PLAY';
    if (!isOfflineMode && navigator.onLine) {
      socketRef.current = io();

      socketRef.current.on('connect', () => {
      });

      socketRef.current.on('connect_error', (err) => {
        console.error('Chat connection error:', err);
      });

      socketRef.current.on('chat_message', (msg: ChatMessage) => {
        setMessages(prev => {
          const newMessages = [...prev, msg];
          if (newMessages.length > 50) return newMessages.slice(1);
          return newMessages;
        });
      });
    }

    return () => {
      socketRef.current?.disconnect();
    };
  }, [isVsAI, mode]);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isChatOpen]);

  useEffect(() => {
    if (messages.length > 0) {
      const timer = setTimeout(() => {
        setMessages(prev => prev.slice(1));
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [messages]);

  const sendMessage = async (e?: React.FormEvent, iconText?: string, costType: 'coins' | 'diamonds' = 'coins') => {
    if (e) e.preventDefault();
    const messageToSend = iconText || newMessage;
    if (!messageToSend.trim()) return;

    // If it's a paid icon, deduct currency
    if (iconText) {
      const cost = costType === 'coins' ? 10 : 5;
      const currentCurrency = costType === 'coins' ? userCoins : 200; // Assuming 200 diamonds for now as per UI
      
      if (currentCurrency < cost) {
        alert(`Not enough ${costType}!`);
        return;
      }
      
      try {
        if (auth.currentUser) {
          const userRef = doc(db, 'users', auth.currentUser.uid);
          const updateData: any = {};
          if (costType === 'coins') {
            updateData.coins = userCoins - cost;
          } else {
            // Diamonds logic - if we had a diamonds field in DB
            // updateData.diamonds = currentDiamonds - cost;
          }
          await updateDoc(userRef, updateData);
        }
      } catch (error) {
        console.error(`Failed to deduct ${costType} for icon:`, error);
      }
    }

    const msgData: ChatMessage = {
      id: Math.random().toString(36).substr(2, 9),
      text: messageToSend,
      senderId: auth.currentUser?.uid || 'guest-' + Math.random().toString(36).substr(2, 4),
      senderName: displayName,
      senderColor: assignedColor,
      timestamp: Date.now()
    };

    if (socketRef.current) {
      socketRef.current.emit('chat_message', msgData);
    } else {
      // Local chat for offline modes
      setMessages(prev => {
        const newMessages = [...prev, msgData];
        if (newMessages.length > 50) return newMessages.slice(1);
        return newMessages;
      });
    }
    
    if (!iconText) setNewMessage('');
    setIsChatOpen(false);
  };
  
  const [tokenPositions, setTokenPositions] = useState<Record<PlayerColor, number[]>>({
    red: [-1, -1, -1, -1],
    yellow: [-1, -1, -1, -1],
    green: [-1, -1, -1, -1],
    blue: [-1, -1, -1, -1]
  });

  const [returningTokens, setReturningTokens] = useState<Record<PlayerColor, boolean[]>>({
    red: [false, false, false, false],
    yellow: [false, false, false, false],
    green: [false, false, false, false],
    blue: [false, false, false, false]
  });

  const tokenPositionsRef = useRef(tokenPositions);
  const gameStateRef = useRef(gameState);
  const turnRef = useRef(turn);
  const winnerRef = useRef(winner);
  const diceValueRef = useRef(diceValue);
  const activePlayersRef = useRef(activePlayers);
  const removedPlayersRef = useRef(removedPlayers);
  const isMovingTokenRef = useRef(false);
  const aiActionRef = useRef<string | null>(null);

  useEffect(() => {
    tokenPositionsRef.current = tokenPositions;
  }, [tokenPositions]);

  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  useEffect(() => {
    turnRef.current = turn;
  }, [turn]);

  useEffect(() => {
    winnerRef.current = winner;
  }, [winner]);

  useEffect(() => {
    diceValueRef.current = diceValue;
  }, [diceValue]);

  useEffect(() => {
    activePlayersRef.current = activePlayers;
  }, [activePlayers]);

  useEffect(() => {
    removedPlayersRef.current = removedPlayers;
  }, [removedPlayers]);

  const lastTimeoutRef = useRef<{turn: PlayerColor, time: number} | null>(null);

  const boardRotation = 0;

  const profileSlots = useMemo(() => {
    // These slots are for the UI profiles OUTSIDE the rotating board
    // We always want the user at Bottom-Left (bl)
    // The other colors should follow the board's new orientation
    
    if (userColor === 'red') return { bl: 'red', br: 'green', tr: 'yellow', tl: 'blue' };
    if (userColor === 'green') return { bl: 'green', br: 'yellow', tr: 'blue', tl: 'red' };
    if (userColor === 'yellow') return { bl: 'yellow', br: 'blue', tr: 'red', tl: 'green' };
    if (userColor === 'blue') return { bl: 'blue', br: 'red', tr: 'green', tl: 'yellow' };
    
    return { bl: 'red', br: 'green', tr: 'yellow', tl: 'blue' };
  }, [userColor]);

  const remappedTokenPositions = useMemo(() => {
    const remapped: Record<PlayerColor, number[]> = { red: [], blue: [], yellow: [], green: [] };
    (Object.keys(tokenPositions) as PlayerColor[]).forEach(color => {
      remapped[logicalToVisual[color]] = tokenPositions[color];
    });
    return remapped;
  }, [tokenPositions, logicalToVisual]);

  const remappedActivePlayers = useMemo(() => {
    return activePlayers.map(p => logicalToVisual[p]);
  }, [activePlayers, logicalToVisual]);

  const remappedRemovedPlayers = useMemo(() => {
    return removedPlayers.map(p => logicalToVisual[p]);
  }, [removedPlayers, logicalToVisual]);

  const remappedReturningTokens = useMemo(() => {
    const remapped: Record<PlayerColor, boolean[]> = { red: [], blue: [], yellow: [], green: [] };
    (Object.keys(returningTokens) as PlayerColor[]).forEach(color => {
      remapped[logicalToVisual[color]] = returningTokens[color];
    });
    return remapped;
  }, [returningTokens, logicalToVisual]);

  const remappedPlayerMessages = useMemo(() => {
    const remapped: Record<PlayerColor, any> = { red: null, blue: null, yellow: null, green: null };
    (Object.keys(playerMessages) as PlayerColor[]).forEach(color => {
      remapped[logicalToVisual[color]] = playerMessages[color];
    });
    return remapped;
  }, [playerMessages, logicalToVisual]);

  const remappedTurn = useMemo(() => logicalToVisual[turn], [turn, logicalToVisual]);
  const remappedWinner = useMemo(() => winner ? logicalToVisual[winner] : null, [winner, logicalToVisual]);

  const { 
    mappedStartCells, 
    mappedHomePaths, 
    mappedStartIndices 
  } = useMemo(() => {
    const newSc: Record<PlayerColor, number[]> = { ...START_CELLS };
    const newHp: Record<PlayerColor, number[][]> = { ...HOME_PATHS };
    const newSi: Record<PlayerColor, number> = { ...START_INDICES };

    // Map logical colors to their visual positions based on profileSlots
    // bl position is Red's original position
    // br position is Green's original position
    // tr position is Yellow's original position
    // tl position is Blue's original position
    
    const slots = profileSlots as Record<string, PlayerColor>;
    
    newSc[slots.bl] = START_CELLS.red;
    newSc[slots.br] = START_CELLS.green;
    newSc[slots.tr] = START_CELLS.yellow;
    newSc[slots.tl] = START_CELLS.blue;
    
    newHp[slots.bl] = HOME_PATHS.red;
    newHp[slots.br] = HOME_PATHS.green;
    newHp[slots.tr] = HOME_PATHS.yellow;
    newHp[slots.tl] = HOME_PATHS.blue;
    
    newSi[slots.bl] = START_INDICES.red;
    newSi[slots.br] = START_INDICES.green;
    newSi[slots.tr] = START_INDICES.yellow;
    newSi[slots.tl] = START_INDICES.blue;
    
    return { 
      mappedStartCells: newSc, 
      mappedHomePaths: newHp, 
      mappedStartIndices: newSi 
    };
  }, [profileSlots]);

  const getAbsoluteIndex = useCallback((player: PlayerColor, relativePos: number) => {
    return getAbsoluteIndexUtil(player, relativePos, mappedStartIndices);
  }, [mappedStartIndices]);

  const getCoords = useCallback((player: PlayerColor, pos: number) => {
    return getCoordsUtil(player, pos, mappedStartIndices, mappedHomePaths);
  }, [mappedStartIndices, mappedHomePaths]);

  const getValidMoves = useCallback((player: PlayerColor, val: number, currentPositions: number[]) => {
    return getValidMovesUtil(player, val, currentPositions);
  }, []);

  const handleKill = useCallback((player: PlayerColor, finalPos: number, currentPositions: Record<PlayerColor, number[]>) => {
    return handleKillUtil(player, finalPos, currentPositions, activePlayers, mappedStartIndices);
  }, [activePlayers, mappedStartIndices]);

  const animateKill = useCallback(async (killedPlayer: PlayerColor, killedIndices: number[]) => {
    return animateKillEngine(
      killedPlayer, 
      killedIndices, 
      playSfx, 
      vibrate, 
      tokenPositionsRef, 
      setTokenPositions,
      setReturningTokens
    );
  }, [playSfx, vibrate]);

  const moveToken = useCallback(async (player: PlayerColor, tokenIndex: number, steps: number) => {
    return moveTokenEngine(
      player,
      tokenIndex,
      steps,
      gameState,
      isMovingTokenRef,
      tokenPositionsRef,
      playSfx,
      vibrate,
      handleKill,
      getAbsoluteIndex,
      animateKill,
      setTokenPositions,
      setGameState,
      isMultiplayer,
      updateRoomState,
      gameSpeed,
      setWinner,
      activePlayers,
      turn,
      setTurn,
      setDiceValue,
      setIsRolling,
      localStorage
    );
  }, [gameState, activePlayers, handleKill, setTurn, gameSpeed, isMultiplayer, playSfx, turn, updateRoomState, getAbsoluteIndex, animateKill, setWinner, vibrate]);

  const handleTimeout = useCallback(() => {
    return handleTimeoutEngine({
      turnRef,
      gameStateRef,
      winnerRef,
      activePlayersRef,
      removedPlayersRef,
      diceValueRef,
      lastTimeoutRef,
      setMissedTurns,
      setRemovedPlayers,
      setWinner,
      setGameEndReason,
      setGameState,
      playSfx,
      isMultiplayer,
      updateRoomState,
      forfeitPlayer: gameService.forfeitPlayer,
      roomId,
      roomData,
      setTurn,
      setDiceValue,
      tokenPositionsRef,
      getValidMoves,
      gameSpeed,
      moveToken,
      localStorage
    });
  }, [setTurn, setDiceValue, getValidMoves, gameSpeed, moveToken, isMultiplayer, updateRoomState, playSfx, setMissedTurns, setRemovedPlayers, setWinner, setGameEndReason, setGameState, roomId, roomData]);

  // Turn Timer - Optimized to not restart on every state change
  useEffect(() => {
    if (gameState === 'finished' || winner) return;
    
    const timer = setInterval(() => {
      setTurnTimer(prev => {
        if (prev <= 1) {
          handleTimeout();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [handleTimeout, gameState, winner]);

  // Reset timer on turn change
  useEffect(() => {
    setTurnTimer(30);
    setIsTransitioning(true);
    
    const timer = setTimeout(() => {
      setDiceValue(1); 
      setIsRolling(false);
      setIsTransitioning(false);
      // Clear AFTER transition so AI triggers fresh on the new turn
      aiActionRef.current = null;
    }, 400);
    
    return () => clearTimeout(timer);
  }, [turn]);

  const rollDice = useCallback(() => {
    return rollDiceEngine({
      isRolling,
      gameState,
      winner,
      vibrate,
      setIsRolling,
      gameSpeed,
      playSfx,
      setDiceValue,
      tokenPositionsRef,
      turn,
      getValidMoves,
      activePlayers,
      setTurn,
      setGameState,
      isMultiplayer,
      updateRoomState,
      userColor: assignedColor, // Standardize on assignedColor
      moveToken,
      isAITurn
    });
  }, [isRolling, gameState, winner, vibrate, gameSpeed, playSfx, turn, getValidMoves, activePlayers, setTurn, setGameState, isMultiplayer, updateRoomState, assignedColor, moveToken, isAITurn]);

  useEffect(() => {
    return handleAIActionEngine({
      isVsAI: shouldTriggerAI,
      turn,
      userColor: assignedColor, // Crucial: use assignedColor for turn ownership check
      winner,
      isRolling,
      gameState,
      diceValue,
      aiActionRef,
      rollDice,
      moveToken,
      tokenPositionsRef,
      getValidMoves,
      setGameState,
      isTransitioning
    });
  }, [turn, shouldTriggerAI, gameState, isRolling, winner, getValidMoves, moveToken, assignedColor, rollDice, setGameState]);

  const onTokenClick = useCallback((visualColor: PlayerColor, tokenIdx: number) => {
    const color = visualToLogical[visualColor];
    return onTokenClickEngine({
      color,
      tokenIdx,
      turn,
      gameState,
      getValidMoves,
      diceValue,
      tokenPositions,
      mode,
      userColor: assignedColor, // Use assignedColor for click authorization
      moveToken
    });
  }, [turn, gameState, getValidMoves, diceValue, tokenPositions, mode, assignedColor, moveToken, visualToLogical]);

  const renderToken = useCallback((visualColor: PlayerColor, tokenIdx: number, size: 'small' | 'large' = 'large') => {
    const color = visualToLogical[visualColor];
    const isCurrentTurn = turn === color && gameState === 'moving';
    const isValid = isCurrentTurn && getValidMoves(color, diceValue, tokenPositions[color]).includes(tokenIdx);
    
    return (
      <Token 
        color={visualColor}
        tokenIdx={tokenIdx}
        size={size}
        isValid={isValid}
        tokenStyle={tokenStyle}
        onTokenClick={onTokenClick}
        pos={tokenPositions[color][tokenIdx]}
        colorMap={colorMap}
        isReturning={returningTokens[color][tokenIdx]}
      />
    );
  }, [turn, gameState, getValidMoves, diceValue, tokenPositions, tokenStyle, onTokenClick, returningTokens, visualToLogical]);

  const renderFinishedTokens = useCallback((visualColor: PlayerColor) => {
    const color = visualToLogical[visualColor];
    const finishedTokens = tokenPositions[color].map((p, i) => p === 58 ? i : -1).filter(i => i !== -1);
    if (finishedTokens.length === 0) return null;
    
    return (
      <div className="flex flex-wrap gap-1 items-center justify-center p-2 max-w-[60px]">
        {finishedTokens.map((tokenIdx) => (
          <div key={`${visualColor}-finished-${tokenIdx}`} className="scale-[0.5] sm:scale-60 -m-3">
            {renderToken(visualColor, tokenIdx, 'small')}
          </div>
        ))}
      </div>
    );
  }, [tokenPositions, renderToken, visualToLogical]);

  const renderDiceDots = useCallback((value: number) => {
    const dotPositions = {
      1: [4],
      2: [0, 8],
      3: [0, 4, 8],
      4: [0, 2, 6, 8],
      5: [0, 2, 4, 6, 8],
      6: [0, 2, 3, 5, 6, 8]
    };
    
    return Array.from({ length: 9 }).map((_, i) => {
      const isVisible = value > 0 && dotPositions[value as keyof typeof dotPositions]?.includes(i);
      return (
        <div key={`dot-${i}`} className="w-1.5 h-1.5 sm:w-2 sm:h-2 flex items-center justify-center">
          <div className={`w-full h-full bg-zinc-900 rounded-full shadow-inner ${isVisible ? 'opacity-100' : 'opacity-0'}`} />
        </div>
      );
    });
  }, []);
  useEffect(() => {
    if (messages.length > 0) {
      const lastMsg = messages[messages.length - 1];
      setPlayerMessages(prev => ({
        ...prev,
        [lastMsg.senderColor]: { text: lastMsg.text, timestamp: lastMsg.timestamp }
      }));
      
      // Clear after 5 seconds
      const timer = setTimeout(() => {
        setPlayerMessages(prev => ({
          ...prev,
          [lastMsg.senderColor]: null
        }));
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [messages]);




  const renderTokensInBase = useCallback((visualColor: PlayerColor) => {
    const color = visualToLogical[visualColor];
    const positions = tokenPositions[color];
    const colors = colorMap[visualColor];
    return (
      <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 p-6 gap-4 sm:p-10 sm:gap-8">
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="flex items-center justify-center relative">
            {/* Base Slot */}
            <div 
              className="absolute inset-0 rounded-full border-2 border-white/20 shadow-inner"
              style={{ backgroundColor: `${colors.dark}33` }}
            />
            {positions[idx] === -1 && renderToken(visualColor, idx)}
          </div>
        ))}
      </div>
    );
  }, [tokenPositions, renderToken, visualToLogical]);

  const tokensAtCells = useMemo(() => {
    const map: Record<string, { visualColor: PlayerColor; idx: number }[]> = {};
    (Object.keys(tokenPositions) as PlayerColor[]).forEach(color => {
      if (!activePlayers.includes(color)) return;
      tokenPositions[color].forEach((pos, idx) => {
        const coords = getCoords(color, pos);
        if (coords) {
          const key = `${coords[0]},${coords[1]}`;
          if (!map[key]) map[key] = [];
          map[key].push({ visualColor: logicalToVisual[color], idx });
        }
      });
    });
    return map;
  }, [tokenPositions, activePlayers, getCoords, logicalToVisual]);

  const cellProperties = useMemo(() => {
    const map: Record<string, { bgColor: string, customStyle: React.CSSProperties, icon: React.ReactNode, isSafe: boolean }> = {};
    
    for (let row = 0; row < 15; row++) {
      for (let col = 0; col < 15; col++) {
        const cellKey = `${col},${row}`;
        let bgColor = 'bg-white';
        let customStyle: React.CSSProperties = {};
        let icon: React.ReactNode = null;

        // Home Path Coloring
        (Object.keys(mappedHomePaths) as PlayerColor[]).forEach(color => {
          if (mappedHomePaths[color] && mappedHomePaths[color].some(c => c && c[0] === col && c[1] === row)) {
            const visualColor = logicalToVisual[color];
            customStyle = { 
              background: `linear-gradient(135deg, ${colorMap[visualColor].accent}, ${colorMap[visualColor].light}88)`,
              border: `1px solid ${colorMap[visualColor].base}44`
            };
            bgColor = '';
          }
        });

        // Start Cell Coloring
        (Object.keys(mappedStartCells) as PlayerColor[]).forEach(color => {
          const startCell = mappedStartCells[color];
          if (startCell && startCell[0] === col && startCell[1] === row) {
            const visualColor = logicalToVisual[color];
            customStyle = { 
              background: `linear-gradient(135deg, ${colorMap[visualColor].base}, ${colorMap[visualColor].dark})`,
              boxShadow: `inset 0 0 15px rgba(0,0,0,0.2)`,
              border: '2px solid white'
            };
            bgColor = '';
            
            // Add arrow to start cell
            if (visualColor === 'yellow') icon = <ArrowDown size={14} className="text-white drop-shadow-md" />;
            if (visualColor === 'green') icon = <ArrowLeft size={14} className="text-white drop-shadow-md" />;
            if (visualColor === 'red') icon = <ArrowUp size={14} className="text-white drop-shadow-md" />;
            if (visualColor === 'blue') icon = <ArrowRight size={14} className="text-white drop-shadow-md" />;
          }
        });

        const isStar = STAR_CELLS.some(c => c[0] === col && c[1] === row);
        const isStart = (Object.keys(START_CELLS) as PlayerColor[]).some(color => START_CELLS[color] && START_CELLS[color][0] === col && START_CELLS[color][1] === row);
        const isSafe = isStar || isStart;

        if (isStar) {
          customStyle = { 
            backgroundColor: '#f4f4f5',
            boxShadow: 'inset 0 0 10px rgba(0,0,0,0.05)'
          };
          bgColor = '';
          icon = <Star size={14} className="text-zinc-400 fill-zinc-400 drop-shadow-sm" />;
        }

        map[cellKey] = { bgColor, customStyle, icon, isSafe };
      }
    }
    return map;
  }, [mappedHomePaths, mappedStartCells]);

  const renderCell = useCallback((col: number, row: number) => {
    const cellKey = `${col},${row}`;
    const tokensAtThisCell = tokensAtCells[cellKey] || [];
    const tokens = tokensAtThisCell.map(({ visualColor, idx }) => renderToken(visualColor, idx, 'small'));
    const { bgColor, customStyle, icon, isSafe } = cellProperties[cellKey];

    return (
      <div 
        key={`${col}-${row}`} 
        className={`border-[0.5px] border-zinc-200 flex items-center justify-center relative ${bgColor} transition-colors duration-300`}
        style={customStyle}
      >
        {/* Safe Zone Highlight */}
        {isSafe && (
          <div className="absolute inset-0 opacity-[0.08] pointer-events-none" 
               style={{ 
                 backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
                 backgroundSize: '4px 4px'
               }} 
          />
        )}
        
        {isSafe && (
          <div className="absolute inset-0 bg-white/40 blur-[2px] pointer-events-none" />
        )}

        {icon && <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">{icon}</div>}
        
        {/* Tokens Container */}
        {tokens.length > 0 && (
          <div className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center">
            <div className="relative w-full h-full flex items-center justify-center">
              {tokens.map((token, i) => {
                let left = '50%';
                let top = '50%';
                let scale = 1;

                if (tokens.length === 2) {
                  scale = 0.75;
                  left = i === 0 ? '30%' : '70%';
                } else if (tokens.length === 3) {
                  scale = 0.65;
                  if (i === 0) { left = '50%'; top = '35%'; }
                  else if (i === 1) { left = '30%'; top = '65%'; }
                  else { left = '70%'; top = '65%'; }
                } else if (tokens.length >= 4) {
                  scale = 0.55;
                  left = i % 2 === 0 ? '30%' : '70%';
                  top = i < 2 ? '30%' : '70%';
                }

                return (
                  <div 
                    key={i} 
                    className="absolute flex items-center justify-center pointer-events-auto"
                    style={{ 
                      left,
                      top,
                      transform: 'translate(-50%, -50%)',
                      zIndex: 100 + i
                    }}
                  >
                    <div style={{ transform: `scale(${scale})` }}>
                      {token}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }, [tokensAtCells, renderToken, cellProperties]);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (gameState !== 'finished' && !winner && isMultiplayer && roomId && auth.currentUser) {
        // We can't await here, but we can try to send a beacon or just let the timeout handle it
        // Most browsers won't allow a full firestore update here, but we can try
        gameService.forfeitPlayer(roomId, auth.currentUser.uid).catch(() => {});
        
        // Standard warning
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [gameState, winner, isMultiplayer, roomId]);

  const handleBackClick = () => {
    if (gameState !== 'finished' && !winner) {
      setShowExitWarning(true);
    } else {
      onExit();
    }
  };

  const confirmExit = async () => {
    if (roomId && isMultiplayer && auth.currentUser) {
      try {
        await gameService.forfeitPlayer(roomId, auth.currentUser.uid);
      } catch (error) {
        console.error('Failed to forfeit player:', error);
      }
    }
    // Clear active room from storage
    localStorage.removeItem('activeRoomId');
    // Coins are already deducted at the start of the game in App.tsx
    onExit();
  };

  const renderPlayerProfile = useCallback((visualColor: PlayerColor) => {
    const color = visualToLogical[visualColor];
    const isPlayerActive = activePlayers.includes(color) || removedPlayers.includes(color);
    const isRemoved = removedPlayers.includes(color);
    const isCurrentTurn = turn === color;
    const colors = colorMap[visualColor];
    
    // Get player info from roomData if available
    const playerInfo = roomData?.players?.find((p: any) => p.color === color);
    const isAI = playerInfo?.isAI || (isVsAI && color !== assignedColor);
    const isMe = (playerInfo && playerInfo.uid === auth.currentUser?.uid) || (color === assignedColor && !playerInfo);
    
    const defaultAvatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${visualColor}&backgroundColor=${colors.base.replace('#', '')}`;
    const localDefaultAvatar = `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${colors.base}"/><text x="50" y="65" font-family="Arial" font-size="50" fill="white" text-anchor="middle">${visualColor.charAt(0).toUpperCase()}</text></svg>`)}`;
    
    const playerPhoto = playerInfo?.photo || (isMe ? (photoURL || defaultAvatar) : (isAI ? aiProfiles[color].avatar : defaultAvatar));
    const playerName = playerInfo?.name || (isMe ? (displayName || `Player ${visualColor.toUpperCase()}`) : (isAI ? aiProfiles[color].name : `Player ${visualColor.toUpperCase()}`));
    
    const isThinking = isAI && isCurrentTurn && !isRolling && gameState === 'rolling';

    // Filter out inactive slots in 2 and 3 player games
    if (!isPlayerActive) {
      return <div className="w-[100px] sm:w-[120px]" />;
    }

    const showMic = mode === 'GLOBAL ARENA' || mode === 'FRIENDS CLUB';

    return (
      <div className="relative flex flex-col items-center">
        {/* Thinking Bubble - shown BELOW profile card, not above */}
        <AnimatePresence>
          {isThinking && (
            <motion.div
              initial={{ opacity: 0, y: -5, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute z-[200] bg-zinc-800 text-white px-2 py-1 rounded-xl shadow-xl border border-white/10 text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5"
              style={{ left: '50%', transform: 'translateX(-50%)', top: 'calc(100% + 4px)' }}
            >
              <span className="animate-pulse">Thinking</span>
              <div className="flex gap-0.5">
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                    className="w-1 h-1 bg-amber-500 rounded-full"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chat Bubble - shown BELOW profile card */}
        <AnimatePresence>
          {playerMessages[color] && (
            <motion.div
              initial={{ opacity: 0, y: -5, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute z-[200] bg-white text-zinc-900 px-2 py-1 rounded-xl shadow-xl border border-zinc-100 text-[9px] font-medium whitespace-nowrap max-w-[130px] truncate"
              style={{ 
                left: '50%',
                transform: 'translateX(-50%)',
                top: 'calc(100% + 4px)',
                boxShadow: `0 8px 20px -5px ${colors.base}44`
              }}
            >
              {playerMessages[color]?.text}
            </motion.div>
          )}
        </AnimatePresence>

        <div 
          className={`relative flex items-center gap-3 p-1.5 rounded-2xl border-2 transition-all duration-500 ${isCurrentTurn ? `border-${color === 'yellow' ? 'amber' : color}-500 bg-${color === 'yellow' ? 'amber' : color}-500/20 shadow-[0_0_20px_rgba(255,255,255,0.15)]` : 'border-white/10 bg-white/5'} ${isRemoved ? 'opacity-30 grayscale' : ''}`}
        >
          {/* Timer Bar */}
          {isCurrentTurn && !winner && (
            <div className="absolute -top-1.5 left-1 right-1 h-1 bg-white/10 rounded-full overflow-hidden z-10">
              <motion.div 
                className={`h-full bg-${color === 'yellow' ? 'amber' : color}-500`}
                initial={{ width: '100%' }}
                animate={{ width: `${(turnTimer / 30) * 100}%` }}
                transition={{ duration: 1, ease: 'linear' }}
              />
            </div>
          )}

          {/* Profile Icon Group (Icon + Name) */}
          <div className="flex flex-col items-center gap-1 min-w-[50px] sm:min-w-[65px]">
            <div className="relative flex items-center justify-center">
              <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center shadow-lg overflow-hidden bg-zinc-800 ${isCurrentTurn ? 'ring-2 ring-white/50' : ''}`}>
                <img 
                  src={!isOnline && isAI ? aiProfiles[color].localAvatar : playerPhoto} 
                  alt={playerName}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const fallback = !isOnline ? (isAI ? aiProfiles[color].localAvatar : localDefaultAvatar) : defaultAvatar;
                    (e.target as HTMLImageElement).src = fallback;
                  }}
                />
              </div>
              {isRemoved && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-xl">
                  <X size={18} className="text-white" />
                </div>
              )}
              
              {/* Mic Icon */}
              {showMic && (
                <button 
                  onClick={async () => {
                    const newMicState = !isMicEnabled;
                    setIsMicEnabled(newMicState);
                    // Update Firestore for global sync in multiplayer
                    if (roomId && mode !== 'LOCAL PLAY' && mode !== 'VS AI') {
                      await gameService.updateRoomSettings(roomId, { isMicEnabled: newMicState });
                    }
                  }}
                  className={`absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center shadow-md z-20 ${
                    !isMicEnabled ? 'bg-rose-500' : 'bg-emerald-500'
                  }`}
                >
                  {!isMicEnabled ? <MicOff size={10} className="text-white" /> : <Mic size={10} className="text-white" />}
                </button>
              )}
            </div>
            {/* Player Name Label */}
            <span className={`text-[9px] sm:text-[10px] font-black uppercase tracking-tight truncate w-full text-center ${isCurrentTurn ? 'text-white' : 'text-white/60'}`} style={{ color: isCurrentTurn ? colors.light : undefined }}>
              {playerName}
            </span>
          </div>

          {/* Dice Box (Right) */}
          <div className="flex items-center justify-center">
            {isCurrentTurn && !winner ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={rollDice}
                disabled={isRolling || isTransitioning || (gameState !== 'rolling') || ((!isVsAI && mode !== 'LOCAL PLAY') && !isOnline) || (isVsAI && turn !== assignedColor)}
                className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-white flex items-center justify-center shadow-xl border border-zinc-200"
              >
                <motion.div
                  animate={isRolling ? { 
                    y: [0, -20, 0],
                  } : { 
                    y: 0
                  }}
                  transition={isRolling ? { 
                    duration: 0.4, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  } : { type: "spring", stiffness: 400, damping: 20 }}
                  className="w-full h-full flex items-center justify-center"
                >
                  <motion.div
                    animate={isRolling ? { 
                      rotate: [0, 90, 180, 270, 360],
                      scale: [1, 1.1, 1],
                    } : { 
                      scale: [1.2, 1],
                      rotate: 0,
                    }}
                    transition={isRolling ? { 
                      duration: 0.2, 
                      repeat: Infinity,
                      ease: "linear"
                    } : { type: "spring", stiffness: 400, damping: 20 }}
                    className="w-full h-full flex items-center justify-center p-1"
                  >
                    <div className="grid grid-cols-3 grid-rows-3 gap-0.5 p-1 w-full h-full">
                      {renderDiceDots(diceValue)}
                    </div>
                  </motion.div>
                </motion.div>
              </motion.button>
            ) : (
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                 <div className="grid grid-cols-3 grid-rows-3 gap-0.5 p-1 w-full h-full opacity-20">
                    {renderDiceDots(diceValue)}
                  </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }, [activePlayers, removedPlayers, turn, roomData, userColor, photoURL, displayName, playerCount, mode, playerMessages, winner, turnTimer, rollDice, isRolling, gameState, diceValue, renderDiceDots]);

  return (
    <LudoGameUI 
      {...{
        mode, amount, userCoins, userColor, playerCount, displayName, photoURL,
        isSfxEnabled, setIsSfxEnabled, isVsAI, isMultiplayer, t, onExit,
        diceValue, isRolling, turn: remappedTurn, gameState, winner: remappedWinner, gameEndReason, turnTimer,
        messages, playerMessages: remappedPlayerMessages, newMessage, setNewMessage, isChatOpen, setIsChatOpen,
        isMicEnabled, setIsMicEnabled, playerMutes, setPlayerMutes, showExitWarning, setShowExitWarning,
        isOnline, tokenPositions: remappedTokenPositions,
        aiProfiles,
        rollDice, handleBackClick, confirmExit, sendMessage, onTokenClick,
        renderDiceDots, renderPlayerProfile, renderTokensInBase, renderCell, renderFinishedTokens,
        colorMap, profileSlots, activePlayers: remappedActivePlayers, chatEndRef
      }}
    />
  );
};
