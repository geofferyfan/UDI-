import React from 'react';
import { SystemState } from '../../types';

interface ActionControlsProps {
  systemState: SystemState;
  onScan: () => void;
  onError: () => void;
  onReset: () => void;
}

export const ActionControls: React.FC<ActionControlsProps> = ({ systemState, onScan, onError, onReset }) => {
  const isIdle = systemState === SystemState.IDLE || systemState === SystemState.COMPLETED || systemState === SystemState.ERROR;

  return (
    <div className="flex gap-4 pointer-events-auto">
      <button
        onClick={onScan}
        disabled={!isIdle}
        className={`
          group relative px-8 py-3 font-bold tracking-widest text-sm uppercase transition-all
          ${!isIdle ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#00E5FF]/10 cursor-pointer'}
          text-[#00E5FF] border border-[#00E5FF]
        `}
        style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
      >
        <span className="relative z-10 flex flex-col items-center leading-none">
          <span>ACTIVATE SCANNER</span>
          <span className="text-[10px] opacity-70">启动扫描</span>
        </span>
        <div className="absolute inset-0 bg-[#00E5FF] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left -z-0 opacity-10"></div>
      </button>

      <button
        onClick={onError}
        disabled={!isIdle}
        className={`
          group relative px-6 py-3 font-bold tracking-widest text-sm uppercase transition-all
          ${!isIdle ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#FF3D00]/10 cursor-pointer'}
          text-[#FF3D00] border border-[#FF3D00]
        `}
        style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
      >
        <span className="relative z-10 flex flex-col items-center leading-none">
          <span>TEST ERROR</span>
          <span className="text-[10px] opacity-70">测试异常</span>
        </span>
      </button>
      
      {systemState === SystemState.ERROR && (
         <button
         onClick={onReset}
         className="px-6 py-3 font-bold bg-[#FF3D00] text-black hover:bg-white transition-colors"
         style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
       >
         <span className="flex flex-col items-center leading-none">
            <span>RESET</span>
            <span className="text-[10px]">重置</span>
         </span>
       </button>
      )}
    </div>
  );
};