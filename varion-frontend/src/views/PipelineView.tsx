import React, { useState, useEffect } from 'react';
import { PROJECT_FACTS } from '../content/projectFacts';
import { Panel } from '../components/common/Panel';
import { SceneCanvas } from '../components/scenes/SceneCanvas';
import { SceneD_PipelineLayers } from '../components/scenes/SceneD_PipelineLayers';
import { ChevronRight, ChevronLeft } from 'lucide-react';

export const PipelineView: React.FC = () => {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);

  const stages = PROJECT_FACTS.pipelineStages;
  const currentStage = stages[activeStageIndex];

  // Keyboard navigation per PART 3 & PART 5 (1 to 6)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const num = parseInt(e.key, 10);
      if (!isNaN(num) && num >= 1 && num <= 6) {
        setActiveStageIndex(num - 1);
      } else if (e.key === 'ArrowRight') {
        setActiveStageIndex(prev => (prev + 1) % stages.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveStageIndex(prev => (prev - 1 + stages.length) % stages.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stages.length]);

  return (
    <div className="space-y-6 font-sans">
      {/* Top Controller Strip with Keyboard Step-Through */}
      <div className="px-6 py-4 rounded-xl bg-white dark:bg-[#0c121e] border border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4 shadow-sm transition-colors">
        <div className="flex items-center gap-4">
          <span className="text-slate-700 dark:text-slate-300 font-semibold text-sm">Pipeline Step-Through:</span>
          <div className="flex items-center gap-2">
            {stages.map((stg, i) => (
              <button
                key={i}
                onClick={() => setActiveStageIndex(i)}
                className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold font-mono text-sm transition-colors ${
                  activeStageIndex === i
                    ? 'bg-sky-600 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                title={`Stage ${stg.number}: ${stg.name}`}
              >
                {stg.number}
              </button>
            ))}
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline ml-2 font-mono">
            (Press keys 1-6 or Arrow keys)
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#090d15] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-mono text-xs font-bold transition-colors">
            STATUS: {currentStage.status}
          </span>
        </div>
      </div>

      {/* Grid: 3D Layered Architecture (Scene D) + Stage Detail & Azure Sentinel Payload */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): 3D Layered Architecture (Scene D) */}
        <div className="lg:col-span-7 flex flex-col h-[510px]">
          <Panel
            title="Layered 3D Pipeline Architecture (Scene D)"
            statusLabel={`Focusing: ${currentStage.name}`}
            bodyClassName="p-0 flex-1"
          >
            <SceneCanvas
              sceneType="pipeline"
              descriptionText="5-stage ML pipeline to Azure Sentinel with flowing energy packet stream. Solid = Done, Outlined = Planned, Final Node = Advisory Decision."
              statusText="Stage Progression Synchronized"
            >
              <SceneD_PipelineLayers activeStageIndex={activeStageIndex} />
            </SceneCanvas>
          </Panel>
        </div>

        {/* Right Column (5 cols): Stage Role Description & Sentinel JSON Preview */}
        <div className="lg:col-span-5 flex flex-col space-y-4">
          {/* Current Stage Card */}
          <Panel
            title={`Stage ${currentStage.number}: ${currentStage.name}`}
            statusLabel={currentStage.status}
            bodyClassName="p-6 space-y-4 font-sans"
          >
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Implementation Scope:</span>
              <span className="text-slate-900 dark:text-white font-bold font-mono text-sm">{currentStage.detail}</span>
            </div>

            <p className="text-slate-700 dark:text-slate-200 font-sans text-sm leading-relaxed pt-2 border-t border-slate-200 dark:border-slate-800">
              {currentStage.number === 1 && 'Ingests raw PCAP packet stream and baseline validation flows from CICIDS2017 & UNSW-NB15.'}
              {currentStage.number === 2 && 'Applies SMOTE feature oversampling and scaling to rebalance the extreme <1% attack minority.'}
              {currentStage.number === 3 && 'Baseline Random Forest ensemble scores anomaly probability with class-weighted loss.'}
              {currentStage.number === 4 && 'Evaluates periodic Kolmogorov-Smirnov (KS-test) and PSI statistical feature divergence.'}
              {currentStage.number === 5 && 'Constructs formatted alert payload for downstream Microsoft Sentinel SIEM ingestion.'}
              {currentStage.number === 6 && 'Human-in-the-loop analyst triage endpoint. The architecture terminates here with zero automated traffic disruption.'}
            </p>

            <div className="flex justify-between pt-3 border-t border-slate-200 dark:border-slate-800 text-sm font-semibold text-slate-600 dark:text-slate-300">
              <button
                onClick={() => setActiveStageIndex(prev => (prev - 1 + stages.length) % stages.length)}
                className="flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>
              <button
                onClick={() => setActiveStageIndex(prev => (prev + 1) % stages.length)}
                className="flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </Panel>

          {/* Azure Sentinel JSON Payload Preview per PART 3 */}
          <Panel
            title="Azure Sentinel Alert Payload"
            statusLabel="Draft Schema"
            sourceLabel={PROJECT_FACTS.sentinelSchemaSample.label}
            bodyClassName="p-5"
          >
            <pre className="p-4 rounded-xl bg-slate-950 dark:bg-[#070b13] border border-slate-200 dark:border-slate-800 font-mono text-xs text-emerald-600 dark:text-emerald-400 overflow-x-auto selection:bg-emerald-500/20 leading-relaxed">
              {PROJECT_FACTS.sentinelSchemaSample.jsonPreview}
            </pre>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400 pt-2 text-right">
              Integration: Azure Sentinel & Azure ML Pipelines only
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
};
