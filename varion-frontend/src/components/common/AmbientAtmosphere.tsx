import React from 'react';

export const AmbientAtmosphere: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none" aria-hidden="true">
      {/* 1. Cyberpunk Grid Layer */}
      <div className="absolute inset-0 cyber-grid opacity-70" />

      {/* 2. Top Edge Neon Ticker Line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00F0FF]/60 to-transparent shadow-[0_0_10px_#00F0FF]" />

      {/* 3. Tactical Ambient Glow Orbs */}
      <div 
        className="absolute -top-32 left-1/4 w-[600px] h-[400px] rounded-full blur-[140px] opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00F0FF 0%, transparent 70%)' }}
      />
      <div 
        className="absolute top-1/3 -right-48 w-[650px] h-[500px] rounded-full blur-[160px] opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)' }}
      />
      <div 
        className="absolute -bottom-48 left-10 w-[700px] h-[450px] rounded-full blur-[150px] opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00F0FF 0%, transparent 70%)' }}
      />

      {/* 4. Subtle Radial Vignette to focus eyes on center workspace */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 30%, transparent 40%, rgba(3, 7, 18, 0.7) 85%, #030712 100%)'
        }}
      />
    </div>
  );
};
