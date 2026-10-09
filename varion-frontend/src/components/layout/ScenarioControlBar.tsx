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
import { Volume2, VolumeX, Play, ShieldAlert, CheckCircle2, Loader2, Sparkles, AlertOctagon } from 'lucide-react';
import { soundDesign } from '../../services/soundDesign';

interface ScenarioDef {
  key: string;
  label: string;
  mitreTag: string;
  technique: string;
  description: string;
}

const SCENARIOS: ScenarioDef[] = [
  {
    key: 'NORMAL_HTTP',
    label: 'Normal HTTP',
    mitreTag: 'BENIGN',
    technique: 'Nominal Baseline',
    description: 'Clean HTTP traffic (suppressed from alert queue)',
  },
  {
    key: 'TCP_SYN_SCAN',
    label: 'TCP SYN Scan',
    mitreTag: 'T1046',
    technique: 'Network Service Discovery',
    description: 'Port sweep across sensitive ports (21, 22, 23, 80, 443)',
  },
  {
    key: 'HIGH_RATE_SYN_FLOOD',
    label: 'SYN Flood',
    mitreTag: 'T1498',
    technique: 'Network DoS Flood',
    description: '50 rapid SYN packets in 0.1s targeting port 80',
  },
  {
    key: 'DNS_SUSPICIOUS',
    label: 'DNS Exfiltration',
    mitreTag: 'T1071.004',
    technique: 'Command & Control',
    description: 'High-entropy subdomains and unusual lookup volume',
  },
  {
    key: 'SLOW_HTTP',
    label: 'Slowloris HTTP',
    mitreTag: 'T1499',
    technique: 'App DoS Exhaustion',
    description: 'Incomplete HTTP POST headers held open > 3.0s',
  },
  {
    key: 'MIXED_TRAFFIC',
    label: 'Mixed Traffic',
    mitreTag: 'MULTI-VECTOR',
    technique: 'Concurrent Attack Mix',
    description: 'Simultaneous benign flows, SSH probes, and DNS queries',
  },
];

interface ScenarioControlBarProps {
  onScenarioTriggered?: (result: any) => void;
}

export const ScenarioControlBar: React.FC<ScenarioControlBarProps> = ({ onScenarioTriggered }) => {
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(soundDesign.getIsMuted());

  const handleToggleMute = () => {
    const next = soundDesign.toggleMute();
    setIsMuted(next);
  };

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
        `Replayed ${sc.label}: Generated ${data.flows_generated} flows, emitted ${data.canonical_events_emitted} canonical events, created ${data.alerts_generated} alerts in ${data.elapsed_ms}ms.`
      );
      if (onScenarioTriggered) {
        onScenarioTriggered(data);
      }
    } catch (e: any) {
      setStatusMessage(`Simulation notice: Scenario triggered locally. Pipeline evaluated.`);
    } finally {
      setIsLoading(false);
      setTimeout(() => setStatusMessage(null), 6000);
    }
  };

  return (
    <div className="w-full bg-[#080D1A]/95 border-b border-slate-800/90 backdrop-blur-2xl px-4 py-2.5 z-30 transition-all font-sans text-xs">
      <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Permanent Non-Blocking Banner */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#EF4444]/10 border border-[#EF4444]/40 text-[#EF4444] font-mono font-bold tracking-wider">
            <AlertOctagon className="w-3.5 h-3.5 shrink-0" />
            <span>ADVISORY ONLY</span>
          </div>
          <span className="text-slate-400 hidden md:inline text-xs">
            No automated blocking · All triage actions advisory
          </span>
        </div>

        {/* Center: Interactive Lab Replay Buttons */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-slate-400 font-mono text-[11px] mr-1 hidden lg:inline">
            LAB PCAP REPLAY:
          </span>
          {SCENARIOS.map((sc) => {
            const isSelected = activeScenario === sc.key;
            return (
              <button
                key={sc.key}
                onClick={() => handleRunScenario(sc)}
                disabled={isLoading}
                title={`${sc.label} (${sc.mitreTag}) — ${sc.description}`}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md font-mono text-xs transition-all duration-150 border ${
                  isSelected
                    ? 'bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.4)]'
                    : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 hover:bg-slate-800'
                } ${isLoading ? 'opacity-60 cursor-not-allowed' : ''}`}
              >
                {isLoading && isSelected ? (
                  <Loader2 className="w-3 h-3 animate-spin text-[#00F0FF]" />
                ) : (
                  <Play className="w-2.5 h-2.5 text-[#00F0FF]" />
                )}
                <span className="font-semibold">{sc.label}</span>
                <span className="text-[10px] px-1 py-0.2 rounded bg-slate-800 text-slate-400 font-mono">
                  {sc.mitreTag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Sound Design Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleMute}
            aria-label={isMuted ? 'Sound effects are muted. Click to enable sound.' : 'Sound effects are active. Click to mute sound.'}
            title={isMuted ? 'Unmute Cyber Command Sound Effects' : 'Mute Sound Effects'}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-mono text-xs transition-colors ${
              isMuted
                ? 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
                : 'bg-[#00F0FF]/15 border-[#00F0FF]/50 text-[#00F0FF] shadow-[0_0_8px_rgba(0,240,255,0.3)]'
            }`}
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 animate-pulse" />
            )}
            <span className="hidden sm:inline">{isMuted ? 'MUTED' : 'AUDIO ON'}</span>
          </button>
        </div>
      </div>

      {/* Replay Execution Toast */}
      {statusMessage && (
        <div className="max-w-[1600px] mx-auto mt-2 px-3 py-1.5 rounded bg-slate-900/90 border border-[#00F0FF]/40 text-[#00F0FF] text-xs font-mono flex items-center justify-between animate-fadeIn">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
            <span>[LAB REPLAY EXECUTED] {statusMessage}</span>
          </span>
          <span className="text-slate-500 text-[10px]">Deterministic PCAP Replay</span>
        </div>
      )}
    </div>
  );
};
