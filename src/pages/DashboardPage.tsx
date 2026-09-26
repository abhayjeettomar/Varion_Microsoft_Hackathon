import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Filter, 
  Download, 
  PlusCircle, 
  Search, 
  ChevronRight, 
  ArrowUpDown,
  RotateCw
} from 'lucide-react';
import { useAlerts } from '../context/AlertsContext';
import { SeverityBadge, StatusBadge } from '../components/ui/Badge';
import { TableSkeleton } from '../components/ui/Skeleton';
import { Severity, AlertStatus, IntrusionAlert } from '../types';

export const DashboardPage: React.FC = () => {
  const { alerts, loading, refreshAlerts, kpi } = useAlerts();
  const navigate = useNavigate();

  const [severityFilter, setSeverityFilter] = useState<'all' | Severity>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | AlertStatus>('all');
  const [attackTypeFilter, setAttackTypeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortField, setSortField] = useState<'timestamp' | 'confidence' | 'severity'>('timestamp');
  const [sortAsc, setSortAsc] = useState<boolean>(false);
  const [showFilterBar, setShowFilterBar] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // Distinct attack types for filter dropdown
  const attackTypes = useMemo(() => {
    return Array.from(new Set(alerts.map((a: IntrusionAlert) => a.attackType)));
  }, [alerts]);

  // Filtered & Sorted alerts
  const filteredAlerts = useMemo(() => {
    return alerts
      .filter((alert: IntrusionAlert) => {
        if (severityFilter !== 'all' && alert.severity !== severityFilter) return false;
        if (statusFilter !== 'all' && alert.status !== statusFilter) return false;
        if (attackTypeFilter !== 'all' && alert.attackType !== attackTypeFilter) return false;
        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          const match = 
            alert.sourceIp.toLowerCase().includes(q) ||
            alert.destIp.toLowerCase().includes(q) ||
            alert.attackType.toLowerCase().includes(q) ||
            alert.id.toLowerCase().includes(q);
          if (!match) return false;
        }
        return true;
      })
      .sort((a: IntrusionAlert, b: IntrusionAlert) => {
        if (sortField === 'confidence') {
          return sortAsc ? a.confidence - b.confidence : b.confidence - a.confidence;
        }
        if (sortField === 'severity') {
          const score = (s: Severity) => (s === 'High' ? 3 : s === 'Medium' ? 2 : 1);
          return sortAsc ? score(a.severity) - score(b.severity) : score(b.severity) - score(a.severity);
        }
        return 0; // default timestamp order
      });
  }, [alerts, severityFilter, statusFilter, attackTypeFilter, searchQuery, sortField, sortAsc]);

  const handleExportCSV = () => {
    let csv = 'Alert ID,Severity,Source IP,Destination IP,Attack Type,Confidence,Time,Status\n';
    filteredAlerts.forEach((a: IntrusionAlert) => {
      csv += `${a.id},${a.severity},${a.sourceIp},${a.destIp},"${a.attackType}",${a.confidence}%,${a.timestamp},${a.status}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `varion_alerts_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerToast('Alert feed exported to CSV');
  };

  const handleRowClick = (id: string) => {
    navigate(`/alerts/${id}`);
  };

  return (
    <div className="space-y-6">
      
      {/* Toast banner */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-lg shadow-2xl text-xs font-medium border border-slate-700 animate-in slide-in-from-bottom-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header & Action Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Alert feed</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Live traffic classifications from the intrusion model
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={refreshAlerts}
            className="p-1.5 rounded-md border border-slate-200 dark:border-[#272B35] bg-white dark:bg-[#1C1F26] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#252932] transition-colors"
            title="Refresh alerts"
          >
            <RotateCw size={14} className={loading ? 'animate-spin' : ''} />
          </button>

          <button
            onClick={() => setShowFilterBar(!showFilterBar)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
              showFilterBar || severityFilter !== 'all' || statusFilter !== 'all' || attackTypeFilter !== 'all'
                ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-300 dark:border-blue-800 text-blue-700 dark:text-blue-400'
                : 'bg-white dark:bg-[#1C1F26] border-slate-200 dark:border-[#272B35] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#252932]'
            }`}
          >
            <Filter size={13} />
            <span>Filter</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-slate-200 dark:border-[#272B35] bg-white dark:bg-[#1C1F26] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#252932] transition-colors"
          >
            <Download size={13} />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg p-4 shadow-sm">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Alerts today</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{kpi.alertsToday}</div>
        </div>

        <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg p-4 shadow-sm">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Precision</div>
          <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{kpi.precision}%</div>
        </div>

        <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg p-4 shadow-sm">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Recall</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{kpi.recall}%</div>
        </div>

        <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg p-4 shadow-sm">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">False positive rate</div>
          <div className="text-2xl font-bold text-amber-500 dark:text-[#FBBF24] mt-1">{kpi.fpr}%</div>
        </div>
      </div>

      {/* Collapsible Filter Bar */}
      {showFilterBar && (
        <div className="p-3.5 bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg shadow-sm flex flex-wrap items-center gap-3 animate-in fade-in duration-150">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Severity:</span>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value as any)}
              className="text-xs bg-slate-50 dark:bg-[#15171D] border border-slate-200 dark:border-[#272B35] rounded px-2.5 py-1 text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              <option value="all">All</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="text-xs bg-slate-50 dark:bg-[#15171D] border border-slate-200 dark:border-[#272B35] rounded px-2.5 py-1 text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              <option value="all">All</option>
              <option value="New">New</option>
              <option value="Reviewing">Reviewing</option>
              <option value="Dismissed">Dismissed</option>
              <option value="Escalated">Escalated</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Attack:</span>
            <select
              value={attackTypeFilter}
              onChange={(e) => setAttackTypeFilter(e.target.value)}
              className="text-xs bg-slate-50 dark:bg-[#15171D] border border-slate-200 dark:border-[#272B35] rounded px-2.5 py-1 text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              <option value="all">All Types</option>
              {attackTypes.map((t: string) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="flex-1 min-w-[180px]">
            <div className="relative">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search IP, port or type..."
                className="w-full pl-8 pr-3 py-1 text-xs bg-slate-50 dark:bg-[#15171D] border border-slate-200 dark:border-[#272B35] rounded text-slate-800 dark:text-slate-200 focus:outline-none"
              />
            </div>
          </div>

          {(severityFilter !== 'all' || statusFilter !== 'all' || attackTypeFilter !== 'all' || searchQuery) && (
            <button
              onClick={() => {
                setSeverityFilter('all');
                setStatusFilter('all');
                setAttackTypeFilter('all');
                setSearchQuery('');
              }}
              className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
            >
              Reset
            </button>
          )}
        </div>
      )}

      {/* Main Alert Feed Table */}
      <div className="bg-white dark:bg-[#1C1F26] border border-slate-200 dark:border-[#272B35] rounded-lg shadow-sm overflow-hidden">
        {loading ? (
          <TableSkeleton rows={5} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#272B35] text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-transparent">
                  <th 
                    className="py-3 px-4 cursor-pointer hover:text-slate-800 dark:hover:text-white"
                    onClick={() => {
                      setSortField('severity');
                      setSortAsc(!sortAsc);
                    }}
                  >
                    <div className="flex items-center gap-1">
                      <span>Severity</span>
                      <ArrowUpDown size={11} />
                    </div>
                  </th>
                  <th className="py-3 px-4">Source → destination</th>
                  <th className="py-3 px-4">Attack type</th>
                  <th 
                    className="py-3 px-4 cursor-pointer hover:text-slate-800 dark:hover:text-white"
                    onClick={() => {
                      setSortField('confidence');
                      setSortAsc(!sortAsc);
                    }}
                  >
                    <div className="flex items-center gap-1">
                      <span>Confidence</span>
                      <ArrowUpDown size={11} />
                    </div>
                  </th>
                  <th className="py-3 px-4">Time</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#272B35]/60 text-xs">
                {filteredAlerts.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-400">
                      No intrusion alerts match the current filter criteria.
                    </td>
                  </tr>
                ) : (
                  filteredAlerts.map((alert: IntrusionAlert) => (
                    <tr
                      key={alert.id}
                      onClick={() => handleRowClick(alert.id)}
                      className="group cursor-pointer hover:bg-slate-50 dark:hover:bg-[#222630] transition-colors"
                    >
                      <td className="py-3 px-4">
                        <SeverityBadge severity={alert.severity} />
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-800 dark:text-slate-200">
                        {alert.sourceIp} <span className="text-slate-400">→</span> {alert.destIp}
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">
                        {alert.attackType}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-16 h-1.5 bg-slate-200 dark:bg-[#272A34] rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${alert.confidence >= 80 ? 'bg-red-500 dark:bg-[#F87171]' : 'bg-slate-500'}`}
                              style={{ width: `${alert.confidence}%` }}
                            />
                          </div>
                          <span className="font-mono text-xs text-slate-700 dark:text-slate-300">
                            {alert.confidence}%
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-500 dark:text-slate-400">
                        {alert.timestamp}
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge status={alert.status} />
                      </td>
                      <td className="py-3 px-4 text-right text-slate-400 group-hover:text-slate-700 dark:group-hover:text-white group-hover:translate-x-0.5 transition-all">
                        <ChevronRight size={15} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
