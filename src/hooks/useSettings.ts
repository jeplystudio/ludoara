import { useState, useEffect } from 'react';
import { Language } from '../translations';

export function useSettings() {
  const [isMusicEnabled, setIsMusicEnabled] = useState(true);
  const [isSfxEnabled, setIsSfxEnabled] = useState(true);
  const [isDiceRollEnabled, setIsDiceRollEnabled] = useState(true);
  const [diceRollVolume, setDiceRollVolume] = useState(0.5);
  const [isKillSoundEnabled, setIsKillSoundEnabled] = useState(true);
  const [killSoundVolume, setKillSoundVolume] = useState(0.6);
  const [isTokenMoveEnabled, setIsTokenMoveEnabled] = useState(true);
  const [tokenMoveVolume, setTokenMoveVolume] = useState(0.4);
  const [isWinSoundEnabled, setIsWinSoundEnabled] = useState(true);
  const [winSoundVolume, setWinSoundVolume] = useState(0.7);
  const [language, setLanguage] = useState<Language>('en');
  const [isVibrationEnabled, setIsVibrationEnabled] = useState(true);
  const [gameSpeed, setGameSpeed] = useState<'normal' | 'fast'>('normal');

  useEffect(() => {
    const savedData = localStorage.getItem('ludoara_guest_data');
    if (savedData) {
      try {
        const data = JSON.parse(savedData);
        if (data.language !== undefined) setLanguage(data.language);
        if (data.isMusicEnabled !== undefined) setIsMusicEnabled(data.isMusicEnabled);
        if (data.isSfxEnabled !== undefined) setIsSfxEnabled(data.isSfxEnabled);
        if (data.isVibrationEnabled !== undefined) setIsVibrationEnabled(data.isVibrationEnabled);
        if (data.gameSpeed !== undefined) setGameSpeed(data.gameSpeed);
      } catch (e) {
        console.error('Failed to parse settings data', e);
      }
    }
  }, []);

  return {
    isMusicEnabled,
    setIsMusicEnabled,
    isSfxEnabled,
    setIsSfxEnabled,
    isDiceRollEnabled,
    setIsDiceRollEnabled,
    diceRollVolume,
    setDiceRollVolume,
    isKillSoundEnabled,
    setIsKillSoundEnabled,
    killSoundVolume,
    setKillSoundVolume,
    isTokenMoveEnabled,
    setIsTokenMoveEnabled,
    tokenMoveVolume,
    setTokenMoveVolume,
    isWinSoundEnabled,
    setIsWinSoundEnabled,
    winSoundVolume,
    setWinSoundVolume,
    language,
    setLanguage,
    isVibrationEnabled,
    setIsVibrationEnabled,
    gameSpeed,
    setGameSpeed
  };
}
