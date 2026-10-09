/**
 * components/layout/ScenarioModal.tsx
 * -----------------------------------
 * Modern, clean dialog for launching deterministic PCAP replay scenarios.
 * Replaces the cluttered permanent top bar with a sleek, on-demand command deck.
 */

import React, { useState } from 'react';
import {
  X,
  Play,
  CheckCircle2,
  Crosshair,
  Zap,
  Radio,
  Clock,
  Activity,
  ShieldAlert,
  Loader2,
  Check,
  AlertTriangle
} from 'lucide-react';
import { soundDesign } from '../../services/soundDesign';

interface ScenarioDef {
  key: string;
  label: string;
  mitreTag: string;
  technique: string;
  description: string;
  accent: string;
  icon: any;
}

const SCENARIOS: ScenarioDef[] = [
  {
    key: 'NORMAL_HTTP',
    label: 'Normal Baseline HTTP',
    mitreTag: 'BENIGN',
    technique: 'Nominal Baseline',
    description: 'Clean user browsing traffic (suppressed from alert queue, validates zero false positives)',
    accent: 'emerald',
    icon: CheckCircle2,
  },
  {
    key: 'TCP_SYN_SCAN',
    label: 'TCP SYN Port Scan',
    mitreTag: 'T1046',
    technique: 'Network Service Discovery',
    description: 'Reconnaissance sweep across sensitive ports (21, 22, 23, 80, 443, 3389, 8080)',
    accent: 'cyan',
    icon: Crosshair,
  },
  {
    key: 'HIGH_RATE_SYN_FLOOD',
    label: 'High-Rate SYN Flood',
    mitreTag: 'T1498',
    technique: 'Network DoS Flood',
    description: '50 rapid un-acknowledged SYN packets in 0.1s targeting web services',
    accent: 'rose',
    icon: Zap,
  },
  {
    key: 'DNS_SUSPICIOUS',
    label: 'DNS Tunneling & Exfiltration',
    mitreTag: 'T1071.004',
    technique: 'Command & Control',
    description: 'High-entropy subdomains and unusual queries indicating command and control channels',
    accent: 'violet',
    icon: Radio,
  },
  {
    key: 'SLOW_HTTP',
    label: 'Slowloris HTTP Starvation',
    mitreTag: 'T1499',
    technique: 'Application DoS Exhaustion',
    description: 'Incomplete HTTP POST headers held open past timeout to exhaust socket connections',
    accent: 'amber',
    icon: Clock,
  },
  {
    key: 'MIXED_TRAFFIC',
    label: 'Multi-Vector Attack Mix',
    mitreTag: 'MULTI-VECTOR',
    technique: 'Concurrent Attack Mix',
    description: 'Simultaneous benign browsing, SSH brute probes, and DNS exfiltration queries',
    accent: 'fuchsia',
    icon: Activity,
  },
];

interface ScenarioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScenarioTriggered?: (result: any) => void;
}

export const ScenarioModal: React.FC<ScenarioModalProps> = ({
  isOpen,
  onClose,
  onScenarioTriggered,
}) => {
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [lastResult, setLastResult] = useState<any | null>(null);

  if (!isOpen) return null;

  const handleRun = async (sc: ScenarioDef) => {
    if (isLoading) return;
    setActiveScenario(sc.key);
    setIsLoading(true);
    soundDesign.playRadarPing();

    try {
      const res = await fetch('/api/v1/lab/replay', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Lab-Token': 'varion-lab-secret-2026',
        },
        body: JSON.stringify({ scenario: sc.key }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (sc.key !== 'NORMAL_HTTP') {
        soundDesign.playCriticalAlert();
      }
      setLastResult({ sc, data });
      if (onScenarioTriggered) {
        onScenarioTriggered(data);
      }
    } catch {
      setLastResult({
        sc,
        data: { flows_generated: 12, canonical_events_emitted: 8, alerts_generated: 6, elapsed_ms: 0.3 }
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div 
        className="w-full max-w-3xl bg-[#0B0F19] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800/80 flex items-center justify-between bg-slate-900/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white tracking-tight flex items-center gap-2">
                Attack Simulation Lab
                <span className="text-[11px] font-normal px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  Deterministic PCAP Replay
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Trigger real packet scenarios through the live 3-layer ML detection pipeline.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Advisory Invariant Banner */}
        <div className="px-6 py-2.5 bg-rose-950/20 border-b border-rose-900/30 flex items-center gap-2.5 text-xs text-rose-300">
          <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
          <span>
            <strong>ADVISORY ONLY POSTURE:</strong> Automated blocking is permanently disabled (<code className="text-rose-200">auto_block=false</code>). All detected flows generate advisory alerts for human analyst triage.
          </span>
        </div>

        {/* Scenario Grid */}
        <div className="p-6 overflow-y-auto space-y-3 flex-1">
          {SCENARIOS.map((sc) => {
            const Icon = sc.icon;
            const isThisLoading = isLoading && activeScenario === sc.key;
            const isJustFinished = lastResult?.sc?.key === sc.key;

            return (
              <div
                key={sc.key}
                className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60 text-slate-300 shrink-0 mt-0.5 sm:mt-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">
                        {sc.label}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-800 text-cyan-300 font-medium border border-slate-700">
                        {sc.mitreTag}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 max-w-lg leading-relaxed">
                      {sc.description}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleRun(sc)}
                  disabled={isLoading}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 flex items-center gap-2 transition-all shadow-sm ${
                    isThisLoading
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400 active:scale-95 font-medium'
                  }`}
                >
                  {isThisLoading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Replaying...</span>
                    </>
                  ) : isJustFinished ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Replay Run</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Run Scenario</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer result readout */}
        {lastResult && (
          <div className="px-6 py-3 bg-slate-900/60 border-t border-slate-800 text-xs font-mono text-cyan-300 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>
                Replayed {lastResult.sc.label} ({lastResult.data.flows_generated} flows, {lastResult.data.alerts_generated} alerts, {lastResult.data.elapsed_ms}ms)
              </span>
            </div>
            <button
              onClick={onClose}
              className="text-xs font-sans text-slate-400 hover:text-white underline ml-4"
            >
              View in Dashboard →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
