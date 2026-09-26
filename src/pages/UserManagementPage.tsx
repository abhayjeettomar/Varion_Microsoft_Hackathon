import React, { useState } from 'react';
import { UserCheck, UserX, Shield, Clock, Plus } from 'lucide-react';
import { useAlerts } from '../context/AlertsContext';
import { useAuth } from '../context/AuthContext';
import { Modal } from '../components/ui/Modal';

export const UserManagementPage: React.FC = () => {
  const { accessRequests, approveAccessRequest, rejectAccessRequest } = useAlerts();
  const { user } = useAuth();

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Analyst');

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleApprove = (id: string, name: string) => {
    approveAccessRequest(id);
    triggerToast(`Approved access request for ${name}`);
  };

  const handleReject = (id: string, name: string) => {
    rejectAccessRequest(id);
    triggerToast(`Rejected access request for ${name}`);
  };

  const handleSendInvite = () => {
    if (inviteEmail) {
      setShowInviteModal(false);
      setInviteEmail('');
      triggerToast(`Provisioning invitation dispatched to ${inviteEmail}`);
    }
  };

  // Static list of active analysts
  const activeUsers = [
    { name: 'Atharva Purohit', email: 'analyst@varion.security', role: 'Analyst', status: 'Active', lastActive: 'Now' },
    { name: 'Sarah Connor', email: 'lead@varion.security', role: 'Team Lead', status: 'Active', lastActive: '12m ago' },
    { name: 'Marcus Vance', email: 'admin@varion.security', role: 'Admin', status: 'Active', lastActive: '1h ago' },
    { name: 'Chloe O’Brian', email: 'c.obrian@varion.security', role: 'Analyst', status: 'On Shift', lastActive: '24m ago' }
  ];

  return (
    <div className="space-y-6">

      {/* Toast Feedback */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-lg shadow-2xl text-xs font-medium border border-slate-700 animate-in slide-in-from-bottom-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">User management</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Admin console · SOC team role provisioning and access requests
          </p>
        </div>

        <button
          onClick={() => setShowInviteModal(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-white bg-[#0F6CBD] hover:bg-[#115EA3] shadow-sm transition-colors"
        >
          <Plus size={14} />
          <span>Invite Analyst</span>
        </button>
      </div>

      {/* Pending Access Requests Section */}
      <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
            <Clock size={14} className="text-amber-500" />
            <span>Pending Access Requests</span>
          </h2>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-900/50">
            {accessRequests.filter((r: any) => r.status === 'Pending').length} Pending Review
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-[#272B35] text-[11px] font-semibold text-slate-500 uppercase">
                <th className="py-2.5 px-3">Applicant</th>
                <th className="py-2.5 px-3">Department</th>
                <th className="py-2.5 px-3">Role</th>
                <th className="py-2.5 px-3">Justification</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#272B35]/60">
              {accessRequests.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-400">
                    No access requests currently pending.
                  </td>
                </tr>
              ) : (
                accessRequests.map((req: any) => (
                  <tr key={req.id} className="hover:bg-slate-50 dark:hover:bg-[#222630]">
                    <td className="py-3 px-3">
                      <div className="font-semibold text-slate-900 dark:text-white">{req.name}</div>
                      <div className="text-[11px] text-slate-400 font-mono">{req.email}</div>
                    </td>
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-300">{req.team}</td>
                    <td className="py-3 px-3 font-semibold text-[#0F6CBD]">{req.requestedRole}</td>
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-300 max-w-xs truncate" title={req.reason}>
                      {req.reason}
                    </td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 text-[10px] font-semibold rounded ${
                        req.status === 'Pending'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400'
                          : req.status === 'Approved'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                          : 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400'
                      }`}>
                        {req.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      {req.status === 'Pending' ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleApprove(req.id, req.name)}
                            className="p-1 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded transition-colors"
                            title="Approve"
                          >
                            <UserCheck size={16} />
                          </button>
                          <button
                            onClick={() => handleReject(req.id, req.name)}
                            className="p-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded transition-colors"
                            title="Reject"
                          >
                            <UserX size={16} />
                          </button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-slate-400">Processed</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Active SOC Team Members Roster */}
      <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg p-5 shadow-sm space-y-4">
        <h2 className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
          <Shield size={14} className="text-blue-500" />
          <span>Active SOC Team Roster</span>
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-[#272B35] text-[11px] font-semibold text-slate-500 uppercase">
                <th className="py-2.5 px-3">Name</th>
                <th className="py-2.5 px-3">Role</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Last Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#272B35]/60">
              {activeUsers.map((u, i) => (
                <tr key={i} className="hover:bg-slate-50 dark:hover:bg-[#222630]">
                  <td className="py-3 px-3">
                    <div className="font-semibold text-slate-900 dark:text-white">{u.name}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{u.email}</div>
                  </td>
                  <td className="py-3 px-3 font-medium text-slate-800 dark:text-slate-200">
                    <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium">
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-500">{u.lastActive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Modal */}
      <Modal
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        title="Provision New SOC User"
        footer={
          <>
            <button
              onClick={() => setShowInviteModal(false)}
              className="px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded"
            >
              Cancel
            </button>
            <button
              onClick={handleSendInvite}
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0F6CBD] hover:bg-[#115EA3] rounded"
            >
              Send Provisioning Invite
            </button>
          </>
        }
      >
        <div className="space-y-3.5">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Corporate Email:
            </label>
            <input
              type="email"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="analyst@varion.security"
              className="w-full p-2 text-xs bg-slate-50 dark:bg-[#15171D] border border-slate-200 dark:border-[#272B35] rounded text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-[#0F6CBD]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Assign Role:
            </label>
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value)}
              className="w-full p-2 text-xs bg-slate-50 dark:bg-[#15171D] border border-slate-200 dark:border-[#272B35] rounded text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-[#0F6CBD]"
            >
              <option value="Analyst">Analyst</option>
              <option value="Team Lead">Team Lead</option>
              <option value="Admin">Admin</option>
            </select>
          </div>
        </div>
      </Modal>

    </div>
  );
};
