import React from 'react';

interface PanelProps {
  title?: string;
  sourceLabel?: string;
  statusLabel?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  headerClassName?: string;
}

export const Panel: React.FC<PanelProps> = ({
  title,
  sourceLabel,
  statusLabel,
  actions,
  children,
  className = '',
  bodyClassName = '',
  headerClassName = ''
}) => {
  return (
    <div
      className={`rounded-2xl border border-slate-800/80 bg-slate-900/40 overflow-hidden flex flex-col shadow-sm ${className}`}
    >
      {/* Modern Clean Header */}
      {(title || statusLabel || actions) && (
        <div className={`px-5 py-3 border-b border-slate-800/80 bg-slate-900/60 flex items-center justify-between gap-3 shrink-0 ${headerClassName}`}>
          <div className="flex items-center gap-2.5 truncate">
            {/* Subtle Pulse Indicator */}
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 inline-block animate-pulse" />
            
            {title && (
              <h2 className="text-xs font-semibold tracking-wide text-white uppercase truncate flex items-center gap-2">
                <span>{title}</span>
              </h2>
            )}
            
            {statusLabel && (
              <span className="text-[10px] font-medium text-cyan-300 px-2 py-0.5 rounded-md bg-cyan-950/40 border border-cyan-800/40">
                {statusLabel}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {actions}
            {sourceLabel && (
              <span className="text-[10px] font-mono text-slate-400 uppercase hidden sm:inline px-2 py-0.5 rounded bg-slate-800/60 border border-slate-700/60">
                {sourceLabel}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Main Panel Content */}
      <div className={`flex-1 relative ${bodyClassName}`}>
        {children}
      </div>
    </div>
  );
};
