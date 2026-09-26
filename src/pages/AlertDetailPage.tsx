import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  AlertTriangle, 
  ShieldCheck, 
  MessageSquarePlus, 
  History, 
  AlertCircle
} from 'lucide-react';
import { useAlerts } from '../context/AlertsContext';
import { SeverityBadge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { ContributingFeature, AnalystNote, PastActivityLog } from '../types';

export const AlertDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getAlertById, markFalsePositive, addNote } = useAlerts();

  const alert = getAlertById(id || 'A-20482');

  const [showNoteModal, setShowNoteModal] = useState(false);
  const [newNoteContent, setNewNoteContent] = useState('');
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  if (!alert) {
    return (
      <div className="text-center py-16">
        <h2 className="text-lg font-bold text-slate-800 dark:text-white">Alert Not Found</h2>
        <p className="text-xs text-slate-500 mt-1">The specified intrusion alert could not be found.</p>
        <Link to="/" className="inline-block mt-4 text-xs text-blue-600 hover:underline">
          Return to Alert Feed
        </Link>
      </div>
    );
  }

  const handleEscalate = () => {
    // Navigate to incident report page with alert data in router state
    navigate('/incident-report', {
      state: {
        linkedAlertId: alert.id,
        title: `Reconnaissance scan from ${alert.sourceIp}`,
        priority: alert.severity === 'High' ? 'High' : 'Medium',
        notes: `Sequential port sweep detected on ${alert.protocolPorts}. Model confidence ${alert.confidence}%. Escalating for network team source verification and containment.`
      }
    });
  };

  const handleMarkFalsePositive = () => {
    markFalsePositive(alert.id);
    triggerToast(`Alert #${alert.id} marked as False Positive / Dismissed`);
  };

  const handleAddNote = () => {
    if (newNoteContent.trim()) {
      addNote(alert.id, newNoteContent.trim(), 'Atharva Purohit (SecOps)');
      setNewNoteContent('');
      setShowNoteModal(false);
      triggerToast('Note added to audit log');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Toast Feedback */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-lg shadow-2xl text-xs font-medium border border-slate-700 animate-in slide-in-from-bottom-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Breadcrumb Back Button */}
      <div>
        <Link 
          to="/" 
          className="inline-flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 hover:underline mb-2"
        >
          <ArrowLeft size={13} />
          <span>Back to alert feed</span>
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
            Alert #{alert.id}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {alert.attackType} · <span className="font-mono">{alert.sourceIp} → {alert.destIp}</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <SeverityBadge severity={alert.severity} size="md" />
        </div>
      </div>

      {/* Strict Constraint Human-in-the-Loop Banner */}
      <div className="p-3 bg-blue-50/70 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/40 rounded-lg flex items-center gap-2.5 text-xs text-blue-800 dark:text-blue-300">
        <ShieldCheck size={16} className="text-[#0F6CBD] flex-shrink-0" />
        <div>
          <strong>Human Oversight Constraint:</strong> Varion surfaces intrusion classifications for analyst review only. The system does not perform automatic traffic termination without human escalation.
        </div>
      </div>

      {/* Card 1: Alert Metadata */}
      <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg p-5 shadow-sm space-y-3.5 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-3 py-1 border-b border-slate-100 dark:border-[#272B35]/50">
          <span className="text-slate-500 font-medium">Source IP</span>
          <span className="sm:col-span-2 font-mono font-medium text-slate-900 dark:text-white">{alert.sourceIp}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 py-1 border-b border-slate-100 dark:border-[#272B35]/50">
          <span className="text-slate-500 font-medium">Destination IP</span>
          <span className="sm:col-span-2 font-mono font-medium text-slate-900 dark:text-white">{alert.destIp}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 py-1 border-b border-slate-100 dark:border-[#272B35]/50">
          <span className="text-slate-500 font-medium">Protocol / ports</span>
          <span className="sm:col-span-2 text-slate-800 dark:text-slate-200">{alert.protocolPorts}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 py-1 border-b border-slate-100 dark:border-[#272B35]/50">
          <span className="text-slate-500 font-medium">Predicted type</span>
          <span className="sm:col-span-2 font-medium text-slate-800 dark:text-slate-200">{alert.predictedType}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 py-1">
          <span className="text-slate-500 font-medium">Model confidence</span>
          <span className={`sm:col-span-2 font-bold font-mono text-sm ${alert.confidence >= 80 ? 'text-red-500 dark:text-[#F87171]' : 'text-slate-900 dark:text-white'}`}>
            {alert.confidence}%
          </span>
        </div>
      </div>

      {/* Card 2: Top Contributing Features & Action Buttons */}
      <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg p-5 shadow-sm space-y-6">
        <div>
          <h2 className="text-xs font-semibold text-slate-900 dark:text-white mb-4">
            Top contributing features
          </h2>

          <div className="space-y-3.5">
            {alert.features.map((feature: ContributingFeature, idx: number) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-4 items-center gap-2">
                <span className="text-xs text-slate-500">{feature.name}</span>
                <div className="sm:col-span-3">
                  <div className="w-full h-2 bg-slate-100 dark:bg-[#272A34] rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        feature.color === 'red' ? 'bg-red-500 dark:bg-[#F87171]' : 'bg-[#0F6CBD]'
                      }`}
                      style={{ width: `${feature.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="pt-4 border-t border-slate-200 dark:border-[#272B35] flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleEscalate}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold border border-red-500/40 dark:border-[#752535] text-red-600 dark:text-[#F87171] hover:bg-red-50 dark:hover:bg-[#3B1C24] transition-colors"
          >
            <AlertTriangle size={13} />
            <span>Escalate</span>
          </button>

          <button
            onClick={handleMarkFalsePositive}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-slate-200 dark:border-[#272B35] bg-white dark:bg-[#1C1F26] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#252932] transition-colors"
          >
            <span>Mark false positive</span>
          </button>

          <button
            onClick={() => setShowNoteModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-slate-200 dark:border-[#272B35] bg-white dark:bg-[#1C1F26] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#252932] transition-colors"
          >
            <MessageSquarePlus size={13} />
            <span>Add note</span>
          </button>

          <button
            onClick={() => setShowActivityModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-slate-200 dark:border-[#272B35] bg-white dark:bg-[#1C1F26] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#252932] transition-colors"
          >
            <History size={13} />
            <span>View past activity for this IP</span>
          </button>
        </div>
      </div>

      {/* Card 3: Analyst Audit Log & Notes */}
      <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg p-5 shadow-sm">
        <h2 className="text-xs font-semibold text-slate-900 dark:text-white mb-4">
          Analyst Audit Notes & Activity Log
        </h2>

        <div className="space-y-3">
          {alert.notes.map((note: AnalystNote) => (
            <div key={note.id} className="p-3 rounded-md bg-slate-50 dark:bg-[#15171D] border border-slate-100 dark:border-[#272B35] text-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-blue-600 dark:text-blue-400">{note.author}</span>
                <span className="text-[11px] text-slate-400">{note.timestamp}</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{note.content}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Add Note Modal */}
      <Modal
        isOpen={showNoteModal}
        onClose={() => setShowNoteModal(false)}
        title={`Add Analyst Note to Alert #${alert.id}`}
        footer={
          <>
            <button
              onClick={() => setShowNoteModal(false)}
              className="px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded"
            >
              Cancel
            </button>
            <button
              onClick={handleAddNote}
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0F6CBD] hover:bg-[#115EA3] rounded"
            >
              Save Note
            </button>
          </>
        }
      >
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Analyst Findings & Observations:
          </label>
          <textarea
            value={newNoteContent}
            onChange={(e) => setNewNoteContent(e.target.value)}
            placeholder="Document threat intelligence matching, firewall rules examined, or justification..."
            rows={4}
            className="w-full p-2.5 text-xs bg-slate-50 dark:bg-[#15171D] border border-slate-200 dark:border-[#272B35] rounded-md text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-[#0F6CBD]"
            autoFocus
          />
        </div>
      </Modal>

      {/* Past Activity for this IP Modal */}
      <Modal
        isOpen={showActivityModal}
        onClose={() => setShowActivityModal(false)}
        title={`Historical Activity for IP: ${alert.sourceIp}`}
        maxWidth="max-w-xl"
        footer={
          <button
            onClick={() => setShowActivityModal(false)}
            className="px-3.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded"
          >
            Close
          </button>
        }
      >
        <div className="space-y-3">
          <div className="text-xs text-slate-500 mb-2">
            Recent traffic flows and historical anomalies associated with origin host <strong className="font-mono">{alert.sourceIp}</strong>:
          </div>
          {alert.pastActivity.map((act: PastActivityLog, i: number) => (
            <div key={i} className="p-3 rounded-md bg-slate-50 dark:bg-[#15171D] border border-slate-100 dark:border-[#272B35] flex items-start justify-between gap-3 text-xs">
              <div>
                <div className="font-mono text-[11px] text-slate-400 mb-0.5">{act.timestamp}</div>
                <div className="text-slate-800 dark:text-slate-200">{act.summary}</div>
              </div>
              <SeverityBadge severity={act.severity} />
            </div>
          ))}
        </div>
      </Modal>

    </div>
  );
};
