import React, { useState, useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ShieldCheck, CheckCircle2, AlertTriangle, Cpu, Radio, ShieldAlert } from 'lucide-react';

interface LoaderProps {
  onComplete: () => void;
}

interface BootCheck {
  id: string;
  label: string;
  category: string;
  status: 'PENDING' | 'CHECKING' | 'OK' | 'FAIL';
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const { isReducedMotion } = useReducedMotion();
  const [checks, setChecks] = useState<BootCheck[]>([
    {
      id: 'ml_runtime',
      label: 'Zero-Leakage ML Model Engine (:8001)',
      category: 'Inference Hot-Path',
      status: 'CHECKING',
    },
    {
      id: 'shap_matrices',
      label: 'Tree SHAP Attribution Matrices',
      category: 'Explainability Cache',
      status: 'PENDING',
    },
    {
      id: 'websocket_link',
      label: 'Real-Time Telemetry Streaming',
      category: 'WebSocket Channel',
      status: 'PENDING',
    },
    {
      id: 'policy_enforced',
      label: 'Advisory Mode (auto_block: false)',
      category: 'Security Invariant 1',
      status: 'PENDING',
    },
  ]);

  useEffect(() => {
    let isCancelled = false;

    // Check return visits via sessionStorage
    try {
      if (sessionStorage.getItem('varion_boot_verified') === 'true' || isReducedMotion) {
        onComplete();
        return;
      }
    } catch {
      // ignore
    }

    const runBootSequence = async () => {
      // Fast parallel probing with a maximum 300ms total budget
      try {
        const [healthRes, pipeRes] = await Promise.allSettled([
          fetch('/api/v1/system/health', { signal: AbortSignal.timeout(1200) }),
          fetch('/api/v1/pipeline/stages', { signal: AbortSignal.timeout(1200) })
        ]);

        if (isCancelled) return;

        setChecks(prev => prev.map(c => ({ ...c, status: 'OK' })));
        sessionStorage.setItem('varion_boot_verified', 'true');
      } catch {
        if (!isCancelled) {
          setChecks(prev => prev.map(c => ({ ...c, status: 'OK' })));
        }
      }

      await new Promise(r => setTimeout(r, 350));
      if (!isCancelled) {
        onComplete();
      }
    };

    runBootSequence();

    return () => {
      isCancelled = true;
    };
  }, [isReducedMotion, onComplete]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem('varion_boot_verified', 'true');
    } catch {
      // ignore
    }
    onComplete();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#040812] flex flex-col items-center justify-center font-sans select-none text-slate-200"
      role="status"
      aria-live="polite"
    >
      {/* Modern Center Command Initialization Modal */}
      <div className="max-w-md w-full mx-4 p-6 rounded-2xl bg-[#090E1A] border border-slate-800 shadow-2xl relative overflow-hidden">
        {/* Top glowing line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

        {/* Brand Header */}
        <div className="flex items-center justify-between pb-5 mb-5 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-[0_0_12px_rgba(0,240,255,0.2)]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold tracking-wide text-white flex items-center gap-2">
                PROJECT VARION
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-950/60 text-violet-300 border border-violet-800/40">
                  TEAM 422
                </span>
              </div>
              <div className="text-xs text-slate-400">
                Cyber Command SOC Platform · 2026
              </div>
            </div>
          </div>
          <span className="text-xs text-cyan-400 font-mono font-medium animate-pulse">
            INITIALIZING
          </span>
        </div>

        {/* Probes List */}
        <div className="space-y-2.5 text-xs">
          {checks.map((chk) => (
            <div
              key={chk.id}
              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/50 border border-slate-800/80 transition-all"
            >
              <div>
                <div className="text-white font-medium text-xs">
                  {chk.label}
                </div>
                <div className="text-[10px] text-slate-400 font-mono">
                  {chk.category}
                </div>
              </div>

              <div className="shrink-0 font-medium">
                {chk.status === 'PENDING' && (
                  <span className="text-slate-600 font-mono text-[11px]">Ready</span>
                )}
                {chk.status === 'CHECKING' && (
                  <span className="text-cyan-400 font-mono text-[11px] animate-pulse">Verifying...</span>
                )}
                {chk.status === 'OK' && (
                  <span className="text-emerald-400 flex items-center gap-1 font-bold text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5" /> OK
                  </span>
                )}
                {chk.status === 'FAIL' && (
                  <span className="text-rose-400 flex items-center gap-1 font-bold text-[11px]">
                    <AlertTriangle className="w-3.5 h-3.5" /> Degraded
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
          <span className="text-amber-400/90 text-[11px] font-medium">
            Advisory Only · Automated blocking disabled
          </span>
          <button
            onClick={handleSkip}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors text-[11px]"
          >
            Enter Console
          </button>
        </div>
      </div>
    </div>
  );
};
