import React from 'react';
import { SeverityLevel } from '../../content/projectFacts';

interface Scene2DFallbackProps {
  sceneType: 'topology' | 'traffic' | 'drift' | 'pipeline';
  activeFilter?: SeverityLevel | 'ALL';
  selectedAlertId?: string | null;
  onSelectNode?: (alertId: string) => void;
}

export const Scene2DFallback: React.FC<Scene2DFallbackProps> = ({
  sceneType,
  activeFilter = 'ALL',
  selectedAlertId,
  onSelectNode
}) => {
  if (sceneType === 'topology') {
    return (
      <div className="w-full h-full p-4 flex flex-col justify-between font-mono text-xs">
        <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2">
          <span>2D Network Vector Topology Fallback</span>
          <span className="text-sky-400">Low-Power / Reduced-Motion Mode</span>
        </div>

        {/* SVG Network Schematic */}
        <div className="relative flex-1 flex items-center justify-center my-4">
          <svg className="w-full h-48 max-w-lg" viewBox="0 0 500 200" fill="none">
            {/* Connection Edges */}
            <line x1="80" y1="100" x2="220" y2="50" stroke="#1E293B" strokeWidth="2" />
            <line x1="80" y1="100" x2="220" y2="150" stroke="#1E293B" strokeWidth="2" />
            <line x1="220" y1="50" x2="380" y2="40" stroke="#1E293B" strokeWidth="2" />
            <line x1="220" y1="50" x2="380" y2="100" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="4 2" />
            <line x1="220" y1="150" x2="380" y2="160" stroke="#F97316" strokeWidth="2" />

            {/* Nodes */}
            {/* Gateway */}
            <circle cx="80" cy="100" r="14" fill="#0EA5E9" fillOpacity="0.2" stroke="#0EA5E9" strokeWidth="2" />
            <text x="80" y="130" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">GW-01</text>

            {/* Internal Web */}
            <circle cx="220" cy="50" r="12" fill="#10B981" fillOpacity="0.2" stroke="#10B981" strokeWidth="2" />
            <text x="220" y="75" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">WEB-ALPHA</text>

            {/* Internal App */}
            <circle cx="220" cy="150" r="12" fill="#10B981" fillOpacity="0.2" stroke="#10B981" strokeWidth="2" />
            <text x="220" y="175" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">APP-BETA</text>

            {/* Attack Node - U2R Flagged */}
            <g 
              className="cursor-pointer" 
              onClick={() => onSelectNode && onSelectNode('SAMPLE-ALERT-0x1A')}
            >
              <circle cx="380" cy="100" r="15" fill="#EF4444" fillOpacity="0.3" stroke="#EF4444" strokeWidth="2.5" />
              <circle cx="380" cy="100" r="22" fill="none" stroke="#EF4444" strokeWidth="1" strokeDasharray="3 3" />
              <text x="380" y="130" textAnchor="middle" fill="#EF4444" fontSize="10" fontWeight="bold" fontFamily="monospace">AUTH-NODE-04</text>
            </g>

            {/* Botnet Node */}
            <circle cx="380" cy="160" r="12" fill="#F97316" fillOpacity="0.2" stroke="#F97316" strokeWidth="2" />
            <text x="380" y="185" textAnchor="middle" fill="#F97316" fontSize="10" fontFamily="monospace">EGRESS-08</text>

            {/* Normal Node */}
            <circle cx="380" cy="40" r="10" fill="#10B981" fillOpacity="0.2" stroke="#10B981" strokeWidth="2" />
            <text x="380" y="62" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">MESH-06</text>
          </svg>
        </div>

        <div className="flex items-center justify-between text-[10px] text-slate-500 pt-2 border-t border-slate-800/80">
          <span>Click flagged node (AUTH-NODE-04) to inspect alert detail</span>
          <span>Status: 2D Schematic Synchronized</span>
        </div>
      </div>
    );
  }

  if (sceneType === 'traffic') {
    return (
      <div className="w-full h-full p-4 flex flex-col justify-between font-mono text-xs">
        <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2">
          <span>2D Flow Distribution (<span className="text-amber-400">&lt;1% True Attack Proportion</span>)</span>
          <span>Sample: 1,000 illustrative flows</span>
        </div>

        <div className="my-6 grid grid-cols-12 gap-1 p-3 bg-slate-950 rounded border border-slate-800">
          {Array.from({ length: 96 }).map((_, i) => (
            <div
              key={i}
              className={`h-3 rounded-xs ${
                i === 42 || i === 87 
                  ? 'bg-red-500 shadow-sm animate-pulse' 
                  : 'bg-slate-700/60'
              }`}
              title={i === 42 || i === 87 ? 'Rare Intrusive Attack Flow (<1%)' : 'Normal Benign Operational Flow (~99%)'}
            />
          ))}
        </div>

        <div className="flex justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-700 inline-block" />
            Normal Flows (~99%)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" />
            Target Zero-Day / Rare Class (&lt;1%)
          </span>
        </div>
      </div>
    );
  }

  if (sceneType === 'drift') {
    return (
      <div className="w-full h-full p-4 flex flex-col justify-between font-mono text-xs">
        <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2">
          <span>2D Statistical Feature Drift (KS-Test Divergence)</span>
          <span className="text-amber-400">Trigger Threshold Tripped</span>
        </div>

        <div className="my-6 space-y-3">
          <div>
            <div className="flex justify-between text-[11px] text-slate-300 mb-1">
              <span>Baseline Feature Distribution (Reference)</span>
              <span className="text-emerald-400">p = 0.82 (Nominal)</span>
            </div>
            <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
              <div className="w-[45%] h-full bg-sky-500/80 rounded-full" />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] text-slate-300 mb-1">
              <span>Current Production Flow Telemetry</span>
              <span className="text-amber-400">p = 0.018 (Drift Tripped)</span>
            </div>
            <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
              <div className="w-[82%] h-full bg-amber-500/80 rounded-full" />
            </div>
          </div>
        </div>

        <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-800">
          Automated model retraining trigger event dispatched. Periodic verification cycle active.
        </div>
      </div>
    );
  }

  // Pipeline
  return (
    <div className="w-full h-full p-4 flex flex-col justify-between font-mono text-xs">
      <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2">
        <span>2D Pipeline Progression Overview</span>
        <span>Stage 1 to 5 + Advisory Decision</span>
      </div>

      <div className="my-4 space-y-2">
        {[
          { stage: '1. Input Data', status: 'DONE', detail: 'CICIDS / PCAP stream' },
          { stage: '2. Preprocessing', status: 'DONE', detail: 'SMOTE & feature scaling' },
          { stage: '3. AI Model', status: 'DONE', detail: 'Baseline Random Forest' },
          { stage: '4. Monitoring', status: 'PLANNED', detail: 'KS drift detector' },
          { stage: '5. Output', status: 'DONE', detail: 'Azure Sentinel SOC alert' },
          { stage: '6. SOC Analyst Decision', status: 'ENDPOINT', detail: 'Advisory human triage (no auto-block)' },
        ].map((item, idx) => (
          <div key={idx} className="flex items-center justify-between p-2 rounded bg-slate-900 border border-slate-800 text-[11px]">
            <div>
              <span className="text-white font-semibold">{item.stage}</span>
              <span className="text-slate-500 mx-2">·</span>
              <span className="text-slate-400">{item.detail}</span>
            </div>
            <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
              item.status === 'DONE' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
              item.status === 'ENDPOINT' ? 'bg-sky-950 text-sky-400 border border-sky-800' :
              'bg-slate-800 text-slate-400 border border-slate-700'
            }`}>
              {item.status}
            </span>
          </div>
        ))}
      </div>

      <div className="text-[10px] text-slate-500 pt-2 border-t border-slate-800">
        Advisory architecture endpoint: SOC analyst decision.
      </div>
    </div>
  );
};
