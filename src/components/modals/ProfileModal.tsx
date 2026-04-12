import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Edit2, Check, X, Camera } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { AVATARS } from '../../utils/constants';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  userPhoto: string | null;
  onSave: (name: string, photo: string) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  userName,
  userPhoto,
  onSave
}) => {
  const [tempName, setTempName] = useState(userName);
  const [tempPhoto, setTempPhoto] = useState(userPhoto);
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    onSave(tempName, tempPhoto || '');
    setIsEditing(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Player Profile"
      icon={User}
    >
      <div className="flex flex-col items-center gap-6 w-full">
        <div className="relative">
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl overflow-hidden border-4 border-amber-500/20 shadow-2xl">
            <img 
              src={tempPhoto || ''} 
              alt="Profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center border-4 border-zinc-900 shadow-lg text-black hover:bg-amber-400 transition-all">
            <Camera size={18} />
          </button>
        </div>

        <div className="w-full space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Display Name</label>
            <div className="relative">
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                disabled={!isEditing}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white font-display font-bold focus:outline-none focus:border-amber-500/50 disabled:opacity-50 transition-all"
              />
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-amber-500 transition-colors"
              >
                {isEditing ? <Check size={18} /> : <Edit2 size={18} />}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Choose Avatar</label>
            <div className="grid grid-cols-5 gap-2 max-h-32 overflow-y-auto pr-2 scrollbar-hide">
              {Object.values(AVATARS).flat().map((avatar, idx) => (
                <button
                  key={idx}
                  onClick={() => setTempPhoto(avatar)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${tempPhoto === avatar ? 'border-amber-500 scale-95 shadow-lg shadow-amber-500/20' : 'border-transparent opacity-50 hover:opacity-100'}`}
                >
                  <img src={avatar} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleSave}
          className="w-full py-4 bg-amber-500 text-black font-display font-black uppercase tracking-widest rounded-2xl hover:bg-amber-400 transition-all shadow-xl shadow-amber-500/20"
        >
          Save Changes
        </motion.button>
      </div>
    </Modal>
  );
};
