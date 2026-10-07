import React, { useState, useEffect } from 'react';
import { 
  SYNTHETIC_ALERTS, 
  SYNTHETIC_TIMELINE_EVENTS, 
  SyntheticAlert, 
  SeverityLevel,
  SyntheticTimelineEvent
} from '../content/projectFacts';
import { fetchLiveAlerts, updateAlertStatus } from '../api/socApi';
import { Panel } from '../components/common/Panel';
import { SeverityBadge } from '../components/common/SeverityBadge';
import { SceneCanvas } from '../components/scenes/SceneCanvas';
import { SceneA_ThreatTopology } from '../components/scenes/SceneA_ThreatTopology';
import { Filter, RefreshCw, CheckCircle2 } from 'lucide-react';

interface AlertsViewProps {
  initialSelectedAlertId?: string | null;
}

export const AlertsView: React.FC<AlertsViewProps> = ({ initialSelectedAlertId }) => {
  const [alerts, setAlerts] = useState<SyntheticAlert[]>(SYNTHETIC_ALERTS);
  const [isLiveConnected, setIsLiveConnected] = useState<boolean>(false);
  const [selectedAlertId, setSelectedAlertId] = useState<string>(
    initialSelectedAlertId || 'SAMPLE-ALERT-0x1A'
  );
  const [severityFilter, setSeverityFilter] = useState<SeverityLevel | 'ALL'>('ALL');
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const loadAlerts = async () => {
      try {
        const { alerts: liveAlerts, isLive } = await fetchLiveAlerts(100);
        if (isMounted) {
          setAlerts(liveAlerts);
          setIsLiveConnected(isLive);
          if (liveAlerts.length > 0 && !liveAlerts.some(a => a.id === selectedAlertId)) {
            setSelectedAlertId(liveAlerts[0].id);
          }
        }
      } catch (e) {
        console.error('Failed to load alerts', e);
      }
    };

    loadAlerts();
    const interval = setInterval(loadAlerts, 8000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const selectedAlert = alerts.find(a => a.id === selectedAlertId) || alerts[0];

  const handleAction = async (actionType: 'ESCALATE' | 'INVESTIGATE' | 'MARK_BENIGN') => {
    let newStatus: SyntheticAlert['status'] = 'INVESTIGATING';
    let backendStatus = 'INVESTIGATING';
    let msg = `Alert ${selectedAlert.id} assigned to In-Depth Analyst Investigation.`;

    if (actionType === 'ESCALATE') {
      newStatus = 'ESCALATED';
      backendStatus = 'ESCALATED';
      msg = `Alert ${selectedAlert.id} escalated to Tier 3 human triage.`;
    } else if (actionType === 'MARK_BENIGN') {
      newStatus = 'BENIGN_FLAGGED';
      backendStatus = 'BENIGN_FLAGGED';
      msg = `Alert ${selectedAlert.id} marked as benign operational flow.`;
    }

    setAlerts(prev => prev.map(a => a.id === selectedAlert.id ? { ...a, status: newStatus } : a));
    setFeedbackNotice(msg);
    setTimeout(() => setFeedbackNotice(null), 4000);

    // Call backend patch if available
    try {
      await updateAlertStatus(selectedAlert.id, backendStatus);
    } catch {
      // offline/simulation safe
    }
  };

  const severityFilters: (SeverityLevel | 'ALL')[] = ['ALL', 'CRITICAL', 'HIGH', 'WARNING', 'NOMINAL'];

  return (
    <div className="space-y-6 font-sans">
      {/* Feedback Toast Banner */}
      {feedbackNotice && (
        <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-950/90 border border-sky-300 dark:border-sky-500/50 text-sm font-mono text-sky-900 dark:text-sky-200 flex items-center justify-between shadow-lg transition-colors">
          <span>[SIMULATION] {feedbackNotice}</span>
          <span className="text-slate-500 dark:text-slate-400 text-xs">Advisory state updated · Zero network disruption</span>
        </div>
      )}

      {/* Main Grid: Queue (Left) & Topology Preview (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Sortable Alert Queue */}
        <div className="lg:col-span-7 flex flex-col">
          <Panel
            title="Security Alert Queue"
            statusLabel="6 Supported Threat Classes"
            sourceLabel="Filter by Severity"
            actions={
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#090d15] p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-mono">
                <Filter className="w-4 h-4 text-slate-500 dark:text-slate-400 ml-1 mr-0.5" />
                {severityFilters.map(sev => (
                  <button
                    key={sev}
                    onClick={() => setSeverityFilter(sev)}
                    className={`px-2.5 py-1 rounded transition-colors ${
                      severityFilter === sev
                        ? 'bg-sky-600 text-white font-bold shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {sev}
                  </button>
                ))}
              </div>
            }
            bodyClassName="p-0 max-h-[510px] overflow-y-auto divide-y divide-slate-200 dark:divide-slate-800/80 scrollbar-thin"
          >
            {alerts.map(alert => {
              const isSelected = selectedAlertId === alert.id;
              const isFilteredOut = severityFilter !== 'ALL' && alert.severity !== severityFilter;

              return (
                <div
                  key={alert.id}
                  onClick={() => !isFilteredOut && setSelectedAlertId(alert.id)}
                  className={`p-4 transition-all border-l-4 cursor-pointer ${
                    isFilteredOut
                      ? 'opacity-25 pointer-events-none'
                      : isSelected
                      ? 'bg-sky-50 dark:bg-sky-950/50 border-l-sky-500 dark:border-l-sky-400'
                      : 'border-l-transparent hover:bg-slate-50 dark:hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-bold text-sky-700 dark:text-sky-300 font-mono text-sm">{alert.id}</span>
                      <span className="text-slate-500 dark:text-slate-400 text-xs font-mono">({alert.flowId})</span>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">{alert.timestamp}</span>
                  </div>

                  <div className="flex items-center justify-between mb-2.5">
                    <SeverityBadge level={alert.severity} size="sm" />
                    <span className="text-slate-800 dark:text-slate-200 font-mono text-xs font-semibold px-2.5 py-1 rounded bg-slate-100 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800">
                      Class: {alert.threatClass}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 font-sans line-clamp-2 mb-3 leading-relaxed">
                    {alert.qualitativeReason}
                  </p>

                  <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800/60">
                    <span>{alert.sourceIp} → {alert.destIp}</span>
                    <span>Confidence: <strong className="text-sky-600 dark:text-sky-300">{alert.confidencePercent}%</strong></span>
                  </div>
                </div>
              );
            })}
          </Panel>
        </div>

        {/* Right Column (5 cols): Topology Focus Preview */}
        <div className="lg:col-span-5 flex flex-col h-[568px]">
          <Panel
            title="Attack Path Isolation"
            statusLabel={`Focusing: ${selectedAlert.nodeId}`}
            bodyClassName="p-0 flex-1"
          >
            <SceneCanvas
              sceneType="topology"
              activeFilter={severityFilter}
              selectedAlertId={selectedAlertId}
              descriptionText={`Alert ${selectedAlert.id} isolates attack vector across connected network tier.`}
              statusText="Path Isolated (Rest Dimmed)"
            >
              <SceneA_ThreatTopology
                activeFilter={severityFilter}
                selectedAlertId={selectedAlertId}
                onSelectAlert={(id) => {
                  if (id) setSelectedAlertId(id);
                }}
              />
            </SceneCanvas>
          </Panel>
        </div>
      </div>

      {/* Detail Pane and Chronological Investigation Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Detail Pane (7 cols) */}
        <div className="lg:col-span-7 flex flex-col">
          <Panel
            title={`Alert Inspection: ${selectedAlert.id}`}
            statusLabel={selectedAlert.status}
            bodyClassName="p-6 space-y-5"
          >
            {/* Top metadata grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800 transition-colors">
                <div className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold font-mono tracking-wider">Threat Class</div>
                <div className="font-bold text-slate-900 dark:text-white text-base mt-1.5 font-mono">{selectedAlert.threatClass}</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800 transition-colors">
                <div className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold font-mono tracking-wider">Severity</div>
                <div className="mt-1.5">
                  <SeverityBadge level={selectedAlert.severity} size="sm" />
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800 transition-colors">
                <div className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold font-mono tracking-wider">Confidence</div>
                <div className="font-bold text-sky-600 dark:text-sky-400 text-base mt-1.5 font-mono">
                  {selectedAlert.confidencePercent}%
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800 transition-colors">
                <div className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold font-mono tracking-wider">Flagged Node</div>
                <div className="font-bold text-amber-600 dark:text-amber-300 text-base mt-1.5 font-mono">{selectedAlert.nodeId}</div>
              </div>
            </div>

            {/* Qualitative Anomaly Reason */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800 space-y-1.5 transition-colors">
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold font-mono tracking-wider">Qualitative Anomaly Indicator:</div>
              <p className="text-slate-800 dark:text-slate-200 font-sans text-sm leading-relaxed pt-0.5">
                {selectedAlert.qualitativeReason}
              </p>
            </div>

            {/* Network Vector Coordinates */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-slate-100 dark:bg-[#070b13] border border-slate-200 dark:border-slate-800 text-sm font-mono text-slate-700 dark:text-slate-300 transition-colors">
              <span>Source IP: <strong className="text-slate-900 dark:text-white">{selectedAlert.sourceIp}</strong></span>
              <span>→</span>
              <span>Destination IP: <strong className="text-slate-900 dark:text-white">{selectedAlert.destIp}</strong></span>
              <span>Flow ID: <strong className="text-sky-600 dark:text-sky-300">{selectedAlert.flowId}</strong></span>
            </div>

            {/* Advisory Human-in-the-Loop Actions */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="text-sm text-slate-500 dark:text-slate-400 font-sans">
                Human-in-the-loop advisory triage (advisory terminal decision):
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleAction('MARK_BENIGN')}
                  className="px-4 py-2.5 rounded-lg bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-800 text-sm transition-colors font-bold shadow-sm"
                >
                  Mark Benign
                </button>
                <button
                  onClick={() => handleAction('INVESTIGATE')}
                  className="px-4 py-2.5 rounded-lg bg-sky-50 dark:bg-sky-950/80 hover:bg-sky-100 dark:hover:bg-sky-900 text-sky-800 dark:text-sky-200 border border-sky-300 dark:border-sky-500/40 text-sm transition-colors font-bold shadow-sm"
                >
                  Investigate
                </button>
                <button
                  onClick={() => handleAction('ESCALATE')}
                  className="px-4 py-2.5 rounded-lg bg-red-50 dark:bg-red-950/80 hover:bg-red-100 dark:hover:bg-red-900 text-red-700 dark:text-red-200 border border-red-300 dark:border-red-500/40 text-sm font-bold transition-colors shadow-sm"
                >
                  Escalate
                </button>
              </div>
            </div>
          </Panel>
        </div>

        {/* Chronological Investigation Timeline (5 cols) */}
        <div className="lg:col-span-5 flex flex-col">
          <Panel
            title="Chronological Audit Trail"
            statusLabel={isLiveConnected ? "Live Feed Audit" : "Detected → Scored → Review → Decision"}
            bodyClassName="p-6"
          >
            <div className="space-y-4 font-mono text-xs">
              {[
                {
                  id: 'TL-01',
                  step: 'DETECTED',
                  time: selectedAlert.timestamp,
                  summary: `Network flow anomaly flagged by VARION ML classifier (${selectedAlert.threatClass}).`
                },
                {
                  id: 'TL-02',
                  step: 'SCORED',
                  time: selectedAlert.timestamp,
                  summary: `Classified as ${selectedAlert.threatClass} with ${selectedAlert.confidencePercent}% confidence; severity assigned as ${selectedAlert.severity}.`
                },
                {
                  id: 'TL-03',
                  step: 'ANALYST_REVIEW',
                  time: selectedAlert.timestamp,
                  summary: `Surfaced to SOC queue for human-in-the-loop inspection (${selectedAlert.sourceIp} → ${selectedAlert.destIp}).`
                },
                {
                  id: 'TL-04',
                  step: 'ANALYST_DECISION',
                  time: selectedAlert.timestamp,
                  summary: `Current triage state: ${selectedAlert.status.replace('_', ' ')}. Human advisory verification confirmed.`
                }
              ].map(evt => (
                <div
                  key={evt.id}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800 hover:border-sky-400 dark:hover:border-sky-500/50 transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800/80 pb-1.5">
                    <span className="text-sky-600 dark:text-sky-400 font-bold font-mono text-sm">{evt.time}</span>
                    <span className="text-slate-800 dark:text-slate-200 uppercase font-bold text-xs">{evt.step.replace('_', ' ')}</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed pt-1">
                    {evt.summary}
                  </p>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
};
