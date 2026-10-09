import React, { useState } from 'react';
import { Header, NavView } from './components/layout/Header';
import { BottomTabBar } from './components/layout/BottomTabBar';
import { AboutDrawer } from './components/layout/AboutDrawer';
import { AmbientAtmosphere } from './components/common/AmbientAtmosphere';
import { Loader } from './components/common/Loader';
import { ScenarioModal } from './components/layout/ScenarioModal';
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
  const [isScenarioModalOpen, setIsScenarioModalOpen] = useState<boolean>(false);
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const { isReducedMotion, toggleInAppReducedMotion } = useReducedMotion();
  const { theme, toggleTheme } = useTheme();

  const handleNavigateToAlerts = (alertId?: string) => {
    if (alertId) setSelectedAlertId(alertId);
    setActiveView('alerts');
  };

  return (
    <div className="min-h-screen bg-[#080C14] text-[#F1F5F9] flex flex-col relative overflow-x-hidden selection:bg-cyan-500/20 selection:text-cyan-300">
      {/* Boot Probe Sequence */}
      {isLoading && (
        <Loader onComplete={() => setIsLoading(false)} />
      )}

      {/* Subtle Ambient Atmosphere (Hardware Gradient) */}
      <AmbientAtmosphere />

      {/* Clean, Modern Header with Integrated Scenario Launcher */}
      <Header
        activeView={activeView}
        onSelectView={setActiveView}
        onOpenAbout={() => setIsAboutOpen(true)}
        onOpenScenarioModal={() => setIsScenarioModalOpen(true)}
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

      {/* Mobile Bottom Tab Bar */}
      <BottomTabBar
        activeView={activeView}
        onSelectView={setActiveView}
      />

      {/* Attack Simulation Modal */}
      <ScenarioModal
        isOpen={isScenarioModalOpen}
        onClose={() => setIsScenarioModalOpen(false)}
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
