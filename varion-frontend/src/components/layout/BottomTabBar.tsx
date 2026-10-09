import React from 'react';
import { NavView } from './Header';
import { Radar, ShieldAlert, Activity, Cpu, Layers } from 'lucide-react';
import { soundDesign } from '../../services/soundDesign';

interface BottomTabBarProps {
  activeView: NavView;
  onSelectView: (view: NavView) => void;
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({ activeView, onSelectView }) => {
  const tabs = [
    { id: 'overview' as NavView, label: 'Radar', icon: Radar },
    { id: 'alerts' as NavView, label: 'Alerts', icon: ShieldAlert },
    { id: 'metrics' as NavView, label: 'Metrics', icon: Activity },
    { id: 'drift' as NavView, label: 'Drift', icon: Cpu },
    { id: 'pipeline' as NavView, label: 'Ledger', icon: Layers },
  ];

  return (
    <nav 
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#030611]/95 border-t border-cyan-500/30 backdrop-blur-2xl flex items-center justify-around p-1.5 font-mono text-xs transition-colors shadow-[0_-4px_20px_rgba(0,0,0,0.8)]"
      role="tablist"
      aria-label="Mobile navigation"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeView === tab.id;

        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => {
              soundDesign.playClick();
              onSelectView(tab.id);
            }}
            className={`min-h-[48px] min-w-[48px] flex flex-col items-center justify-center gap-1 px-2.5 py-1 rounded-xl transition-all ${
              isActive 
                ? 'text-cyan-300 font-bold bg-cyan-500/20 border border-cyan-500/40 shadow-[0_0_10px_rgba(0,240,255,0.3)]' 
                : 'text-slate-400 font-medium hover:text-white'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-[10px] font-bold">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
