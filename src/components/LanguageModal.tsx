import React from 'react';
import { motion } from 'motion/react';
import { X, Zap } from 'lucide-react';
import { translations, Language } from '../translations';
import { ModalWrapper } from './CommonModals';

interface LanguageModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const LanguageModal: React.FC<LanguageModalProps> = ({
  isOpen,
  onClose,
  language,
  setLanguage,
}) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose}>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-orange-600" />
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-black tracking-tight text-white font-display uppercase">Select Language</h2>
        <button onClick={onClose} className="p-2 rounded-xl bg-white/5 text-zinc-500 hover:text-white transition-all">
          <X size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
        {(Object.keys(translations) as Language[]).map((lang) => (
          <button 
            key={lang}
            onClick={() => {
              setLanguage(lang);
              onClose();
            }}
            className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${language === lang ? 'bg-amber-500/10 border-amber-500 text-amber-500' : 'bg-white/5 border-white/5 text-zinc-400 hover:bg-white/10'}`}
          >
            <span className="font-bold">{translations[lang].languageName}</span>
            {language === lang && <Zap size={16} className="fill-current" />}
          </button>
        ))}
      </div>
    </ModalWrapper>
  );
};
