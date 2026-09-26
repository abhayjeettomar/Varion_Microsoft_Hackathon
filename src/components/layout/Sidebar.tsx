import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  AlertTriangle, 
  FileText, 
  Activity, 
  Settings, 
  Users, 
  LogOut, 
  ShieldCheck,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAlerts } from '../../context/AlertsContext';
import { Modal } from '../ui/Modal';
import { UserRole } from '../../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user, logout, switchRole } = useAuth();
  const { alerts } = useAlerts();
  const navigate = useNavigate();
  
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  // Default link to first alert for the Alert Detail nav item
  const activeAlertId = alerts[0]?.id || 'A-20482';

  const handleConfirmLogout = () => {
    setShowLogoutModal(false);
    logout();
    navigate('/login');
  };

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-3 py-2 rounded-md text-xs font-medium transition-colors ${
      isActive
        ? 'bg-[#0F6CBD] text-white shadow-sm'
        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1E222B] hover:text-slate-900 dark:hover:text-white'
    }`;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-40 w-60 bg-white dark:bg-[#15171C] border-r border-slate-200 dark:border-[#272B35]
        flex flex-col transition-transform duration-200 ease-in-out lg:static lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-200 dark:border-[#272B35]">
          <div className="w-7 h-7 rounded bg-[#0F6CBD] text-white flex items-center justify-center font-bold text-sm shadow-sm">
            V
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">Varion</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">SOC console</div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <NavLink to="/" end className={navClass} onClick={onClose}>
            <LayoutDashboard size={16} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to={`/alerts/${activeAlertId}`} className={navClass} onClick={onClose}>
            <AlertTriangle size={16} />
            <span>Alert detail</span>
          </NavLink>

          <NavLink to="/incident-report" className={navClass} onClick={onClose}>
            <FileText size={16} />
            <span>Incident report</span>
          </NavLink>

          <NavLink to="/model-health" className={navClass} onClick={onClose}>
            <Activity size={16} />
            <span>Model health</span>
          </NavLink>

          <NavLink to="/settings" className={navClass} onClick={onClose}>
            <Settings size={16} />
            <span>Settings</span>
          </NavLink>

          {/* Role-based navigation: User Management only for Admin */}
          {user?.role === 'Admin' && (
            <div className="pt-2">
              <div className="px-3 pb-1 text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Administration
              </div>
              <NavLink to="/users" className={navClass} onClick={onClose}>
                <Users size={16} />
                <span>User management</span>
              </NavLink>
            </div>
          )}
        </nav>

        {/* User Info & Sign Out Footer */}
        <div className="p-3 border-t border-slate-200 dark:border-[#272B35] bg-slate-50/50 dark:bg-[#121418]">
          <div className="relative">
            <div 
              className="flex items-center justify-between p-2 rounded-md hover:bg-slate-100 dark:hover:bg-[#1E222B] cursor-pointer transition-colors"
              onClick={() => setShowRoleMenu(!showRoleMenu)}
              title="Click to switch demo role"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {user?.avatar || 'AP'}
                </div>
                <div className="truncate">
                  <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                    {user?.name || 'Atharva Purohit'}
                  </div>
                  <div className="text-[10px] text-blue-600 dark:text-blue-400 font-medium flex items-center gap-1">
                    <span>{user?.role || 'Analyst'}</span>
                    <ChevronDown size={11} />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowLogoutModal(true);
                }}
                className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded transition-colors"
                title="Sign out"
              >
                <LogOut size={15} />
              </button>
            </div>

            {/* Quick Demo Role Picker Menu */}
            {showRoleMenu && (
              <div className="absolute bottom-full left-0 right-0 mb-1 p-1 bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg shadow-xl z-50">
                <div className="px-2 py-1 text-[10px] font-semibold text-slate-400 uppercase">
                  Switch Demo Role
                </div>
                {(['Analyst', 'Team Lead', 'Admin'] as UserRole[]).map(role => (
                  <button
                    key={role}
                    onClick={() => {
                      switchRole(role);
                      setShowRoleMenu(false);
                    }}
                    className={`w-full text-left px-2 py-1.5 text-xs rounded flex items-center justify-between ${
                      user?.role === role
                        ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#252932]'
                    }`}
                  >
                    <span>{role}</span>
                    {user?.role === role && <ShieldCheck size={13} />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Logout Confirmation Modal */}
      <Modal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        title="Confirm Sign Out"
        footer={
          <>
            <button
              onClick={() => setShowLogoutModal(false)}
              className="px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmLogout}
              className="px-3.5 py-1.5 text-xs font-medium text-white bg-red-600 hover:bg-red-700 rounded transition-colors"
            >
              Sign out
            </button>
          </>
        }
      >
        <p className="text-xs text-slate-600 dark:text-slate-300">
          Are you sure you want to sign out of the Varion Network Intrusion Console? Any unsaved incident notes will be discarded.
        </p>
      </Modal>
    </>
  );
};
