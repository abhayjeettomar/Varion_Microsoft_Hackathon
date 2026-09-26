import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, AlertCircle, Lock, ArrowRight, UserCheck, Zap, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const LoginPage: React.FC = () => {
  const { login, instantLogin, isLockedOut, lockoutRemaining } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('demo@varion.security');
  const [password, setPassword] = useState('demo123');
  const [rememberMe, setRememberMe] = useState(true);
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

  const handleInstantSignIn = (role: 'Analyst' | 'Team Lead' | 'Admin' = 'Analyst') => {
    instantLogin(role);
    navigate('/');
  };

  const fillDemoCreds = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('demo123');
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-slate-50 dark:bg-[#0B0F19] transition-colors">
      <div className="w-full max-w-md bg-white dark:bg-[#16181E] border border-slate-200 dark:border-[#272B35] rounded-xl shadow-xl p-8">
        
        {/* Brand Logo & Title */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#0F6CBD] text-white shadow-md mb-3">
            <Shield size={24} />
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Varion SOC Console</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Network Intrusion Detection & Triage Platform
          </p>
        </div>

        {/* ⚡ ONE-CLICK QUICK SIGN IN (BYPASS 2FA) */}
        <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-800/60 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-blue-900 dark:text-blue-200 flex items-center gap-1.5">
              <Zap size={14} className="text-amber-500 fill-amber-500" />
              <span>Dummy Demo Account (No 2FA)</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-200/60 dark:bg-blue-900/60 text-blue-800 dark:text-blue-300">
              Instant
            </span>
          </div>
          <p className="text-[11px] text-blue-800 dark:text-blue-300/90 mb-3 leading-relaxed">
            Click below to sign in immediately without any two-step verification or passwords:
          </p>
          <button
            type="button"
            onClick={() => handleInstantSignIn('Analyst')}
            className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#0F6CBD] hover:bg-[#115EA3] active:bg-[#0C3B5E] rounded-lg shadow transition-all flex items-center justify-center gap-2 group"
          >
            <Sparkles size={14} className="text-amber-300 animate-pulse" />
            <span>One-Click Sign In (Skip 2FA)</span>
            <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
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
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLockedOut}
              placeholder="demo@varion.security"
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

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-3.5 h-3.5 rounded text-[#0F6CBD] focus:ring-[#0F6CBD] bg-slate-50 dark:bg-[#1C1F26] border-slate-300 dark:border-[#272B35]"
              />
              <label htmlFor="remember-me" className="ml-2 text-xs text-slate-600 dark:text-slate-400">
                Remember me
              </label>
            </div>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
              ✓ 2FA auto-bypassed for demo
            </span>
          </div>

          <button
            type="submit"
            disabled={isLockedOut}
            className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 active:bg-slate-950 disabled:opacity-50 disabled:cursor-not-allowed rounded-md shadow-sm transition-all flex items-center justify-center gap-1.5"
          >
            <span>Standard Sign in</span>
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
            onClick={() => handleInstantSignIn('Analyst')}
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

        {/* Role-based note with instant pickers */}
        <div className="mt-6 p-3 rounded-md bg-slate-50 dark:bg-[#15171D] border border-slate-200 dark:border-[#272B35]">
          <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between mb-2">
            <span className="flex items-center gap-1">
              <UserCheck size={13} className="text-[#0F6CBD]" />
              <span>Sign in directly as role (Skip 2FA):</span>
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleInstantSignIn('Analyst')}
              className="text-[11px] py-1.5 px-2 rounded font-medium bg-white dark:bg-[#1E222B] border border-slate-200 dark:border-[#272B35] text-slate-800 dark:text-slate-200 hover:border-blue-500 hover:text-blue-600 transition-colors text-center"
            >
              Analyst
            </button>
            <button
              type="button"
              onClick={() => handleInstantSignIn('Team Lead')}
              className="text-[11px] py-1.5 px-2 rounded font-medium bg-white dark:bg-[#1E222B] border border-slate-200 dark:border-[#272B35] text-slate-800 dark:text-slate-200 hover:border-blue-500 hover:text-blue-600 transition-colors text-center"
            >
              Team Lead
            </button>
            <button
              type="button"
              onClick={() => handleInstantSignIn('Admin')}
              className="text-[11px] py-1.5 px-2 rounded font-medium bg-white dark:bg-[#1E222B] border border-slate-200 dark:border-[#272B35] text-slate-800 dark:text-slate-200 hover:border-blue-500 hover:text-blue-600 transition-colors text-center"
            >
              Admin
            </button>
          </div>
        </div>

        {/* Request Access link */}
        <div className="mt-5 text-center text-xs text-slate-500">
          Need an account?{' '}
          <Link to="/request-access" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">
            Request access
          </Link>
        </div>

      </div>
    </div>
  );
};
