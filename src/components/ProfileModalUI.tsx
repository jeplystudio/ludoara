import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, RotateCcw, Edit2, Check, Coins } from 'lucide-react';
import { AVATARS } from '../constants';

interface ProfileModalUIProps {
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

export const ProfileModalUI: React.FC<ProfileModalUIProps> = ({
  isOpen,
  onClose,
  user,
  userPhoto,
  userName,
  userCoins,
  tempAvatar,
  setTempAvatar,
  newDisplayName,
  setNewDisplayName,
  isEditingName,
  setIsEditingName,
  handleUpdateProfile,
  setShowLoginModal,
  setShowLogoutConfirm,
}) => {
  if (!isOpen || !user) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            onClose();
            setIsEditingName(false);
          }}
          className="absolute inset-0 bg-black/80"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-md bg-zinc-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col gap-6 overflow-hidden shadow-2xl border border-white/10"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-amber-500" />
          
          <div className="flex justify-between items-center">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white font-display uppercase">Profile</h2>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                onClose();
                setIsEditingName(false);
              }}
              className="p-2 sm:p-3 rounded-xl bg-white/5 text-zinc-500 hover:text-white transition-all duration-300"
            >
              <X size={20} className="sm:w-6 sm:h-6" />
            </motion.button>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-zinc-800 border border-white/10 overflow-hidden shadow-xl relative group">
              <img 
                src={tempAvatar || userPhoto || "https://picsum.photos/seed/ludo-pro/100/100"} 
                alt="Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {isEditingName && tempAvatar !== (user?.isAnonymous ? AVATARS.male[0] : user?.photoURL) && (
                <button 
                  onClick={() => setTempAvatar(user?.isAnonymous ? AVATARS.male[0] : user?.photoURL)}
                  className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <RotateCcw size={20} className="text-white" />
                  <span className="text-[8px] font-bold text-white uppercase">Reset</span>
                </button>
              )}
              {!isEditingName && (
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Edit2 size={20} className="text-white" />
                </div>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                {isEditingName ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={newDisplayName}
                      onChange={(e) => setNewDisplayName(e.target.value)}
                      className="bg-white/5 border border-white/20 rounded-lg px-3 py-1 text-white font-bold text-sm focus:outline-none focus:border-amber-500"
                      autoFocus
                    />
                    <button 
                      onClick={handleUpdateProfile}
                      className="p-1.5 bg-amber-500 text-black rounded-lg hover:bg-amber-400 transition-colors"
                    >
                      <Check size={16} />
                    </button>
                    <button 
                      onClick={() => {
                        setIsEditingName(false);
                        setNewDisplayName(userName);
                        setTempAvatar(userPhoto);
                      }}
                      className="p-1.5 bg-white/5 text-zinc-400 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-xl sm:text-2xl font-black text-white uppercase font-display">{userName}</span>
                    <button 
                      onClick={() => setIsEditingName(true)}
                      className="p-1.5 text-zinc-500 hover:text-amber-500 transition-colors"
                    >
                      <Edit2 size={16} />
                    </button>
                  </div>
                )}
              </div>
              <span className="text-xs sm:text-sm font-medium text-zinc-500">{user.email || 'Guest Account'}</span>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center gap-1.5 bg-amber-500/10 px-2 py-1 rounded-lg border border-amber-500/20">
                  <Coins size={14} className="text-amber-500" />
                  <span className="text-xs sm:text-sm font-black text-amber-500">{userCoins.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {isEditingName && (
            <div className="flex flex-col gap-4">
              {!user?.isAnonymous && user?.photoURL && (
                <div>
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Social Profile</span>
                  <button
                    onClick={() => setTempAvatar(user.photoURL)}
                    className={`w-full flex items-center gap-3 p-2 rounded-xl border-2 transition-all ${tempAvatar === user.photoURL ? 'border-amber-500 bg-amber-500/10' : 'border-white/10 hover:border-white/30 bg-white/5'}`}
                  >
                    <img src={user.photoURL} alt="Social" className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                    <div className="flex flex-col items-start">
                      <span className="text-xs font-bold text-white">Use Original DP</span>
                      <span className="text-[10px] text-zinc-500">Revert to social profile picture</span>
                    </div>
                  </button>
                </div>
              )}

              {user?.isAnonymous && (
                <div>
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Default Profile</span>
                  <button
                    onClick={() => setTempAvatar(AVATARS.male[0])}
                    className={`w-full flex items-center gap-3 p-2 rounded-xl border-2 transition-all ${tempAvatar === AVATARS.male[0] ? 'border-amber-500 bg-amber-500/10' : 'border-white/10 hover:border-white/30 bg-white/5'}`}
                  >
                    <img src={AVATARS.male[0]} alt="Default" className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                    <div className="flex flex-col items-start">
                      <span className="text-xs font-bold text-white">Use Default Avatar</span>
                      <span className="text-[10px] text-zinc-500">Standard guest profile picture</span>
                    </div>
                  </button>
                </div>
              )}

              <div className="max-h-[30vh] overflow-y-auto pr-2 scrollbar-hide flex flex-col gap-4">
                <div>
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Male Avatars</span>
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {AVATARS.male.map((url, idx) => (
                      <button
                        key={`male-${idx}`}
                        onClick={() => setTempAvatar(url)}
                        className={`flex-shrink-0 w-12 h-12 rounded-xl border-2 transition-all ${tempAvatar === url ? 'border-amber-500 scale-110' : 'border-white/10 hover:border-white/30'}`}
                      >
                        <img src={url} alt="Avatar" className="w-full h-full object-cover rounded-lg" />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Female Avatars</span>
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {AVATARS.female.map((url, idx) => (
                      <button
                        key={`female-${idx}`}
                        onClick={() => setTempAvatar(url)}
                        className={`flex-shrink-0 w-12 h-12 rounded-xl border-2 transition-all ${tempAvatar === url ? 'border-amber-500 scale-110' : 'border-white/10 hover:border-white/30'}`}
                      >
                        <img src={url} alt="Avatar" className="w-full h-full object-cover rounded-lg" />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Fantasy Avatars</span>
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {AVATARS.fantasy.map((url, idx) => (
                      <button
                        key={`fantasy-${idx}`}
                        onClick={() => setTempAvatar(url)}
                        className={`flex-shrink-0 w-12 h-12 rounded-xl border-2 transition-all ${tempAvatar === url ? 'border-amber-500 scale-110' : 'border-white/10 hover:border-white/30'}`}
                      >
                        <img src={url} alt="Avatar" className="w-full h-full object-cover rounded-lg" />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Abstract Avatars</span>
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {AVATARS.abstract.map((url, idx) => (
                      <button
                        key={`abstract-${idx}`}
                        onClick={() => setTempAvatar(url)}
                        className={`flex-shrink-0 w-12 h-12 rounded-xl border-2 transition-all ${tempAvatar === url ? 'border-amber-500 scale-110' : 'border-white/10 hover:border-white/30'}`}
                      >
                        <img src={url} alt="Avatar" className="w-full h-full object-cover rounded-lg" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-1">Level</span>
              <span className="text-2xl font-black text-white font-display">1</span>
            </div>
            <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-1">Wins</span>
              <span className="text-2xl font-black text-white font-display">0</span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              if (user?.isAnonymous) {
                setShowLoginModal(true);
                onClose();
              } else {
                setShowLogoutConfirm(true);
              }
            }}
            className={`w-full py-4 font-black uppercase tracking-widest rounded-2xl transition-all duration-300 ${
              user?.isAnonymous 
                ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 hover:bg-emerald-500/20' 
                : 'bg-rose-500/10 border border-rose-500/20 text-rose-500 hover:bg-rose-500/20'
            }`}
          >
            {user?.isAnonymous ? 'Login Account' : 'Logout Account'}
          </motion.button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
