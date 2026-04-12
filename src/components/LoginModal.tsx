import React, { useEffect } from 'react';
import { Mail, Smartphone, LogIn, X, ChevronLeft, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { Modal } from './ui/Modal';
import { parsePhoneNumberFromString } from 'libphonenumber-js';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  authMode: 'options' | 'email' | 'signup' | 'forgot';
  setAuthMode: (mode: 'options' | 'email' | 'signup' | 'forgot') => void;
  phoneAuthStep: 'options' | 'phone' | 'otp';
  setPhoneAuthStep: (step: 'options' | 'phone' | 'otp') => void;
  email: string;
  setEmail: (email: string) => void;
  password: string;
  setPassword: (password: string) => void;
  phoneNumber: string;
  setPhoneNumber: (phone: string) => void;
  countryCode: string;
  setCountryCode: (code: string) => void;
  otp: string;
  setOtp: (otp: string) => void;
  phoneError: string;
  authError: string | null;
  isAuthLoading: boolean;
  handleEmailLogin: (e: React.FormEvent) => void;
  handleEmailSignUp: (e: React.FormEvent) => void;
  handlePasswordReset: (e: React.FormEvent) => void;
  handleGoogleLogin: () => void;
  handleFacebookLogin: () => void;
  handleSendOtp: () => void;
  handleVerifyOtp: () => void;
  handleGuestLogin: () => void;
  otpMethod: 'sms' | 'whatsapp';
  setOtpMethod: (method: 'sms' | 'whatsapp') => void;
}

export const LoginModal = ({
  isOpen,
  onClose,
  authMode,
  setAuthMode,
  phoneAuthStep,
  setPhoneAuthStep,
  email,
  setEmail,
  password,
  setPassword,
  phoneNumber,
  setPhoneNumber,
  countryCode,
  setCountryCode,
  otp,
  setOtp,
  phoneError,
  authError,
  isAuthLoading,
  handleEmailLogin,
  handleEmailSignUp,
  handlePasswordReset,
  handleGoogleLogin,
  handleFacebookLogin,
  handleSendOtp,
  handleVerifyOtp,
  handleGuestLogin,
  otpMethod,
  setOtpMethod
}: LoginModalProps) => {
  // Automatic country code detection
  useEffect(() => {
    if (phoneNumber.startsWith('+')) {
      const phoneNumberObj = parsePhoneNumberFromString(phoneNumber);
      if (phoneNumberObj && phoneNumberObj.countryCallingCode) {
        const newCode = `+${phoneNumberObj.countryCallingCode}`;
        if (newCode !== countryCode) {
          setCountryCode(newCode);
        }
      }
    }
  }, [phoneNumber, countryCode, setCountryCode]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={authMode === 'signup' ? "Create Account" : (authMode === 'email' ? "Login with Email" : (authMode === 'forgot' ? "Reset Password" : "Welcome Back"))}
      description={authMode === 'forgot' ? "Enter your email to receive a reset link" : "Choose your preferred login method"}
      icon={LogIn}
      maxWidth="max-w-md"
    >
      <div className="w-full flex flex-col gap-4">
        {authMode === 'options' && phoneAuthStep === 'options' && (
          <>
            <button
              onClick={handleGoogleLogin}
              disabled={isAuthLoading}
              className="w-full py-4 px-6 bg-white text-black rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-zinc-200 transition-colors disabled:opacity-50 shadow-lg"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
              Continue with Google
            </button>
            <button
              onClick={handleFacebookLogin}
              disabled={isAuthLoading}
              className="w-full py-4 px-6 bg-[#1877F2] text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-[#166fe5] transition-colors disabled:opacity-50 shadow-lg"
            >
              <FacebookIcon />
              Continue with Facebook
            </button>
            <div className="flex gap-4">
              <button
                onClick={() => setAuthMode('email')}
                className="flex-1 py-4 px-6 bg-zinc-800 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-zinc-700 transition-colors border border-white/5"
              >
                <Mail size={20} />
                Email
              </button>
              <button
                onClick={() => setPhoneAuthStep('phone')}
                className="flex-1 py-4 px-6 bg-zinc-800 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-zinc-700 transition-colors border border-white/5"
              >
                <Smartphone size={20} />
                Phone
              </button>
            </div>
            <div className="relative my-2">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-zinc-900 px-2 text-zinc-500">Or</span></div>
            </div>
            <button
              onClick={handleGuestLogin}
              className="w-full py-4 px-6 bg-zinc-800/50 text-zinc-400 rounded-2xl font-bold hover:text-white hover:bg-zinc-800 transition-all border border-dashed border-white/10"
            >
              Play as Guest
            </button>
          </>
        )}

        {authMode === 'email' && (
          <form onSubmit={handleEmailLogin} className="flex flex-col gap-4">
            <button 
              type="button"
              onClick={() => setAuthMode('options')}
              className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm mb-2"
            >
              <ChevronLeft size={16} /> Back to options
            </button>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full py-4 px-6 bg-zinc-800 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-amber-500 transition-colors"
              required
            />
            <div className="flex flex-col gap-1">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full py-4 px-6 bg-zinc-800 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-amber-500 transition-colors"
                required
              />
              <button 
                type="button"
                onClick={() => setAuthMode('forgot')}
                className="text-amber-500 text-xs text-right hover:underline mt-1"
              >
                Forgot Password?
              </button>
            </div>
            {authError && <p className="text-rose-500 text-xs font-bold">{authError}</p>}
            <button
              type="submit"
              disabled={isAuthLoading}
              className="w-full py-4 bg-amber-500 text-black rounded-2xl font-black uppercase tracking-widest hover:bg-amber-400 transition-colors disabled:opacity-50 shadow-lg shadow-amber-500/20"
            >
              {isAuthLoading ? "Logging in..." : "Login"}
            </button>
            <p className="text-zinc-500 text-xs text-center">
              Don't have an account? <button type="button" onClick={() => setAuthMode('signup')} className="text-amber-500 font-bold hover:underline">Sign Up</button>
            </p>
          </form>
        )}

        {authMode === 'signup' && (
          <form onSubmit={handleEmailSignUp} className="flex flex-col gap-4">
            <button 
              type="button"
              onClick={() => setAuthMode('email')}
              className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm mb-2"
            >
              <ChevronLeft size={16} /> Back to login
            </button>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full py-4 px-6 bg-zinc-800 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-amber-500 transition-colors"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full py-4 px-6 bg-zinc-800 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-amber-500 transition-colors"
              required
            />
            {authError && <p className="text-rose-500 text-xs font-bold">{authError}</p>}
            <button
              type="submit"
              disabled={isAuthLoading}
              className="w-full py-4 bg-amber-500 text-black rounded-2xl font-black uppercase tracking-widest hover:bg-amber-400 transition-colors disabled:opacity-50 shadow-lg shadow-amber-500/20"
            >
              {isAuthLoading ? "Creating Account..." : "Create Account"}
            </button>
          </form>
        )}

        {authMode === 'forgot' && (
          <form onSubmit={handlePasswordReset} className="flex flex-col gap-4">
            <button 
              type="button"
              onClick={() => setAuthMode('email')}
              className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm mb-2"
            >
              <ChevronLeft size={16} /> Back to login
            </button>
            <p className="text-zinc-400 text-sm">
              We'll send you an email with instructions to reset your password.
            </p>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full py-4 px-6 bg-zinc-800 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-amber-500 transition-colors"
              required
            />
            {authError && <p className="text-rose-500 text-xs font-bold">{authError}</p>}
            <button
              type="submit"
              disabled={isAuthLoading}
              className="w-full py-4 bg-amber-500 text-black rounded-2xl font-black uppercase tracking-widest hover:bg-amber-400 transition-colors disabled:opacity-50 shadow-lg shadow-amber-500/20"
            >
              {isAuthLoading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        )}

        {phoneAuthStep === 'phone' && (
          <div className="flex flex-col gap-4">
            <button 
              onClick={() => setPhoneAuthStep('options')}
              className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm mb-2"
            >
              <ChevronLeft size={16} /> Back to options
            </button>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Phone Number (with +country code)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="w-20 py-4 px-4 bg-zinc-800 border border-white/10 rounded-2xl text-white text-center focus:outline-none focus:border-amber-500"
                  placeholder="+91"
                />
                <input
                  type="tel"
                  placeholder="+919876543210"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="flex-1 py-4 px-6 bg-zinc-800 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Receive OTP via</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setOtpMethod('sms')}
                  className={`py-3 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all ${otpMethod === 'sms' ? 'bg-amber-500 text-black border-amber-500' : 'bg-zinc-800 text-zinc-400 border-white/5'}`}
                >
                  <Smartphone size={16} /> SMS
                </button>
                <button
                  onClick={() => setOtpMethod('whatsapp')}
                  className={`py-3 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all ${otpMethod === 'whatsapp' ? 'bg-[#25D366] text-white border-[#25D366]' : 'bg-zinc-800 text-zinc-400 border-white/5'}`}
                >
                  <MessageSquare size={16} /> WhatsApp
                </button>
              </div>
            </div>

            {phoneError && <p className="text-rose-500 text-xs font-bold">{phoneError}</p>}
            <div id="recaptcha-container"></div>
            <button
              onClick={handleSendOtp}
              disabled={isAuthLoading || !phoneNumber}
              className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest transition-colors disabled:opacity-50 shadow-lg ${otpMethod === 'whatsapp' ? 'bg-[#25D366] text-white shadow-[#25D366]/20' : 'bg-amber-500 text-black shadow-amber-500/20'}`}
            >
              {isAuthLoading ? "Sending..." : `Send OTP via ${otpMethod === 'whatsapp' ? 'WhatsApp' : 'SMS'}`}
            </button>
          </div>
        )}

        {phoneAuthStep === 'otp' && (
          <div className="flex flex-col gap-4">
            <button 
              onClick={() => setPhoneAuthStep('phone')}
              className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm mb-2"
            >
              <ChevronLeft size={16} /> Change Number
            </button>
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full py-4 px-6 bg-zinc-800 border border-white/10 rounded-2xl text-white text-center text-2xl tracking-[1em] focus:outline-none focus:border-amber-500"
              maxLength={6}
            />
            {phoneError && <p className="text-rose-500 text-xs font-bold">{phoneError}</p>}
            <button
              onClick={handleVerifyOtp}
              disabled={isAuthLoading || otp.length !== 6}
              className="w-full py-4 bg-amber-500 text-black rounded-2xl font-black uppercase tracking-widest hover:bg-amber-400 transition-colors disabled:opacity-50"
            >
              {isAuthLoading ? "Verifying..." : "Verify & Login"}
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
};

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);
