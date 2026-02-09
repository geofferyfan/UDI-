import React from 'react';

interface TechnicalTextProps {
  children: React.ReactNode;
  className?: string;
  color?: 'cyan' | 'amber' | 'crimson' | 'dim';
  animate?: boolean;
}

export const TechnicalText: React.FC<TechnicalTextProps> = ({ 
  children, 
  className = '', 
  color = 'dim',
  animate = false
}) => {
  const colorMap = {
    cyan: 'text-[#00E5FF]',
    amber: 'text-[#FFC107]',
    crimson: 'text-[#FF3D00]',
    dim: 'text-[#607D8B]'
  };

  return (
    <span className={`font-mono text-xs tracking-wider uppercase ${colorMap[color]} ${className} ${animate ? 'animate-pulse' : ''}`}>
      {children}
    </span>
  );
};
