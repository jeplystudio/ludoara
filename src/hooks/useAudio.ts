import { useCallback, useRef, useEffect } from 'react';
import { SOUNDS } from '../utils/constants';

export const useAudio = (isSfxEnabled: boolean) => {
  const audioRefs = useRef<Record<string, HTMLAudioElement>>({});

  useEffect(() => {
    // Preload sounds
    Object.entries(SOUNDS).forEach(([key, url]) => {
      const audio = new Audio(url);
      audio.preload = 'auto';
      audioRefs.current[key] = audio;
    });

    return () => {
      Object.values(audioRefs.current).forEach((audio: HTMLAudioElement) => {
        audio.pause();
        audio.src = '';
      });
    };
  }, []);

  const playSfx = useCallback((soundKey: keyof typeof SOUNDS, volume = 0.5) => {
    if (!isSfxEnabled) return;
    const audio = audioRefs.current[soundKey];
    if (audio) {
      audio.volume = volume;
      audio.currentTime = 0;
      audio.play().catch(() => {});
    }
  }, [isSfxEnabled]);

  return { playSfx };
};
