import React from 'react';
import { motion } from 'motion/react';
import { LogIn, Globe, Mail, Smartphone, User } from 'lucide-react';
import { Modal } from '../ui/Modal';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginGoogle: () => void;
  onLoginFacebook: () => void;
  onLoginGuest: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onLoginGoogle,
  onLoginFacebook,
  onLoginGuest
}) => {
  const LoginButton = ({ icon: Icon, label, onClick, color, accentColor }: any) => (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between group ${color} border-white/5 hover:bg-white/10`}
    >
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${accentColor}`}>
          <Icon size={20} />
        </div>
        <span className="text-xs font-display font-black uppercase tracking-widest text-zinc-300 group-hover:text-white transition-colors">{label}</span>
      </div>
      <LogIn size={16} className="text-zinc-500 group-hover:text-white" />
    </motion.button>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Join the Arena"
      description="Select your preferred login method to save your progress and compete globally."
      icon={Globe}
      maxWidth="max-w-md"
    >
      <div className="w-full space-y-3">
        <LoginButton 
          icon={Mail} 
          label="Continue with Google" 
          onClick={onLoginGoogle}
          color="bg-white/5"
          accentColor="bg-blue-500/10 text-blue-500 border-blue-500/20"
        />
        <LoginButton 
          icon={Smartphone} 
          label="Continue with Facebook" 
          onClick={onLoginFacebook}
          color="bg-white/5"
          accentColor="bg-indigo-500/10 text-indigo-500 border-indigo-500/20"
        />
        <LoginButton 
          icon={User} 
          label="Play as Guest" 
          onClick={onLoginGuest}
          color="bg-white/5"
          accentColor="bg-zinc-500/10 text-zinc-500 border-zinc-500/20"
        />
      </div>
      
      <p className="text-[10px] text-zinc-500 font-medium leading-relaxed max-w-[240px]">
        By continuing, you agree to our <span className="text-amber-500 underline">Terms of Service</span> and <span className="text-amber-500 underline">Privacy Policy</span>.
      </p>
    </Modal>
  );
};
