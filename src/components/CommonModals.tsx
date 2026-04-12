import React from 'react';
import { X, Shield, FileText, HelpCircle, Info, LogOut, Share2, Gift, Copy, Check, MessageCircle, Send, Instagram, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, translations } from '../translations';

interface ModalWrapperProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  icon?: React.ElementType;
  children: React.ReactNode;
  maxWidth?: string;
  accentColor?: string;
}

export const ModalWrapper = ({ isOpen, onClose, title, icon: Icon, children, maxWidth = "max-w-2xl", accentColor = "bg-amber-500" }: ModalWrapperProps) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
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
          className={`relative w-full ${maxWidth} bg-zinc-900 rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl border border-white/10 overflow-hidden`}
        >
          <div className={`absolute top-0 left-0 w-full h-1 ${accentColor}`} />
          {(title || Icon) && (
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                {Icon && (
                  <div className={`p-2 rounded-xl ${accentColor.replace('bg-', 'bg-')}/10 ${accentColor.replace('bg-', 'text-')}`}>
                    <Icon size={20} />
                  </div>
                )}
                {title && <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tighter text-white font-display">{title}</h2>}
              </div>
              <button onClick={onClose} className="p-2 rounded-full bg-white/5 text-zinc-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
          )}
          <div className="overflow-y-auto max-h-[60vh] pr-4 space-y-4 text-zinc-400 text-sm leading-relaxed scrollbar-hide">
            {children}
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

export const PrivacyModal = ({ isOpen, onClose, language }: { isOpen: boolean; onClose: () => void; language: Language }) => (
  <ModalWrapper isOpen={isOpen} onClose={onClose} title={translations[language].privacyPolicy} icon={Shield} accentColor="bg-emerald-500">
    <p className="text-white font-bold">Effective Date: April 09, 2026</p>
    <p>Welcome to Ludoara. Your privacy is our top priority. This Privacy Policy outlines how we collect, use, and safeguard your personal information when you use our mobile application.</p>
    
    <h3 className="text-white font-bold uppercase tracking-widest text-xs">1. Information Collection</h3>
    <p>We collect minimal data necessary for gameplay and account management:</p>
    <ul className="list-disc pl-5 space-y-1">
      <li>Account Information: Display name, profile picture, and email/phone (if registered).</li>
      <li>Device Information: Model, OS version, and unique identifiers for security and analytics.</li>
      <li>Game Data: Statistics, wins, losses, and virtual currency balance.</li>
    </ul>

    <h3 className="text-white font-bold uppercase tracking-widest text-xs">2. Use of Information</h3>
    <p>Your data is used solely to:</p>
    <ul className="list-disc pl-5 space-y-1">
      <li>Maintain your game progress and profile.</li>
      <li>Facilitate multiplayer matchmaking and social features.</li>
      <li>Improve app performance and fix technical issues.</li>
      <li>Prevent fraud and ensure a fair gaming environment.</li>
    </ul>

    <h3 className="text-white font-bold uppercase tracking-widest text-xs">3. Data Retention & Security</h3>
    <p>We retain your data as long as your account is active. We use industry-standard encryption and Firebase security protocols to protect your information from unauthorized access.</p>

    <h3 className="text-white font-bold uppercase tracking-widest text-xs">4. User Rights</h3>
    <p>You have the right to access, update, or request deletion of your personal data at any time. For data deletion requests, please contact us via the support email below.</p>

    <h3 className="text-white font-bold uppercase tracking-widest text-xs">5. Contact Us</h3>
    <p>For any privacy-related inquiries, please reach out to us at: <span className="text-amber-500 font-bold">ajaysi8445@gmail.com</span></p>
  </ModalWrapper>
);

export const TermsModal = ({ isOpen, onClose, language }: { isOpen: boolean; onClose: () => void; language: Language }) => (
  <ModalWrapper isOpen={isOpen} onClose={onClose} title={translations[language].termsOfService} icon={FileText} accentColor="bg-amber-500">
    <p className="text-white font-bold">Last Updated: April 09, 2026</p>
    <p>By downloading or using Ludoara, you agree to these Terms of Service. If you do not agree, please do not use the application.</p>

    <h3 className="text-white font-bold uppercase tracking-widest text-xs">1. License to Use</h3>
    <p>We grant you a personal, non-exclusive, non-transferable license to use Ludoara for personal, non-commercial entertainment purposes only.</p>

    <h3 className="text-white font-bold uppercase tracking-widest text-xs">2. Prohibited Conduct</h3>
    <p>Users are strictly prohibited from:</p>
    <ul className="list-disc pl-5 space-y-1">
      <li>Using cheats, automation software (bots), or hacks.</li>
      <li>Harassing, abusing, or harming other players.</li>
      <li>Attempting to reverse engineer the application.</li>
      <li>Exploiting bugs for unfair advantage.</li>
    </ul>

    <h3 className="text-white font-bold uppercase tracking-widest text-xs">3. Virtual Currency</h3>
    <p>Coins and Diamonds are virtual assets with no real-world monetary value. They cannot be redeemed for cash or transferred outside the Ludoara ecosystem. We reserve the right to manage or modify virtual assets at our discretion.</p>

    <h3 className="text-white font-bold uppercase tracking-widest text-xs">4. Intellectual Property</h3>
    <p>All content, including graphics, code, and trademarks, is the property of Ludoara and its developers. Unauthorized use is strictly prohibited.</p>

    <h3 className="text-white font-bold uppercase tracking-widest text-xs">5. Termination</h3>
    <p>We reserve the right to terminate or suspend your access to the app without prior notice for violations of these terms.</p>

    <h3 className="text-white font-bold uppercase tracking-widest text-xs">6. Governing Law</h3>
    <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in India.</p>
  </ModalWrapper>
);

export const HelpModal = ({ isOpen, onClose, language }: { isOpen: boolean; onClose: () => void; language: Language }) => (
  <ModalWrapper isOpen={isOpen} onClose={onClose} title={translations[language].helpContact} icon={HelpCircle} accentColor="bg-cyan-500" maxWidth="max-w-md">
    <div className="flex flex-col gap-6 items-center text-center py-4">
      <div className="w-20 h-20 bg-cyan-500/10 rounded-full flex items-center justify-center text-cyan-500 shadow-lg shadow-cyan-500/10">
        <HelpCircle size={40} />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-black text-white font-display uppercase tracking-widest">Customer Support</h3>
        <p className="text-zinc-400 text-sm leading-relaxed">Our dedicated support team is here to assist you with gameplay issues, account recovery, or technical feedback.</p>
      </div>
      <div className="w-full p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Support Email</span>
          <a href="mailto:ajaysi8445@gmail.com" className="text-lg font-black text-amber-500 hover:text-amber-400 transition-colors font-display">ajaysi8445@gmail.com</a>
        </div>
        <div className="h-px bg-white/5 w-full" />
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Availability</span>
          <span className="text-sm font-bold text-white">24/7 Support (24h Response)</span>
        </div>
      </div>
      <div className="flex flex-col gap-2 w-full">
        <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest italic">Please include your User ID in the email for faster resolution.</p>
      </div>
      <button onClick={onClose} className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-700 text-white font-black uppercase tracking-widest rounded-2xl hover:opacity-90 transition-all shadow-lg shadow-cyan-500/20">Close</button>
    </div>
  </ModalWrapper>
);

export const AboutModal = ({ isOpen, onClose, language }: { isOpen: boolean; onClose: () => void; language: Language }) => (
  <ModalWrapper isOpen={isOpen} onClose={onClose} title={translations[language].aboutLudoara} icon={Info} accentColor="bg-amber-500" maxWidth="max-w-md">
    <div className="flex flex-col items-center gap-6 text-center py-4">
      <div className="w-20 h-20 bg-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/20">
        <Info size={40} className="text-black" />
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-black uppercase tracking-tighter text-white font-display">Ludoara</h2>
        <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.3em]">Version 1.0.0 (Stable)</span>
      </div>
      <p className="text-zinc-400 text-sm leading-relaxed">Ludoara is a high-performance online multiplayer board game. We aim to provide a seamless, fair, and competitive environment for Ludo enthusiasts worldwide.</p>
      
      <div className="w-full space-y-4">
        <div className="h-[1px] bg-white/5 w-full" />
        <div className="flex flex-col gap-3">
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">The Team</span>
          <div className="grid grid-cols-1 gap-2">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <span className="text-sm font-bold text-white">Ajay</span>
              <span className="text-[10px] text-amber-500 font-black uppercase tracking-widest">Lead Developer</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <span className="text-sm font-bold text-white">Ara Games Studio</span>
              <span className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">Publisher</span>
            </div>
          </div>
        </div>
      </div>

      <button onClick={onClose} className="w-full py-4 bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all">Close</button>
    </div>
  </ModalWrapper>
);

export const LogoutConfirmModal = ({ isOpen, onClose, onConfirm, language }: { isOpen: boolean; onClose: () => void; onConfirm: () => void; language: Language }) => (
  <ModalWrapper isOpen={isOpen} onClose={onClose} title="Logout Account?" icon={LogOut} accentColor="bg-rose-500" maxWidth="max-w-md">
    <div className="flex flex-col gap-6 items-center text-center py-4">
      <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center gap-4">
        <div className="p-2 bg-rose-500 rounded-xl text-white">
          <AlertTriangle size={20} />
        </div>
        <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest leading-relaxed text-left">Your current session will be ended. Guest progress may be lost if not linked.</p>
      </div>
      <p className="text-zinc-400 text-sm leading-relaxed">Are you sure you want to logout from your account?</p>
      <div className="flex gap-4 w-full">
        <button onClick={onConfirm} className="flex-1 py-4 bg-rose-500 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-rose-400 transition-all shadow-lg shadow-rose-500/20">Yes, Logout</button>
        <button onClick={onClose} className="flex-1 py-4 bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all">No, Cancel</button>
      </div>
    </div>
  </ModalWrapper>
);

export const ReferModal = ({ isOpen, onClose, language, userId, copySuccess, onCopy }: { isOpen: boolean; onClose: () => void; language: Language; userId: string; copySuccess: boolean; onCopy: () => void }) => (
  <ModalWrapper isOpen={isOpen} onClose={onClose} title={translations[language].referAndEarn} icon={Share2} accentColor="bg-gradient-to-r from-amber-500 to-orange-600" maxWidth="max-w-md">
    <div className="flex flex-col items-center text-center gap-4 py-2">
      <div className="w-20 h-20 rounded-full bg-amber-500/10 flex items-center justify-center">
        <Gift size={40} className="text-amber-500" />
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-black text-white uppercase tracking-tight">{translations[language].inviteFriends}</h3>
        <p className="text-xs font-medium text-zinc-500 leading-relaxed">
          Share your referral link and earn <span className="text-amber-500 font-black">2,500 COINS</span> for every new user who joins!
        </p>
      </div>

      <div className="w-full bg-white/5 p-4 rounded-2xl border border-white/5 flex flex-col gap-3">
        <div className="flex flex-col items-start gap-1">
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{translations[language].referralLink}</span>
          <div className="w-full flex items-center gap-2 bg-black/40 p-3 rounded-xl border border-white/5">
            <span className="flex-1 text-[10px] font-mono text-zinc-400 truncate">
              {window.location.origin}/?ref={userId || 'guest'}
            </span>
            <button 
              onClick={onCopy}
              className="p-1.5 rounded-lg bg-amber-500/20 text-amber-500 hover:bg-amber-500/30 transition-colors"
            >
              {copySuccess ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <SocialShareButton 
            icon={MessageCircle} 
            label="WhatsApp" 
            color="bg-emerald-500" 
            onClick={() => {
              const text = `Play Ludoara with me and get 2,500 bonus coins! Join here: ${window.location.origin}/?ref=${userId || 'guest'}`;
              window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
            }}
          />
          <SocialShareButton 
            icon={Send} 
            label="Telegram" 
            color="bg-sky-500" 
            onClick={() => {
              const text = `Play Ludoara with me and get 2,500 bonus coins! Join here: ${window.location.origin}/?ref=${userId || 'guest'}`;
              window.open(`https://t.me/share/url?url=${encodeURIComponent(window.location.origin + '/?ref=' + (userId || 'guest'))}&text=${encodeURIComponent(text)}`, '_blank');
            }}
          />
          <SocialShareButton 
            icon={Instagram} 
            label="Instagram" 
            color="bg-rose-500" 
            onClick={() => {
              window.open(`https://instagram.com`, '_blank');
            }}
          />
        </div>
      </div>
    </div>
  </ModalWrapper>
);

export const SocialModal = ({ isOpen, onClose, language }: { isOpen: boolean; onClose: () => void; language: Language }) => (
  <ModalWrapper isOpen={isOpen} onClose={onClose} title={translations[language].social} icon={MessageCircle} accentColor="bg-sky-500" maxWidth="max-w-md">
    <div className="flex flex-col gap-6 items-center text-center py-4">
      <div className="w-20 h-20 bg-sky-500/10 rounded-full flex items-center justify-center text-sky-500 shadow-lg shadow-sky-500/10">
        <MessageCircle size={40} />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-black text-white font-display uppercase tracking-widest">Join Our Community</h3>
        <p className="text-zinc-400 text-sm leading-relaxed">Stay updated with the latest news, events, and rewards by following our social channels.</p>
      </div>
      <div className="grid grid-cols-2 gap-4 w-full">
        <a href="https://t.me/ludoara" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 p-6 rounded-3xl bg-sky-500/10 border border-sky-500/20 hover:bg-sky-500/20 transition-all group">
          <div className="p-3 bg-sky-500 rounded-2xl text-white shadow-lg shadow-sky-500/20 group-hover:scale-110 transition-transform">
            <Send size={24} />
          </div>
          <span className="text-xs font-black text-sky-500 uppercase tracking-widest">Telegram</span>
        </a>
        <a href="https://instagram.com/ludoara" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 p-6 rounded-3xl bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 transition-all group">
          <div className="p-3 bg-rose-500 rounded-2xl text-white shadow-lg shadow-rose-500/20 group-hover:scale-110 transition-transform">
            <Instagram size={24} />
          </div>
          <span className="text-xs font-black text-rose-500 uppercase tracking-widest">Instagram</span>
        </a>
      </div>
      <button onClick={onClose} className="w-full py-4 bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all">Close</button>
    </div>
  </ModalWrapper>
);

export const ConnectivityModal = ({ isOpen, onClose, language }: { isOpen: boolean; onClose: () => void; language: Language }) => (
  <ModalWrapper isOpen={isOpen} onClose={onClose} title="Internet Required" icon={AlertTriangle} accentColor="bg-amber-500" maxWidth="max-w-md">
    <div className="flex flex-col items-center gap-6 text-center py-4">
      <div className="relative">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-amber-500 rounded-full blur-xl"
        />
        <div className="relative w-24 h-24 bg-zinc-800 rounded-3xl flex items-center justify-center border border-white/10 shadow-2xl">
          <div className="flex flex-col items-center gap-1 text-amber-500">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <AlertTriangle size={48} strokeWidth={2.5} />
            </motion.div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-black text-white font-display uppercase tracking-tight">Offline Detected</h2>
        <p className="text-zinc-400 text-sm leading-relaxed px-4">
          This game mode requires an active internet connection to find and play with real players worldwide.
        </p>
      </div>

      <div className="w-full p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20">
        <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Tip</p>
        <p className="text-xs text-amber-200/70 mt-1">
          You can play <b>Vs AI</b> or <b>Local Team</b> modes without internet!
        </p>
      </div>

      <div className="flex flex-col gap-3 w-full">
        <button 
          onClick={onClose}
          className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-black uppercase tracking-widest rounded-2xl hover:brightness-110 transition-all shadow-lg shadow-amber-500/20"
        >
          Got It
        </button>
      </div>
    </div>
  </ModalWrapper>
);

const SocialShareButton = ({ icon: Icon, label, color, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-2 p-3 rounded-xl ${color}/10 hover:${color}/20 transition-all group`}
  >
    <div className={`p-2 rounded-lg ${color} text-white shadow-lg shadow-${color.replace('bg-', '')}/20 group-hover:scale-110 transition-transform`}>
      <Icon size={16} />
    </div>
    <span className={`text-[8px] font-black ${color.replace('bg-', 'text-')} uppercase tracking-widest`}>{label}</span>
  </button>
);
