import React, { Suspense, lazy } from 'react';
import { motion } from 'motion/react';
import { X, Loader2 } from 'lucide-react';

const LudoGame = lazy(() => import('../components/LudoGame').then(module => ({ default: module.LudoGame })));

interface GameScreenProps {
  mode: string;
  amount: number;
  userCoins: number;
  userColor: 'red' | 'blue' | 'yellow' | 'green';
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

export const GameScreen: React.FC<GameScreenProps> = (props) => {
  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden">
      <Suspense fallback={
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
          <p className="text-zinc-500 font-display font-black uppercase tracking-widest text-xs">Loading Game Board...</p>
        </div>
      }>
        <LudoGame {...props} />
      </Suspense>
    </div>
  );
};
