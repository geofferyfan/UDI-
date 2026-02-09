import React, { useEffect, useState } from 'react';
import { Coordinates, SystemState } from '../../types';
import { TechnicalText } from '../ui/TechnicalText';

interface HUDFrameProps {
  systemState: string;
}

export const HUDFrame: React.FC<HUDFrameProps> = ({ systemState }) => {
  const [coords, setCoords] = useState<Coordinates>({ x: 0, y: 0, z: 12 });
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateCoords = () => {
      setCoords(prev => ({
        x: Math.floor(Math.random() * 999),
        y: Math.floor(Math.random() * 999),
        z: prev.z
      }));
      const now = new Date();
      setTime(`${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`);
    };

    const interval = setInterval(updateCoords, 1000);
    return () => clearInterval(interval);
  }, []);

  const borderColor = systemState === 'ERROR' ? 'border-[#FF3D00]' : 'border-[#607D8B]';
  const glowClass = systemState === 'ERROR' ? 'shadow-[0_0_20px_rgba(255,61,0,0.3)]' : '';

  const getStateLabel = (state: string) => {
    switch (state) {
      case SystemState.IDLE: return '>> STANDBY // 待机';
      case SystemState.SCANNING: return '>> SCANNING // 扫描中';
      case SystemState.DETECTED: return '>> DETECTED // 识别成功';
      case SystemState.LINKING: return '>> PROCESSING // 数据处理';
      case SystemState.COMPLETED: return '>> VERIFIED // 验证通过';
      case SystemState.ERROR: return '>> ERROR // 异常';
      default: return `>> ${state}`;
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-10 p-4 md:p-8 flex flex-col justify-between overflow-hidden">
      
      {/* Background Grid */}
      <div className="absolute inset-0 grid-bg opacity-20 -z-10"></div>
      
      {/* Top Bar */}
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-1">
           {/* Top Left Corner Anchor */}
           <div className={`w-32 h-8 border-l-2 border-t-2 ${borderColor} ${glowClass} relative`}>
              <div className="absolute -top-[5px] -left-[5px] w-2 h-2 bg-white/20"></div>
              <div className="absolute top-2 left-2">
                 <TechnicalText color={systemState === 'ERROR' ? 'crimson' : 'cyan'}>UDI-LINK // 医疗终端</TechnicalText>
              </div>
           </div>
           <TechnicalText>SYS.VER.4.2.1 // 在线 ONLINE</TechnicalText>
        </div>

        <div className="flex flex-col items-end gap-1">
           {/* Top Right Anchor */}
           <div className={`w-16 h-8 border-r-2 border-t-2 ${borderColor} relative`}>
             <div className="absolute -top-[5px] -right-[5px] w-2 h-2 bg-white/20"></div>
           </div>
           <TechnicalText>{time} // UTC+0 // 时间</TechnicalText>
           <div className="flex gap-2 mt-2">
             <div className={`h-1 w-8 ${systemState === 'SCANNING' ? 'bg-[#00E5FF] animate-pulse' : 'bg-[#607D8B]/30'}`}></div>
             <div className={`h-1 w-8 ${systemState === 'LINKING' ? 'bg-[#00E5FF] animate-pulse' : 'bg-[#607D8B]/30'}`}></div>
             <div className={`h-1 w-8 ${systemState === 'COMPLETED' ? 'bg-[#00E5FF]' : 'bg-[#607D8B]/30'}`}></div>
           </div>
        </div>
      </div>

      {/* Side Scales */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 h-64 w-2 border-r border-[#607D8B]/20 flex flex-col justify-between py-2">
         {[...Array(10)].map((_, i) => (
           <div key={i} className="w-1 h-[1px] bg-[#607D8B]/50 ml-auto"></div>
         ))}
      </div>
      <div className="absolute right-8 top-1/2 -translate-y-1/2 h-64 w-2 border-l border-[#607D8B]/20 flex flex-col justify-between py-2">
         {[...Array(10)].map((_, i) => (
           <div key={i} className="w-1 h-[1px] bg-[#607D8B]/50 mr-auto"></div>
         ))}
      </div>

      {/* Bottom Bar */}
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-1">
           <div className={`w-16 h-8 border-l-2 border-b-2 ${borderColor} relative`}>
              <div className="absolute -bottom-[5px] -left-[5px] w-2 h-2 bg-white/20"></div>
           </div>
           <TechnicalText>POS: [X:{coords.x}, Y:{coords.y}, Z:{coords.z}] // 坐标</TechnicalText>
        </div>

        <div className="flex flex-col items-end gap-1">
            <TechnicalText color={systemState === 'ERROR' ? 'crimson' : 'cyan'}>
                {getStateLabel(systemState)}
            </TechnicalText>
            <div className={`w-32 h-8 border-r-2 border-b-2 ${borderColor} ${glowClass} relative`}>
              <div className="absolute -bottom-[5px] -right-[5px] w-2 h-2 bg-white/20"></div>
            </div>
        </div>
      </div>
    </div>
  );
};