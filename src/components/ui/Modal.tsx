import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  description?: string;
  icon?: any;
  accentColor?: string;
  maxWidth?: string;
  centered?: boolean;
}

export const Modal = ({ 
  isOpen, 
  onClose, 
  children, 
  title, 
  description, 
  icon: Icon, 
  accentColor = "from-amber-500 to-orange-600", 
  maxWidth = "max-w-sm", 
  centered = true 
}: ModalProps) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className={`relative w-full ${maxWidth} bg-zinc-900 rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl border border-white/10 overflow-hidden ${centered ? 'items-center text-center' : ''}`}
        >
          <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${accentColor}`} />
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors z-10"
          >
            <X size={20} />
          </button>

          {Icon && (
            <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center border border-amber-500/20">
              <Icon className="text-amber-500" size={40} />
            </div>
          )}

          <div className="flex flex-col gap-2">
            {title && <h2 className="text-2xl font-black uppercase tracking-tighter text-white font-display">{title}</h2>}
            {description && <p className="text-xs text-zinc-500 font-medium">{description}</p>}
          </div>

          {children}
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);
