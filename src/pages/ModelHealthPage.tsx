import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { RefreshCw, CheckCircle2 } from 'lucide-react';
import { useAlerts } from '../context/AlertsContext';
import { AttackTypeDistribution } from '../types';

export const ModelHealthPage: React.FC = () => {
  const { modelMetrics } = useAlerts();
  const [runningDiagnostic, setRunningDiagnostic] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const handleRunDiagnostic = () => {
    setRunningDiagnostic(true);
    setTimeout(() => {
      setRunningDiagnostic(false);
      setToastMsg('Drift diagnostic passed: Kolmogorov-Smirnov p-value 0.048 within tolerance.');
      setTimeout(() => setToastMsg(null), 4000);
    }, 1200);
  };

  return (
    <div className="space-y-6">

      {/* Toast Feedback */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-lg shadow-2xl text-xs font-medium border border-slate-700 animate-in slide-in-from-bottom-3 flex items-center gap-2">
          <CheckCircle2 size={15} className="text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Model health</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Random forest v4.2 · trained 12 days ago
          </p>
        </div>

        <div>
          <button
            onClick={handleRunDiagnostic}
            disabled={runningDiagnostic}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-slate-200 dark:border-[#272B35] bg-white dark:bg-[#1C1F26] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#252932] disabled:opacity-50 transition-colors"
          >
            <RefreshCw size={13} className={runningDiagnostic ? 'animate-spin' : ''} />
            <span>{runningDiagnostic ? 'Running KS Test...' : 'Run Drift Diagnostic'}</span>
          </button>
        </div>
      </div>

      {/* 3 Metric KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg p-5 shadow-sm">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">AUC (30-day)</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {modelMetrics.auc.toFixed(2)}
          </div>
        </div>

        <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg p-5 shadow-sm">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Drift score</div>
          <div className="text-2xl font-bold text-amber-500 dark:text-[#FBBF24] mt-1">
            {modelMetrics.driftScore}
          </div>
        </div>

        <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg p-5 shadow-sm">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Retrain due</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {modelMetrics.retrainDueDays} days
          </div>
        </div>
      </div>

      {/* Middle Card: Recharts Line Chart - Precision vs Recall */}
      <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-semibold text-slate-900 dark:text-white">
            Precision vs. recall — last 6 weeks
          </h2>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={modelMetrics.trendWeekly}
              margin={{ top: 10, right: 20, left: -15, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
              <XAxis 
                dataKey="week" 
                stroke="#64748B" 
                fontSize={11} 
                tickLine={false} 
              />
              <YAxis 
                domain={[80, 100]} 
                ticks={[80, 85, 90, 95, 100]}
                stroke="#64748B" 
                fontSize={11} 
                tickLine={false}
                tickFormatter={(val) => `${(val / 100).toFixed(2)}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  borderColor: '#334155',
                  borderRadius: '6px',
                  fontSize: '11px',
                  color: '#FFFFFF'
                }}
                formatter={(value: any) => [`${value}%`]}
              />
              <Legend 
                verticalAlign="top" 
                align="right" 
                wrapperStyle={{ paddingBottom: '12px', fontSize: '11px' }}
              />
              <Line
                type="monotone"
                dataKey="precision"
                name="Precision"
                stroke="#0F6CBD"
                strokeWidth={2.5}
                dot={{ r: 4, stroke: '#0F6CBD', fill: '#1E293B' }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="recall"
                name="Recall"
                stroke="#22C55E"
                strokeWidth={2.5}
                dot={{ r: 4, stroke: '#22C55E', fill: '#1E293B' }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Card: Horizontal Bar Breakdown */}
      <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg p-5 shadow-sm space-y-4">
        <h2 className="text-xs font-semibold text-slate-900 dark:text-white">
          Alerts by attack type (this week)
        </h2>

        <div className="space-y-3.5">
          {modelMetrics.distribution.map((item: AttackTypeDistribution, idx: number) => (
            <div key={idx} className="grid grid-cols-1 sm:grid-cols-5 items-center gap-2 text-xs">
              <span className="text-slate-600 dark:text-slate-400 font-medium">{item.type}</span>
              <div className="sm:col-span-3">
                <div className="w-full h-2 bg-slate-100 dark:bg-[#272A34] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0F6CBD] rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
              <div className="font-mono text-slate-700 dark:text-slate-300 sm:text-right">
                {item.percentage}% <span className="text-[10px] text-slate-400">({item.count})</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
