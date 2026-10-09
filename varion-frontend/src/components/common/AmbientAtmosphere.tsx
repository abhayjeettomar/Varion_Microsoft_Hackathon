import React from 'react';

export const AmbientAtmosphere: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none" aria-hidden="true">
      {/* 1. Deep Space Cyber Command Radial Illumination (Zero GPU blur, pure gradient) */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 18% 12%, rgba(0, 240, 255, 0.06) 0%, transparent 45%),
            radial-gradient(circle at 82% 16%, rgba(139, 92, 246, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 50% 85%, rgba(0, 240, 255, 0.03) 0%, transparent 55%),
            #030712
          `
        }}
      />

      {/* 2. Micro-dot Technical Matrix (Subtle, crisp, zero lag) */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(rgba(0, 240, 255, 0.18) 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
      />

      {/* 3. Top Cybernetic Edge Horizon Beam */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00F0FF]/60 to-transparent" />
    </div>
  );
};
