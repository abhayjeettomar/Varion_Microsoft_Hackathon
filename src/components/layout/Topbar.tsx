import React, { useState } from 'react';
import { 
  Menu, 
  Sun, 
  Moon, 
  Bell, 
  Maximize2, 
  ChevronDown, 
  Sparkles,
  CheckCircle2,
  ShieldAlert
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface TopbarProps {
  onToggleSidebar: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({ onToggleSidebar }) => {
  const { theme, toggleTheme, user } = useAuth();
  const [showClusterMenu, setShowClusterMenu] = useState(false);
  const [selectedCluster, setSelectedCluster] = useState('US-East (Primary Prod Cluster)');
  const [showNotifs, setShowNotifs] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  };

  return (
    <header className="h-12 bg-white dark:bg-[#16181E] border-b border-slate-200 dark:border-[#272B35] px-4 flex items-center justify-between select-none z-30 transition-colors">
      {/* Left: Mobile hamburger & Cluster dropdown */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#252932] lg:hidden"
        >
          <Menu size={18} />
        </button>

        {/* Cluster dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowClusterMenu(!showClusterMenu)}
            className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-[#222630] transition-colors"
          >
            <span>Varion — Network Intrusion Console</span>
            <ChevronDown size={13} className="text-slate-400" />
          </button>

          {showClusterMenu && (
            <div className="absolute left-0 mt-1 w-64 bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg shadow-xl py-1 z-50 animate-in fade-in zoom-in-95">
              <div className="px-3 py-1.5 text-[10px] font-semibold text-slate-400 uppercase">
                Active Ingress Cluster
              </div>
              {[
                { name: 'US-East (Primary Prod Cluster)', status: 'Online · 14,200 flows/s' },
                { name: 'EU-West (Backup Gateway)', status: 'Online · 3,450 flows/s' },
                { name: 'AP-South (Edge Inspection)', status: 'Standby · 1,120 flows/s' }
              ].map(c => (
                <button
                  key={c.name}
                  onClick={() => {
                    setSelectedCluster(c.name);
                    setShowClusterMenu(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-slate-100 dark:hover:bg-[#252932] ${
                    selectedCluster === c.name ? 'text-blue-600 dark:text-blue-400 font-medium' : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div>
                    <div>{c.name}</div>
                    <div className="text-[10px] text-slate-400">{c.status}</div>
                  </div>
                  {selectedCluster === c.name && <CheckCircle2 size={13} />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Live ingestion badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-[10px] font-semibold tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>LIVE INGESTION</span>
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-1.5 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#252932] transition-colors"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifs(!showNotifs)}
            className="p-1.5 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#252932] transition-colors relative"
            title="Notifications"
          >
            <Bell size={15} />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
          </button>

          {showNotifs && (
            <div className="absolute right-0 mt-1 w-72 bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg shadow-xl p-3 z-50 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-[#272B35] mb-2">
                <span className="text-xs font-semibold text-slate-900 dark:text-white">SOC Notifications</span>
                <span className="text-[10px] text-blue-600 dark:text-blue-400 font-medium">Clear all</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-2 rounded bg-slate-50 dark:bg-[#16181E] flex items-start gap-2">
                  <ShieldAlert size={14} className="text-red-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-slate-800 dark:text-slate-200 text-[11px]">High Severity Alert #A-20482</div>
                    <div className="text-[10px] text-slate-500">Sequential port sweep requires analyst review.</div>
                  </div>
                </div>
                <div className="p-2 rounded bg-slate-50 dark:bg-[#16181E] flex items-start gap-2">
                  <Sparkles size={14} className="text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-slate-800 dark:text-slate-200 text-[11px]">Model Drift Check Complete</div>
                    <div className="text-[10px] text-slate-500">Random Forest v4.2 drift within 30-day confidence bound.</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Fullscreen Toggle */}
        <button
          onClick={toggleFullscreen}
          className="hidden sm:flex p-1.5 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#252932] transition-colors"
          title="Toggle Fullscreen"
        >
          <Maximize2 size={15} />
        </button>

        {/* User avatar indicator */}
        <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center text-xs font-bold shadow-sm">
          {user?.avatar || 'AP'}
        </div>
      </div>
    </header>
  );
};
