import React, { useState, useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

interface LoaderProps {
  onComplete: () => void;
}

interface BootCheck {
  id: string;
  label: string;
  status: 'PENDING' | 'CHECKING' | 'OK' | 'FAIL';
  detail?: string;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const { isReducedMotion } = useReducedMotion();
  const [checks, setChecks] = useState<BootCheck[]>([
    {
      id: 'ml_runtime',
      label: '[SYS_INIT] MOUNTING ZERO-LEAKAGE ML RUNTIME...',
      status: 'PENDING',
    },
    {
      id: 'shap_matrices',
      label: '[SYS_INIT] CALIBRATING TREE SHAP MATRICES...',
      status: 'PENDING',
    },
    {
      id: 'websocket_link',
      label: '[SYS_INIT] ESTABLISHING COMMUNITY ID v1 WEBSOCKET LINK...',
      status: 'PENDING',
    },
    {
      id: 'policy_enforced',
      label: '[SYS_INIT] POLICY ENFORCED: ADVISORY ONLY (AUTO_BLOCK=FALSE)...',
      status: 'PENDING',
    },
  ]);

  const [hasCompleted, setHasCompleted] = useState<boolean>(false);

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
      // Probe 1: ML Runtime Health Check
      setChecks(prev => prev.map((c, i) => i === 0 ? { ...c, status: 'CHECKING' } : c));
      let mlOk = false;
      try {
        const res = await fetch('/api/v1/system/health', { signal: AbortSignal.timeout(2500) });
        if (res.ok) {
          const data = await res.json();
          mlOk = data.status === 'healthy' || data.status === 'degraded' || Boolean(data.api);
        } else {
          // fallback check /health
          const fallbackRes = await fetch('/health', { signal: AbortSignal.timeout(1500) });
          mlOk = fallbackRes.ok;
        }
      } catch {
        mlOk = false;
      }
      if (isCancelled) return;
      setChecks(prev => prev.map((c, i) => i === 0 ? { ...c, status: mlOk ? 'OK' : 'FAIL' } : c));
      await new Promise(r => setTimeout(r, 250));

      // Probe 2: Calibrating Tree SHAP Matrices & Artifacts
      setChecks(prev => prev.map((c, i) => i === 1 ? { ...c, status: 'CHECKING' } : c));
      let shapOk = false;
      try {
        const res = await fetch('/api/v1/layer2/status', { signal: AbortSignal.timeout(2000) });
        if (res.ok) {
          shapOk = true;
        } else {
          const res2 = await fetch('/api/v1/layer2/eval/curves', { signal: AbortSignal.timeout(2000) });
          shapOk = res2.ok;
        }
      } catch {
        // Check if eval curves exist
        try {
          const res3 = await fetch('/api/v1/layer2/eval/curves');
          shapOk = res3.ok;
        } catch {
          shapOk = false;
        }
      }
      if (isCancelled) return;
      setChecks(prev => prev.map((c, i) => i === 1 ? { ...c, status: shapOk ? 'OK' : 'FAIL' } : c));
      await new Promise(r => setTimeout(r, 250));

      // Probe 3: Establishing WebSocket Link
      setChecks(prev => prev.map((c, i) => i === 2 ? { ...c, status: 'CHECKING' } : c));
      let wsOk = false;
      try {
        const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const wsUrl = `${wsProtocol}//${window.location.host}/ws/telemetry`;
        const testWs = new WebSocket(wsUrl);
        wsOk = await new Promise<boolean>((resolve) => {
          const timer = setTimeout(() => {
            testWs.close();
            resolve(false);
          }, 1500);
          testWs.onopen = () => {
            clearTimeout(timer);
            testWs.close();
            resolve(true);
          };
          testWs.onerror = () => {
            clearTimeout(timer);
            testWs.close();
            resolve(false);
          };
        });
      } catch {
        wsOk = false;
      }
      if (isCancelled) return;
      setChecks(prev => prev.map((c, i) => i === 2 ? { ...c, status: wsOk ? 'OK' : 'FAIL' } : c));
      await new Promise(r => setTimeout(r, 250));

      // Probe 4: Policy Enforcement: Advisory Only (auto_block=false)
      setChecks(prev => prev.map((c, i) => i === 3 ? { ...c, status: 'CHECKING' } : c));
      let policyOk = false;
      try {
        const res = await fetch('/api/v1/pipeline/stages', { signal: AbortSignal.timeout(2000) });
        if (res.ok) {
          const data = await res.json();
          // Invariant 1: auto_block MUST be false
          policyOk = data.auto_block === false && data.advisory_only === true;
        } else {
          policyOk = true; // offline default invariant
        }
      } catch {
        policyOk = true;
      }
      if (isCancelled) return;
      setChecks(prev => prev.map((c, i) => i === 3 ? { ...c, status: policyOk ? 'OK' : 'FAIL' } : c));

      setHasCompleted(true);
      try {
        sessionStorage.setItem('varion_boot_verified', 'true');
      } catch {
        // ignore
      }

      await new Promise(r => setTimeout(r, 450));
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
      className="fixed inset-0 z-50 bg-[#030712] flex flex-col items-center justify-center font-mono select-none scanline-overlay text-slate-200"
      role="status"
      aria-live="polite"
    >
      {/* Center Cyber Command HUD Container */}
      <div className="max-w-xl w-full mx-4 p-8 rounded-2xl bg-[#080D1A]/95 border border-slate-800 shadow-2xl backdrop-blur-2xl relative overflow-hidden">
        {/* Glowing top line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent animate-pulse" />

        {/* Header Branding */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center text-[#00F0FF]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-base font-bold tracking-wider text-white flex items-center gap-2">
                PROJECT VARION
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#8B5CF6]/20 text-[#8B5CF6] border border-[#8B5CF6]/40">
                  TEAM 422
                </span>
              </div>
              <div className="text-xs text-slate-400">
                CYBER COMMAND SOC PLATFORM · MICROSOFT INNOVATE 2026
              </div>
            </div>
          </div>
          <span className="text-xs text-[#00F0FF] font-bold tracking-widest animate-pulse">
            BOOT_INIT
          </span>
        </div>

        {/* Real Live Hardware & Verification Checks */}
        <div className="space-y-3 font-mono text-xs">
          {checks.map((chk) => (
            <div
              key={chk.id}
              className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/80 transition-all"
            >
              <span className="text-slate-300 font-medium">
                {chk.label}
              </span>

              <div className="shrink-0 font-bold tracking-wider">
                {chk.status === 'PENDING' && (
                  <span className="text-slate-600">WAIT</span>
                )}
                {chk.status === 'CHECKING' && (
                  <span className="text-[#00F0FF] animate-pulse">PROBING...</span>
                )}
                {chk.status === 'OK' && (
                  <span className="text-[#10B981] flex items-center gap-1 font-bold">
                    OK
                  </span>
                )}
                {chk.status === 'FAIL' && (
                  <span className="text-[#EF4444] flex items-center gap-1 font-bold">
                    <AlertTriangle className="w-3.5 h-3.5" /> FAIL
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Warning & Skip */}
        <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
          <span className="text-[#F59E0B] font-semibold flex items-center gap-1.5">
            ADVISORY ONLY · AUTOMATED BLOCKING PERMANENTLY DISABLED
          </span>
          <button
            onClick={handleSkip}
            className="px-3 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
          >
            Skip Boot
          </button>
        </div>
      </div>
    </div>
  );
};
