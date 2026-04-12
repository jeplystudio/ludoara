import { useState, useCallback, useRef, useEffect } from 'react';
import { PlayerColor } from '../utils/colorMapping';
import { getValidMoves, handleKill } from '../utils/gameLogic';
import { START_INDICES, HOME_PATHS } from '../utils/constants';

export const useGameState = (
  initialTurn: PlayerColor, 
  userColor: PlayerColor,
  activePlayers: PlayerColor[]
) => {
  const [diceValue, setDiceValue] = useState<number>(1);
  const [isRolling, setIsRolling] = useState(false);
  const [turn, setTurn] = useState<PlayerColor>(initialTurn);
  const [gameState, setGameState] = useState<'rolling' | 'moving' | 'finished'>('rolling');
  const [winner, setWinner] = useState<PlayerColor | null>(null);
  const [tokenPositions, setTokenPositions] = useState<Record<PlayerColor, number[]>>({
    red: [-1, -1, -1, -1],
    yellow: [-1, -1, -1, -1],
    green: [-1, -1, -1, -1],
    blue: [-1, -1, -1, -1]
  });

  const rollDice = useCallback(() => {
    if (isRolling || gameState !== 'rolling') return;
    setIsRolling(true);
    
    // Simulate rolling
    setTimeout(() => {
      const val = Math.floor(Math.random() * 6) + 1;
      setDiceValue(val);
      setIsRolling(false);
      
      const validMoves = getValidMoves(turn, val, tokenPositions[turn]);
      if (validMoves.length === 0) {
        // No valid moves, next turn
        setTimeout(() => {
          const nextTurnIdx = (activePlayers.indexOf(turn) + 1) % activePlayers.length;
          setTurn(activePlayers[nextTurnIdx]);
          setGameState('rolling');
        }, 1000);
      } else if (validMoves.length === 1 && tokenPositions[turn][validMoves[0]] === -1) {
        // Only one move and it's to start a token
        // Auto-move or wait for click? Usually wait for click.
        setGameState('moving');
      } else {
        setGameState('moving');
      }
    }, 1000);
  }, [isRolling, gameState, turn, tokenPositions, activePlayers]);

  const moveToken = useCallback((color: PlayerColor, tokenIdx: number) => {
    if (gameState !== 'moving' || turn !== color) return;
    
    const currentPos = tokenPositions[color][tokenIdx];
    let nextPos = currentPos;
    
    if (currentPos === -1) {
      if (diceValue === 6) nextPos = 0;
      else return;
    } else {
      nextPos += diceValue;
    }
    
    if (nextPos > 58) return;

    // Update positions
    const newPositions = { ...tokenPositions };
    newPositions[color] = [...newPositions[color]];
    newPositions[color][tokenIdx] = nextPos;
    
    // Check for kill
    const killResult = handleKill(color, nextPos, newPositions, activePlayers, START_INDICES);
    setTokenPositions(killResult.nextPositions);
    
    // Check for win
    if (newPositions[color].every(p => p === 58)) {
      setWinner(color);
      setGameState('finished');
      return;
    }
    
    // Next turn
    if (diceValue !== 6 && !killResult.killed) {
      const nextTurnIdx = (activePlayers.indexOf(turn) + 1) % activePlayers.length;
      setTurn(activePlayers[nextTurnIdx]);
    }
    setGameState('rolling');
  }, [gameState, turn, tokenPositions, diceValue, activePlayers]);

  return {
    diceValue,
    isRolling,
    turn,
    gameState,
    winner,
    tokenPositions,
    rollDice,
    moveToken,
    setTokenPositions,
    setTurn,
    setGameState,
    setDiceValue,
    setWinner
  };
};
