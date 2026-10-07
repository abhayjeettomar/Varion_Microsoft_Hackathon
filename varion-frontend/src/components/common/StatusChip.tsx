import React from 'react';

interface StatusChipProps {
  label: string;
  variant?: 'neutral' | 'accent' | 'warning' | 'tag';
  className?: string;
}

export const StatusChip: React.FC<StatusChipProps> = ({ label, variant = 'neutral', className = '' }) => {
  let styleClasses = 'bg-slate-100 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800';

  if (variant === 'accent') {
    styleClasses = 'bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border-sky-300 dark:border-sky-500/30';
  } else if (variant === 'warning') {
    styleClasses = 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-500/30';
  } else if (variant === 'tag') {
    styleClasses = 'bg-slate-100 dark:bg-slate-950/90 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800/80 text-[10px]';
  }

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded border font-mono text-[11px] uppercase tracking-wider font-medium select-none transition-colors ${styleClasses} ${className}`}
    >
      {label}
    </span>
  );
};
