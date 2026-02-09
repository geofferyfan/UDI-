import React from 'react';

export const ScanlineOverlay: React.FC = () => {
  return (
    <div className="scanline pointer-events-none fixed inset-0 z-50 mix-blend-overlay opacity-30"></div>
  );
};
