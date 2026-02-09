import React from 'react';
import { SystemState } from '../../types';
import { TargetLock } from './TargetLock';
import { TechnicalText } from '../ui/TechnicalText';

interface ReticleProps {
  state: SystemState;
  mockData: { di: string; pi: string; };
}

export const Reticle: React.FC<ReticleProps> = ({ state, mockData }) => {
  const isIdle = state === SystemState.IDLE;
  const isScanning = state === SystemState.SCANNING;
  const isDetected = state === SystemState.DETECTED || state === SystemState.LINKING || state === SystemState.COMPLETED;
  const isLinking = state === SystemState.LINKING;
  const isError = state === SystemState.ERROR;

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      
      {/* Central Rotating HUD Rings (Idle/Scanning) */}
      {!isDetected && !isError && (
        <div className="relative w-96 h-96 transition-all duration-700">
           {/* Outer Ring */}
           <div className={`absolute inset-0 border border-dashed border-[#607D8B]/30 rounded-full ${isScanning ? 'animate-spin' : 'animate-spin-slow'}`}></div>
           
           {/* Inner Segmented Ring */}
           <div className={`absolute inset-8 border-2 border-transparent border-t-[#00E5FF]/50 border-b-[#00E5FF]/50 rounded-full ${isScanning ? 'animate-spin-reverse duration-[1s]' : 'animate-spin-reverse'}`}></div>
           
           {/* Crosshair Center */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-[1px] bg-[#00E5FF]/80"></div>
              <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[1px] bg-[#00E5FF]/80"></div>
           </div>

           {/* Scanning Text */}
           <div className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 w-full text-center whitespace-nowrap">
             <TechnicalText animate={true}>
               {isScanning ? '>> SCANNING BARCODE... // 扫描条码...' : '>> READY TO SCAN // 准备就绪'}
             </TechnicalText>
           </div>
        </div>
      )}

      {/* Error Overlay - Minimal Visual Indicator (Text moved to Modal) */}
      {isError && (
        <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
           <div className="w-64 h-64 border border-[#FF3D00] rounded-full animate-ping"></div>
        </div>
      )}

      {/* Detection & Linking Phase */}
      {(isDetected) && (
        <div className="relative w-full h-full max-w-lg max-h-lg flex items-center justify-center">
            
            {/* Upper Lock (DI) */}
            <TargetLock 
               label={`DI: ${mockData.di}`} 
               type="DI" 
               position="top" 
               isLocked={true} 
            />

            {/* Linking Line Animation */}
            {isLinking && (
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[2px] h-32 overflow-hidden z-0">
                  <div className="w-full h-full bg-[#00E5FF]/20"></div>
                  <div className="absolute top-0 left-0 w-full h-1/2 bg-[#00E5FF] animate-pulse blur-[2px]"></div>
               </div>
            )}

            {/* Center Nexus (The Merge Event) */}
            {(isLinking || state === SystemState.COMPLETED) && (
              <div className="absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                 <div className={`w-0 h-0 bg-[#00E5FF] shadow-[0_0_50px_#00E5FF] transition-all duration-300 ease-out 
                    ${state === SystemState.COMPLETED ? 'w-48 h-48 opacity-0' : 'w-4 h-4 opacity-100'} rounded-full`}></div>
                 
                 {/* Diamond Success Graphic */}
                 {state === SystemState.COMPLETED && (
                    <div className="relative w-64 h-32 bg-black/80 border border-[#00E5FF] backdrop-blur-md flex flex-col items-center justify-center animate-[spin-reverse_0.2s_ease-out_reverse]">
                       {/* Cut Corners via visual elements or clip-path */}
                       <div className="absolute -top-1 -left-1 w-2 h-2 bg-[#00E5FF]"></div>
                       <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#00E5FF]"></div>
                       
                       <div className="text-[#00E5FF] text-4xl font-bold">VERIFIED</div>
                       <TechnicalText color="cyan">DATA CAPTURED // 数据已采集</TechnicalText>
                    </div>
                 )}
              </div>
            )}

            {/* Lower Lock (PI) */}
            <TargetLock 
               label={`PI: ${mockData.pi}`} 
               type="PI" 
               position="bottom" 
               isLocked={true} 
            />

        </div>
      )}
    </div>
  );
};