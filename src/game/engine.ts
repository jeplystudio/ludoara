import React from 'react';
import { PlayerColor } from './types';
import { SAFE_ZONES } from './constants';

export const animateKill = async (
  killedPlayer: PlayerColor, 
  killedIndices: number[],
  playSfx: (type: any) => void,
  vibrate: (pattern?: any) => void,
  tokenPositionsRef: React.MutableRefObject<Record<PlayerColor, number[]>>,
  setTokenPositions: React.Dispatch<React.SetStateAction<Record<PlayerColor, number[]>>>,
  setReturningTokens?: React.Dispatch<React.SetStateAction<Record<PlayerColor, boolean[]>>>
) => {
  playSfx('kill');
  vibrate([100, 50, 100]);
  
  // Set returning state to true for all killed tokens
  if (setReturningTokens) {
    setReturningTokens(prev => {
      const newState = { ...prev };
      newState[killedPlayer] = [...prev[killedPlayer]];
      killedIndices.forEach(idx => {
        newState[killedPlayer][idx] = true;
      });
      return newState;
    });
  }

  // Professional style: ~12-15 rolls over ~1 second
  const killStepDelay = 180; 
  
  // Find the furthest token to know how many steps to animate
  let maxKilledPos = 0;
  killedIndices.forEach(idx => {
    maxKilledPos = Math.max(maxKilledPos, tokenPositionsRef.current[killedPlayer][idx]);
  });

  // Animate back step-by-step
  let currentKilledPos = maxKilledPos;
  while (currentKilledPos > -1) {
    currentKilledPos--;
    
    // Update positions for all tokens in this kill group
    setTokenPositions(prev => {
      const newPos = { ...prev };
      newPos[killedPlayer] = [...prev[killedPlayer]];
      killedIndices.forEach(idx => {
        // Only move tokens that are still ahead of the current step
        if (prev[killedPlayer][idx] > currentKilledPos) {
          newPos[killedPlayer][idx] = currentKilledPos;
        }
      });
      return newPos;
    });

    // Small vibration on each step back
    vibrate(20);
    playSfx('move');
    
    // Wait for the step animation to complete
    await new Promise(resolve => setTimeout(resolve, killStepDelay));
  }

  // Play final landing sound when tokens reach base
  playSfx('homeEnter');

  // Reset returning state after animation finishes
  if (setReturningTokens) {
    setReturningTokens(prev => {
      const newState = { ...prev };
      newState[killedPlayer] = [...prev[killedPlayer]];
      killedIndices.forEach(idx => {
        newState[killedPlayer][idx] = false;
      });
      return newState;
    });
  }
};

export const moveToken = async (
  player: PlayerColor,
  tokenIndex: number,
  steps: number,
  gameState: string,
  isMovingTokenRef: React.MutableRefObject<boolean>,
  tokenPositionsRef: React.MutableRefObject<Record<PlayerColor, number[]>>,
  playSfx: (type: any) => void,
  vibrate: (pattern?: any) => void,
  handleKill: any,
  getAbsoluteIndex: any,
  animateKillFn: any,
  setTokenPositions: React.Dispatch<React.SetStateAction<Record<PlayerColor, number[]>>>,
  setGameState: React.Dispatch<React.SetStateAction<any>>,
  isMultiplayer: boolean,
  updateRoomState: (updates: any) => void,
  gameSpeed: string,
  setWinner: React.Dispatch<React.SetStateAction<any>>,
  activePlayers: PlayerColor[],
  turn: PlayerColor,
  setTurn: React.Dispatch<React.SetStateAction<PlayerColor>>,
  setDiceValue: React.Dispatch<React.SetStateAction<number>>,
  setIsRolling: React.Dispatch<React.SetStateAction<boolean>>,
  localStorage: Storage
) => {
  if (gameState !== 'moving' || isMovingTokenRef.current) return;
  
  isMovingTokenRef.current = true;
  
  try {
    const currentPositions = tokenPositionsRef.current;
    const initialPos = currentPositions[player][tokenIndex];
    
    // 1. Handle Opening from Base
    if (initialPos === -1 && steps === 6) {
      playSfx('move');
      vibrate(50);
      const next = { ...currentPositions, [player]: [...currentPositions[player]] };
      next[player][tokenIndex] = 0;
      
      const { killed, killedPlayer, nextPositions } = handleKill(player, 0, next);
      
      if (killed && killedPlayer !== null) {
        const killedIndices: number[] = [];
        tokenPositionsRef.current[killedPlayer].forEach((pos, idx) => {
          if (pos >= 0 && pos <= 51 && getAbsoluteIndex(killedPlayer!, pos) === getAbsoluteIndex(player, 0)) {
            killedIndices.push(idx);
          }
        });
        await animateKillFn(killedPlayer, killedIndices);
      }
      
      setTokenPositions(nextPositions);
      setGameState('rolling');
      if (isMultiplayer) {
        updateRoomState({
          tokenPositions: nextPositions,
          gameState: 'rolling'
        });
      }
      return;
    }

    // 2. Step-by-Step Movement
    let currentStepPos = initialPos;
    // Timing matched with Token transition duration (0.2s)
    const stepDelay = gameSpeed === 'fast' ? 200 : 350; 
    for (let i = 1; i <= steps; i++) {
      currentStepPos++;
      
      // Play sound and vibrate at the exact start of the visual step
      playSfx('move');
      if (i === steps) vibrate(70);
      else vibrate(30);

      // Update position
      setTokenPositions(prev => ({
        ...prev,
        [player]: prev[player].map((pos, idx) => idx === tokenIndex ? currentStepPos : pos)
      }));

      // Wait for animation to complete before next step
      await new Promise(resolve => setTimeout(resolve, stepDelay));
    }

    // 3. Post-Movement Logic (Kill, Finish, Turn Change)
    // Small extra delay for the final landing bounce
    await new Promise(resolve => setTimeout(resolve, 150));

    let shouldFinish = false;
    let extraTurn = false;
    let finalPos = -1;

    const killResult = handleKill(player, currentStepPos, tokenPositionsRef.current);
    const { killed, killedPlayer, nextPositions } = killResult;
    
    if (killed && killedPlayer !== null) {
      const killedIndices: number[] = [];
      tokenPositionsRef.current[killedPlayer].forEach((pos, idx) => {
        if (pos >= 0 && pos <= 51 && getAbsoluteIndex(killedPlayer!, pos) === getAbsoluteIndex(player, currentStepPos)) {
          killedIndices.push(idx);
        }
      });
      await animateKillFn(killedPlayer, killedIndices);
    }

    setTokenPositions(nextPositions);
    
    // Play final landing sounds
    finalPos = nextPositions[player][tokenIndex];
    const isFinished = finalPos === 58;
    extraTurn = (steps === 6 || killed || isFinished);

    if (isFinished) {
      playSfx('homeEnter');
    } else if (!killed && SAFE_ZONES.includes(getAbsoluteIndex(player, finalPos))) {
      playSfx('safe');
    }

    if (nextPositions[player].every((p: number) => p === 58)) {
      shouldFinish = true;
      playSfx('win');
    }

    if (shouldFinish) {
      setWinner(player);
      setGameState('finished');
      localStorage.removeItem('activeRoomId');
      if (isMultiplayer) {
        updateRoomState({
          winner: player,
          gameState: 'finished',
          tokenPositions: nextPositions
        });
      }
    } else {
      // Wait for state to settle and let the player see the final position
      await new Promise(resolve => setTimeout(resolve, gameSpeed === 'fast' ? 400 : 700));

      let nextTurn = turn;
      if (!extraTurn && activePlayers.length > 0) {
        const currentIndex = activePlayers.indexOf(turn);
        let nextIdx = (currentIndex + 1) % activePlayers.length;
        
        while (tokenPositionsRef.current[activePlayers[nextIdx]].every(p => p === 58)) {
          nextIdx = (nextIdx + 1) % activePlayers.length;
          if (nextIdx === currentIndex) break;
        }
        nextTurn = activePlayers[nextIdx] || turn;
        setTurn(nextTurn);
      }
      setGameState('rolling');
      // Delay resetting dice value slightly so it stays on the result for a moment
      setTimeout(() => setDiceValue(1), 100); 
      setIsRolling(false);
      
      if (isMultiplayer) {
        updateRoomState({
          turn: nextTurn,
          gameState: 'rolling',
          diceValue: 1,
          tokenPositions: nextPositions
        });
      }
    }
  } catch (error) {
    console.error("Ludo move error:", error);
    setGameState('rolling');
  } finally {
    isMovingTokenRef.current = false;
  }
};

export const rollDice = (params: {
  isRolling: boolean,
  gameState: string,
  winner: any,
  vibrate: (pattern?: any) => void,
  setIsRolling: React.Dispatch<React.SetStateAction<boolean>>,
  gameSpeed: string,
  playSfx: (type: any) => void,
  stopSfx: (type: any) => void,
  setDiceValue: React.Dispatch<React.SetStateAction<number>>,
  tokenPositionsRef: React.MutableRefObject<Record<PlayerColor, number[]>>,
  turn: PlayerColor,
  getValidMoves: any,
  activePlayers: PlayerColor[],
  setTurn: React.Dispatch<React.SetStateAction<PlayerColor>>,
  setGameState: React.Dispatch<React.SetStateAction<any>>,
  isMultiplayer: boolean,
  updateRoomState: (updates: any) => void,
  userColor: PlayerColor,
  moveToken: any,
  isAITurn?: boolean
}) => {
  const { 
    isRolling, gameState, winner, vibrate, setIsRolling, gameSpeed, playSfx, stopSfx, 
    setDiceValue, tokenPositionsRef, turn, getValidMoves, activePlayers, 
    setTurn, setGameState, isMultiplayer, updateRoomState, userColor, moveToken 
  } = params;

  if (isRolling || gameState !== 'rolling' || winner) return;
  
  vibrate(50);
  playSfx('dice');
  setIsRolling(true);
  let count = 0;
  // Professional style: Snappy and fast feel
  const maxCount = gameSpeed === 'fast' ? 3 : 5;
  
  const roll = () => {
    setDiceValue(Math.floor(Math.random() * 6) + 1);
    count++;
    
    if (count < maxCount) {
      // Ease-out timing: start fast, end slow
      const baseDelay = gameSpeed === 'fast' ? 30 : 50;
      const delay = baseDelay + (Math.pow(count, 1.5) * (gameSpeed === 'fast' ? 4 : 7));
      setTimeout(roll, delay);
    } else {
      const finalValue = Math.floor(Math.random() * 6) + 1;
      setDiceValue(finalValue);
      
      // Small delay before stopping the rolling state to allow the last animation frame to settle
      setTimeout(() => {
        setIsRolling(false);
        stopSfx('dice'); // MUST STOP EXACTLY HERE matching user required timing
        vibrate(30); // Final stop vibration
        
        const currentPositions = tokenPositionsRef.current[turn];
        const validMoves = getValidMoves(turn, finalValue, currentPositions);
        
        if (validMoves.length === 0) {
          // IMPORTANT: If no moves, pause SIGNIFICANTLY before switching turns
          setTimeout(() => {
            let nextTurn = turn;
            const currentIndex = activePlayers.indexOf(turn);
            let nextIdx = (currentIndex + 1) % activePlayers.length;
            while (tokenPositionsRef.current[activePlayers[nextIdx]].every(p => p === 58)) {
              nextIdx = (nextIdx + 1) % activePlayers.length;
            }
            nextTurn = activePlayers[nextIdx];
            setTurn(nextTurn);
            setGameState('rolling');
            // Wait slightly before resetting visual dice
            setTimeout(() => setDiceValue(1), 100);
            setIsRolling(false);
            
            if (isMultiplayer) {
              updateRoomState({
                diceValue: 1, // Reset on server
                turn: nextTurn,
                gameState: 'rolling'
              });
            }
          }, gameSpeed === 'fast' ? 800 : 1500);
        } else {
          setGameState('moving');
          if (isMultiplayer) {
            updateRoomState({
              diceValue: finalValue,
              gameState: 'moving'
            });
          }
          // Auto-move ONLY for human player if there's only one valid move - with a bit more delay
          // AI automation is strictly handled by its own logic in ai.ts to prevent duplicate calls
          if (turn === userColor && mode !== 'VS AI' && mode !== 'LOCAL PLAY' && validMoves.length === 1) {
            setTimeout(() => {
              if (turn === turn && !isRolling) moveToken(turn, validMoves[0], finalValue);
            }, gameSpeed === 'fast' ? 600 : 1000);
          }
        }
      }, 200);
    }
  };
  
  roll();
};

export const handleTimeout = (params: {
  turnRef: React.MutableRefObject<PlayerColor>,
  gameStateRef: React.MutableRefObject<string>,
  winnerRef: React.MutableRefObject<PlayerColor | null>,
  activePlayersRef: React.MutableRefObject<PlayerColor[]>,
  removedPlayersRef: React.MutableRefObject<PlayerColor[]>,
  diceValueRef: React.MutableRefObject<number>,
  lastTimeoutRef: React.MutableRefObject<{turn: PlayerColor, time: number} | null>,
  setMissedTurns: React.Dispatch<React.SetStateAction<Record<PlayerColor, number>>>,
  setRemovedPlayers: React.Dispatch<React.SetStateAction<PlayerColor[]>>,
  setWinner: React.Dispatch<React.SetStateAction<PlayerColor | null>>,
  setGameEndReason: React.Dispatch<React.SetStateAction<string | null>>,
  setGameState: React.Dispatch<React.SetStateAction<any>>,
  playSfx: (type: any) => void,
  isMultiplayer: boolean,
  updateRoomState: (updates: any) => void,
  forfeitPlayer?: (roomId: string, userId: string) => Promise<any>,
  roomId?: string | null,
  roomData?: any,
  setTurn: React.Dispatch<React.SetStateAction<PlayerColor>>,
  setDiceValue: React.Dispatch<React.SetStateAction<number>>,
  tokenPositionsRef: React.MutableRefObject<Record<PlayerColor, number[]>>,
  getValidMoves: any,
  gameSpeed: string,
  moveToken: any,
  localStorage: Storage
}) => {
  const {
    turnRef, gameStateRef, winnerRef, activePlayersRef, removedPlayersRef,
    diceValueRef, lastTimeoutRef, setMissedTurns, setRemovedPlayers,
    setWinner, setGameEndReason, setGameState, playSfx, isMultiplayer,
    updateRoomState, forfeitPlayer, roomId, roomData, setTurn, setDiceValue, tokenPositionsRef, getValidMoves,
    gameSpeed, moveToken, localStorage
  } = params;

  const currentTurn = turnRef.current;
  const currentGameState = gameStateRef.current;
  const currentWinner = winnerRef.current;
  const currentActivePlayers = activePlayersRef.current;
  const currentRemovedPlayers = removedPlayersRef.current;
  const currentDiceValue = diceValueRef.current;

  const now = Date.now();
  // Prevent double timeout within 3 seconds
  if (lastTimeoutRef.current && lastTimeoutRef.current.turn === currentTurn && now - lastTimeoutRef.current.time < 3000) {
    return;
  }
  lastTimeoutRef.current = { turn: currentTurn, time: now };

  setMissedTurns(prev => {
    const newMissed = { ...prev, [currentTurn]: prev[currentTurn] + 1 };
    
    // If player missed 3 turns, remove them
    if (newMissed[currentTurn] >= 3) {
      setRemovedPlayers(old => [...old, currentTurn]);
      
      // Mark as forfeited in Firestore if multiplayer
      if (isMultiplayer && roomId && forfeitPlayer && roomData) {
        const playerToForfeit = roomData.players?.find((p: any) => p.color === currentTurn);
        if (playerToForfeit) {
          forfeitPlayer(roomId, playerToForfeit.uid).catch(console.error);
        }
      }

      const remainingPlayers = currentActivePlayers.filter(p => p !== currentTurn);
      if (remainingPlayers.length <= 1) {
        const winColor = remainingPlayers[0] || currentTurn;
        setWinner(winColor); 
        setGameEndReason(`GAME ENDED DUE TO INACTIVITY`);
        setGameState('finished');
        localStorage.removeItem('activeRoomId');
        playSfx('win');
        
        if (isMultiplayer) {
          updateRoomState({
            winner: winColor,
            gameState: 'finished',
            gameEndReason: `GAME ENDED DUE TO INACTIVITY`
          });
        }
      } else if (currentActivePlayers.length > 0) {
        const currentIndex = currentActivePlayers.indexOf(currentTurn);
        let nextIdx = (currentIndex + 1) % currentActivePlayers.length;
        if (currentActivePlayers[nextIdx] === currentTurn) {
           nextIdx = (nextIdx + 1) % currentActivePlayers.length;
        }
        const nextTurn = currentActivePlayers[nextIdx] || currentTurn;
        setTurn(nextTurn);
        setGameState('rolling');
        
        if (isMultiplayer) {
          updateRoomState({
            turn: nextTurn,
            gameState: 'rolling'
          });
        }
      }
    }
    return newMissed;
  });

  if (currentGameState === 'rolling' && !currentWinner && !currentRemovedPlayers.includes(currentTurn)) {
    const val = Math.floor(Math.random() * 6) + 1;
    setDiceValue(val);
    playSfx('dice');
    
    const currentPositions = tokenPositionsRef.current[currentTurn];
    const validMoves = getValidMoves(currentTurn, val, currentPositions);
    
    if (validMoves.length === 0) {
      setTimeout(() => {
        let nextTurn;
        setTurn(prev => {
          const currentIndex = currentActivePlayers.indexOf(prev);
          let nextIdx = (currentIndex + 1) % currentActivePlayers.length;
          while (tokenPositionsRef.current[currentActivePlayers[nextIdx]].every(p => p === 58)) {
            nextIdx = (nextIdx + 1) % currentActivePlayers.length;
          }
          nextTurn = currentActivePlayers[nextIdx];
          return nextTurn;
        });
        setGameState('rolling');
        
        if (isMultiplayer) {
          updateRoomState({
            diceValue: val,
            turn: nextTurn,
            gameState: 'rolling'
          });
        }
      }, gameSpeed === 'fast' ? 300 : 600);
    } else {
      const tokenToMove = validMoves[Math.floor(Math.random() * validMoves.length)];
      setTimeout(() => moveToken(currentTurn, tokenToMove, val, currentGameState, isMovingTokenRef, tokenPositionsRef, playSfx, vibrate, handleKill, getAbsoluteIndex, animateKillFn, setTokenPositions, setGameState, isMultiplayer, updateRoomState, gameSpeed, setWinner, currentActivePlayers, currentTurn, setTurn, setDiceValue, setIsRolling, localStorage), gameSpeed === 'fast' ? 250 : 500);
    }
  } else if (currentGameState === 'moving' && !currentWinner) {
    const currentPositions = tokenPositionsRef.current[currentTurn];
    const validMoves = getValidMoves(currentTurn, currentDiceValue, currentPositions);
    if (validMoves.length > 0) {
      const tokenToMove = validMoves[Math.floor(Math.random() * validMoves.length)];
      moveToken(currentTurn, tokenToMove, currentDiceValue);
    } else {
      setGameState('rolling');
      if (isMultiplayer) {
        updateRoomState({
          gameState: 'rolling'
        });
      }
    }
  }
};

export const onTokenClick = (params: {
  color: PlayerColor,
  tokenIdx: number,
  turn: PlayerColor,
  gameState: string,
  getValidMoves: any,
  diceValue: number,
  tokenPositions: Record<PlayerColor, number[]>,
  mode: string,
  userColor: PlayerColor,
  moveToken: any,
  isTransitioning?: boolean
}) => {
  const {
    color, tokenIdx, turn, gameState, getValidMoves, diceValue,
    tokenPositions, mode, userColor, moveToken, isTransitioning
  } = params;

  // Block clicks during turn transitions
  if (isTransitioning) return;

  const isCurrentTurn = turn === color && gameState === 'moving';
  const isValid = isCurrentTurn && getValidMoves(color, diceValue, tokenPositions[color]).includes(tokenIdx);
  
  // Standardize offline mode detection
  const isOfflineMode = mode === 'LOCAL PLAY' || mode.toLowerCase().includes('local') || mode === 'VS AI' || mode.toLowerCase().includes('ai');

  // Allow processing if move is valid and it's either the local user's color or an offline control mode
  if (isValid && (color === userColor || isOfflineMode)) {
    moveToken(color, tokenIdx, diceValue);
  }
};
