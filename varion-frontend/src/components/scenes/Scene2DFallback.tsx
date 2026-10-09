import React, { useState } from 'react';
import { SeverityLevel } from '../../content/projectFacts';
import { Shield, ShieldAlert, CheckCircle2, Server, Globe, Database, Radio, ArrowRight, X } from 'lucide-react';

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
  alertId?: string;
  cx: number;
  cy: number;
}

const TOPOLOGY_HOSTS: HostNode[] = [
  { id: 'gw-01', name: 'GATEWAY-01', ip: '192.168.1.1', zone: 'Perimeter', status: 'nominal', riskScore: 12, openPorts: [443, 80], cx: 80, cy: 130 },
  { id: 'web-01', name: 'WEB-CLUSTER-A', ip: '10.0.0.10', zone: 'DMZ', status: 'nominal', riskScore: 18, openPorts: [80, 443], cx: 210, cy: 75 },
  { id: 'web-02', name: 'WEB-CLUSTER-B', ip: '10.0.0.11', zone: 'DMZ', status: 'nominal', riskScore: 22, openPorts: [80, 443], cx: 210, cy: 185 },
  { id: 'app-01', name: 'APP-AUTH-CORE', ip: '10.0.0.40', zone: 'Internal', status: 'alert', riskScore: 88, openPorts: [8080, 22], alertId: 'ALERT-DOS-DDOS-01', cx: 360, cy: 130 },
  { id: 'db-01', name: 'DB-VAULT-PRIMARY', ip: '10.0.0.80', zone: 'Data Vault', status: 'investigating', riskScore: 64, openPorts: [5432], alertId: '49dbdc53-06ca-4dcd-96d9-1e11128da743', cx: 490, cy: 80 },
  { id: 'proxy-01', name: 'EGRESS-PROXY', ip: '10.0.0.99', zone: 'Internal', status: 'nominal', riskScore: 14, openPorts: [3128], cx: 490, cy: 185 },
];

export const Scene2DFallback: React.FC<Scene2DFallbackProps> = ({
  sceneType,
  onSelectNode
}) => {
  const [selectedHost, setSelectedHost] = useState<HostNode | null>(TOPOLOGY_HOSTS[3]); // default selected is attack target

  if (sceneType === 'topology') {
    return (
      <div className="w-full h-full p-4 flex flex-col justify-between font-sans relative select-none">
        {/* Top Header bar with zone legend */}
        <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 border-b border-slate-800/80 pb-2.5 gap-2">
          <div className="flex items-center gap-2 font-medium text-slate-200">
            <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>Interactive Network Host Topology</span>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-mono">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400" /> Nominal
            </span>
            <span className="flex items-center gap-1.5 text-rose-400">
              <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" /> Threat Active
            </span>
            <span className="flex items-center gap-1.5 text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400" /> Investigating
            </span>
          </div>
        </div>

        {/* SVG Network Canvas */}
        <div className="relative flex-1 flex items-center justify-center my-2 min-h-[260px]">
          <svg className="w-full h-full max-h-[300px]" viewBox="0 0 580 260" fill="none">
            {/* Zone Boundary Regions */}
            <rect x="20" y="20" width="120" height="220" rx="12" fill="rgba(15, 23, 42, 0.4)" stroke="rgba(51, 65, 85, 0.4)" strokeDasharray="3 3" />
            <text x="30" y="42" fill="#64748B" fontSize="10" fontWeight="bold">PERIMETER</text>

            <rect x="155" y="20" width="110" height="220" rx="12" fill="rgba(15, 23, 42, 0.4)" stroke="rgba(51, 65, 85, 0.4)" strokeDasharray="3 3" />
            <text x="165" y="42" fill="#64748B" fontSize="10" fontWeight="bold">DMZ ZONE</text>

            <rect x="280" y="20" width="145" height="220" rx="12" fill="rgba(15, 23, 42, 0.4)" stroke="rgba(51, 65, 85, 0.4)" strokeDasharray="3 3" />
            <text x="290" y="42" fill="#64748B" fontSize="10" fontWeight="bold">INTERNAL CORE</text>

            <rect x="440" y="20" width="120" height="220" rx="12" fill="rgba(15, 23, 42, 0.4)" stroke="rgba(51, 65, 85, 0.4)" strokeDasharray="3 3" />
            <text x="450" y="42" fill="#64748B" fontSize="10" fontWeight="bold">DATA VAULT</text>

            {/* Connection Vectors */}
            {/* GW to Web */}
            <line x1="80" y1="130" x2="210" y2="75" stroke="#334155" strokeWidth="1.5" />
            <line x1="80" y1="130" x2="210" y2="185" stroke="#334155" strokeWidth="1.5" />
            {/* Web to App */}
            <line x1="210" y1="75" x2="360" y2="130" stroke="#334155" strokeWidth="1.5" />
            <line x1="210" y1="185" x2="360" y2="130" stroke="#EF4444" strokeWidth="2" strokeDasharray="4 2" />
            {/* App to DB & Proxy */}
            <line x1="360" y1="130" x2="490" y2="80" stroke="#00F0FF" strokeWidth="2" strokeDasharray="4 2" />
            <line x1="360" y1="130" x2="490" y2="185" stroke="#334155" strokeWidth="1.5" />

            {/* Animated Flow Packet Trajectories */}
            <circle cx="285" cy="157" r="3" fill="#EF4444">
              <animate attributeName="cx" from="210" to="360" dur="1.5s" repeatCount="indefinite" />
              <animate attributeName="cy" from="185" to="130" dur="1.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="425" cy="105" r="3" fill="#00F0FF">
              <animate attributeName="cx" from="360" to="490" dur="2s" repeatCount="indefinite" />
              <animate attributeName="cy" from="130" to="80" dur="2s" repeatCount="indefinite" />
            </circle>

            {/* Render Host Nodes */}
            {TOPOLOGY_HOSTS.map((node) => {
              const isSelected = selectedHost?.id === node.id;
              const isAlert = node.status === 'alert';
              const isInvestigating = node.status === 'investigating';

              const strokeColor = isAlert ? '#EF4444' : isInvestigating ? '#00F0FF' : '#10B981';
              const fillColor = isAlert ? 'rgba(239, 68, 68, 0.2)' : isInvestigating ? 'rgba(0, 240, 255, 0.2)' : 'rgba(16, 185, 129, 0.15)';

              return (
                <g
                  key={node.id}
                  className="cursor-pointer transition-transform hover:scale-110"
                  onClick={() => {
                    setSelectedHost(node);
                    if (node.alertId && onSelectNode) onSelectNode(node.alertId);
                  }}
                >
                  {/* Selection Ring */}
                  {isSelected && (
                    <circle cx={node.cx} cy={node.cy} r="24" fill="none" stroke="#00F0FF" strokeWidth="1.5" strokeDasharray="3 3" />
                  )}

                  {/* Node Outer Halo */}
                  <circle cx={node.cx} cy={node.cy} r="18" fill={fillColor} stroke={strokeColor} strokeWidth={isAlert ? '2.5' : '1.5'} />

                  {/* Pulse Effect for Threat Nodes */}
                  {isAlert && (
                    <circle cx={node.cx} cy={node.cy} r="22" fill="none" stroke="#EF4444" strokeWidth="1" opacity="0.6">
                      <animate attributeName="r" from="18" to="26" dur="1.2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" from="0.8" to="0" dur="1.2s" repeatCount="indefinite" />
                    </circle>
                  )}

                  {/* Inner Core */}
                  <circle cx={node.cx} cy={node.cy} r="6" fill={strokeColor} />

                  {/* Labels */}
                  <text x={node.cx} y={node.cy + 30} textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">
                    {node.name}
                  </text>
                  <text x={node.cx} y={node.cy + 42} textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
                    {node.ip}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Node Telemetry Card */}
        {selectedHost && (
          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${selectedHost.status === 'alert' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-slate-800 text-slate-300'}`}>
                <Server className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white">{selectedHost.name}</span>
                  <span className="font-mono text-slate-400 text-[11px]">{selectedHost.ip}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    selectedHost.status === 'alert' ? 'bg-rose-950/60 text-rose-400 border border-rose-500/30' : 'bg-slate-800 text-slate-300'
                  }`}>
                    Risk: {selectedHost.riskScore}/100
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5 font-mono">
                  Zone: {selectedHost.zone} · Open Ports: {selectedHost.openPorts.join(', ')}
                </div>
              </div>
            </div>

            {selectedHost.alertId && (
              <button
                onClick={() => onSelectNode && onSelectNode(selectedHost.alertId!)}
                className="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-semibold flex items-center gap-1.5 transition-all"
              >
                <span>Inspect Correlated Alert</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  // Fallback for traffic, drift, pipeline
  return (
    <div className="w-full h-full p-4 flex flex-col justify-between font-sans text-xs">
      <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
        <span>2D Pipeline Flow Diagram</span>
        <span className="text-cyan-400">Stream Synchronized</span>
      </div>
      <div className="my-4 space-y-2">
        {[
          { stage: '1. Ingestion', status: 'Active', detail: 'Event-time watermarking · 0 loss' },
          { stage: '2. Normalization', status: 'Active', detail: '57 behavioral features · 0 identity fields' },
          { stage: '3. ML Inference', status: 'Active', detail: 'XGBoost calibrated probabilities + Tree SHAP' },
          { stage: '4. SOC Incident Engine', status: 'Active', detail: 'Graph correlation & advisory alerting' }
        ].map((s, idx) => (
          <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
            <span className="font-semibold text-white">{s.stage}</span>
            <span className="text-slate-400 text-xs">{s.detail}</span>
            <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 font-bold">
              {s.status}
            </span>
          </div>
        ))}
      </div>
      <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-800">
        Advisory Only Invariant enforced across all pipeline stages.
      </div>
    </div>
  );
};
