import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, AlertCircle, Lock, ArrowRight, UserCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const LoginPage: React.FC = () => {
  const { login, isLockedOut, lockoutRemaining } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const res = login(email, password, rememberMe);
    if (!res.success) {
      setErrorMsg(res.error || 'Invalid email or password.');
      return;
    }

    if (res.requires2FA) {
      navigate('/login/2fa');
    } else {
      navigate('/');
    }
  };

  const fillDemoCreds = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('security2026!');
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-slate-50 dark:bg-[#0B0F19] transition-colors">
      <div className="w-full max-w-md bg-white dark:bg-[#16181E] border border-slate-200 dark:border-[#272B35] rounded-xl shadow-xl p-8">
        
        {/* Brand Logo & Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#0F6CBD] text-white shadow-md mb-3">
            <Shield size={24} />
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Varion SOC Console</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Network Intrusion Detection & Triage Platform
          </p>
        </div>

        {/* Lockout Warning */}
        {isLockedOut && (
          <div className="mb-6 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 flex items-start gap-2.5">
            <Lock size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-red-700 dark:text-red-400">
              <span className="font-semibold">Account locked:</span> Too many failed login attempts. Please wait{' '}
              <span className="font-mono font-bold">{lockoutRemaining}s</span> before retrying.
            </div>
          </div>
        )}

        {/* Generic Error Notice */}
        {errorMsg && !isLockedOut && (
          <div className="mb-6 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 flex items-center gap-2">
            <AlertCircle size={15} className="text-red-500 flex-shrink-0" />
            <span className="text-xs text-red-600 dark:text-red-400">{errorMsg}</span>
          </div>
        )}

        {/* Sign In Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Work Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLockedOut}
              placeholder="analyst@varion.security"
              required
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-md text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#0F6CBD] focus:border-[#0F6CBD] transition-colors"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Password
              </label>
              <Link 
                to="/forgot-password" 
                className="text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLockedOut}
              placeholder="••••••••••••"
              required
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-md text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#0F6CBD] focus:border-[#0F6CBD] transition-colors"
            />
          </div>

          <div className="flex items-center">
            <input
              id="remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-3.5 h-3.5 rounded text-[#0F6CBD] focus:ring-[#0F6CBD] bg-slate-50 dark:bg-[#1C1F26] border-slate-300 dark:border-[#272B35]"
            />
            <label htmlFor="remember-me" className="ml-2 text-xs text-slate-600 dark:text-slate-400">
              Remember this device for 30 days
            </label>
          </div>

          <button
            type="submit"
            disabled={isLockedOut}
            className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#0F6CBD] hover:bg-[#115EA3] active:bg-[#0C3B5E] disabled:opacity-50 disabled:cursor-not-allowed rounded-md shadow-sm transition-all flex items-center justify-center gap-1.5"
          >
            <span>Sign in</span>
            <ArrowRight size={14} />
          </button>
        </form>

        {/* Microsoft SSO Placeholder */}
        <div className="mt-5">
          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-slate-200 dark:border-[#272B35]"></div>
            <span className="flex-shrink mx-3 text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Or</span>
            <div className="flex-grow border-t border-slate-200 dark:border-[#272B35]"></div>
          </div>

          <button
            type="button"
            onClick={() => fillDemoCreds('analyst@varion.security')}
            className="w-full py-2 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] hover:bg-slate-50 dark:hover:bg-[#252932] rounded-md transition-colors flex items-center justify-center gap-2"
          >
            <svg width="14" height="14" viewBox="0 0 21 21">
              <rect x="1" y="1" width="9" height="9" fill="#F25022"/>
              <rect x="11" y="1" width="9" height="9" fill="#7FBA00"/>
              <rect x="1" y="11" width="9" height="9" fill="#00A4EF"/>
              <rect x="11" y="11" width="9" height="9" fill="#FFB900"/>
            </svg>
            <span>Sign in with Microsoft Entra ID (SSO)</span>
          </button>
        </div>

        {/* Role-based note */}
        <div className="mt-6 p-2.5 rounded-md bg-blue-50/60 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 text-[11px] text-blue-700 dark:text-blue-300">
          <div className="font-semibold flex items-center gap-1 mb-0.5">
            <UserCheck size={13} />
            <span>Role-Based Access Control</span>
          </div>
          Access is strictly provisioned by role — <strong>Analyst</strong>, <strong>Team Lead</strong>, or <strong>Admin</strong>.
        </div>

        {/* Quick Demo Autofill Chips */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-[#272B35]">
          <div className="text-[10px] text-slate-400 font-semibold uppercase mb-1.5">
            Quick Demo Autofill:
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => fillDemoCreds('analyst@varion.security')}
              className="text-[10px] px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-900/30"
            >
              Analyst
            </button>
            <button
              type="button"
              onClick={() => fillDemoCreds('lead@varion.security')}
              className="text-[10px] px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-900/30"
            >
              Team Lead
            </button>
            <button
              type="button"
              onClick={() => fillDemoCreds('admin@varion.security')}
              className="text-[10px] px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-900/30"
            >
              Admin
            </button>
          </div>
        </div>

        {/* Request Access link */}
        <div className="mt-6 text-center text-xs text-slate-500">
          Need an account?{' '}
          <Link to="/request-access" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">
            Request access
          </Link>
        </div>

      </div>
    </div>
  );
};
