import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Activity, 
  Radar, 
  Terminal, 
  Layers, 
  Clock, 
  Volume2, 
  VolumeX, 
  Sliders, 
  Info, 
  Zap, 
  Cpu,
  Radio
} from 'lucide-react';
import { soundDesign } from '../../services/soundDesign';

export type NavView = 'overview' | 'alerts' | 'metrics' | 'drift' | 'pipeline';

interface HeaderProps {
  activeView: NavView;
  onSelectView: (view: NavView) => void;
  onOpenAbout: () => void;
  isReducedMotion: boolean;
  onToggleReducedMotion: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  onSelectView,
  onOpenAbout,
  isReducedMotion,
  onToggleReducedMotion,
}) => {
  const [timeUtc, setTimeUtc] = useState<string>('');
  const [isMuted, setIsMuted] = useState<boolean>(soundDesign.getIsMuted());

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeUtc(now.toUTCString().slice(17, 25) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleToggleSound = () => {
    const next = soundDesign.toggleMute();
    setIsMuted(next);
  };

  const navTabs: { id: NavView; label: string; icon: any; tag?: string }[] = [
    { id: 'overview', label: 'Threat Radar', icon: Radar, tag: 'LIVE' },
    { id: 'alerts', label: 'Security Alerts', icon: ShieldAlert, tag: 'FEED' },
    { id: 'metrics', label: 'ML Laboratory', icon: Activity, tag: 'T=0.03' },
    { id: 'drift', label: 'Feature Drift', icon: Cpu, tag: 'PSI/KS' },
    { id: 'pipeline', label: 'Pipeline Ledger', icon: Layers, tag: 'ZERO-LOSS' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#040814]/95 border-b border-cyan-500/20 backdrop-blur-2xl px-4 lg:px-6 py-2.5 font-sans select-none shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
      <div className="max-w-[1600px] mx-auto flex flex-col gap-2.5">
        {/* Top Operational Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Brand Identity with Cyber Core */}
          <div className="flex items-center gap-3">
            <div className="relative group cursor-pointer" onClick={() => onSelectView('overview')}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all group-hover:scale-105 group-hover:border-cyan-400">
                <Radio className="w-5 h-5 animate-pulse text-cyan-300" />
              </div>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981] animate-ping" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-black text-lg tracking-widest text-white text-glow-cyan">
                  PROJECT VARION
                </span>
                <span className="text-[10px] font-mono font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/40 tracking-wider">
                  CYBER COMMAND v2.0
                </span>
              </div>
              <p className="text-[11px] font-mono text-slate-400 tracking-tight">
                ENTERPRISE ML-NIDS // MICROSOFT INNOVATE 2026 // TEAM ID: 422
              </p>
            </div>
          </div>

          {/* Right Status & Controls HUD */}
          <div className="flex items-center gap-3 font-mono text-xs">
            {/* Live UTC Clock */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950/90 border border-slate-800 text-slate-300 text-xs">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span className="font-bold text-white tracking-wider">{timeUtc}</span>
            </div>

            {/* Advisory Defense Posture Badge */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-400 font-bold tracking-wider text-xs shadow-[0_0_12px_rgba(16,185,129,0.2)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>ADVISORY ONLY // NO BLOCKING</span>
            </div>

            {/* Audio Toggle */}
            <button
              onClick={handleToggleSound}
              aria-label={isMuted ? 'Audio muted. Click to enable sound.' : 'Audio enabled. Click to mute.'}
              title={isMuted ? 'Enable Tactical Audio' : 'Mute Tactical Audio'}
              className={`p-2 rounded-lg border transition-all ${
                isMuted
                  ? 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
                  : 'bg-cyan-500/15 border-cyan-500/50 text-cyan-300 shadow-[0_0_10px_rgba(0,240,255,0.3)]'
              }`}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {/* Motion Toggle */}
            <button
              onClick={onToggleReducedMotion}
              title={isReducedMotion ? 'Enable Dynamic Animations' : 'Reduce Motion'}
              className={`p-2 rounded-lg border transition-all ${
                isReducedMotion
                  ? 'bg-amber-500/15 border-amber-500/50 text-amber-400'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Sliders className="w-4 h-4" />
            </button>

            {/* About Drawer Toggle */}
            <button
              onClick={onOpenAbout}
              title="System Architecture & Integrity Info"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 transition-all"
            >
              <Info className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Navigation Segment Strip */}
        <nav className="flex items-center gap-1.5 pt-1 overflow-x-auto scrollbar-none" aria-label="Console Navigation">
          {navTabs.map((tab) => {
            const isActive = activeView === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  soundDesign.playClick();
                  onSelectView(tab.id);
                }}
                className={`relative group flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all duration-200 select-none whitespace-nowrap border ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 via-cyan-500/10 to-transparent border-cyan-500 text-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
                    : 'bg-slate-950/60 border-slate-800/80 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-900/60'
                }`}
              >
                <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {tab.tag && (
                  <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                    isActive ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-500/40' : 'bg-slate-900 text-slate-400'
                  }`}>
                    {tab.tag}
                  </span>
                )}
                {/* Active Indicator Underline */}
                {isActive && (
                  <div className="absolute bottom-0 left-2 right-2 h-[2px] bg-cyan-400 shadow-[0_0_8px_#00F0FF] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
