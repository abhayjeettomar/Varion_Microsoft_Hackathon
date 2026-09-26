import React from 'react';
import { Severity, AlertStatus } from '../../types';

export const SeverityBadge: React.FC<{ severity: Severity; size?: 'sm' | 'md' }> = ({ severity, size = 'sm' }) => {
  const sizeClasses = size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs font-semibold';
  
  if (severity === 'High') {
    return (
      <span className={`inline-flex items-center justify-center font-medium rounded border ${sizeClasses} bg-red-950/30 dark:bg-[#3B1C24] text-red-500 dark:text-[#F87171] border-red-500/30 dark:border-[#752535]`}>
        High
      </span>
    );
  }
  if (severity === 'Medium') {
    return (
      <span className={`inline-flex items-center justify-center font-medium rounded border ${sizeClasses} bg-amber-950/30 dark:bg-[#382D18] text-amber-500 dark:text-[#FBBF24] border-amber-500/30 dark:border-[#6D541C]`}>
        Medium
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center justify-center font-medium rounded border ${sizeClasses} bg-blue-950/30 dark:bg-[#1C2A3D] text-blue-500 dark:text-[#60A5FA] border-blue-500/30 dark:border-[#234873]`}>
      Low
    </span>
  );
};

export const StatusBadge: React.FC<{ status: AlertStatus }> = ({ status }) => {
  const getStyle = () => {
    switch (status) {
      case 'New':
        return 'text-slate-600 dark:text-slate-400 font-medium';
      case 'Reviewing':
        return 'text-blue-600 dark:text-blue-400 font-medium';
      case 'Dismissed':
        return 'text-slate-400 dark:text-slate-500 line-through';
      case 'Escalated':
        return 'text-red-600 dark:text-red-400 font-medium';
    }
  };

  return <span className={`text-xs ${getStyle()}`}>{status}</span>;
};
