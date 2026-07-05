import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Mail, User, Phone, LogIn, UserPlus } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, title }) => {
  const { loginUser, signupUser, customerAccounts, currentUserEmail, t } = useStore();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!emailInput.trim()) {
      setErrorMsg('Please enter your email ID.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (mode === 'login') {
      const success = await loginUser(emailInput.trim());
      if (success) {
        setSuccessMsg('Successfully logged in! Welcome back. 🎉');
        setTimeout(() => {
          onClose();
          setSuccessMsg('');
          setEmailInput('');
        }, 1500);
      } else {
        setErrorMsg('Email not found. Please create a new account!');
      }
    } else {
      if (!nameInput.trim()) {
        setErrorMsg('Please enter your full name.');
        return;
      }
      await signupUser(nameInput.trim(), emailInput.trim(), phoneInput.trim());
      setSuccessMsg('Account created successfully! Welcome to the store. 🥬');
      setTimeout(() => {
        onClose();
        setSuccessMsg('');
        setEmailInput('');
        setNameInput('');
        setPhoneInput('');
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white dark:bg-zinc-900 w-full max-w-md rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-2xl overflow-hidden relative">
        {/* Header decoration */}
        <div className="h-2 bg-gradient-to-r from-emerald-500 to-teal-500" />

        <button
          onClick={onClose}
          className="absolute right-4 top-5 p-1.5 rounded-full text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          <X size={16} />
        </button>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-4xl">🥬</span>
            <h3 className="text-xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
              {title || (mode === 'login' ? 'Login to Pune Agris' : 'Create Customer Account')}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {mode === 'login' 
                ? 'Sign in to access your direct farmer vegetable deliveries'
                : 'Sign up to earn loyalty points and track fresh local harvests'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
              <div className="p-3 text-xs font-bold text-red-600 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/40 rounded-xl">
                ⚠️ {errorMsg}
              </div>
            )}

            {successMsg && (
              <div className="p-3 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 rounded-xl">
                {successMsg}
              </div>
            )}

            <div className="space-y-3">
              {/* Name (Signup only) */}
              {mode === 'signup' && (
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase font-mono tracking-wider">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="e.g. Pranit Shirole"
                      className="w-full pl-9 pr-3 py-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-800 dark:text-white focus:outline-emerald-500"
                    />
                    <User size={14} className="absolute left-3 top-3 text-zinc-400" />
                  </div>
                </div>
              )}

              {/* Email */}
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-zinc-400 uppercase font-mono tracking-wider">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="e.g. shirolepranit3112@gmail.com"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-800 dark:text-white focus:outline-emerald-500"
                  />
                  <Mail size={14} className="absolute left-3 top-3 text-zinc-400" />
                </div>
              </div>

              {/* Phone (Signup only) */}
              {mode === 'signup' && (
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase font-mono tracking-wider">Phone Number</label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder="+91 98765 43210 (Optional)"
                      className="w-full pl-9 pr-3 py-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-800 dark:text-white focus:outline-emerald-500"
                    />
                    <Phone size={14} className="absolute left-3 top-3 text-zinc-400" />
                  </div>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer mt-2"
            >
              {mode === 'login' ? <LogIn size={14} /> : <UserPlus size={14} />}
              <span>{mode === 'login' ? 'Login' : 'Create Account'}</span>
            </button>
          </form>

          {/* Quick toggle mode */}
          <div className="text-center pt-2 border-t border-zinc-100 dark:border-zinc-800">
            <button
              onClick={() => {
                setErrorMsg('');
                setSuccessMsg('');
                setMode(mode === 'login' ? 'signup' : 'login');
              }}
              className="text-xs text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300 hover:underline font-semibold cursor-pointer"
            >
              {mode === 'login' 
                ? "Don't have an account? Sign Up" 
                : 'Already have an account? Log In'}
            </button>
          </div>

          {/* Available customer profiles helper */}
          {customerAccounts.length > 0 && (
            <div className="bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-100 dark:border-zinc-850 p-3 rounded-2xl">
              <span className="block text-[9px] font-black uppercase text-zinc-400 tracking-wider font-mono mb-1.5">
                Saved accounts list (click to quick login):
              </span>
              <div className="flex flex-col gap-1 max-h-24 overflow-y-auto">
                {customerAccounts.map((acc) => (
                  <button
                    key={acc.email}
                    onClick={() => {
                      setEmailInput(acc.email);
                      setMode('login');
                    }}
                    className="text-left text-[10px] text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 p-1.5 rounded-lg border border-zinc-200/50 dark:border-zinc-700/50 flex justify-between items-center transition-colors font-sans cursor-pointer"
                  >
                    <span className="font-bold truncate">{acc.name}</span>
                    <span className="font-mono text-zinc-400 truncate ml-2 text-[9px]">{acc.email}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
