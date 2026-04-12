import { PlayerColor } from './types';
import { BOARD_PATH, SAFE_ZONES } from './constants';

export const getAbsoluteIndex = (player: PlayerColor, relativePos: number, mappedStartIndices: Record<PlayerColor, number>) => {
  if (relativePos < 0 || relativePos >= 52 || !mappedStartIndices || mappedStartIndices[player] === undefined) return -1;
  return (mappedStartIndices[player] + relativePos) % 52;
};

export const getCoords = (
  player: PlayerColor, 
  pos: number, 
  mappedStartIndices: Record<PlayerColor, number>, 
  mappedHomePaths: Record<PlayerColor, number[][]>
) => {
  if (pos === -1) return null;
  if (pos >= 0 && pos <= 51) {
    const absIdx = getAbsoluteIndex(player, pos, mappedStartIndices);
    return absIdx !== -1 ? BOARD_PATH[absIdx] : null;
  }
  if (pos >= 52 && pos <= 58) {
    if (pos === 58) return [7, 7]; // Center
    if (!mappedHomePaths || !mappedHomePaths[player]) return null;
    return mappedHomePaths[player][pos - 52] || null;
  }
  return null;
};

export const getValidMoves = (player: PlayerColor, val: number, currentPositions: number[]) => {
  return currentPositions.map((pos, idx) => {
    if (pos === -1) return val === 6 ? idx : -1;
    if (pos === 58) return -1;
    if (pos + val <= 58) return idx;
    return -1;
  }).filter(idx => idx !== -1);
};

export const handleKill = (
  player: PlayerColor, 
  finalPos: number, 
  currentPositions: Record<PlayerColor, number[]>,
  activePlayers: PlayerColor[],
  mappedStartIndices: Record<PlayerColor, number>
) => {
  if (finalPos < 0 || finalPos > 51) return { killed: false, killedPlayer: null, killedTokenIndex: -1, nextPositions: currentPositions };
  
  const absIdx = getAbsoluteIndex(player, finalPos, mappedStartIndices);
  if (SAFE_ZONES.includes(absIdx)) return { killed: false, killedPlayer: null, killedTokenIndex: -1, nextPositions: currentPositions };

  let killed = false;
  let killedPlayer: PlayerColor | null = null;
  let killedTokenIndex = -1;
  const nextPositions = { ...currentPositions };
  
  (Object.keys(nextPositions) as PlayerColor[]).forEach(p => {
    if (p !== player && activePlayers.includes(p)) {
      const opponentTokens = nextPositions[p];
      for (let i = 0; i < opponentTokens.length; i++) {
        const pos = opponentTokens[i];
        if (pos >= 0 && pos <= 51 && getAbsoluteIndex(p, pos, mappedStartIndices) === absIdx) {
          killed = true;
          killedPlayer = p;
          killedTokenIndex = i;
          nextPositions[p] = [...opponentTokens];
          nextPositions[p][i] = -1;
        }
      }
    }
  });

  return { killed, killedPlayer, killedTokenIndex, nextPositions };
};
