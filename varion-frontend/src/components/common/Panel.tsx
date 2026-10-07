import React from 'react';

interface PanelProps {
  title?: string;
  sourceLabel?: string;
  statusLabel?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}

export const Panel: React.FC<PanelProps> = ({
  title,
  sourceLabel,
  statusLabel,
  actions,
  children,
  className = '',
  bodyClassName = ''
}) => {
  return (
    <div
      className={`rounded-xl bg-white dark:bg-[#0c121e] border border-slate-200 dark:border-slate-800/80 transition-colors shadow-sm overflow-hidden flex flex-col ${className}`}
    >
      {/* Clean Enterprise Header */}
      {(title || statusLabel || actions) && (
        <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50/80 dark:bg-[#090d15] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 truncate">
            {title && (
              <h2 className="text-sm font-bold font-sans tracking-wide text-slate-900 dark:text-slate-100 uppercase truncate">
                {title}
              </h2>
            )}
            {statusLabel && (
              <span className="text-xs font-mono font-medium text-slate-700 dark:text-slate-300 px-2.5 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800">
                {statusLabel}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {actions}
            {sourceLabel && (
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider hidden sm:inline">
                {sourceLabel}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Main Panel Content */}
      <div className={`flex-1 ${bodyClassName}`}>
        {children}
      </div>
    </div>
  );
};
