import React, { useState } from 'react';
import { PROJECT_FACTS } from '../../content/projectFacts';
import { Info, Sliders, Sun, Moon } from 'lucide-react';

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
  theme,
  onToggleTheme
}) => {
  const [isTitleHovered, setIsTitleHovered] = useState(false);
  const [isTitlePulsing, setIsTitlePulsing] = useState(false);

  const handleTitleClick = () => {
    setIsTitlePulsing(true);
    setTimeout(() => setIsTitlePulsing(false), 700);
  };

  const navTabs: { id: NavView; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'alerts', label: 'Alerts' },
    { id: 'metrics', label: 'Metrics' },
    { id: 'drift', label: 'Drift' },
    { id: 'pipeline', label: 'Pipeline' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#070b13]/95 border-b border-slate-200 dark:border-slate-800 backdrop-blur-md px-6 py-3 font-sans select-none transition-colors">
      <div className="max-w-[1600px] mx-auto flex flex-col gap-3">
        {/* Top Bar: Brand, Controls & Badges */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-500 dark:text-sky-400 shadow-sm">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="6" cy="6" r="3"/>
                <circle cx="18" cy="6" r="3"/>
                <circle cx="12" cy="18" r="3"/>
                <line x1="8.5" y1="7.5" x2="10.5" y2="15.5"/>
                <line x1="15.5" y1="7.5" x2="13.5" y2="15.5"/>
                <line x1="9" y1="6" x2="15" y2="6"/>
              </svg>
            </span>
            <span className="font-mono font-extrabold text-xl tracking-widest text-slate-900 dark:text-white">
              {PROJECT_FACTS.identity.name}
            </span>
            <span className="text-xs font-mono text-slate-600 dark:text-slate-500 px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hidden sm:inline font-semibold">
              SOC CONSOLE
            </span>
          </div>

          {/* Right Controls: Advisory Badge, Simulation Notice, Motion, Theme & About */}
          <div className="flex items-center gap-3 font-mono text-xs">
            {/* Advisory Badge (ONLY place shown) */}
            <span className="px-3.5 py-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-500/40 text-xs font-bold tracking-wider shadow-sm">
              {PROJECT_FACTS.identity.advisoryBadge}
            </span>

            {/* Simulation Label */}
            <span className="hidden lg:inline text-xs text-slate-500 dark:text-slate-400">
              {PROJECT_FACTS.identity.simulationNotice}
            </span>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={onToggleTheme}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:border-slate-300 dark:hover:border-slate-700 transition-colors text-xs font-bold shadow-sm"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-sky-600" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            {/* Reduce Motion */}
            <button
              onClick={onToggleReducedMotion}
              className={`p-2 rounded-lg border text-xs transition-colors ${
                isReducedMotion
                  ? 'bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-500/30'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Toggle reduced motion"
              aria-label="Toggle reduced motion"
            >
              <Sliders className="w-4 h-4" />
            </button>

            {/* About Drawer */}
            <button
              onClick={onOpenAbout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-colors text-xs font-bold shadow-sm"
            >
              <Info className="w-4 h-4 text-sky-500 dark:text-sky-400" />
              <span>About</span>
            </button>
          </div>
        </div>

        {/* Interactive Hero Heading: Catch the Attack the Signature Miss */}
        <div className="pt-2 border-t border-slate-200 dark:border-slate-800/60">
          <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
            <div
              onClick={handleTitleClick}
              onMouseEnter={() => setIsTitleHovered(true)}
              onMouseLeave={() => setIsTitleHovered(false)}
              className="relative group cursor-pointer select-none inline-block max-w-fit transition-transform duration-200 active:scale-[0.98]"
              title="Click to trigger anomaly telemetry pulse"
            >
              {/* Animated text with gradient shimmer on hover & click */}
              <h1 className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight font-sans transition-all duration-300 ${
                isTitlePulsing
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-cyan-600 to-emerald-600 dark:from-sky-300 dark:via-cyan-200 dark:to-emerald-300 drop-shadow-[0_0_20px_rgba(14,165,233,0.4)] scale-[1.01]'
                  : isTitleHovered
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-sky-600 to-cyan-600 dark:from-white dark:via-sky-300 dark:to-cyan-400 drop-shadow-[0_0_15px_rgba(14,165,233,0.3)] translate-x-1'
                  : 'text-slate-900 dark:text-white'
              }`}>
                {PROJECT_FACTS.identity.problemStatementTitle}
              </h1>

              {/* Holographic underline beam that expands on hover / click */}
              <div className="relative mt-1.5 h-[2px] w-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r from-transparent via-sky-500 dark:via-sky-400 to-transparent transition-all duration-500 ease-out ${
                    isTitleHovered || isTitlePulsing ? 'w-full opacity-100 scale-x-100' : 'w-0 opacity-0 scale-x-0'
                  }`}
                />
              </div>

              {/* Click Radar Pulse Wave Ring */}
              {isTitlePulsing && (
                <span className="absolute inset-0 -m-2 rounded-xl border border-sky-500 dark:border-sky-400/80 animate-ping pointer-events-none" />
              )}
            </div>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-normal font-sans">
              {PROJECT_FACTS.identity.problemOneLine}
            </p>
          </div>
        </div>

        {/* View Navigation Tabs */}
        <nav 
          className="hidden md:flex items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800/60 font-sans text-sm"
          role="tablist"
          aria-label="Console views"
        >
          {navTabs.map((tab) => {
            const isActive = activeView === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectView(tab.id)}
                className={`relative px-4 py-2 rounded-lg font-bold transition-colors ${
                  isActive
                    ? 'bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-300 dark:border-sky-500/40 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900/60'
                }`}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
