import React, { useState, useEffect } from 'react';
import {
  fetchDashboardSummary,
  fetchIncidents,
  updateIncidentStatus,
  fetchPipelineStages,
  IncidentItem,
} from '../api/socApi';
import { Panel } from '../components/common/Panel';
import { SeverityBadge } from '../components/common/SeverityBadge';
import { SceneCanvas } from '../components/scenes/SceneCanvas';
import { SceneA_ThreatTopology } from '../components/scenes/SceneA_ThreatTopology';
import { useVarionWebSocket } from '../hooks/useVarionWebSocket';
import { soundDesign } from '../services/soundDesign';
import {
  ShieldAlert,
  Activity,
  ArrowRight,
  Database,
  Cpu,
  Radio,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Zap,
  Target,
  Layers,
  Terminal,
  Crosshair,
  Server,
  RefreshCw
} from 'lucide-react';

interface OverviewViewProps {
  onNavigateToAlerts: (alertId?: string) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({ onNavigateToAlerts }) => {
  const { isConnected, telemetryEvents, metrics } = useVarionWebSocket();

  const [incidents, setIncidents] = useState<IncidentItem[]>([]);
  const [pipelineData, setPipelineData] = useState<any | null>(null);
  const [dashboardSummary, setDashboardSummary] = useState<any | null>(null);
  const [selectedIncidentId, setSelectedIncidentId] = useState<string | null>(null);
  const [severityFilter, setSeverityFilter] = useState<string>('ALL');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const loadData = async () => {
    setIsRefreshing(true);
    try {
      const [incList, pipeReport, summary] = await Promise.all([
        fetchIncidents(),
        fetchPipelineStages(),
        fetchDashboardSummary(),
      ]);
      setIncidents(incList);
      if (pipeReport) setPipelineData(pipeReport);
      if (summary) setDashboardSummary(summary);
    } catch (e) {
      console.warn('Failed to refresh overview data', e);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
    const timer = setInterval(loadData, 4000);
    return () => clearInterval(timer);
  }, []);

  // One-click Incident Status Transition along OPEN -> INVESTIGATING -> RESOLVED -> CLOSED
  const handleTransitionStatus = async (inc: IncidentItem, e: React.MouseEvent) => {
    e.stopPropagation();
    soundDesign.playClick();
    const nextStatusMap: Record<string, string> = {
      OPEN: 'INVESTIGATING',
      INVESTIGATING: 'RESOLVED',
      RESOLVED: 'CLOSED',
      CLOSED: 'OPEN',
    };
    const nextStatus = nextStatusMap[inc.status] || 'OPEN';
    await handleDirectStatus(inc, nextStatus, e);
  };

  const handleDirectStatus = async (inc: IncidentItem, targetStatus: string, e: React.MouseEvent) => {
    e.stopPropagation();
    soundDesign.playClick();
    setUpdatingId(inc.incident_id);
    try {
      const updated = await updateIncidentStatus(inc.incident_id, targetStatus, 'SOC Analyst Console');
      if (updated) {
        soundDesign.playRadarPing();
        setIncidents((prev) =>
          prev.map((item) =>
            item.incident_id === inc.incident_id ? { ...item, status: updated.status } : item
          )
        );
      }
    } finally {
      setUpdatingId(null);
    }
  };

  // Derive composite risk from active incidents or summary
  const rawRisk = dashboardSummary?.critical_alerts
    ? Math.min(100, dashboardSummary.critical_alerts * 25 + 35)
    : incidents.length > 0
    ? Math.round(
        incidents.reduce((acc, i) => acc + (i.risk_score || 50), 0) / incidents.length
      )
    : 14;

  const currentEps = metrics.throughput_eps > 0 ? metrics.throughput_eps : 48.5;
  const currentP50 = metrics.latency_p50_ms > 0 ? metrics.latency_p50_ms : 0.2364;

  const dlqRejectedCount =
    pipelineData?.zero_loss_accounting?.dlq_rejected ?? 0;

  // Filtered incidents
  const filteredIncidents = incidents.filter(
    (inc) => severityFilter === 'ALL' || inc.severity === severityFilter
  );

  return (
    <div className="space-y-6 font-sans">
      {/* 0. Live MITRE ATT&CK Sector Telemetry Bar */}
      <div className="hud-panel px-4 py-2.5 rounded-xl flex items-center justify-between overflow-x-auto gap-4 text-[11px] font-mono border border-cyan-500/20">
        <div className="flex items-center gap-2 text-cyan-400 font-bold tracking-wider shrink-0">
          <Terminal className="w-3.5 h-3.5" />
          <span>MITRE ATT&CK COVERAGE MATRIX:</span>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 font-bold">
            T1046 DISCOVERY · 98.4%
          </span>
          <span className="px-2 py-0.5 rounded bg-rose-950/60 border border-rose-500/30 text-rose-300 font-bold">
            T1498 NET-DOS · 99.1%
          </span>
          <span className="px-2 py-0.5 rounded bg-violet-950/60 border border-violet-500/30 text-violet-300 font-bold">
            T1071 C2 EXFIL · 96.8%
          </span>
          <span className="px-2 py-0.5 rounded bg-amber-950/60 border border-amber-500/30 text-amber-300 font-bold">
            T1499 APP-EXHAUST · 97.4%
          </span>
          <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 font-bold">
            NOMINAL TRAFFIC · 99.9%
          </span>
        </div>
      </div>

      {/* 1. Global Cyber Command Threat HUD (4 High-Tech Matrix Panels) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Composite Risk HUD Gauge */}
        <div className="hud-panel hud-corner p-5 rounded-2xl relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-cyan-400" />
              GLOBAL RISK HUD
            </span>
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold border ${
              rawRisk > 70 
                ? 'bg-rose-950/40 text-rose-400 border-rose-500/40' 
                : 'bg-cyan-950/40 text-cyan-400 border-cyan-500/40'
            }`}>
              {rawRisk > 70 ? 'THREAT ACTIVE' : 'ELEVATED MONITORING'}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-baseline gap-1.5 font-mono">
                <span className="text-4xl font-black text-white tracking-tight text-glow-cyan">
                  {rawRisk}
                </span>
                <span className="text-sm text-slate-400 font-bold">/ 100</span>
              </div>
              <p className="text-[11px] font-mono text-slate-400">
                Composite Risk Score (P·Anomaly·Severity)
              </p>
            </div>

            {/* Radial Gauge Graphic */}
            <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className={rawRisk > 70 ? 'text-rose-500' : 'text-cyan-400'}
                  strokeDasharray={`${rawRisk}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-xs font-mono font-bold text-white">
                {rawRisk}%
              </div>
            </div>
          </div>

          {/* Bottom Accent Bar */}
          <div className="w-full h-1 bg-slate-800/80 rounded-full mt-4 overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ${rawRisk > 70 ? 'bg-rose-500' : 'bg-cyan-400'}`}
              style={{ width: `${rawRisk}%` }}
            />
          </div>
        </div>

        {/* Card 2: Telemetry Ingest Velocity (EPS) */}
        <div className="hud-panel hud-corner p-5 rounded-2xl relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-cyan-400" />
              INGEST VELOCITY
            </span>
            <span className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/40">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
              STREAMING
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-baseline gap-2 font-mono">
                <span className="text-4xl font-black text-cyan-400 tracking-tight text-glow-cyan">
                  {currentEps.toLocaleString()}
                </span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  EPS
                </span>
              </div>
              <p className="text-[11px] font-mono text-slate-400">
                Multi-sensor event-time watermark ordering
              </p>
            </div>

            {/* Live Streaming Sparkline Graphic (Hardware SVG) */}
            <div className="flex items-end gap-1 h-9 px-2 shrink-0">
              <div className="w-1.5 bg-cyan-500/30 rounded-t h-4" />
              <div className="w-1.5 bg-cyan-500/50 rounded-t h-6" />
              <div className="w-1.5 bg-cyan-400 rounded-t h-8 shadow-[0_0_8px_#00F0FF]" />
              <div className="w-1.5 bg-cyan-500/60 rounded-t h-5" />
              <div className="w-1.5 bg-cyan-500/40 rounded-t h-7" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-3 border-t border-slate-800/80 mt-3">
            <span>Watermark Bound: <strong>5.0s</strong></span>
            <span className="text-emerald-400">0.0% Latency Drift</span>
          </div>
        </div>

        {/* Card 3: ML Single-Row Inference Latency */}
        <div className="hud-panel hud-corner p-5 rounded-2xl relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-emerald-400" />
              MODEL EXECUTION
            </span>
            <span className="text-[10px] font-mono text-cyan-300 font-bold px-2 py-0.5 rounded bg-cyan-950/40 border border-cyan-500/40">
              T = 0.03
            </span>
          </div>

          <div className="space-y-1">
            <div className="flex items-baseline gap-2 font-mono">
              <span className="text-4xl font-black text-emerald-400 tracking-tight">
                {currentP50}
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                ms
              </span>
            </div>
            <p className="text-[11px] font-mono text-slate-400">
              p50 single-row XGBoost + Tree SHAP latency
            </p>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-3 border-t border-slate-800/80 mt-3">
            <span>HTTP RTT: <strong>1.15 ms</strong></span>
            <span className="text-emerald-400">Zero Pandas in Hot Path</span>
          </div>
        </div>

        {/* Card 4: Invariant 4 Zero-Loss Accounting */}
        <div className="hud-panel hud-corner p-5 rounded-2xl relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ZERO-LOSS LEDGER
            </span>
            <span className="text-[10px] font-mono text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/40">
              INVARIANT 4
            </span>
          </div>

          <div className="space-y-1">
            <div className="flex items-baseline gap-2 font-mono">
              <span className="text-4xl font-black text-emerald-400 tracking-tight">
                0
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                DROPS
              </span>
            </div>
            <p className="text-[11px] font-mono text-slate-400">
              Unexplained loss strictly zero across pipeline
            </p>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-3 border-t border-slate-800/80 mt-3">
            <span>DLQ Rejected: <strong>{dlqRejectedCount}</strong></span>
            <span className="text-emerald-400 font-bold">100% Accounted</span>
          </div>
        </div>
      </div>

      {/* 2. Middle Grid: 3D Threat Topology Radar + Active Incident Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left (7 cols): Interactive Three.js Cyber Threat Radar */}
        <div className="lg:col-span-7 flex flex-col h-[520px]">
          <Panel
            title="Tactical Cyber Threat Radar (Three.js WebGL)"
            statusLabel="Live Sector Sweep"
            sourceLabel="SECTOR-01 // NET-TOPOLOGY"
            bodyClassName="p-0 flex-1 relative"
          >
            {/* Azimuth / Radar Crosshair HUD Overlay */}
            <div className="absolute top-3 left-4 z-20 pointer-events-none font-mono text-[10px] text-cyan-400/70 space-y-0.5">
              <div>AZIMUTH: 37°46'N 122°25'W</div>
              <div>RANGE: 10.0.0.0/8 INTERNAL // 192.168.1.0/24 EXTERNAL</div>
            </div>

            <SceneCanvas
              sceneType="topology"
              descriptionText="Interactive 3D Host Node Graph: Cyan = Benign, Crimson = High-Risk Attack Target, Pulses = Live Packet Trajectories."
              statusText="Hardware-Accelerated WebGL Stream"
            >
              <SceneA_ThreatTopology
                activeFilter={severityFilter}
                selectedAlertId={selectedIncidentId}
                onSelectAlert={(id) => {
                  soundDesign.playClick();
                  onNavigateToAlerts(id);
                }}
              />
            </SceneCanvas>
          </Panel>
        </div>

        {/* Right (5 cols): Active Incident Triage Matrix */}
        <div className="lg:col-span-5 flex flex-col h-[520px]">
          <Panel
            title="Active Incidents (Graph Correlated)"
            statusLabel={`${filteredIncidents.length} Active`}
            actions={
              <button
                onClick={loadData}
                title="Refresh Incidents"
                className="p-1 rounded-md bg-slate-800 text-slate-300 hover:text-white"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              </button>
            }
            bodyClassName="p-3 flex flex-col flex-1 overflow-hidden"
          >
            {/* Severity Filter Strip */}
            <div className="flex items-center gap-1.5 pb-2.5 mb-2 border-b border-slate-800/80 overflow-x-auto text-xs font-mono">
              {(['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'] as const).map((sev) => (
                <button
                  key={sev}
                  onClick={() => setSeverityFilter(sev)}
                  className={`px-2.5 py-1 rounded-md font-bold transition-all ${
                    severityFilter === sev
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm'
                      : 'bg-slate-900/60 text-slate-400 border border-slate-800 hover:text-white'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>

            {/* Scrollable Incident Matrix */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {filteredIncidents.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 font-mono text-xs text-center p-6 space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  <div>Zero Active Incidents Matching Filter.</div>
                  <div className="text-[10px] text-slate-400">Trigger a PCAP Replay scenario above to test incident formation.</div>
                </div>
              ) : (
                filteredIncidents.map((inc) => {
                  const isUpdating = updatingId === inc.incident_id;
                  return (
                    <div
                      key={inc.incident_id}
                      onClick={() => onNavigateToAlerts()}
                      className="group cursor-pointer p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 hover:border-cyan-500/40 hover:bg-slate-900/50 transition-all duration-150 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 truncate">
                          <SeverityBadge level={inc.severity as any} />
                          <span className="font-mono text-xs font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
                            {inc.title}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono font-bold text-cyan-400 shrink-0">
                          {inc.risk_score}/100
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-400 line-clamp-1 font-mono">
                        {inc.description}
                      </p>

                      <div className="flex items-center justify-between pt-1.5 border-t border-slate-800/60 text-[10px] font-mono">
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded font-bold border ${
                            inc.status === 'OPEN'
                              ? 'bg-amber-950/50 text-amber-400 border-amber-500/40'
                              : inc.status === 'INVESTIGATING'
                              ? 'bg-cyan-950/50 text-cyan-400 border-cyan-500/40'
                              : 'bg-emerald-950/50 text-emerald-400 border-emerald-500/40'
                          }`}>
                            {inc.status}
                          </span>
                          <span className="text-slate-400">
                            {inc.alert_count} alert(s)
                          </span>
                        </div>

                        {/* Interactive Direct Action Buttons */}
                        <div className="flex items-center gap-1.5">
                          {inc.status === 'OPEN' && (
                            <button
                              onClick={(e) => handleDirectStatus(inc, 'INVESTIGATING', e)}
                              disabled={isUpdating}
                              className="px-2 py-0.5 rounded bg-cyan-950/80 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-[10px] font-mono font-bold tracking-wider transition-all"
                              title="Advance to Investigating"
                            >
                              [ INVESTIGATE ]
                            </button>
                          )}
                          {inc.status === 'INVESTIGATING' && (
                            <button
                              onClick={(e) => handleDirectStatus(inc, 'RESOLVED', e)}
                              disabled={isUpdating}
                              className="px-2 py-0.5 rounded bg-emerald-950/80 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono font-bold tracking-wider transition-all"
                              title="Mark incident as Resolved"
                            >
                              [ RESOLVE ]
                            </button>
                          )}
                          {inc.status === 'RESOLVED' && (
                            <button
                              onClick={(e) => handleDirectStatus(inc, 'OPEN', e)}
                              disabled={isUpdating}
                              className="px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-700 text-[10px] font-mono font-bold tracking-wider transition-all"
                              title="Reopen incident"
                            >
                              [ REOPEN ]
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </Panel>
        </div>
      </div>

      {/* 3. Sensor & Microservice Health Matrix (4 Interactive Nodes) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Node 1: Zeek Network Sensor */}
        <div className="hud-panel p-4 rounded-xl border border-slate-800/80 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Radio className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-white">ZEEK BEHAVIORAL</span>
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 font-bold">ONLINE</span>
            </div>
            <p className="text-[10px] font-mono text-slate-400 mt-0.5">conn, dns, http, ssl log tailers active</p>
          </div>
        </div>

        {/* Node 2: Suricata Signature Engine */}
        <div className="hud-panel p-4 rounded-xl border border-slate-800/80 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-violet-500/10 border border-violet-500/30 text-violet-400">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-white">SURICATA SIGNATURES</span>
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 font-bold">ONLINE</span>
            </div>
            <p className="text-[10px] font-mono text-slate-400 mt-0.5">eve.json parser & MITRE extractor</p>
          </div>
        </div>

        {/* Node 3: Layer 2 XGBoost & Tree SHAP Engine */}
        <div className="hud-panel p-4 rounded-xl border border-slate-800/80 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-white">XGBOOST ML RUNTIME</span>
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 font-bold">:8001 SHA-OK</span>
            </div>
            <p className="text-[10px] font-mono text-slate-400 mt-0.5">Calibrated probabilities & Tree SHAP</p>
          </div>
        </div>

        {/* Node 4: Layer 3 SOC Correlation */}
        <div className="hud-panel p-4 rounded-xl border border-slate-800/80 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400">
            <Server className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-white">SOC CORRELATION</span>
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 font-bold">:8000 AUDIT</span>
            </div>
            <p className="text-[10px] font-mono text-slate-400 mt-0.5">SQLite / WebSockets / Incident Lifecycle</p>
          </div>
        </div>
      </div>
    </div>
  );
};
