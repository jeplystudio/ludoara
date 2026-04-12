import React from 'react';
import { LobbyScreenUI } from '../components/LobbyScreenUI';
import { Language } from '../translations';

interface LobbyScreenProps {
  mode: string;
  selectedAmount: number;
  playerCount: number;
  userColor: 'red' | 'blue' | 'yellow' | 'green';
  tokenStyle: 'classic' | 'anime1' | 'anime2';
  userCoins: number;
  language: Language;
  onBack: () => void;
  onStart: () => void;
  onSetAmount: (amount: number) => void;
  onSetPlayerCount: (count: number) => void;
  onSetUserColor: (color: 'red' | 'blue' | 'yellow' | 'green') => void;
  onSetTokenStyle: (style: 'classic' | 'anime1' | 'anime2') => void;
}

export const LobbyScreen: React.FC<LobbyScreenProps> = (props) => {
  const amounts = [100, 500, 1000, 2500, 5000, 10000];
  const colors: ('red' | 'blue' | 'yellow' | 'green')[] = ['red', 'blue', 'yellow', 'green'];
  const styles: ('classic' | 'anime1' | 'anime2')[] = ['classic', 'anime1', 'anime2'];

  return (
    <LobbyScreenUI 
      {...props}
      amounts={amounts}
      colors={colors}
      styles={styles}
    />
  );
};
