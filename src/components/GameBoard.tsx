import React from 'react';
import { motion } from 'motion/react';
import { Star, Crown } from 'lucide-react';
import { PlayerColor, colorMap } from '../utils/colorMapping';
import { STAR_CELLS, SAFE_ZONES, BOARD_PATH, START_CELLS, HOME_PATHS } from '../utils/constants';
import { Token } from './Token';

interface GameBoardProps {
  tokenPositions: Record<PlayerColor, number[]>;
  validMoves: number[];
  turn: PlayerColor;
  tokenStyle: 'classic' | 'anime1' | 'anime2';
  onTokenClick: (color: PlayerColor, tokenIdx: number) => void;
  activePlayers: PlayerColor[];
}

export const GameBoard: React.FC<GameBoardProps> = React.memo(({
  tokenPositions,
  validMoves,
  turn,
  tokenStyle,
  onTokenClick,
  activePlayers
}) => {
  const renderCell = (r: number, c: number) => {
    const isStar = STAR_CELLS.some(([sr, sc]) => sr === r && sc === c);
    const isSafe = SAFE_ZONES.some(idx => BOARD_PATH[idx] && BOARD_PATH[idx][0] === r && BOARD_PATH[idx][1] === c);
    
    let bgColor = 'bg-white';
    let iconColor = 'text-zinc-200';

    // Home paths and start cells coloring
    (Object.entries(HOME_PATHS) as [PlayerColor, number[][]][]).forEach(([color, path]) => {
      if (path.some(([pr, pc]) => pr === r && pc === c)) {
        bgColor = `bg-${color === 'blue' ? 'blue' : color === 'red' ? 'red' : color === 'yellow' ? 'yellow' : 'green'}-500/20`;
        iconColor = `text-${color === 'blue' ? 'blue' : color === 'red' ? 'red' : color === 'yellow' ? 'yellow' : 'green'}-500/40`;
      }
    });

    (Object.entries(START_CELLS) as [PlayerColor, number[]][]).forEach(([color, cell]) => {
      if (cell[0] === r && cell[1] === c) {
        bgColor = `bg-${color === 'blue' ? 'blue' : color === 'red' ? 'red' : color === 'yellow' ? 'yellow' : 'green'}-500`;
        iconColor = 'text-white/40';
      }
    });

    // Home areas (6x6 squares)
    const isRedHome = r < 6 && c < 6;
    const isYellowHome = r < 6 && c > 8;
    const isBlueHome = r > 8 && c < 6;
    const isGreenHome = r > 8 && c > 8;

    if (isRedHome) bgColor = 'bg-red-500/10';
    if (isYellowHome) bgColor = 'bg-yellow-500/10';
    if (isBlueHome) bgColor = 'bg-blue-500/10';
    if (isGreenHome) bgColor = 'bg-green-500/10';

    // Center area (3x3)
    const isCenter = r >= 6 && r <= 8 && c >= 6 && c <= 8;
    if (isCenter) {
      bgColor = 'bg-white';
      return (
        <div key={`cell-${r}-${c}`} className={`relative w-full h-full ${bgColor} flex items-center justify-center border-[0.5px] border-zinc-200`}>
          {r === 7 && c === 7 && <Crown size={24} className="text-amber-500" />}
        </div>
      );
    }

    // Find tokens in this cell
    const tokensInCell: { color: PlayerColor; idx: number }[] = [];
    (Object.entries(tokenPositions) as [PlayerColor, number[]][]).forEach(([color, positions]) => {
      positions.forEach((pos, idx) => {
        if (pos === -1) return; // In base
        const [tr, tc] = BOARD_PATH[pos];
        if (tr === r && tc === c) {
          tokensInCell.push({ color, idx });
        }
      });
    });

    return (
      <div 
        key={`cell-${r}-${c}`}
        className={`relative w-full h-full border-[0.5px] border-zinc-200 flex items-center justify-center ${bgColor}`}
      >
        {isStar && <Star size={12} className={iconColor} fill="currentColor" />}
        {isSafe && !isStar && <div className="w-1.5 h-1.5 rounded-full bg-zinc-200/50" />}
        
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {tokensInCell.map((t, i) => (
            <div 
              key={`${t.color}-${t.idx}`}
              className="absolute pointer-events-auto"
              style={{ 
                transform: tokensInCell.length > 1 
                  ? `translate(${(i - (tokensInCell.length-1)/2) * 10}px, ${(i - (tokensInCell.length-1)/2) * 10}px)` 
                  : 'none',
                zIndex: t.color === turn ? 40 : 30
              }}
            >
              <Token
                color={t.color}
                style={tokenStyle}
                isTurn={t.color === turn}
                isValidMove={t.color === turn && validMoves.includes(t.idx)}
                onClick={() => onTokenClick(t.color, t.idx)}
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderBase = (color: PlayerColor) => {
    const colors = colorMap[color];
    const positions = tokenPositions[color];
    const baseTokens = positions.filter(p => p === -1);

    return (
      <div className="w-full h-full p-4 sm:p-6 flex items-center justify-center">
        <div className="w-full h-full rounded-3xl border-4 border-white/20 shadow-inner flex items-center justify-center relative overflow-hidden" style={{ backgroundColor: colors.base }}>
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 relative z-10">
            {[0, 1, 2, 3].map(idx => (
              <div key={idx} className="w-10 h-10 sm:w-14 sm:h-14 rounded-2xl bg-white/20 border-2 border-white/30 flex items-center justify-center">
                {positions[idx] === -1 && (
                  <Token
                    color={color}
                    style={tokenStyle}
                    isTurn={color === turn}
                    isValidMove={color === turn && validMoves.includes(idx)}
                    onClick={() => onTokenClick(color, idx)}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="relative w-full aspect-square bg-white rounded-xl shadow-2xl overflow-hidden border-[8px] border-white">
      {/* Main Grid */}
      <div className="grid grid-cols-15 grid-rows-15 w-full h-full">
        {Array.from({ length: 15 }).map((_, r) => 
          Array.from({ length: 15 }).map((_, c) => {
            // Check if it's a base area
            if (r < 6 && c < 6) return r === 0 && c === 0 ? <div key="red-base" className="col-span-6 row-span-6">{renderBase('red')}</div> : null;
            if (r < 6 && c > 8) return r === 0 && c === 9 ? <div key="yellow-base" className="col-span-6 row-span-6">{renderBase('yellow')}</div> : null;
            if (r > 8 && c < 6) return r === 9 && c === 0 ? <div key="blue-base" className="col-span-6 row-span-6">{renderBase('blue')}</div> : null;
            if (r > 8 && c > 8) return r === 9 && c === 9 ? <div key="green-base" className="col-span-6 row-span-6">{renderBase('green')}</div> : null;
            
            // Skip cells inside base spans
            if ((r < 6 && c < 6) || (r < 6 && c > 8) || (r > 8 && c < 6) || (r > 8 && c > 8)) return null;

            return renderCell(r, c);
          })
        )}
      </div>
    </div>
  );
});
