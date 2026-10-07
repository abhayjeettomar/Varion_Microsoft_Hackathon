import React from 'react';

interface AmbientAtmosphereProps {
  threatLevel?: 'CRITICAL' | 'HIGH' | 'WARNING' | 'NOMINAL';
}

export const AmbientAtmosphere: React.FC<AmbientAtmosphereProps> = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none" aria-hidden="true">
      {/* High-performance static ambient gradient (zero GPU raster cost, zero lag) */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(1200px 600px at 50% -50px, rgba(14, 165, 233, 0.04), transparent 80%), radial-gradient(900px 500px at 80% 40%, rgba(56, 189, 248, 0.02), transparent 70%)'
        }}
      />
    </div>
  );
};

