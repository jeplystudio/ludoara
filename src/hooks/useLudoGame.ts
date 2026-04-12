import { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { PlayerColor } from '../utils/colorMapping';
import { getValidMoves, handleKill } from '../utils/gameLogic';
import { getBestAIMove } from '../utils/aiLogic';
import { START_INDICES, SAFE_ZONES, SOUNDS } from '../utils/constants';
import { useAudio } from './useAudio';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

interface LudoGameOptions {
  mode: string;
  playerCount: number;
  userColor: PlayerColor;
  isSfxEnabled: boolean;
  isVibrationEnabled: boolean;
  gameSpeed: 'normal' | 'fast';
  onWin: (winner: PlayerColor) => void;
  onKill: (killer: PlayerColor, killed: PlayerColor) => void;
}

export const useLudoGame = (options: LudoGameOptions) => {
  const { mode, playerCount, userColor, isSfxEnabled, isVibrationEnabled, gameSpeed, onWin, onKill } = options;
  const { playSfx } = useAudio(isSfxEnabled);

  const [diceValue, setDiceValue] = useState<number>(1);
  const [isRolling, setIsRolling] = useState(false);
  const [turn, setTurn] = useState<PlayerColor>('red');
  const [gameState, setGameState] = useState<'rolling' | 'moving' | 'finished'>('rolling');
  const [winner, setWinner] = useState<PlayerColor | null>(null);
  const [tokenPositions, setTokenPositions] = useState<Record<PlayerColor, number[]>>({
    red: [-1, -1, -1, -1],
    yellow: [-1, -1, -1, -1],
    green: [-1, -1, -1, -1],
    blue: [-1, -1, -1, -1]
  });

  const activePlayers = useMemo(() => {
    const all: PlayerColor[] = ['red', 'yellow', 'green', 'blue'];
    return playerCount === 2 ? ['red', 'yellow'] : all;
  }, [playerCount]);

  const validMoves = useMemo(() => {
    if (gameState !== 'moving') return [];
    return getValidMoves(turn, diceValue, tokenPositions[turn]);
  }, [gameState, turn, diceValue, tokenPositions]);

  const vibrate = useCallback(async () => {
    if (isVibrationEnabled) {
      await Haptics.impact({ style: ImpactStyle.Medium }).catch(() => {});
    }
  }, [isVibrationEnabled]);

  const rollDice = useCallback(() => {
    if (isRolling || gameState !== 'rolling') return;
    setIsRolling(true);
    playSfx('diceRoll');
    vibrate();
    
    setTimeout(() => {
      const val = Math.floor(Math.random() * 6) + 1;
      setDiceValue(val);
      setIsRolling(false);
      
      const validMoves = getValidMoves(turn, val, tokenPositions[turn]);
      if (validMoves.length === 0) {
        setTimeout(() => {
          const nextTurnIdx = (activePlayers.indexOf(turn) + 1) % activePlayers.length;
          setTurn(activePlayers[nextTurnIdx]);
          setGameState('rolling');
        }, 800);
      } else {
        setGameState('moving');
      }
    }, 800);
  }, [isRolling, gameState, turn, tokenPositions, activePlayers, playSfx, vibrate]);

  const moveToken = useCallback((color: PlayerColor, tokenIdx: number) => {
    if (gameState !== 'moving' || turn !== color) return;
    
    const validMoves = getValidMoves(color, diceValue, tokenPositions[color]);
    if (!validMoves.includes(tokenIdx)) return;

    playSfx('tokenMove');
    vibrate();

    const currentPos = tokenPositions[color][tokenIdx];
    let nextPos = currentPos === -1 ? 0 : currentPos + diceValue;
    
    const newPositions = { ...tokenPositions };
    newPositions[color] = [...newPositions[color]];
    newPositions[color][tokenIdx] = nextPos;
    
    const killResult = handleKill(color, nextPos, newPositions, activePlayers, START_INDICES);
    setTokenPositions(killResult.nextPositions);
    
    if (killResult.killed) {
      playSfx('kill');
      onKill(color, killResult.killedPlayer!);
    }

    if (newPositions[color].every(p => p === 58)) {
      setWinner(color);
      setGameState('finished');
      playSfx('win');
      onWin(color);
      return;
    }
    
    if (diceValue !== 6 && !killResult.killed) {
      const nextTurnIdx = (activePlayers.indexOf(turn) + 1) % activePlayers.length;
      setTurn(activePlayers[nextTurnIdx]);
    }
    setGameState('rolling');
  }, [gameState, turn, tokenPositions, diceValue, activePlayers, playSfx, vibrate, onWin, onKill]);

  // AI Turn Logic
  useEffect(() => {
    if (gameState === 'rolling' && turn !== userColor && mode === 'vs_ai') {
      const timer = setTimeout(() => rollDice(), 1000);
      return () => clearTimeout(timer);
    }
  }, [gameState, turn, userColor, mode, rollDice]);

  useEffect(() => {
    if (gameState === 'moving' && turn !== userColor && mode === 'vs_ai') {
      const bestMove = getBestAIMove(turn, diceValue, tokenPositions[turn], tokenPositions, SAFE_ZONES);
      if (bestMove !== null) {
        const timer = setTimeout(() => moveToken(turn, bestMove), 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [gameState, turn, userColor, mode, diceValue, tokenPositions, moveToken]);

  return {
    diceValue,
    isRolling,
    turn,
    gameState,
    winner,
    tokenPositions,
    rollDice,
    moveToken,
    activePlayers,
    validMoves
  };
};
