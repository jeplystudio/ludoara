import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, RotateCcw, Edit2, Check, Coins } from 'lucide-react';
import { AVATARS } from '../constants';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: any;
  userPhoto: string | null;
  userName: string;
  userCoins: number;
  tempAvatar: string | null;
  setTempAvatar: (v: string | null) => void;
  newDisplayName: string;
  setNewDisplayName: (v: string) => void;
  isEditingName: boolean;
  setIsEditingName: (v: boolean) => void;
  handleUpdateProfile: () => void;
  setShowLoginModal: (v: boolean) => void;
  setShowLogoutConfirm: (v: boolean) => void;
}

import { ProfileModalUI } from './ProfileModalUI';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: any;
  userPhoto: string | null;
  userName: string;
  userCoins: number;
  tempAvatar: string | null;
  setTempAvatar: (v: string | null) => void;
  newDisplayName: string;
  setNewDisplayName: (v: string) => void;
  isEditingName: boolean;
  setIsEditingName: (v: boolean) => void;
  handleUpdateProfile: () => void;
  setShowLoginModal: (v: boolean) => void;
  setShowLogoutConfirm: (v: boolean) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = (props) => {
  return <ProfileModalUI {...props} />;
};
