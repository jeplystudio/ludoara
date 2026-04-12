import React from 'react';
import { PlayerColor } from './types';
import { START_INDICES, SAFE_ZONES } from './constants';
import { getAbsoluteIndex } from './utils';

export const handleAIAction = (params: {
  isVsAI: boolean,
  turn: PlayerColor,
  userColor: PlayerColor,
  winner: any,
  isRolling: boolean,
  gameState: string,
  diceValue: number,
  aiActionRef: React.MutableRefObject<string | null>,
  rollDice: () => void,
  moveToken: (player: PlayerColor, tokenIndex: number, steps: number) => void,
  tokenPositionsRef: React.MutableRefObject<Record<PlayerColor, number[]>>,
  getValidMoves: any,
  setGameState: React.Dispatch<React.SetStateAction<any>>,
  isTransitioning?: boolean,
  delay?: number
}) => {
  const {
    isVsAI, turn, userColor, winner, isRolling, gameState, diceValue,
    aiActionRef, rollDice, moveToken, tokenPositionsRef, getValidMoves,
    setGameState, isTransitioning
  } = params;

  // Only act if VS AI mode is on, it's not the user's turn, game isn't over
  if (!isVsAI || turn === userColor || winner) {
    // Clear ref when it's user's turn so next AI turn fires fresh
    if (turn === userColor) aiActionRef.current = null;
    return;
  }

  // Skip if dice is currently rolling (engine will trigger 'moving' state after)
  if (isRolling) return;

  // Unique key for this specific state - prevents duplicate timers
  // Rolling phase: key WITHOUT diceValue so animation frames don't trigger new rolls
  // Moving phase: key WITH diceValue so we correctly handle the final rolled number
  const actionKey = gameState === 'rolling'
    ? `${turn}-rolling`
    : `${turn}-moving-${diceValue}`;

  if (aiActionRef.current === actionKey) return;
  aiActionRef.current = actionKey;

  // ---- AI ROLLING PHASE ----
  if (gameState === 'rolling') {
    const rollDelay = 700 + Math.floor(Math.random() * 800); // 700ms - 1500ms

    const timer = setTimeout(() => {
      // Directly call rollDice - it has its own guard (isRolling check inside)
      rollDice();
    }, rollDelay);

    return () => clearTimeout(timer);
  }

  // ---- AI MOVING PHASE ----
  if (gameState === 'moving') {
    const currentPositions = tokenPositionsRef.current[turn];
    const allPositions = tokenPositionsRef.current;
    const validMoves = getValidMoves(turn, diceValue, currentPositions);

    if (validMoves.length === 0) {
      // No valid moves - pass turn back to rolling
      setTimeout(() => setGameState('rolling'), 300);
      return;
    }

    // Score each valid move to pick the smartest one
    const scored = validMoves.map((tokenIdx: number) => {
      let score = 0;
      const curPos = currentPositions[tokenIdx];
      const nextPos = curPos === -1 ? 0 : curPos + diceValue;

      // Bonus: bring token out from base on a 6
      if (curPos === -1 && diceValue === 6) score += 100;

      // Bonus: can kill an opponent token
      if (nextPos <= 51) {
        const nextAbs = getAbsoluteIndex(turn, nextPos, START_INDICES);
        if (!SAFE_ZONES.includes(nextAbs)) {
          const canKill = (Object.keys(allPositions) as PlayerColor[]).some(p => {
            if (p === turn) return false;
            return allPositions[p].some(pos => {
              if (pos < 0 || pos > 51) return false;
              return getAbsoluteIndex(p, pos, START_INDICES) === nextAbs;
            });
          });
          if (canKill) score += 200;
        }
        // Bonus: landing on a safe zone
        if (SAFE_ZONES.includes(nextAbs)) score += 40;
      }

      // Bonus: entering or advancing in home column
      if (nextPos >= 52) score += 60;
      if (nextPos === 58) score += 120; // Reach home

      // General progress bonus
      score += nextPos;

      return { tokenIdx, score };
    });

    scored.sort((a: { score: number }, b: { score: number }) => b.score - a.score);
    const bestToken = scored[0].tokenIdx;

    // Thinking delay: short for 1 move, longer when weighing options
    const thinkTime = validMoves.length > 1
      ? 800 + Math.floor(Math.random() * 1200)  // 800 - 2000ms
      : 400 + Math.floor(Math.random() * 400);   // 400 - 800ms

    const timer = setTimeout(() => {
      moveToken(turn, bestToken, diceValue);
    }, thinkTime);

    return () => clearTimeout(timer);
  }
};
