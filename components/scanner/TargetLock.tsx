import React from 'react';
import { TechnicalText } from '../ui/TechnicalText';

interface TargetLockProps {
  label: string;
  type: 'DI' | 'PI';
  position: 'top' | 'bottom';
  isLocked: boolean;
}

export const TargetLock: React.FC<TargetLockProps> = ({ label, type, position, isLocked }) => {
  if (!isLocked) return null;

  return (
    <div className={`absolute left-1/2 -translate-x-1/2 w-64 h-24 transition-all duration-500 ease-out
        ${position === 'top' ? '-translate-y-32' : 'translate-y-8'}
    `}>
      {/* Brackets */}
      <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-[#00E5FF]"></div>
      <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-[#00E5FF]"></div>
      <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-[#00E5FF]"></div>
      <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-[#00E5FF]"></div>
      
      {/* Label Tag */}
      <div className="absolute -top-6 left-0 bg-black/80 px-2 py-0.5 border border-[#00E5FF]/30 backdrop-blur-sm"
           style={{ clipPath: 'polygon(0 0, 100% 0, 95% 100%, 0% 100%)' }}>
        <TechnicalText color="cyan">// {type === 'DI' ? 'UDI-DI (设备标识)' : 'UDI-PI (生产标识)'}</TechnicalText>
      </div>

      {/* Content Mock */}
      <div className="w-full h-full flex items-center justify-center bg-[#00E5FF]/5">
         <div className="w-[90%] h-[20%] bg-white/10 flex items-center gap-1 overflow-hidden">
            {[...Array(12)].map((_, i) => (
                <div key={i} className="h-full w-1 bg-white/40"></div>
            ))}
         </div>
      </div>

      {/* Code Text */}
      <div className="absolute -bottom-6 right-0">
          <TechnicalText>{label}</TechnicalText>
      </div>
    </div>
  );
};