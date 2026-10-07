import React from 'react';
import { SeverityLevel } from '../../content/projectFacts';

interface SeverityBadgeProps {
  level: SeverityLevel;
  size?: 'sm' | 'md';
  className?: string;
}

export const SeverityBadge: React.FC<SeverityBadgeProps> = ({ level, size = 'md', className = '' }) => {
  // PART 2 Requirement:
  // "Critical = filled diamond + 'CRITICAL'
  //  High = triangle + 'HIGH'
  //  Warning = hollow triangle + 'WARNING'
  //  Nominal = circle + 'NOMINAL'
  //  Info = square + 'INFO'
  //  Never colour alone."

  let colorClasses = 'border-sky-300 dark:border-sky-500/40 text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/40';
  let shapeIcon = null;

  switch (level) {
    case 'CRITICAL':
      colorClasses = 'border-red-300 dark:border-red-500/40 text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40';
      shapeIcon = (
        <svg className="w-2.5 h-2.5 fill-red-600 dark:fill-red-400 shrink-0" viewBox="0 0 10 10" aria-hidden="true">
          <polygon points="5,0 10,5 5,10 0,5" />
        </svg>
      );
      break;

    case 'HIGH':
      colorClasses = 'border-orange-300 dark:border-orange-500/40 text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/40';
      shapeIcon = (
        <svg className="w-2.5 h-2.5 fill-orange-600 dark:fill-orange-400 shrink-0" viewBox="0 0 10 10" aria-hidden="true">
          <polygon points="5,1 9.5,9 0.5,9" />
        </svg>
      );
      break;

    case 'WARNING':
      colorClasses = 'border-amber-300 dark:border-amber-500/40 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40';
      shapeIcon = (
        <svg className="w-2.5 h-2.5 stroke-amber-700 dark:stroke-amber-300 fill-none stroke-[1.5] shrink-0" viewBox="0 0 10 10" aria-hidden="true">
          <polygon points="5,1.5 9,8.5 1,8.5" />
        </svg>
      );
      break;

    case 'NOMINAL':
      colorClasses = 'border-emerald-300 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40';
      shapeIcon = (
        <svg className="w-2.5 h-2.5 fill-emerald-600 dark:fill-emerald-400 shrink-0" viewBox="0 0 10 10" aria-hidden="true">
          <circle cx="5" cy="5" r="4" />
        </svg>
      );
      break;

    case 'INFO':
    default:
      colorClasses = 'border-sky-300 dark:border-sky-500/40 text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/40';
      shapeIcon = (
        <svg className="w-2.5 h-2.5 fill-sky-600 dark:fill-sky-400 shrink-0" viewBox="0 0 10 10" aria-hidden="true">
          <rect x="1" y="1" width="8" height="8" rx="1" />
        </svg>
      );
      break;
  }

  const sizeClasses = size === 'sm' ? 'text-xs px-2.5 py-1 gap-1.5 font-semibold' : 'text-sm px-3 py-1.5 gap-2 font-bold';

  return (
    <span
      className={`inline-flex items-center font-mono font-medium rounded border tracking-wider select-none transition-colors ${colorClasses} ${sizeClasses} ${className}`}
      role="status"
      aria-label={`Severity: ${level}`}
    >
      {shapeIcon}
      <span>{level}</span>
    </span>
  );
};
