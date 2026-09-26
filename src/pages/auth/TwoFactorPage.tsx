import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { KeyRound, ArrowRight, ArrowLeft, RefreshCw, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const TwoFactorPage: React.FC = () => {
  const { verify2FA, pendingEmail } = useAuth();
  const navigate = useNavigate();

  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(30);

  // Cooldown timer for resend
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (cooldown > 0) {
      interval = setInterval(() => setCooldown(c => c - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [cooldown]);

  const handleDigitChange = (idx: number, val: string) => {
    if (val.length > 1) {
      val = val.slice(-1);
    }
    const newDigits = [...digits];
    newDigits[idx] = val;
    setDigits(newDigits);
    setError(null);

    // Auto-advance to next input
    if (val && idx < 5) {
      const nextInput = document.getElementById(`digit-${idx + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      const prevInput = document.getElementById(`digit-${idx - 1}`);
      prevInput?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = digits.join('');
    if (code.length !== 6) {
      setError('Please enter all 6 digits.');
      return;
    }

    const success = verify2FA(code);
    if (success) {
      navigate('/');
    } else {
      setError('Invalid authentication code.');
    }
  };

  const handleResend = () => {
    if (cooldown === 0) {
      setCooldown(30);
      setDigits(['1', '2', '3', '4', '5', '6']);
      setError(null);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-slate-50 dark:bg-[#0B0F19] transition-colors">
      <div className="w-full max-w-md bg-white dark:bg-[#16181E] border border-slate-200 dark:border-[#272B35] rounded-xl shadow-xl p-8">
        
        <Link 
          to="/login" 
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 mb-6 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to sign in</span>
        </Link>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-[#0F6CBD] shadow-sm mb-3">
            <KeyRound size={22} />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Two-Factor Authentication</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Enter the 6-digit verification code from your authenticator app for{' '}
            <strong className="text-slate-700 dark:text-slate-300">{pendingEmail || 'your account'}</strong>.
          </p>
        </div>

        {error && (
          <div className="mb-5 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 flex items-center gap-2">
            <AlertCircle size={15} className="text-red-500 flex-shrink-0" />
            <span className="text-xs text-red-600 dark:text-red-400">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-between gap-2">
            {digits.map((digit, idx) => (
              <input
                key={idx}
                id={`digit-${idx}`}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                value={digit}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className="w-11 h-12 text-center text-lg font-bold font-mono bg-slate-50 dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-md text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F6CBD] focus:border-[#0F6CBD] transition-all"
                autoFocus={idx === 0}
              />
            ))}
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#0F6CBD] hover:bg-[#115EA3] rounded-md shadow-sm transition-all flex items-center justify-center gap-1.5"
          >
            <span>Verify & Authenticate</span>
            <ArrowRight size={14} />
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-slate-500">
          Didn't receive a code?{' '}
          {cooldown > 0 ? (
            <span className="text-slate-400">Resend in {cooldown}s</span>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              className="text-[#0F6CBD] hover:underline font-semibold inline-flex items-center gap-1"
            >
              <RefreshCw size={12} />
              <span>Resend code</span>
            </button>
          )}
        </div>

        <div className="mt-4 p-2 rounded bg-slate-100 dark:bg-[#121418] text-[10px] text-slate-500 text-center font-mono">
          Prototype tip: Any 6 digits (e.g. 123456) will be accepted.
        </div>

      </div>
    </div>
  );
};
