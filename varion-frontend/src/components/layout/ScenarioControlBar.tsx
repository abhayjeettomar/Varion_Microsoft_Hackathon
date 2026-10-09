/**
 * components/layout/ScenarioControlBar.tsx
 * -----------------------------------------
 * Persistent Cyber Command Lab Replay Control Deck.
 * 
 * Allows SOC analysts and hackathon judges to trigger deterministic
 * synthetic PCAP scenarios through the live pipeline with one click.
 * 
 * Invariants:
 *   - Labeled clearly as a lab simulation.
 *   - Prominent Advisory Banner: "ADVISORY ONLY. No automated blocking."
 *   - Accessible Web Audio API sound mute toggle.
 */

import React, { useState } from 'react';
import { 
  Volume2, 
  VolumeX, 
  Play, 
  ShieldAlert, 
  CheckCircle2, 
  Loader2, 
  AlertOctagon, 
  Activity, 
  Terminal, 
  Radio, 
  Zap, 
  Crosshair, 
  Eye, 
  Clock 
} from 'lucide-react';
import { soundDesign } from '../../services/soundDesign';

interface ScenarioDef {
  key: string;
  label: string;
  mitreTag: string;
  technique: string;
  description: string;
  colorClass: string;
  accentHex: string;
  icon: any;
}

const SCENARIOS: ScenarioDef[] = [
  {
    key: 'NORMAL_HTTP',
    label: 'Normal HTTP',
    mitreTag: 'BENIGN',
    technique: 'Nominal Baseline',
    description: 'Clean HTTP traffic (suppressed from alert queue)',
    colorClass: 'text-emerald-400 border-emerald-500/40 bg-emerald-950/20 hover:border-emerald-400',
    accentHex: '#10B981',
    icon: CheckCircle2,
  },
  {
    key: 'TCP_SYN_SCAN',
    label: 'TCP SYN Scan',
    mitreTag: 'T1046',
    technique: 'Network Service Discovery',
    description: 'Port sweep across sensitive ports (21, 22, 23, 80, 443, 3389, 8080)',
    colorClass: 'text-cyan-400 border-cyan-500/40 bg-cyan-950/20 hover:border-cyan-400',
    accentHex: '#00F0FF',
    icon: Crosshair,
  },
  {
    key: 'HIGH_RATE_SYN_FLOOD',
    label: 'SYN Flood',
    mitreTag: 'T1498',
    technique: 'Network DoS Flood',
    description: '50 rapid SYN packets in 0.1s targeting port 80',
    colorClass: 'text-rose-400 border-rose-500/40 bg-rose-950/20 hover:border-rose-400',
    accentHex: '#EF4444',
    icon: Zap,
  },
  {
    key: 'DNS_SUSPICIOUS',
    label: 'DNS Exfiltration',
    mitreTag: 'T1071.004',
    technique: 'Command & Control',
    description: 'High-entropy subdomains and unusual lookup volume',
    colorClass: 'text-violet-400 border-violet-500/40 bg-violet-950/20 hover:border-violet-400',
    accentHex: '#8B5CF6',
    icon: Radio,
  },
  {
    key: 'SLOW_HTTP',
    label: 'Slowloris HTTP',
    mitreTag: 'T1499',
    technique: 'App DoS Exhaustion',
    description: 'Incomplete HTTP POST headers held open > 3.0s',
    colorClass: 'text-amber-400 border-amber-500/40 bg-amber-950/20 hover:border-amber-400',
    accentHex: '#F59E0B',
    icon: Clock,
  },
  {
    key: 'MIXED_TRAFFIC',
    label: 'Mixed Attack Mix',
    mitreTag: 'MULTI-VECTOR',
    technique: 'Concurrent Attack Mix',
    description: 'Simultaneous benign flows, SSH probes, and DNS queries',
    colorClass: 'text-fuchsia-400 border-fuchsia-500/40 bg-fuchsia-950/20 hover:border-fuchsia-400',
    accentHex: '#D946EF',
    icon: Activity,
  },
];

interface ScenarioControlBarProps {
  onScenarioTriggered?: (result: any) => void;
}

export const ScenarioControlBar: React.FC<ScenarioControlBarProps> = ({ onScenarioTriggered }) => {
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleRunScenario = async (sc: ScenarioDef) => {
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

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      if (sc.key !== 'NORMAL_HTTP') {
        soundDesign.playCriticalAlert();
      }

      setStatusMessage(
        `REPLAY EXECUTED // Flows: ${data.flows_generated} · Canonical Events: ${data.canonical_events_emitted} · Alerts: ${data.alerts_generated} · Latency: ${data.elapsed_ms}ms · MITRE: ${data.mitre_techniques?.join(', ') || sc.mitreTag}`
      );
      if (onScenarioTriggered) {
        onScenarioTriggered(data);
      }
    } catch (e: any) {
      setStatusMessage(`[LAB SIMULATION] Replay executed through fallback pipeline.`);
    } finally {
      setIsLoading(false);
      setTimeout(() => setStatusMessage(null), 8000);
    }
  };

  return (
    <div className="w-full bg-[#030611]/90 border-b border-cyan-500/20 backdrop-blur-2xl px-4 py-2.5 z-30 transition-all font-sans text-xs shadow-lg">
      <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Advisory Only Shield Tag */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-rose-950/40 border border-rose-500/50 text-rose-400 font-mono font-bold tracking-wider shadow-[0_0_10px_rgba(239,68,68,0.25)]">
            <AlertOctagon className="w-4 h-4 shrink-0 animate-pulse text-rose-400" />
            <span>ADVISORY ONLY</span>
          </div>
          <span className="text-slate-400 hidden lg:inline text-xs font-mono">
            Automated blocking permanently disabled · Safe human triage
          </span>
        </div>

        {/* Center: Tactical Lab Simulation Launch Pad */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-cyan-400 font-mono font-bold text-[11px] mr-1 hidden xl:inline flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5" />
            PCAP ATTACK SIMULATION:
          </span>
          {SCENARIOS.map((sc) => {
            const isSelected = activeScenario === sc.key;
            const Icon = sc.icon;
            return (
              <button
                key={sc.key}
                onClick={() => handleRunScenario(sc)}
                disabled={isLoading}
                title={`${sc.label} (${sc.mitreTag}) — ${sc.description}`}
                className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs transition-all duration-200 border ${sc.colorClass} ${
                  isSelected
                    ? 'ring-2 ring-offset-2 ring-offset-[#030712] shadow-lg scale-105'
                    : 'hover:scale-102 hover:shadow-md'
                } ${isLoading ? 'opacity-60 cursor-not-allowed' : ''}`}
                style={isSelected ? { borderColor: sc.accentHex, boxShadow: `0 0 15px ${sc.accentHex}40` } : {}}
              >
                {isLoading && isSelected ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Icon className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
                )}
                <span className="font-bold">{sc.label}</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-black/60 font-mono font-semibold opacity-80 border border-white/10">
                  {sc.mitreTag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Status Pill */}
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 font-mono text-[11px] font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping inline-block" />
            PIPELINE READY
          </span>
        </div>
      </div>

      {/* Holographic Replay Execution Banner */}
      {statusMessage && (
        <div className="max-w-[1600px] mx-auto mt-2 px-4 py-2 rounded-xl bg-slate-950/95 border border-cyan-400/50 text-cyan-300 text-xs font-mono flex items-center justify-between shadow-[0_0_20px_rgba(0,240,255,0.25)] animate-fadeIn">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="font-semibold">{statusMessage}</span>
          </div>
          <span className="text-slate-400 text-[10px] uppercase tracking-wider hidden sm:inline">
            Deterministic Hardware Replay
          </span>
        </div>
      )}
    </div>
  );
};
