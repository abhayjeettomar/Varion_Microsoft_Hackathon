import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle2, ArrowRight } from 'lucide-react';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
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

        {!submitted ? (
          <>
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-[#0F6CBD] shadow-sm mb-3">
                <Mail size={22} />
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Forgot Password?</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Enter your registered corporate email and we will send you instructions to reset your console credentials.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Corporate Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="analyst@varion.security"
                  required
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-md text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#0F6CBD] focus:border-[#0F6CBD] transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#0F6CBD] hover:bg-[#115EA3] rounded-md shadow-sm transition-all"
              >
                Send reset link
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 mb-4">
              <CheckCircle2 size={26} />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Check your inbox</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              If an active security account exists for <strong className="text-slate-800 dark:text-slate-200">{email}</strong>, a secure reset token has been dispatched.
            </p>
            
            <div className="space-y-3">
              <Link
                to="/reset-password"
                className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#0F6CBD] hover:bg-[#115EA3] rounded-md shadow-sm inline-flex items-center justify-center gap-1.5"
              >
                <span>Proceed to Reset Password screen (Demo)</span>
                <ArrowRight size={14} />
              </Link>
              
              <div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  Try another email
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
