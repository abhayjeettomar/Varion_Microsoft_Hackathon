import React, { useState } from 'react';
import { Panel } from '../components/common/Panel';
import { SceneCanvas } from '../components/scenes/SceneCanvas';
import { SceneC_DriftSpace } from '../components/scenes/SceneC_DriftSpace';
import { Activity, RotateCcw, AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react';

export const DriftView: React.FC = () => {
  const [scrubProgress, setScrubProgress] = useState<number>(0.75); // 0 to 1
  const [isRetrained, setIsRetrained] = useState<boolean>(false);
  const [isSimulatingCycle, setIsSimulatingCycle] = useState<boolean>(false);

  // Divergence threshold is tripped when scrubProgress > 0.6
  const isThresholdTripped = scrubProgress > 0.6;

  const handleSimulateCycle = () => {
    setIsSimulatingCycle(true);
    setTimeout(() => {
      setIsRetrained(true);
      setIsSimulatingCycle(false);
    }, 1200);
  };

  const handleReset = () => {
    setScrubProgress(0.2);
    setIsRetrained(false);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Top Banner: Periodic Monitoring Notice */}
      <div className="px-6 py-4 rounded-xl bg-white dark:bg-[#0c121e] border border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4 shadow-sm transition-colors">
        <div className="flex items-center gap-3.5">
          <Activity className="w-5 h-5 text-sky-500 dark:text-sky-400 shrink-0" />
          <div>
            <div className="font-bold text-slate-900 dark:text-white text-base">
              Periodic Feature Drift Monitoring (KS-Test / PSI)
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 font-sans mt-0.5 leading-relaxed">
              Monitors statistical divergence between reference training distributions and incoming production flow features.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-mono text-xs font-bold transition-colors">
            INTERVAL: 12H PERIODIC
          </span>
        </div>
      </div>

      {/* Grid: 3D Drift Feature Space (Scene C) + Controls Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8 cols): 3D Drift Scene */}
        <div className="lg:col-span-8 flex flex-col h-[510px]">
          <Panel
            title="Statistical Feature Space Divergence (Scene C)"
            statusLabel={isThresholdTripped ? 'KS Threshold Tripped' : 'Within Statistical Bounds'}
            bodyClassName="p-0 flex-1"
          >
            <SceneCanvas
              sceneType="drift"
              descriptionText="Reference baseline cloud vs current flow feature cloud with real-time laser divergence scanner. When divergence crosses threshold, retraining trigger fires."
              statusText="KS Divergence Evaluated"
            >
              <SceneC_DriftSpace scrubProgress={scrubProgress} isRetrained={isRetrained} />
            </SceneCanvas>
          </Panel>
        </div>

        {/* Right Column (4 cols): Scrubber & Retraining Controls */}
        <div className="lg:col-span-4 flex flex-col space-y-4">
          <Panel
            title="Drift Controls & Trigger Event"
            statusLabel="Simulation Scrubber"
            bodyClassName="p-6 space-y-6"
          >
            {/* Manual Scrubber */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm font-sans">
                <span className="text-slate-700 dark:text-slate-300 font-medium">Telemetry Drift Progression:</span>
                <span className="text-sky-600 dark:text-sky-300 font-mono font-bold text-base">{Math.round(scrubProgress * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={scrubProgress}
                onChange={(e) => {
                  setScrubProgress(parseFloat(e.target.value));
                  if (parseFloat(e.target.value) < 0.6) setIsRetrained(false);
                }}
                className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
              <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
                <span>0% (Aligned)</span>
                <span>Threshold (60%)</span>
                <span>100% (High Drift)</span>
              </div>
            </div>

            {/* Threshold Status Card */}
            <div className={`p-5 rounded-xl border transition-colors ${
              isThresholdTripped
                ? 'bg-amber-50 dark:bg-amber-950/25 border-amber-300 dark:border-amber-500/50 text-amber-900 dark:text-amber-200'
                : 'bg-slate-50 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}>
              <div className="flex items-center gap-2.5 font-bold mb-2 text-sm font-sans">
                {isThresholdTripped ? (
                  <AlertTriangle className="w-5 h-5 text-amber-500 dark:text-amber-400 shrink-0" />
                ) : (
                  <CheckCircle className="w-5 h-5 text-emerald-500 dark:text-emerald-400 shrink-0" />
                )}
                <span>{isThresholdTripped ? 'Drift Threshold Exceeded' : 'Distribution In-Bounds'}</span>
              </div>
              <p className="text-sm font-sans text-slate-600 dark:text-slate-300 leading-relaxed">
                {isThresholdTripped
                  ? 'Kolmogorov-Smirnov feature divergence exceeded warning bounds. Retraining trigger pulse ready.'
                  : 'Statistical divergence between baseline and live features remains within acceptable tolerance.'}
              </p>
            </div>

            {/* Retraining Trigger Action */}
            <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={handleSimulateCycle}
                disabled={!isThresholdTripped || isSimulatingCycle || isRetrained}
                className={`w-full py-3 px-4 rounded-xl font-sans text-sm font-bold flex items-center justify-center gap-2.5 transition-colors ${
                  isRetrained
                    ? 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-600/50 shadow-sm'
                    : isThresholdTripped
                    ? 'bg-sky-600 hover:bg-sky-500 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                }`}
              >
                <RefreshCw className={`w-4 h-4 ${isSimulatingCycle ? 'animate-spin' : ''}`} />
                <span>
                  {isRetrained
                    ? 'Model Re-Aligned to Drift'
                    : isSimulatingCycle
                    ? 'Simulating Periodic Retraining...'
                    : 'Trigger Model Retraining (Simulation)'}
                </span>
              </button>

              <button
                onClick={handleReset}
                className="w-full py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800 font-sans text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Simulation State</span>
              </button>
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800/80 leading-relaxed font-sans">
              Rule check: Retraining in VARION is triggered periodically via statistical divergence evaluation; it is not a continuous retraining loop.
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
};
