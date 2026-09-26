import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';

export const ResetPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Password strength calculation
  const strength = useMemo(() => {
    if (!password) return { score: 0, label: 'None', color: 'bg-slate-200 dark:bg-slate-700' };
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;

    if (score <= 2) return { score: 1, label: 'Weak', color: 'bg-red-500' };
    if (score <= 4) return { score: 2, label: 'Medium', color: 'bg-amber-500' };
    return { score: 3, label: 'Strong', color: 'bg-emerald-500' };
  }, [password]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    if (!/[0-9]/.test(password) && !/[^A-Za-z0-9]/.test(password)) {
      setError('Password must include at least one number or special symbol.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitted(true);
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

        {!submitted ? (
          <>
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-[#0F6CBD] shadow-sm mb-3">
                <Lock size={22} />
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Create New Password</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Your new password must meet Varion SOC security compliance standards.
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 flex items-center gap-2">
                <AlertCircle size={15} className="text-red-500 flex-shrink-0" />
                <span className="text-xs text-red-600 dark:text-red-400">{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  New Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  required
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-md text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#0F6CBD] focus:border-[#0F6CBD] transition-colors"
                />

                {/* Password strength meter */}
                {password && (
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                      <span>Strength:</span>
                      <span className="font-semibold">{strength.label}</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden flex gap-1">
                      <div className={`h-full flex-1 rounded-full ${strength.score >= 1 ? strength.color : 'bg-transparent'}`} />
                      <div className={`h-full flex-1 rounded-full ${strength.score >= 2 ? strength.color : 'bg-transparent'}`} />
                      <div className={`h-full flex-1 rounded-full ${strength.score >= 3 ? strength.color : 'bg-transparent'}`} />
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat new password"
                  required
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-md text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#0F6CBD] focus:border-[#0F6CBD] transition-colors"
                />
              </div>

              <div className="text-[11px] text-slate-500 space-y-1 py-1">
                <div className={`flex items-center gap-1.5 ${password.length >= 8 ? 'text-emerald-600 dark:text-emerald-400' : ''}`}>
                  <span>•</span> Minimum 8 characters
                </div>
                <div className={`flex items-center gap-1.5 ${(/[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)) ? 'text-emerald-600 dark:text-emerald-400' : ''}`}>
                  <span>•</span> At least one number or symbol
                </div>
                <div className={`flex items-center gap-1.5 ${(password && password === confirmPassword) ? 'text-emerald-600 dark:text-emerald-400' : ''}`}>
                  <span>•</span> Passwords match
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#0F6CBD] hover:bg-[#115EA3] rounded-md shadow-sm transition-all"
              >
                Reset Password & Sign In
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 mb-4">
              <CheckCircle2 size={26} />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Password Reset Successful</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              Your SOC console credentials have been updated securely. You can now log in with your new password.
            </p>
            <button
              onClick={() => navigate('/login')}
              className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#0F6CBD] hover:bg-[#115EA3] rounded-md shadow-sm"
            >
              Go to Sign In
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
