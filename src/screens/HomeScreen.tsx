import React from 'react';
import { HomeScreenUI } from '../components/HomeScreenUI';
import { translations, Language } from '../translations';

interface HomeScreenProps {
  user: any;
  userCoins: number;
  userDiamonds: number;
  userName: string;
  userPhoto: string | null;
  language: Language;
  onSelectMode: (mode: string) => void;
  onShowProfile: () => void;
  onShowSettings: () => void;
  onShowLeaderboard: () => void;
  onShowSpin: () => void;
  onShowDailyCheckin: () => void;
  onShowRefer: () => void;
  onShowStore: () => void;
  onShowEvents: () => void;
  onShowSocial: () => void;
  onLogout: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = (props) => {
  const t = translations[props.language];

  return (
    <HomeScreenUI 
      {...props}
      t={t}
    />
  );
};
