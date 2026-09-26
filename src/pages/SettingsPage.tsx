import React, { useState } from 'react';
import { Save, CheckCircle2 } from 'lucide-react';
import { useAlerts } from '../context/AlertsContext';

export const SettingsPage: React.FC = () => {
  const { 
    sensitivityCutoff, 
    setSensitivityCutoff, 
    estDailyAlerts, 
    estMissedAttacks,
    settings,
    updateSettings
  } = useAlerts();

  const [localSettings, setLocalSettings] = useState(settings);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const handleSave = () => {
    updateSettings(localSettings);
    setToastMsg('Settings saved. Real-time sensitivity thresholds updated across ingress nodes.');
    setTimeout(() => setToastMsg(null), 3500);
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
      <div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Alert sensitivity</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Controls the confidence cutoff for raising an alert
        </p>
      </div>

      {/* Settings Card */}
      <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg p-6 shadow-sm space-y-6">
        
        {/* Slider Row */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              Cutoff Threshold
            </label>
            <span className="font-mono font-bold text-sm text-[#0F6CBD] dark:text-blue-400">
              {sensitivityCutoff}%
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[11px] font-mono text-slate-400">50%</span>
            <input
              type="range"
              min={50}
              max={95}
              value={sensitivityCutoff}
              onChange={(e) => setSensitivityCutoff(parseInt(e.target.value, 10))}
              className="flex-1 h-2 bg-slate-200 dark:bg-[#272A34] rounded-lg appearance-none cursor-pointer accent-[#0F6CBD]"
            />
            <span className="text-[11px] font-mono text-slate-400">95%</span>
          </div>
        </div>

        {/* Dynamic Trade-off Estimate Sub-Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-md bg-slate-50 dark:bg-[#15171D] border border-slate-200 dark:border-[#272B35]">
            <div className="text-xs text-slate-500 dark:text-slate-400">Est. daily alerts</div>
            <div className="text-xl font-bold font-mono text-slate-900 dark:text-white mt-1">
              ~{estDailyAlerts.toLocaleString()}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">Volume surfaced to analyst queue</div>
          </div>

          <div className="p-4 rounded-md bg-slate-50 dark:bg-[#15171D] border border-slate-200 dark:border-[#272B35]">
            <div className="text-xs text-slate-500 dark:text-slate-400">Est. missed attacks</div>
            <div className="text-xl font-bold font-mono text-amber-500 dark:text-[#FBBF24] mt-1">
              ~{estMissedAttacks}%
            </div>
            <div className="text-[11px] text-slate-400 mt-1">Subtle or low-confidence anomaly risk</div>
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          Lower cutoff catches more attacks but raises more false alarms; higher cutoff reduces noise but risks missing subtler ones.
        </p>

        {/* Toggle Switches */}
        <div className="pt-4 border-t border-slate-200 dark:border-[#272B35] space-y-4">
          
          {/* Toggle 1 */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-medium text-slate-800 dark:text-slate-200">
                Page on-call for high severity
              </div>
              <div className="text-[11px] text-slate-400">
                Instantly trigger PagerDuty notification when a High severity classification arrives.
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={localSettings.pageOnCall}
                onChange={(e) => setLocalSettings({ ...localSettings, pageOnCall: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#0F6CBD]" />
            </label>
          </div>

          {/* Toggle 2 */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-medium text-slate-800 dark:text-slate-200">
                Group similar alerts by source IP
              </div>
              <div className="text-[11px] text-slate-400">
                Consolidate repetitive scanning alerts from identical origin CIDR subnets.
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={localSettings.groupBySourceIp}
                onChange={(e) => setLocalSettings({ ...localSettings, groupBySourceIp: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#0F6CBD]" />
            </label>
          </div>

          {/* Toggle 3 */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-medium text-slate-800 dark:text-slate-200">
                Email daily summary to team lead
              </div>
              <div className="text-[11px] text-slate-400">
                Dispatches an automated 08:00 UTC digest with precision, recall, and false positive metrics.
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={localSettings.emailDailySummary}
                onChange={(e) => setLocalSettings({ ...localSettings, emailDailySummary: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#0F6CBD]" />
            </label>
          </div>

        </div>

        {/* Save button */}
        <div className="pt-4 border-t border-slate-200 dark:border-[#272B35] flex justify-end">
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold text-white bg-[#0F6CBD] hover:bg-[#115EA3] shadow-sm transition-colors"
          >
            <Save size={13} />
            <span>Save settings</span>
          </button>
        </div>

      </div>

    </div>
  );
};
