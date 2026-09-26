import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useAlerts } from '../../context/AlertsContext';

export const RequestAccessPage: React.FC = () => {
  const { submitAccessRequest } = useAlerts();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [team, setTeam] = useState('SecOps Engineering');
  const [role, setRole] = useState('Analyst');
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && reason) {
      submitAccessRequest({
        name,
        email,
        team,
        requestedRole: role,
        reason
      });
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-slate-50 dark:bg-[#0B0F19] transition-colors">
      <div className="w-full max-w-lg bg-white dark:bg-[#16181E] border border-slate-200 dark:border-[#272B35] rounded-xl shadow-xl p-8">
        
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
                <UserPlus size={22} />
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Request Console Access</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Access to the Varion SOC console is strictly provisioned by administrative approval.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Atharva Purohit"
                  required
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-md text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#0F6CBD] focus:border-[#0F6CBD]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Corporate Work Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  required
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-md text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#0F6CBD] focus:border-[#0F6CBD]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Team / Department
                  </label>
                  <select
                    value={team}
                    onChange={(e) => setTeam(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-md text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-[#0F6CBD]"
                  >
                    <option value="SecOps Operations">SecOps Operations</option>
                    <option value="Incident Response Tier 2">Incident Response Tier 2</option>
                    <option value="Network Infrastructure">Network Infrastructure</option>
                    <option value="Threat Intelligence">Threat Intelligence</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Requested Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-md text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-[#0F6CBD]"
                  >
                    <option value="Analyst">Analyst (Triage & Investigate)</option>
                    <option value="Team Lead">Team Lead (Reports & Review)</option>
                    <option value="Admin">Admin (Configuration & Users)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Business Justification
                </label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Detail your operational need for inspecting intrusion alerts..."
                  rows={3}
                  required
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-md text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#0F6CBD]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#0F6CBD] hover:bg-[#115EA3] rounded-md shadow-sm transition-all"
              >
                Submit Request to SOC Administrator
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 mb-4">
              <CheckCircle2 size={26} />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Request Submitted</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              Your request for <strong className="text-slate-800 dark:text-slate-200">{role}</strong> role has been routed to the Varion SOC Administrators. You will receive an email confirmation once reviewed.
            </p>
            <Link
              to="/login"
              className="inline-block py-2.5 px-6 text-xs font-semibold text-white bg-[#0F6CBD] hover:bg-[#115EA3] rounded-md shadow-sm"
            >
              Return to Sign In
            </Link>
          </div>
        )}

      </div>
    </div>
  );
};
