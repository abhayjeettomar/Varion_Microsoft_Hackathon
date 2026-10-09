import React, { useState } from 'react';
import { SeverityLevel } from '../../content/projectFacts';
import { 
  ShieldAlert, 
  CheckCircle2, 
  Server, 
  Globe, 
  Database, 
  Radio, 
  ArrowRight, 
  Cpu, 
  Lock,
  Layers,
  Activity,
  Flame,
  ShieldCheck,
  Terminal,
  Zap
} from 'lucide-react';

interface Scene2DFallbackProps {
  sceneType: 'topology' | 'traffic' | 'drift' | 'pipeline';
  activeFilter?: SeverityLevel | 'ALL' | string;
  selectedAlertId?: string | null;
  onSelectNode?: (alertId: string) => void;
}

interface HostNode {
  id: string;
  name: string;
  ip: string;
  zone: 'Perimeter' | 'DMZ' | 'Internal' | 'Data Vault';
  status: 'nominal' | 'alert' | 'investigating';
  riskScore: number;
  openPorts: number[];
  throughputMbps: number;
  threatDetails?: string;
  alertId?: string;
  cx: number;
  cy: number;
  icon: 'gateway' | 'web' | 'auth' | 'database' | 'sensor';
}

const TOPOLOGY_HOSTS: HostNode[] = [
  { 
    id: 'gw-01', 
    name: 'EDGE-GATEWAY-01', 
    ip: '192.168.1.1', 
    zone: 'Perimeter', 
    status: 'nominal', 
    riskScore: 12, 
    openPorts: [443, 80], 
    throughputMbps: 342.8,
    cx: 95, 
    cy: 170, 
    icon: 'gateway' 
  },
  { 
    id: 'web-01', 
    name: 'WEB-INGRESS-ALPHA', 
    ip: '10.0.1.10', 
    zone: 'DMZ', 
    status: 'nominal', 
    riskScore: 18, 
    openPorts: [80, 443], 
    throughputMbps: 185.4,
    cx: 250, 
    cy: 95, 
    icon: 'web' 
  },
  { 
    id: 'web-02', 
    name: 'WEB-INGRESS-BETA', 
    ip: '10.0.1.11', 
    zone: 'DMZ', 
    status: 'nominal', 
    riskScore: 24, 
    openPorts: [80, 443], 
    throughputMbps: 157.1,
    cx: 250, 
    cy: 245, 
    icon: 'web' 
  },
  { 
    id: 'app-01', 
    name: 'CORE-AUTH-BROKER', 
    ip: '10.0.2.40', 
    zone: 'Internal', 
    status: 'alert', 
    riskScore: 88, 
    openPorts: [8080, 22], 
    throughputMbps: 489.2,
    threatDetails: 'T1498: High-Rate SYN Flood (520 pkts/s)',
    alertId: 'ALERT-DOS-DDOS-01', 
    cx: 440, 
    cy: 170, 
    icon: 'auth' 
  },
  { 
    id: 'db-01', 
    name: 'DATABASE-PRIMARY', 
    ip: '10.0.3.80', 
    zone: 'Data Vault', 
    status: 'investigating', 
    riskScore: 64, 
    openPorts: [5432], 
    throughputMbps: 92.6,
    threatDetails: 'Anomalous Query Entropy Spike',
    alertId: '49dbdc53-06ca-4dcd-96d9-1e11128da743', 
    cx: 630, 
    cy: 100, 
    icon: 'database' 
  },
  { 
    id: 'proxy-01', 
    name: 'SOC-ZEEK-SENSOR', 
    ip: '10.0.2.99', 
    zone: 'Internal', 
    status: 'nominal', 
    riskScore: 14, 
    openPorts: [3128], 
    throughputMbps: 54.3,
    cx: 630, 
    cy: 245, 
    icon: 'sensor' 
  },
];

export const Scene2DFallback: React.FC<Scene2DFallbackProps> = ({
  sceneType,
  onSelectNode
}) => {
  const [selectedHost, setSelectedHost] = useState<HostNode | null>(TOPOLOGY_HOSTS[3]); // default selected target
  const [hoveredHostId, setHoveredHostId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'topology' | 'threats' | 'bandwidth'>('topology');

  if (sceneType === 'topology') {
    return (
      <div className="w-full h-full p-4 flex flex-col justify-between font-sans select-none relative">
        {/* Top Header: Title & View Mode Selector */}
        <div className="flex flex-wrap items-center justify-between pb-3 border-b border-slate-800/80 gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-semibold text-white tracking-wide">
              Cyber Threat Topology & Traffic Radar
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950/40 text-cyan-300 border border-cyan-800/40">
              6 Monitored Nodes
            </span>
          </div>

          {/* Interactive Mode Pills */}
          <div className="flex items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 text-[11px] font-medium">
            <button
              onClick={() => setViewMode('topology')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                viewMode === 'topology'
                  ? 'bg-slate-800 text-white font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Host Topology
            </button>
            <button
              onClick={() => setViewMode('threats')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                viewMode === 'threats'
                  ? 'bg-rose-950/60 text-rose-300 border border-rose-800/40 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Attack Vectors
            </button>
            <button
              onClick={() => setViewMode('bandwidth')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                viewMode === 'bandwidth'
                  ? 'bg-cyan-950/60 text-cyan-300 border border-cyan-800/40 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Live Throughput
            </button>
          </div>
        </div>

        {/* Central SVG Network Graph Canvas */}
        <div className="relative flex-1 flex items-center justify-center my-2 min-h-[280px]">
          <svg 
            className="w-full h-full max-h-[320px]" 
            viewBox="0 0 740 340" 
            fill="none"
            style={{ shapeRendering: 'geometricPrecision' }}
          >
            <defs>
              {/* Radial Glow Filters */}
              <radialGradient id="alertGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#EF4444" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="cyanGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#00F0FF" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="nominalGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
              </radialGradient>

              {/* Linear Gradients for Fiber Splines */}
              <linearGradient id="fiberGlow1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.1" />
                <stop offset="50%" stopColor="#00F0FF" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="attackGlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#EF4444" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#EF4444" stopOpacity="0.8" />
              </linearGradient>
            </defs>

            {/* Zone Compartment Boxes */}
            {/* Zone 1: PERIMETER */}
            <rect x="20" y="25" width="150" height="290" rx="16" fill="rgba(15, 23, 42, 0.45)" stroke="rgba(51, 65, 85, 0.45)" strokeDasharray="4 4" />
            <text x="36" y="52" fill="#64748B" fontSize="10" fontWeight="bold" letterSpacing="0.05em">PERIMETER EDGE</text>
            <text x="36" y="66" fill="#475569" fontSize="8" fontFamily="monospace">DDoS Mitigation · FW</text>

            {/* Zone 2: DMZ */}
            <rect x="190" y="25" width="135" height="290" rx="16" fill="rgba(15, 23, 42, 0.45)" stroke="rgba(51, 65, 85, 0.45)" strokeDasharray="4 4" />
            <text x="206" y="52" fill="#64748B" fontSize="10" fontWeight="bold" letterSpacing="0.05em">DMZ CLUSTERS</text>
            <text x="206" y="66" fill="#475569" fontSize="8" fontFamily="monospace">Reverse Proxy · Ingress</text>

            {/* Zone 3: INTERNAL CORE */}
            <rect x="345" y="25" width="195" height="290" rx="16" fill="rgba(15, 23, 42, 0.45)" stroke="rgba(51, 65, 85, 0.45)" strokeDasharray="4 4" />
            <text x="361" y="52" fill="#64748B" fontSize="10" fontWeight="bold" letterSpacing="0.05em">INTERNAL SERVICES</text>
            <text x="361" y="66" fill="#475569" fontSize="8" fontFamily="monospace">Zero-Trust Microservices</text>

            {/* Zone 4: DATA VAULT */}
            <rect x="560" y="25" width="160" height="290" rx="16" fill="rgba(15, 23, 42, 0.45)" stroke="rgba(51, 65, 85, 0.45)" strokeDasharray="4 4" />
            <text x="576" y="52" fill="#64748B" fontSize="10" fontWeight="bold" letterSpacing="0.05em">DATA VAULT</text>
            <text x="576" y="66" fill="#475569" fontSize="8" fontFamily="monospace">Encrypted DB & Sensors</text>

            {/* Curved Fiber-Optic Circuit Lines */}
            {/* Edge to Web-01 */}
            <path d="M 95 170 C 170 170, 170 95, 250 95" stroke="rgba(0, 240, 255, 0.2)" strokeWidth="2" fill="none" />
            <path d="M 95 170 C 170 170, 170 95, 250 95" stroke="#00F0FF" strokeWidth="2.5" strokeDasharray="8 32" className="animate-flow-pulse" fill="none" opacity="0.8" />

            {/* Edge to Web-02 */}
            <path d="M 95 170 C 170 170, 170 245, 250 245" stroke="rgba(0, 240, 255, 0.2)" strokeWidth="2" fill="none" />
            <path d="M 95 170 C 170 170, 170 245, 250 245" stroke="#00F0FF" strokeWidth="2.5" strokeDasharray="8 32" className="animate-flow-pulse" fill="none" opacity="0.8" />

            {/* Web-01 to Core Auth */}
            <path d="M 250 95 C 345 95, 345 170, 440 170" stroke="rgba(0, 240, 255, 0.2)" strokeWidth="2" fill="none" />
            <path d="M 250 95 C 345 95, 345 170, 440 170" stroke="#00F0FF" strokeWidth="2.5" strokeDasharray="8 32" className="animate-flow-pulse" fill="none" opacity="0.8" />

            {/* Web-02 to Core Auth (ATTACK VECTOR) */}
            <path d="M 250 245 C 345 245, 345 170, 440 170" stroke="rgba(239, 68, 68, 0.35)" strokeWidth="3" fill="none" />
            <path d="M 250 245 C 345 245, 345 170, 440 170" stroke="#EF4444" strokeWidth="3" strokeDasharray="10 24" className="animate-attack-pulse" fill="none" opacity="0.95" />

            {/* Core Auth to DB Vault */}
            <path d="M 440 170 C 535 170, 535 100, 630 100" stroke="rgba(0, 240, 255, 0.25)" strokeWidth="2" fill="none" />
            <path d="M 440 170 C 535 170, 535 100, 630 100" stroke="#00F0FF" strokeWidth="2.5" strokeDasharray="8 32" className="animate-flow-pulse" fill="none" opacity="0.8" />

            {/* Core Auth to SOC Sensor */}
            <path d="M 440 170 C 535 170, 535 245, 630 245" stroke="rgba(0, 240, 255, 0.2)" strokeWidth="2" fill="none" />
            <path d="M 440 170 C 535 170, 535 245, 630 245" stroke="#00F0FF" strokeWidth="2.5" strokeDasharray="8 32" className="animate-flow-pulse" fill="none" opacity="0.8" />

            {/* Attack Label on Vector */}
            {viewMode === 'threats' && (
              <g transform="translate(325, 218)">
                <rect x="-60" y="-12" width="120" height="24" rx="6" fill="#1C0F17" stroke="#EF4444" strokeWidth="1" />
                <text x="0" y="4" textAnchor="middle" fill="#EF4444" fontSize="9" fontWeight="bold" fontFamily="monospace">
                  T1498: SYN FLOOD
                </text>
              </g>
            )}

            {/* Render Host Nodes */}
            {TOPOLOGY_HOSTS.map((node) => {
              const isSelected = selectedHost?.id === node.id;
              const isHovered = hoveredHostId === node.id;
              const isAlert = node.status === 'alert';
              const isInvestigating = node.status === 'investigating';

              const ringColor = isAlert ? '#EF4444' : isInvestigating ? '#00F0FF' : '#10B981';
              const fillGrad = isAlert ? 'url(#alertGlow)' : isInvestigating ? 'url(#cyanGlow)' : 'url(#nominalGlow)';

              return (
                <g
                  key={node.id}
                  className="cursor-pointer"
                  onClick={() => {
                    setSelectedHost(node);
                    if (node.alertId && onSelectNode) onSelectNode(node.alertId);
                  }}
                  onMouseEnter={() => setHoveredHostId(node.id)}
                  onMouseLeave={() => setHoveredHostId(null)}
                >
                  {/* Ambient Glow Fill */}
                  <circle cx={node.cx} cy={node.cy} r={isHovered || isSelected ? 36 : 28} fill={fillGrad} />

                  {/* Selection Reticle Ring */}
                  {isSelected && (
                    <circle 
                      cx={node.cx} 
                      cy={node.cy} 
                      r="28" 
                      fill="none" 
                      stroke="#00F0FF" 
                      strokeWidth="1.5" 
                      strokeDasharray="4 4" 
                    />
                  )}

                  {/* Pulsing Alert Ring for Threat Hosts */}
                  {isAlert && (
                    <circle 
                      cx={node.cx} 
                      cy={node.cy} 
                      r="26" 
                      fill="none" 
                      stroke="#EF4444" 
                      strokeWidth="1.5" 
                      opacity="0.8" 
                    />
                  )}

                  {/* Node Outer Shield Ring */}
                  <circle 
                    cx={node.cx} 
                    cy={node.cy} 
                    r="19" 
                    fill="#0A1020" 
                    stroke={ringColor} 
                    strokeWidth={isHovered || isSelected ? '2.5' : '1.5'} 
                  />

                  {/* Center Node Core Glyph */}
                  <circle 
                    cx={node.cx} 
                    cy={node.cy} 
                    r="7" 
                    fill={ringColor} 
                  />

                  {/* Node Labels */}
                  <text 
                    x={node.cx} 
                    y={node.cy + 34} 
                    textAnchor="middle" 
                    fill="#FFFFFF" 
                    fontSize="9.5" 
                    fontWeight="bold"
                    letterSpacing="0.02em"
                  >
                    {node.name}
                  </text>
                  <text 
                    x={node.cx} 
                    y={node.cy + 46} 
                    textAnchor="middle" 
                    fill="#94A3B8" 
                    fontSize="8.5" 
                    fontFamily="monospace"
                  >
                    {node.ip}
                  </text>

                  {/* Bandwidth mode badge */}
                  {viewMode === 'bandwidth' && (
                    <text 
                      x={node.cx} 
                      y={node.cy - 24} 
                      textAnchor="middle" 
                      fill="#00F0FF" 
                      fontSize="8.5" 
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {node.throughputMbps} Mbps
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Host Dossier Inspector Card (Rich, Modern, Interactive) */}
        {selectedHost && (
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs transition-all shadow-sm">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${
                selectedHost.status === 'alert' 
                  ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30 shadow-[0_0_12px_rgba(239,68,68,0.2)]' 
                  : selectedHost.status === 'investigating'
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                  : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
              }`}>
                {selectedHost.icon === 'database' ? (
                  <Database className="w-4 h-4" />
                ) : selectedHost.icon === 'auth' ? (
                  <ShieldAlert className="w-4 h-4" />
                ) : selectedHost.icon === 'gateway' ? (
                  <Lock className="w-4 h-4" />
                ) : (
                  <Server className="w-4 h-4" />
                )}
              </div>

              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-bold text-white text-sm">{selectedHost.name}</span>
                  <span className="font-mono text-slate-400 text-xs">{selectedHost.ip}</span>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                    selectedHost.status === 'alert' 
                      ? 'bg-rose-950/60 text-rose-300 border border-rose-800/40' 
                      : selectedHost.status === 'investigating'
                      ? 'bg-cyan-950/60 text-cyan-300 border border-cyan-800/40'
                      : 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/40'
                  }`}>
                    Risk: {selectedHost.riskScore}/100
                  </span>
                  <span className="text-[11px] text-cyan-300 font-mono hidden sm:inline">
                    {selectedHost.throughputMbps} Mbps
                  </span>
                </div>

                <div className="text-[11px] text-slate-400 mt-1 flex flex-wrap items-center gap-2">
                  <span>Zone: <strong className="text-slate-300">{selectedHost.zone}</strong></span>
                  <span>·</span>
                  <span>Ports: <strong className="font-mono text-slate-300">{selectedHost.openPorts.join(', ')}</strong></span>
                  {selectedHost.threatDetails && (
                    <>
                      <span>·</span>
                      <span className="text-rose-400 font-medium">{selectedHost.threatDetails}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              {selectedHost.alertId && (
                <button
                  onClick={() => onSelectNode && onSelectNode(selectedHost.alertId!)}
                  className="px-3.5 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
                >
                  <span>Inspect Incident in Triage</span>
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Fallback for pipeline/traffic
  return (
    <div className="w-full h-full p-4 flex flex-col justify-between font-sans text-xs">
      <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
        <span className="font-semibold text-white">Project VARION Pipeline Flow</span>
        <span className="text-cyan-400 font-mono">120 FPS Synchronized</span>
      </div>
      <div className="my-4 space-y-2.5">
        {[
          { stage: 'Stage 1 · Event Ingestion', detail: 'Event-time watermarking & 0 packet loss ledger', status: 'Optimal' },
          { stage: 'Stage 2 · Feature Engineering', detail: '40 behavioral features · 0 identity fields', status: 'Optimal' },
          { stage: 'Stage 3 · XGBoost ML Engine', detail: 'Calibrated probabilities + Tree SHAP Hot-Path', status: 'Optimal' },
          { stage: 'Stage 4 · SOC Advisory Engine', detail: 'Incident correlation · auto_block: False', status: 'Optimal' }
        ].map((item, idx) => (
          <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <div>
              <div className="font-bold text-white">{item.stage}</div>
              <div className="text-[11px] text-slate-400">{item.detail}</div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950/60 text-emerald-400 border border-emerald-500/30">
              {item.status}
            </span>
          </div>
        ))}
      </div>
      <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-800">
        Non-Negotiable Invariant 1 Enforced: Advisory Only (auto_block = false).
      </div>
    </div>
  );
};
