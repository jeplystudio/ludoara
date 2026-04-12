import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Zap } from 'lucide-react';
import { ModalWrapper } from './CommonModals';

interface StoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  purchaseSuccess: string | null;
}

import { StoreModalUI } from './StoreModalUI';

interface StoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  purchaseSuccess: string | null;
}

export const StoreModal: React.FC<StoreModalProps> = (props) => {
  return <StoreModalUI {...props} />;
};
