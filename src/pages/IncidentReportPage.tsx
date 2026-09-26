import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Send, Save, CheckCircle2 } from 'lucide-react';
import { useAlerts } from '../context/AlertsContext';

export const IncidentReportPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { createIncident } = useAlerts();

  const stateData = (location.state as any) || {};

  const [title, setTitle] = useState(stateData.title || 'Reconnaissance scan from 192.168.1.44');
  const [priority, setPriority] = useState<'Critical' | 'High' | 'Medium' | 'Low'>(stateData.priority || 'High');
  const [assignedTo, setAssignedTo] = useState('Tier 2 — network team');
  const [notes, setNotes] = useState(
    stateData.notes ||
    'Sequential port sweep across 22/80/443/3389 within 4 seconds. Confirmed non-standard behavior; escalating for network-team review and possible source isolation.'
  );

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const handleSaveDraft = () => {
    setToastMsg('Incident report saved as draft.');
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const ticketId = createIncident({
      linkedAlertId: stateData.linkedAlertId || 'A-20482',
      title,
      priority,
      assignedTo,
      analystNotes: notes,
      status: 'Submitted'
    });

    setSubmittedTicket(ticketId);
  };

  return (
    <div className="space-y-6">
      
      {/* Toast Feedback */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-lg shadow-2xl text-xs font-medium border border-slate-700 animate-in slide-in-from-bottom-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Breadcrumb Back */}
      <div>
        <Link 
          to="/" 
          className="inline-flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 hover:underline mb-2"
        >
          <ArrowLeft size={13} />
          <span>Back to dashboard</span>
        </Link>
      </div>

      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Create incident report</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          {stateData.linkedAlertId ? `Linked to alert #${stateData.linkedAlertId}` : 'Linked to alert #A-20482'}
        </p>
      </div>

      {submittedTicket ? (
        <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg p-8 shadow-sm text-center max-w-lg mx-auto">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 mb-4">
            <CheckCircle2 size={26} />
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1">
            Incident Ticket Filed Successfully
          </h2>
          <div className="font-mono text-xs font-bold text-[#0F6CBD] mb-2">{submittedTicket}</div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
            The network response team (<span className="font-medium text-slate-800 dark:text-slate-200">{assignedTo}</span>) has been alerted with priority <span className="font-semibold">{priority}</span>. The intrusion alert status has been updated to <em>Escalated</em>.
          </p>
          <div className="flex justify-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0F6CBD] hover:bg-[#115EA3] rounded-md shadow-sm"
            >
              Return to Alert Feed
            </button>
          </div>
        </div>
      ) : (
        /* Form Card */
        <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg p-6 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Title */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                Incident title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#15171D] border border-slate-200 dark:border-[#272B35] rounded-md text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#0F6CBD]"
              />
            </div>

            {/* Grid: Priority & Assign to */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                  Priority
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#15171D] border border-slate-200 dark:border-[#272B35] rounded-md text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-[#0F6CBD]"
                >
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                  Assign to
                </label>
                <select
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#15171D] border border-slate-200 dark:border-[#272B35] rounded-md text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-[#0F6CBD]"
                >
                  <option value="Tier 2 — network team">Tier 2 — network team</option>
                  <option value="Tier 1 — triage desk">Tier 1 — triage desk</option>
                  <option value="Tier 3 — advanced threats">Tier 3 — advanced threats</option>
                  <option value="SecOps Automation Gateway">SecOps Automation Gateway</option>
                  <option value="Atharva Purohit (Lead Analyst)">Atharva Purohit (Lead Analyst)</option>
                </select>
              </div>
            </div>

            {/* Analyst Notes */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                Analyst notes
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
                required
                className="w-full p-3 text-xs bg-slate-50 dark:bg-[#15171D] border border-slate-200 dark:border-[#272B35] rounded-md text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#0F6CBD] leading-relaxed"
              />
            </div>

            {/* Explicit Notice constraint */}
            <div className="p-3 bg-amber-50 dark:bg-[#FEF3C7] border border-amber-200 dark:border-[#FDE68A] text-amber-900 dark:text-[#78350F] rounded-md flex items-center gap-2.5 text-xs font-medium">
              <AlertCircle size={16} className="text-amber-700 dark:text-[#78350F] flex-shrink-0" />
              <span>Submitting notifies the network team but does not block traffic automatically.</span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleSaveDraft}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-medium border border-slate-200 dark:border-[#272B35] bg-white dark:bg-[#1C1F26] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#252932] transition-colors"
              >
                <Save size={13} />
                <span>Save as draft</span>
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold text-white bg-[#0F6CBD] hover:bg-[#115EA3] shadow-sm transition-colors"
              >
                <Send size={13} />
                <span>Submit report</span>
              </button>
            </div>

          </form>
        </div>
      )}

    </div>
  );
};
