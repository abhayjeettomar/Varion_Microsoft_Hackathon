import React, { useState, useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface LoaderProps {
  onComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const { isReducedMotion } = useReducedMotion();
  const [stage, setStage] = useState<number>(0);

  const statusTexts = [
    'INITIALIZING VISUALIZATION ENGINE',
    'LOADING SYNTHETIC DEMO DATA',
    'READY'
  ];

  useEffect(() => {
    // Check return visits via sessionStorage guarded with try/catch
    try {
      if (sessionStorage.getItem('varion_console_loaded') === 'true' || isReducedMotion) {
        onComplete();
        return;
      }
    } catch {
      // Continue normal sequence if storage throws
    }

    const t1 = setTimeout(() => setStage(1), 600);
    const t2 = setTimeout(() => setStage(2), 1200);
    const t3 = setTimeout(() => {
      try {
        sessionStorage.setItem('varion_console_loaded', 'true');
      } catch {
        // ignore
      }
      onComplete();
    }, 1800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isReducedMotion, onComplete]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem('varion_console_loaded', 'true');
    } catch {
      // ignore
    }
    onComplete();
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-[#05080D] flex flex-col items-center justify-center font-mono select-none"
      role="status"
      aria-live="polite"
    >
      {/* Small Self-Drawing Topology Schematic */}
      <div className="relative w-36 h-36 flex items-center justify-center mb-6">
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
          {/* Establishing links */}
          <line
            x1="50" y1="20" x2="25" y2="70"
            stroke="#0EA5E9" strokeWidth="1.5"
            strokeDasharray="60"
            strokeDashoffset={stage >= 1 ? '0' : '60'}
            className="transition-all duration-700 ease-out"
          />
          <line
            x1="50" y1="20" x2="75" y2="70"
            stroke="#0EA5E9" strokeWidth="1.5"
            strokeDasharray="60"
            strokeDashoffset={stage >= 1 ? '0' : '60'}
            className="transition-all duration-700 ease-out"
          />
          <line
            x1="25" y1="70" x2="75" y2="70"
            stroke="#1E293B" strokeWidth="1.5"
            strokeDasharray="50"
            strokeDashoffset={stage >= 1 ? '0' : '50'}
            className="transition-all duration-700 ease-out"
          />

          {/* Node 1 */}
          <circle
            cx="50" cy="20" r="5"
            fill="#0EA5E9"
            className="transition-transform duration-300 transform scale-100"
          />
          {/* Node 2 */}
          <circle
            cx="25" cy="70" r="4.5"
            fill="#10B981"
            className={`transition-opacity duration-500 ${stage >= 1 ? 'opacity-100' : 'opacity-0'}`}
          />
          {/* Node 3 */}
          <circle
            cx="75" cy="70" r="4.5"
            fill="#EF4444"
            className={`transition-opacity duration-500 ${stage >= 1 ? 'opacity-100' : 'opacity-0'}`}
          />
        </svg>
      </div>

      <div className="text-center space-y-2">
        <div className="text-xs tracking-widest text-white font-bold">
          VARION
        </div>
        <div className="text-[11px] text-sky-400 tracking-wider">
          {statusTexts[stage]}
        </div>
      </div>

      <button
        onClick={handleSkip}
        className="mt-8 px-3 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-400 hover:text-white transition-colors"
      >
        Skip
      </button>
    </div>
  );
};
