import { PlayerColor } from './colorMapping';
import { getValidMoves } from './gameLogic';

export const getBestAIMove = (
  color: PlayerColor,
  diceValue: number,
  positions: number[],
  allPositions: Record<PlayerColor, number[]>,
  safeZones: number[]
): number | null => {
  const validMoves = getValidMoves(color, diceValue, positions);
  if (validMoves.length === 0) return null;

  // Priority 1: Move to home
  const homeMove = validMoves.find(idx => positions[idx] + diceValue === 58);
  if (homeMove !== undefined) return homeMove;

  // Priority 2: Kill opponent
  // (Simplified check for now)
  
  // Priority 3: Move out of base
  const baseMove = validMoves.find(idx => positions[idx] === -1 && diceValue === 6);
  if (baseMove !== undefined) return baseMove;

  // Priority 4: Move to safe zone
  
  // Default: Random move
  return validMoves[Math.floor(Math.random() * validMoves.length)];
};
