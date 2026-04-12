import React from 'react';
import { motion } from 'motion/react';
import { Settings, Volume2, VolumeX, Vibrate, Globe, Shield, FileText, Info, LogOut } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { translations, Language } from '../../translations';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onSetLanguage: (lang: Language) => void;
  isMusicEnabled: boolean;
  onSetMusic: (val: boolean) => void;
  isSfxEnabled: boolean;
  onSetSfx: (val: boolean) => void;
  isVibrationEnabled: boolean;
  onSetVibration: (val: boolean) => void;
  onLogout: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  language,
  onSetLanguage,
  isMusicEnabled,
  onSetMusic,
  isSfxEnabled,
  onSetSfx,
  isVibrationEnabled,
  onSetVibration,
  onLogout
}) => {
  const t = translations[language];

  const SettingToggle = ({ icon: Icon, label, value, onChange }: any) => (
    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center border border-amber-500/20">
          <Icon size={18} className="text-amber-500" />
        </div>
        <span className="text-xs font-display font-black uppercase tracking-widest text-zinc-300">{label}</span>
      </div>
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => onChange(!value)}
        className={`w-12 h-6 rounded-full relative transition-colors ${value ? 'bg-amber-500' : 'bg-zinc-700'}`}
      >
        <motion.div
          animate={{ x: value ? 24 : 4 }}
          className="absolute top-1 left-0 w-4 h-4 bg-white rounded-full shadow-lg"
        />
      </motion.button>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t.settings}
      icon={Settings}
      maxWidth="max-w-md"
    >
      <div className="w-full space-y-6">
        <div className="space-y-3">
          <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Audio & Haptics</h3>
          <div className="grid grid-cols-1 gap-2">
            <SettingToggle icon={isMusicEnabled ? Volume2 : VolumeX} label={t.music} value={isMusicEnabled} onChange={onSetMusic} />
            <SettingToggle icon={isSfxEnabled ? Volume2 : VolumeX} label={t.soundEffects} value={isSfxEnabled} onChange={onSetSfx} />
            <SettingToggle icon={Vibrate} label={t.vibration} value={isVibrationEnabled} onChange={onSetVibration} />
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Language</h3>
          <div className="grid grid-cols-2 gap-2">
            {['en', 'hi', 'es', 'fr'].map((lang) => (
              <motion.button
                key={lang}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSetLanguage(lang as Language)}
                className={`p-3 rounded-xl border transition-all flex items-center justify-center gap-2 ${language === lang ? 'bg-amber-500 border-amber-500 text-black' : 'bg-white/5 border-white/5 text-zinc-400 hover:bg-white/10'}`}
              >
                <Globe size={14} />
                <span className="text-[10px] font-display font-black uppercase tracking-widest">{translations[lang as Language].languageName}</span>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-white/5 space-y-2">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={onLogout}
            className="w-full py-4 bg-rose-500/10 text-rose-500 font-display font-black uppercase tracking-widest rounded-2xl hover:bg-rose-500/20 transition-all flex items-center justify-center gap-3 border border-rose-500/20"
          >
            <LogOut size={18} />
            Logout Account
          </motion.button>
        </div>
      </div>
    </Modal>
  );
};
