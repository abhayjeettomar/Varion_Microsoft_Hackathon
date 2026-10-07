import React, { useState } from 'react';
import { Header, NavView } from './components/layout/Header';
import { BottomTabBar } from './components/layout/BottomTabBar';
import { AboutDrawer } from './components/layout/AboutDrawer';
import { AmbientAtmosphere } from './components/common/AmbientAtmosphere';
import { Loader } from './components/common/Loader';
import { OverviewView } from './views/OverviewView';
import { AlertsView } from './views/AlertsView';
import { MetricsView } from './views/MetricsView';
import { DriftView } from './views/DriftView';
import { PipelineView } from './views/PipelineView';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useTheme } from './hooks/useTheme';

export const App: React.FC = () => {
  const [activeView, setActiveView] = useState<NavView>('overview');
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(false);
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const { isReducedMotion, toggleInAppReducedMotion } = useReducedMotion();
  const { theme, toggleTheme, isDark } = useTheme();

  const handleNavigateToAlerts = (alertId?: string) => {
    if (alertId) setSelectedAlertId(alertId);
    setActiveView('alerts');
  };

  return (
    <div className={`min-h-screen ${isDark ? 'dark bg-[#05080D] text-[#F1F5F9]' : 'light bg-slate-100 text-slate-900'} flex flex-col relative overflow-x-hidden selection:bg-sky-500/20 selection:text-sky-600 dark:selection:text-sky-300 transition-colors duration-200`}>
      {/* 2-second Initial Loader with Skip Button */}
      {isLoading && (
        <Loader onComplete={() => setIsLoading(false)} />
      )}

      {/* Ambient Drift Atmosphere & Grain Layer */}
      <AmbientAtmosphere />

      {/* Sticky Header with Navigation, Theme Toggle & Problem Statement */}
      <Header
        activeView={activeView}
        onSelectView={setActiveView}
        onOpenAbout={() => setIsAboutOpen(true)}
        isReducedMotion={isReducedMotion}
        onToggleReducedMotion={toggleInAppReducedMotion}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content Workspace */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto p-4 md:p-6 pb-20 md:pb-8 z-10">
        {activeView === 'overview' && (
          <OverviewView onNavigateToAlerts={handleNavigateToAlerts} />
        )}
        {activeView === 'alerts' && (
          <AlertsView initialSelectedAlertId={selectedAlertId} />
        )}
        {activeView === 'metrics' && (
          <MetricsView />
        )}
        {activeView === 'drift' && (
          <DriftView />
        )}
        {activeView === 'pipeline' && (
          <PipelineView />
        )}
      </main>

      {/* Mobile Bottom Tab Bar (PART 5: 44px min touch targets) */}
      <BottomTabBar
        activeView={activeView}
        onSelectView={setActiveView}
      />

      {/* About Drawer */}
      <AboutDrawer
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
      />
    </div>
  );
};

export default App;
