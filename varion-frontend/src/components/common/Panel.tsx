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
      className={`hud-panel hud-corner rounded-2xl overflow-hidden flex flex-col ${className}`}
    >
      {/* High-Tech Cyber Command Header */}
      {(title || statusLabel || actions) && (
        <div className={`px-5 py-3.5 border-b border-cyan-500/20 bg-gradient-to-r from-slate-950/90 via-[#070D1F]/90 to-slate-950/90 flex items-center justify-between gap-3 shrink-0 ${headerClassName}`}>
          <div className="flex items-center gap-3 truncate">
            {/* Glowing Technical Pulse LED */}
            <span className="w-2 h-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF] shrink-0 inline-block animate-pulse" />
            
            {title && (
              <h2 className="text-xs font-mono font-bold tracking-widest text-white uppercase truncate flex items-center gap-2">
                <span>{title}</span>
              </h2>
            )}
            
            {statusLabel && (
              <span className="text-[10px] font-mono font-bold text-cyan-300 px-2 py-0.5 rounded bg-cyan-950/50 border border-cyan-500/40 tracking-wider shadow-sm">
                {statusLabel}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {actions}
            {sourceLabel && (
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider hidden sm:inline px-2 py-0.5 rounded bg-slate-900/60 border border-slate-800">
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
