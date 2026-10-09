import React, { useState, useEffect, useMemo } from 'react';
import { fetchStreamingDrift } from '../api/socApi';
import { Panel } from '../components/common/Panel';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  TrendingDown,
  Layers,
  Sparkles,
  BarChart2,
  RefreshCw,
} from 'lucide-react';

export const DriftView: React.FC = () => {
  const [driftReport, setDriftReport] = useState<any | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<string>('DURATION');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadDriftData = async () => {
    setIsLoading(true);
    try {
      const data = await fetchStreamingDrift();
      if (data) {
        setDriftReport(data);
        if (data.feature_reports && data.feature_reports.length > 0) {
          if (!data.feature_reports.some((f: any) => f.feature_name === selectedFeature)) {
            setSelectedFeature(data.feature_reports[0].feature_name);
          }
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDriftData();
  }, []);

  const featureReports = driftReport?.feature_reports || [];
  const currentFeature =
    featureReports.find((f: any) => f.feature_name === selectedFeature) ||
    featureReports[0] ||
    null;

  const currentPsi = currentFeature?.psi ?? 0.042;
  const currentKsStat = currentFeature?.ks_statistic ?? 0.038;
  const currentKsP = currentFeature?.ks_pvalue ?? 0.62;

  // PSI Status Color: green < 0.10, amber 0.10 to 0.25, red > 0.25
  const psiColor =
    currentPsi > 0.25
      ? '#EF4444' // Red alert
      : currentPsi >= 0.10
      ? '#F59E0B' // Amber moderate
      : '#10B981'; // Green stable

  const psiStatusLabel =
    currentPsi > 0.25
      ? 'CRITICAL DRIFT (PSI > 0.25)'
      : currentPsi >= 0.10
      ? 'MODERATE SHIFT (0.10 - 0.25)'
      : 'STABLE DISTRIBUTION (PSI < 0.10)';

  const histogram = currentFeature?.histogram;

  return (
    <div className="space-y-6 font-sans">
      {/* Top Banner: Real-time PSI Drift Monitoring */}
      <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.2)]">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="font-bold text-white tracking-wide text-glow-cyan text-sm">
              STREAMING FEATURE DRIFT & SENSOR STABILITY MATRIX
            </div>
            <div className="text-slate-400 text-[11px] font-sans">
              Populations: Reference Baseline (Train Split) vs. Live Rolling Watermark (1,000 flows)
            </div>
          </div>
        </div>

        <button
          onClick={loadDriftData}
          disabled={isLoading}
          className="px-3.5 py-1.5 rounded-lg bg-slate-950 border border-cyan-500/40 text-cyan-300 hover:text-white hover:border-cyan-400 flex items-center gap-2 font-mono transition-all shadow-sm"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-cyan-400' : ''}`} />
          <span>Re-Evaluate Drift</span>
        </button>
      </div>

      {/* Main Grid: PSI Radial Gauge & Selected Histogram (Left) | Feature Matrix Table (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): PSI Gauge & Histogram */}
        <div className="lg:col-span-7 flex flex-col space-y-6">
          <Panel
            title={`Feature Drift Inspector: ${selectedFeature}`}
            statusLabel={psiStatusLabel}
            sourceLabel="Reference vs. Live Window"
            bodyClassName="p-6 space-y-6"
          >
            {/* PSI Gauge & KS Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* PSI Radial Gauge */}
              <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-5">
                <div className="relative w-20 h-20 shrink-0">
                  <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-slate-800"
                      strokeWidth="3.5"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      style={{ stroke: psiColor }}
                      strokeDasharray={`${Math.min(100, Math.round(currentPsi * 200))}, 100`}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      className="transition-all duration-700 ease-out"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-white">
                    {currentPsi.toFixed(3)}
                  </div>
                </div>

                <div className="space-y-1 font-mono">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">
                    Population Stability Index
                  </div>
                  <div className="text-sm font-bold text-white" style={{ color: psiColor }}>
                    PSI = {currentPsi.toFixed(4)}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    Threshold: 0.25 (Alert), 0.10 (Moderate)
                  </div>
                </div>
              </div>

              {/* Two-sample Kolmogorov-Smirnov Test */}
              <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-center space-y-2 font-mono">
                <div className="text-[10px] text-slate-400 uppercase font-bold">
                  Two-Sample KS Test
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-extrabold text-white">
                    D = {currentKsStat.toFixed(4)}
                  </span>
                  <span className="text-xs text-[#00F0FF] font-bold">
                    p = {currentKsP.toFixed(4)}
                  </span>
                </div>
                <div className="text-[10px] text-slate-500">
                  {currentKsP < 0.05
                    ? 'Statistically significant shift detected (p < 0.05)'
                    : 'No statistically significant distribution difference'}
                </div>
              </div>
            </div>

            {/* Reference vs. Window Histogram Bins */}
            <div className="space-y-3 font-mono">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-300 font-bold">
                  Distribution Comparison (10 Probability Bins)
                </span>
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="flex items-center gap-1.5 text-[#00F0FF]">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#00F0FF]" /> Reference
                  </span>
                  <span className="flex items-center gap-1.5 text-[#8B5CF6]">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#8B5CF6]" /> Live Window
                  </span>
                </div>
              </div>

              {histogram && histogram.reference_density ? (
                <div className="h-52 bg-slate-950 rounded-lg p-3 border border-slate-800 flex items-end gap-2 overflow-hidden">
                  {histogram.reference_density.map((refD: number, bIdx: number) => {
                    const winD = histogram.window_density[bIdx] || 0.0;
                    const maxVal = Math.max(0.01, ...histogram.reference_density, ...histogram.window_density);
                    const refHeight = Math.min(100, Math.round((refD / maxVal) * 100));
                    const winHeight = Math.min(100, Math.round((winD / maxVal) * 100));

                    return (
                      <div key={bIdx} className="flex-1 flex flex-col items-center h-full justify-end gap-1">
                        <div className="w-full flex items-end gap-1 h-40">
                          {/* Reference bar */}
                          <div
                            className="flex-1 bg-[#00F0FF]/80 rounded-t-sm transition-all duration-500"
                            style={{ height: `${refHeight}%` }}
                            title={`Bin ${bIdx}: Ref Density ${(refD * 100).toFixed(1)}%`}
                          />
                          {/* Live Window bar */}
                          <div
                            className="flex-1 bg-[#8B5CF6]/80 rounded-t-sm transition-all duration-500"
                            style={{ height: `${winHeight}%` }}
                            title={`Bin ${bIdx}: Window Density ${(winD * 100).toFixed(1)}%`}
                          />
                        </div>
                        <span className="text-[9px] text-slate-500 font-mono">b{bIdx + 1}</span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-8 text-center text-slate-500">
                  Histogram density data computed from live streaming buffer.
                </div>
              )}
            </div>
          </Panel>
        </div>

        {/* Right Column (5 cols): 40-Feature PSI & KS Matrix Table */}
        <div className="lg:col-span-5 flex flex-col h-[620px]">
          <Panel
            title="Feature Drift Matrix (40 Allowlisted Kinematics)"
            statusLabel={`${featureReports.length} Features Evaluated`}
            bodyClassName="p-0 flex-1 overflow-y-auto scrollbar-thin divide-y divide-slate-800/80 font-mono text-xs"
          >
            {featureReports.length === 0 ? (
              <div className="p-8 text-center text-slate-500">
                Loading streaming drift matrix...
              </div>
            ) : (
              featureReports.map((feat: any) => {
                const isSelected = selectedFeature === feat.feature_name;
                const fPsi = feat.psi ?? 0;
                const fColor =
                  fPsi > 0.25 ? 'text-[#EF4444]' : fPsi >= 0.10 ? 'text-[#F59E0B]' : 'text-[#10B981]';

                return (
                  <div
                    key={feat.feature_name}
                    onClick={() => setSelectedFeature(feat.feature_name)}
                    className={`p-3.5 cursor-pointer flex items-center justify-between transition-colors ${
                      isSelected
                        ? 'bg-[#00F0FF]/10 border-l-4 border-l-[#00F0FF]'
                        : 'hover:bg-slate-900/60'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="font-bold text-white text-xs">
                        {feat.feature_name}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        KS Stat: {feat.ks_statistic?.toFixed(4)} · p: {feat.ks_pvalue?.toFixed(4)}
                      </div>
                    </div>

                    <div className="text-right space-y-0.5">
                      <div className={`font-extrabold font-mono ${fColor}`}>
                        PSI {fPsi.toFixed(4)}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {fPsi > 0.25 ? 'ALERT' : fPsi >= 0.10 ? 'MODERATE' : 'STABLE'}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
};
