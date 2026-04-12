import React from 'react';
import { Target, Users, Zap, Briefcase, MessageCircle, Home } from 'lucide-react';
import { GameModeButton } from './ui/GameModeButton';
import { Language, translations } from '../translations';

interface GameModesProps {
  language: Language;
  setShowSetupModal: (show: boolean) => void;
  setSelectedMode: (mode: string) => void;
}

export const GameModes = ({
  language,
  setShowSetupModal,
  setSelectedMode
}: GameModesProps) => {
  const handleModeClick = (mode: string) => {
    setSelectedMode(mode);
    setShowSetupModal(true);
  };

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full max-w-2xl px-4 sm:px-6">
      <GameModeButton 
        icon={Target} 
        label={translations[language].globalArena} 
        players="12.4K Active" 
        accentColor="text-amber-500" 
        isLarge 
        onClick={() => handleModeClick("GLOBAL ARENA")}
      />
      <GameModeButton 
        icon={Users} 
        label={translations[language].friendsClub} 
        players="8.2K Online" 
        accentColor="text-cyan-400" 
        onClick={() => handleModeClick("FRIENDS CLUB")}
      />
      <GameModeButton 
        icon={Zap} 
        label={translations[language].quickPlay} 
        players="Fast Match" 
        accentColor="text-emerald-500" 
        onClick={() => handleModeClick("QUICK PLAY")}
      />
      <GameModeButton 
        icon={Briefcase} 
        label={translations[language].tournaments} 
        players="Win Big" 
        accentColor="text-rose-500" 
        locked 
      />
      <GameModeButton 
        icon={MessageCircle} 
        label={translations[language].chatRooms} 
        players="Voice On" 
        accentColor="text-indigo-500" 
        locked 
      />
      <GameModeButton 
        icon={Home} 
        label={translations[language].localPlay} 
        players="Offline" 
        accentColor="text-zinc-500" 
        disabled 
      />
    </div>
  );
};
