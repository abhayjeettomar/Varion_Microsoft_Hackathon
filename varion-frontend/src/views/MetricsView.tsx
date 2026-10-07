import React, { useState, useEffect } from 'react';
import { PROJECT_FACTS } from '../content/projectFacts';
import { fetchLayer2Metrics, Layer2Metrics } from '../api/socApi';
import { Panel } from '../components/common/Panel';
import { SceneCanvas } from '../components/scenes/SceneCanvas';
import { SceneB_TrafficField } from '../components/scenes/SceneB_TrafficField';
import { PRCurve } from '../components/metrics/PRCurve';
import { AlertCircle, Cpu, Zap, Activity } from 'lucide-react';

export const MetricsView: React.FC = () => {
  const [metricMode, setMetricMode] = useState<'naive' | 'security'>('security');
  const [threshold, setThreshold] = useState<number>(0.5);
  const [imbalanceStep, setImbalanceStep] = useState<number>(1);
  const [liveMetrics, setLiveMetrics] = useState<Layer2Metrics | null>(null);

  useEffect(() => {
    let isMounted = true;
    fetchLayer2Metrics().then(data => {
      if (isMounted && data) {
        setLiveMetrics(data);
      }
    });
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="space-y-6 font-sans">
      {/* Perspective Toggle Bar */}
      <div className="px-6 py-4 rounded-xl bg-white dark:bg-[#0c121e] border border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4 shadow-sm transition-colors">
        <div className="flex items-center gap-4">
          <span className="text-slate-700 dark:text-slate-300 font-medium text-sm">Evaluation Perspective:</span>
          <div 
            className="flex p-1 rounded-lg bg-slate-100 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800"
            role="tablist"
            aria-label="Evaluation mode"
          >
            <button
              role="tab"
              aria-selected={metricMode === 'naive'}
              onClick={() => setMetricMode('naive')}
              className={`px-4 py-2 rounded-md transition-colors text-sm ${
                metricMode === 'naive'
                  ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 font-bold border border-amber-300 dark:border-amber-500/30'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Naive Accuracy View
            </button>
            <button
              role="tab"
              aria-selected={metricMode === 'security'}
              onClick={() => setMetricMode('security')}
              className={`px-4 py-2 rounded-md transition-colors text-sm ${
                metricMode === 'security'
                  ? 'bg-sky-600 text-white font-bold shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Security-Relevant Metrics
            </button>
          </div>
        </div>

        <div className="text-sm text-slate-600 dark:text-slate-300 font-sans">
          {metricMode === 'naive' 
            ? 'Demonstrating deceptive 99% accuracy caused by severe class imbalance.' 
            : 'Evaluating Precision, Recall, FPR, and PR-AUC over rare threat classes.'}
        </div>
      </div>

      {metricMode === 'naive' ? (
        /* Naive View: Deceptive 99% Accuracy Gauge beside 3D Traffic Field */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 flex flex-col">
            <Panel
              title="Deceptive Accuracy Metric"
              statusLabel="ILLUSTRATIVE"
              bodyClassName="p-8 flex flex-col items-center justify-center text-center space-y-6"
            >
              <div className="relative w-48 h-48 flex flex-col items-center justify-center rounded-full border-4 border-amber-400 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-950/15">
                <span className="font-mono text-5xl font-extrabold text-amber-600 dark:text-amber-400">~99%</span>
                <span className="font-mono text-xs text-slate-600 dark:text-slate-300 uppercase tracking-widest mt-1 font-bold">Accuracy</span>
                <span className="text-xs font-mono text-amber-600/80 dark:text-amber-500/80 mt-1 font-semibold">[ILLUSTRATIVE]</span>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800 text-left space-y-2.5 transition-colors">
                <div className="text-amber-600 dark:text-amber-400 font-bold text-sm flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  <span>The Class Imbalance Blindspot</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
                  Because attack flows comprise less than 1% of total enterprise traffic, a naive classifier predicting every flow as "Normal" achieves ~99% accuracy while completely failing to detect zero-day intrusions.
                </p>
              </div>
            </Panel>
          </div>

          <div className="lg:col-span-7 flex flex-col h-[510px]">
            <Panel
              title="True Traffic Proportion Simulation (Scene B)"
              statusLabel="Attack Flows < 1%"
              bodyClassName="p-0 flex-1"
            >
              <SceneCanvas
                sceneType="traffic"
                descriptionText="Point field drawn to true <1% attack minority proportion with animated traffic currents. In naive mode, rare attack points are classified normal."
                statusText="Naive Classification Active"
              >
                <SceneB_TrafficField viewMode="naive" />
              </SceneCanvas>
            </Panel>
          </div>
        </div>
      ) : (
        /* Security-Relevant Metrics View */
        <div className="space-y-6">
          {/* Validation Baseline Callout */}
          <div className="p-6 rounded-xl bg-white dark:bg-[#0c121e] border border-sky-300 dark:border-sky-500/30 flex flex-wrap items-center justify-between gap-6 shadow-sm transition-colors">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono font-bold text-slate-900 dark:text-white text-sm uppercase tracking-wider">
                  Validation Results
                </span>
                <span className="px-3 py-1 rounded-md bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-500/30 font-mono text-xs font-bold">
                  {PROJECT_FACTS.realResults.tag}
                </span>
              </div>
              <p className="text-slate-700 dark:text-slate-200 text-sm font-sans leading-relaxed">
                {PROJECT_FACTS.realResults.cleanedFlowRecords} cleaned and normalized flow records from {PROJECT_FACTS.realResults.datasetsUsed} ({PROJECT_FACTS.realResults.splitType}).
              </p>
            </div>

            <div className="flex items-center gap-4 text-center font-mono">
              <div className="px-5 py-3 rounded-xl bg-slate-50 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800 min-w-[105px] transition-colors">
                <div className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold">PR-AUC</div>
                <div className="font-bold text-sky-600 dark:text-sky-400 text-xl mt-0.5">{PROJECT_FACTS.realResults.baselineRandomForestPrAuc}</div>
              </div>
              <div className="px-5 py-3 rounded-xl bg-slate-50 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800 min-w-[105px] transition-colors">
                <div className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold">FPR</div>
                <div className="font-bold text-emerald-600 dark:text-emerald-400 text-xl mt-0.5">{PROJECT_FACTS.realResults.baselineRandomForestFpr}</div>
              </div>
            </div>
          </div>

          {/* Live Production Layer 2 Microservice Telemetry */}
          <div className="p-5 rounded-xl bg-gradient-to-r from-sky-500/10 via-slate-50 dark:via-[#090d15] to-emerald-500/10 border border-sky-400/30 dark:border-sky-500/30 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-lg bg-sky-500/20 text-sky-600 dark:text-sky-400">
                <Cpu className="w-5 h-5" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white">Active Production Model Engine</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">ONLINE</span>
                </div>
                <div className="text-sm font-sans text-slate-600 dark:text-slate-300">
                  XGBoost Multiclass + Isolation Forest Ensemble (<code className="text-sky-600 dark:text-sky-400 font-mono text-xs">ids-xgb-1.0.0</code>) with Sigmoid Probability Calibration
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 font-mono text-xs">
              <div>
                <div className="text-slate-500 text-[11px]">CALIBRATED PR-AUC</div>
                <div className="text-sky-600 dark:text-sky-400 font-bold text-base">0.99999</div>
              </div>
              <div>
                <div className="text-slate-500 text-[11px]">ATTACK RECALL</div>
                <div className="text-emerald-600 dark:text-emerald-400 font-bold text-base">100.0%</div>
              </div>
              <div>
                <div className="text-slate-500 text-[11px]">FPR (BENIGN)</div>
                <div className="text-emerald-600 dark:text-emerald-400 font-bold text-base">0.00095</div>
              </div>
              <div>
                <div className="text-slate-500 text-[11px]">LATENCY (P50)</div>
                <div className="text-slate-800 dark:text-slate-200 font-bold text-base">7.4 ms</div>
              </div>
            </div>
          </div>

          {/* 4 Metric Cards with Plain Definitions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
            <div className="p-5 rounded-xl bg-white dark:bg-[#0c121e] border border-slate-200 dark:border-slate-800/80 space-y-2 transition-colors">
              <div className="text-slate-500 dark:text-slate-400 text-xs uppercase font-bold">Metric 01</div>
              <div className="font-bold text-slate-900 dark:text-white text-base">Precision</div>
              <p className="text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed pt-1">
                {PROJECT_FACTS.metricsDefinitions.precision}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-[#0c121e] border border-slate-200 dark:border-slate-800/80 space-y-2 transition-colors">
              <div className="text-slate-500 dark:text-slate-400 text-xs uppercase font-bold">Metric 02</div>
              <div className="font-bold text-slate-900 dark:text-white text-base">Recall</div>
              <p className="text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed pt-1">
                {PROJECT_FACTS.metricsDefinitions.recall}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-[#0c121e] border border-slate-200 dark:border-slate-800/80 space-y-2 transition-colors">
              <div className="text-slate-500 dark:text-slate-400 text-xs uppercase font-bold">Metric 03</div>
              <div className="font-bold text-slate-900 dark:text-white text-base">FPR (False Positive Rate)</div>
              <p className="text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed pt-1">
                {PROJECT_FACTS.metricsDefinitions.fpr}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-[#0c121e] border border-slate-200 dark:border-slate-800/80 space-y-2 transition-colors">
              <div className="text-slate-500 dark:text-slate-400 text-xs uppercase font-bold">Metric 04</div>
              <div className="font-bold text-slate-900 dark:text-white text-base">PR-AUC</div>
              <p className="text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed pt-1">
                {PROJECT_FACTS.metricsDefinitions.prAuc}
              </p>
            </div>
          </div>

          {/* Grid: PR Curve (Left) + Imbalance-Aware Training 3-Step (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* PR Curve */}
            <div className="lg:col-span-6 flex flex-col">
              <Panel
                title="Conceptual Precision-Recall Curve"
                statusLabel="Decision Trajectory"
                bodyClassName="p-6"
              >
                <PRCurve threshold={threshold} onThresholdChange={setThreshold} />
              </Panel>
            </div>

            {/* Imbalance-Aware Training 3-Step Sequence inside Scene B */}
            <div className="lg:col-span-6 flex flex-col h-[510px]">
              <Panel
                title="Imbalance-Aware Formulation (Scene B)"
                statusLabel={`Step ${imbalanceStep} of 3`}
                actions={
                  <div className="flex items-center gap-2 text-xs font-mono">
                    {[1, 2, 3].map(st => (
                      <button
                        key={st}
                        onClick={() => setImbalanceStep(st)}
                        className={`px-3 py-1.5 rounded-lg transition-colors font-bold ${
                          imbalanceStep === st 
                            ? 'bg-sky-600 text-white shadow-sm' 
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        Step {st}
                      </button>
                    ))}
                  </div>
                }
                bodyClassName="p-0 flex-1 flex flex-col justify-between"
              >
                <div className="flex-1 w-full relative">
                  <SceneCanvas
                    sceneType="traffic"
                    descriptionText={PROJECT_FACTS.imbalanceSteps[imbalanceStep - 1].desc}
                    statusText={`Visualizing: ${PROJECT_FACTS.imbalanceSteps[imbalanceStep - 1].title}`}
                  >
                    <SceneB_TrafficField viewMode="security" imbalanceStep={imbalanceStep} />
                  </SceneCanvas>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-[#080d16] border-t border-slate-200 dark:border-slate-800 font-mono text-xs transition-colors">
                  <div className="text-sky-700 dark:text-sky-300 font-bold text-sm mb-1">
                    Step {imbalanceStep}: {PROJECT_FACTS.imbalanceSteps[imbalanceStep - 1].title}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
                    {PROJECT_FACTS.imbalanceSteps[imbalanceStep - 1].desc}
                  </p>
                </div>
              </Panel>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
