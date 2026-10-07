import React, { useState, useEffect } from 'react';
import { PROJECT_FACTS, SYNTHETIC_ALERTS, SeverityLevel, SyntheticAlert } from '../content/projectFacts';
import { fetchLiveAlerts, fetchDashboardSummary, fetchLayer2Metrics } from '../api/socApi';
import { Panel } from '../components/common/Panel';
import { SeverityBadge } from '../components/common/SeverityBadge';
import { SceneCanvas } from '../components/scenes/SceneCanvas';
import { SceneA_ThreatTopology } from '../components/scenes/SceneA_ThreatTopology';
import { Filter, ArrowRight, Activity, Wifi } from 'lucide-react';

interface OverviewViewProps {
  onNavigateToAlerts: (alertId?: string) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({ onNavigateToAlerts }) => {
  const [alerts, setAlerts] = useState<SyntheticAlert[]>(SYNTHETIC_ALERTS);
  const [isLiveConnected, setIsLiveConnected] = useState<boolean>(false);
  const [totalLiveAlerts, setTotalLiveAlerts] = useState<number>(SYNTHETIC_ALERTS.length);
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>('SAMPLE-ALERT-0x1A');
  const [severityFilter, setSeverityFilter] = useState<SeverityLevel | 'ALL'>('ALL');

  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      try {
        const { alerts: liveAlerts, isLive } = await fetchLiveAlerts(50);
        if (isMounted) {
          setAlerts(liveAlerts);
          setIsLiveConnected(isLive);
          if (liveAlerts.length > 0 && (!selectedAlertId || !liveAlerts.some(a => a.id === selectedAlertId))) {
            setSelectedAlertId(liveAlerts[0].id);
          }
        }
        const summary = await fetchDashboardSummary();
        if (isMounted && summary) {
          setTotalLiveAlerts(summary.total_alerts || liveAlerts.length);
        }
      } catch (e) {
        console.error('Failed to load overview data', e);
      }
    };

    loadData();
    const interval = setInterval(loadData, 6000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const filterOptions: (SeverityLevel | 'ALL')[] = ['ALL', 'CRITICAL', 'HIGH', 'WARNING', 'NOMINAL'];

  const filteredAlerts = alerts.filter(alert => {
    if (severityFilter === 'ALL') return true;
    return alert.severity === severityFilter;
  });

  return (
    <div className="space-y-6 font-sans">
      {/* Top Status Strip: Enterprise Telemetry Header */}
      <div className="px-6 py-4 rounded-xl bg-white dark:bg-[#0c121e] border border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4 shadow-sm transition-colors">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2.5">
            <span className={`w-2.5 h-2.5 rounded-full ${isLiveConnected ? 'bg-emerald-500 animate-pulse' : 'bg-emerald-400'}`} />
            <span className="text-slate-600 dark:text-slate-400 text-sm font-medium">Model Engine:</span>
            <span className="text-slate-900 dark:text-white font-bold text-sm tracking-wide font-mono">
              {isLiveConnected ? 'XGBoost v1.0 + RF Baseline' : PROJECT_FACTS.statusStrip.model}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-slate-600 dark:text-slate-400 text-sm font-medium">Evaluation Baseline:</span>
            <span className="text-slate-800 dark:text-slate-200 font-semibold text-sm font-mono">
              {PROJECT_FACTS.realResults.datasetsUsed}
            </span>
            <span className="text-slate-500 dark:text-slate-400 text-xs font-mono">
              ({PROJECT_FACTS.realResults.cleanedFlowRecords} flows)
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs font-mono px-2.5 py-1 rounded bg-slate-100 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800">
            <span className="text-slate-500">PR-AUC:</span>
            <span className="text-sky-600 dark:text-sky-400 font-bold">0.9999</span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-500">FPR:</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">&lt;0.001</span>
          </div>
        </div>

        <div className="text-sm text-slate-600 dark:text-slate-300 flex items-center gap-2">
          {isLiveConnected ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/30 text-xs font-mono font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              LIVE SOC FEED ({totalLiveAlerts} ALERTS)
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-300 dark:border-sky-500/30 text-xs font-mono font-bold">
              ADVISORY SIMULATION
            </span>
          )}
        </div>
      </div>

      {/* Main Row: 3D Network Topology (Left) | Prioritized Alert Queue (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8 cols): Interactive Network Topology (Scene A) */}
        <div className="lg:col-span-8 flex flex-col">
          <Panel
            title="Live Network Vector Topology"
            statusLabel="Animated Holographic Mesh"
            sourceLabel="Drag to Rotate · Scroll to Zoom"
            actions={
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#090d15] p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-mono">
                <Filter className="w-4 h-4 text-slate-500 dark:text-slate-400 ml-1 mr-0.5" />
                {filterOptions.map(opt => (
                  <button
                    key={opt}
                    onClick={() => setSeverityFilter(opt)}
                    className={`px-2.5 py-1 rounded transition-colors ${
                      severityFilter === opt 
                        ? 'bg-sky-600 text-white font-bold shadow-sm' 
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            }
            bodyClassName="p-0 h-[510px]"
          >
            <SceneCanvas
              sceneType="topology"
              activeFilter={severityFilter}
              selectedAlertId={selectedAlertId}
              onSelectNode={id => setSelectedAlertId(id)}
              descriptionText="Network vector tiers with live packet streams, expanding threat radar sonars, and attack propagation tracking."
              statusText="Hardware Accelerated"
            >
              <SceneA_ThreatTopology
                activeFilter={severityFilter}
                selectedAlertId={selectedAlertId}
                onSelectAlert={id => setSelectedAlertId(id ? id : null)}
              />
            </SceneCanvas>
          </Panel>
        </div>

        {/* Right Column (4 cols): Prioritized Alert Queue */}
        <div className="lg:col-span-4 flex flex-col h-[568px]">
          <Panel
            title="Prioritized Alert Queue"
            statusLabel={`${filteredAlerts.length} Sample Flows`}
            actions={
              <button
                onClick={() => onNavigateToAlerts(selectedAlertId || undefined)}
                className="text-sm font-sans text-sky-600 dark:text-sky-400 hover:text-sky-500 dark:hover:text-sky-300 flex items-center gap-1.5 font-bold transition-colors"
              >
                <span>Full Triage Matrix</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            }
            bodyClassName="p-0 flex-1 overflow-y-auto divide-y divide-slate-200 dark:divide-slate-800/80 scrollbar-thin"
          >
            {filteredAlerts.map(alert => {
              const isSelected = selectedAlertId === alert.id;
              return (
                <div
                  key={alert.id}
                  onClick={() => setSelectedAlertId(isSelected ? null : alert.id)}
                  className={`p-4 cursor-pointer transition-colors border-l-4 ${
                    isSelected 
                      ? 'bg-sky-50 dark:bg-sky-950/50 border-l-sky-500 dark:border-l-sky-400' 
                      : alert.severity === 'CRITICAL'
                      ? 'border-l-red-500 hover:bg-slate-50 dark:hover:bg-slate-900/60'
                      : alert.severity === 'HIGH'
                      ? 'border-l-orange-500 hover:bg-slate-50 dark:hover:bg-slate-900/60'
                      : 'border-l-transparent hover:bg-slate-50 dark:hover:bg-slate-900/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-sky-700 dark:text-sky-300 font-mono text-sm tracking-wide">{alert.flowId}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">{alert.timestamp}</span>
                  </div>

                  <div className="flex items-center justify-between mb-2.5">
                    <SeverityBadge level={alert.severity} size="sm" />
                    <span className="text-slate-800 dark:text-slate-200 text-xs font-mono font-semibold px-2.5 py-1 rounded bg-slate-100 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800">
                      Class: {alert.threatClass}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 font-sans line-clamp-2 mb-3 leading-relaxed">
                    {alert.qualitativeReason}
                  </p>

                  <div className="flex justify-between items-center text-xs font-mono text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800/60">
                    <span>Target: <strong className="text-slate-800 dark:text-slate-200">{alert.nodeId}</strong></span>
                    <span className="text-sky-600 dark:text-sky-400 font-bold">{alert.confidencePercent}% confidence</span>
                  </div>
                </div>
              );
            })}
          </Panel>
        </div>
      </div>

      {/* Bottom Row: Threat Class Coverage & Design Objectives */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 6 Supported Threat Classes */}
        <div className="lg:col-span-8 flex flex-col">
          <Panel
            title="Supported Threat Class Taxonomies"
            statusLabel="6 Classes Covered"
            bodyClassName="p-6"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5">
              {PROJECT_FACTS.supportedClasses.map((cls) => {
                const count = SYNTHETIC_ALERTS.filter(a => a.threatClass === cls).length;
                return (
                  <div
                    key={cls}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800/80 space-y-2 transition-colors"
                  >
                    <div className="text-xs text-slate-500 uppercase tracking-wider font-bold font-mono">
                      Class
                    </div>
                    <div className="text-slate-900 dark:text-white font-bold text-base font-mono">
                      {cls}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 font-sans">
                      {cls === 'Normal' ? 'Benign Baseline' : `${count} Sample Flow${count === 1 ? '' : 's'}`}
                    </div>
                  </div>
                );
              })}
            </div>
          </Panel>
        </div>

        {/* Expected Impact Targets per PART 1 */}
        <div className="lg:col-span-4 flex flex-col">
          <Panel
            title="Design Objectives"
            statusLabel={PROJECT_FACTS.expectedImpact.tag}
            bodyClassName="p-6 space-y-4"
          >
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800/80 space-y-1.5 transition-colors">
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold font-mono">
                Zero-Day Detection Target
              </div>
              <div className="text-slate-900 dark:text-white font-semibold text-sm font-sans leading-relaxed">
                {PROJECT_FACTS.expectedImpact.zeroDayReductionTarget}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800/80 space-y-1.5 transition-colors">
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold font-mono">
                Analyst Workload Target
              </div>
              <div className="text-slate-900 dark:text-white font-semibold text-sm font-sans leading-relaxed">
                {PROJECT_FACTS.expectedImpact.alertFatigueReductionTarget}
              </div>
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400 font-sans pt-1">
              Forward targets established for university hackathon evaluation.
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
};
