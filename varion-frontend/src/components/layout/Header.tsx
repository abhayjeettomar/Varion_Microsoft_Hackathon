import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Activity, 
  Radar, 
  Layers, 
  Clock, 
  Volume2, 
  VolumeX, 
  Sliders, 
  Info, 
  Zap, 
  Cpu,
  ShieldCheck
} from 'lucide-react';
import { soundDesign } from '../../services/soundDesign';

export type NavView = 'overview' | 'alerts' | 'metrics' | 'drift' | 'pipeline';

interface HeaderProps {
  activeView: NavView;
  onSelectView: (view: NavView) => void;
  onOpenAbout: () => void;
  onOpenScenarioModal?: () => void;
  isReducedMotion: boolean;
  onToggleReducedMotion: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

// Memoized UTC Clock subcomponent to completely isolate timer re-renders
const UtcClock: React.FC = React.memo(() => {
  const [time, setTime] = useState<string>('');
  useEffect(() => {
    const update = () => {
      setTime(new Date().toUTCString().slice(17, 25) + ' UTC');
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-400 font-mono">
      <Clock className="w-3.5 h-3.5 text-slate-500" />
      <span>{time}</span>
    </div>
  );
});

export const Header: React.FC<HeaderProps> = ({
  activeView,
  onSelectView,
  onOpenAbout,
  onOpenScenarioModal,
  isReducedMotion,
  onToggleReducedMotion,
}) => {
  const [isMuted, setIsMuted] = useState<boolean>(soundDesign.getIsMuted());

  const handleToggleSound = () => {
    const next = soundDesign.toggleMute();
    setIsMuted(next);
  };

  const navTabs: { id: NavView; label: string; icon: any }[] = [
    { id: 'overview', label: 'Threat Radar', icon: Radar },
    { id: 'alerts', label: 'Security Alerts', icon: ShieldAlert },
    { id: 'metrics', label: 'ML Laboratory', icon: Activity },
    { id: 'drift', label: 'Feature Drift', icon: Cpu },
    { id: 'pipeline', label: 'Pipeline Ledger', icon: Layers },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#080C16] border-b border-slate-800/80 px-4 lg:px-6 py-2.5 font-sans select-none shadow-md">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-4">
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-6">
          <div 
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => onSelectView('overview')}
          >
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400 transition-colors">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm tracking-wide text-white">
                  VARION
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700">
                  ML-NIDS
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation Tabs (Segmented Control) */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-slate-800/80" aria-label="Console Navigation">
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
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-slate-800 text-white shadow-sm font-semibold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Controls & Actions */}
        <div className="flex items-center gap-2.5">
          <UtcClock />

          {/* Advisory Mode Badge */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/30 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Advisory Mode</span>
          </div>

          {/* Attack Lab Trigger Button */}
          {onOpenScenarioModal && (
            <button
              onClick={onOpenScenarioModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold transition-all shadow-sm active:scale-95"
              title="Launch Deterministic PCAP Attack Replay Simulation"
            >
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span>Attack Simulation</span>
            </button>
          )}

          {/* Audio Toggle */}
          <button
            onClick={handleToggleSound}
            aria-label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
            title={isMuted ? 'Enable Tactical Audio' : 'Mute Tactical Audio'}
            className={`p-1.5 rounded-lg border transition-all text-xs ${
              isMuted
                ? 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
                : 'bg-cyan-500/10 border-cyan-500/40 text-cyan-400'
            }`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Motion Toggle */}
          <button
            onClick={onToggleReducedMotion}
            title={isReducedMotion ? 'Enable Animations' : 'Reduce Motion'}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-all text-xs"
          >
            <Sliders className="w-4 h-4" />
          </button>

          {/* Info / About Drawer */}
          <button
            onClick={onOpenAbout}
            title="System Specifications & Team"
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-all text-xs"
          >
            <Info className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
