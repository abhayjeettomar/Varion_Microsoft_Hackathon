import React from 'react';
import { NavView } from './Header';
import { LayoutDashboard, Bell, BarChart2, TrendingUp, Layers } from 'lucide-react';

interface BottomTabBarProps {
  activeView: NavView;
  onSelectView: (view: NavView) => void;
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({ activeView, onSelectView }) => {
  const tabs = [
    { id: 'overview' as NavView, label: 'Overview', icon: LayoutDashboard },
    { id: 'alerts' as NavView, label: 'Alerts', icon: Bell },
    { id: 'metrics' as NavView, label: 'Metrics', icon: BarChart2 },
    { id: 'drift' as NavView, label: 'Drift', icon: TrendingUp },
    { id: 'pipeline' as NavView, label: 'Pipeline', icon: Layers },
  ];

  return (
    <nav 
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#070b13]/95 border-t border-slate-200 dark:border-slate-800 backdrop-blur-md flex items-center justify-around p-1.5 font-sans text-xs transition-colors"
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
            onClick={() => onSelectView(tab.id)}
            className={`min-h-[48px] min-w-[48px] flex flex-col items-center justify-center gap-1 px-2.5 py-1 rounded-lg transition-colors ${
              isActive 
                ? 'text-sky-700 dark:text-sky-300 font-bold bg-sky-50 dark:bg-sky-500/10' 
                : 'text-slate-600 dark:text-slate-400 font-medium hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-[11px] font-semibold">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
