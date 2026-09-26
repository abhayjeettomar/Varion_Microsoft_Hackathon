import React, { useState } from 'react';
import { Outlet, Navigate, useNavigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { useAuth } from '../../context/AuthContext';
import { Modal } from '../ui/Modal';
import { Clock } from 'lucide-react';

export const MainLayout: React.FC = () => {
  const { isAuthenticated, isIdleExpired, acknowledgeIdleExpired } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const handleIdleLoginRedirect = () => {
    acknowledgeIdleExpired();
    navigate('/login');
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 dark:bg-[#0B0F19] text-slate-800 dark:text-slate-100 font-sans">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <Topbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Idle Session Expiration Modal */}
      <Modal
        isOpen={isIdleExpired}
        onClose={handleIdleLoginRedirect}
        title="Session Expired"
        footer={
          <button
            onClick={handleIdleLoginRedirect}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#0F6CBD] hover:bg-[#115EA3] rounded-md transition-colors"
          >
            Sign in again
          </button>
        }
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center flex-shrink-0">
            <Clock size={20} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Your session has expired</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              For security compliance in the SOC environment, sessions are automatically terminated after 2 minutes of idle inactivity. Please sign in again.
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
};
