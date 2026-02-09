import React from 'react';
import { LogEntry } from '../../types';
import { TechnicalText } from '../ui/TechnicalText';

interface LogEntryItemProps {
  entry: LogEntry;
  isLatest?: boolean;
}

export const LogEntryItem: React.FC<LogEntryItemProps> = ({ entry, isLatest = false }) => {
  const isError = entry.status === 'ERROR';
  
  // Custom clip path for the "Cartridge" look
  const clipStyle = {
    clipPath: 'polygon(0 0, 100% 0, 100% 70%, 98% 100%, 0 100%)'
  };

  return (
    <div 
      className={`relative w-full mb-2 p-2 border-l-4 transition-all duration-300
        ${isLatest ? 'opacity-100 translate-x-0' : 'opacity-60 translate-x-2'}
        ${isError ? 'border-[#FF3D00] bg-[#FF3D00]/10' : 'border-[#00E5FF] bg-[#00E5FF]/5'}
      `}
      style={clipStyle}
    >
      <div className="flex justify-between items-center">
        <div className="flex flex-col">
          <h3 className={`font-bold text-lg tracking-tight ${isError ? 'text-[#FF3D00]' : 'text-white'}`}>
             {entry.productName}
          </h3>
          <div className="flex gap-4">
             <TechnicalText className="text-[10px]">LOT: {entry.lot}</TechnicalText>
             <TechnicalText className="text-[10px]">EXP: {entry.exp}</TechnicalText>
          </div>
        </div>
        
        <div className="flex flex-col items-end">
           <TechnicalText color={isError ? 'crimson' : 'cyan'}>
             {isError ? 'FAIL // 失败' : 'UPLOAD: OK // 上传成功'}
           </TechnicalText>
           <span className="text-[10px] text-[#607D8B] font-mono">{entry.timestamp}</span>
        </div>
      </div>
      
      {/* Decorative Line */}
      <div className="absolute bottom-0 right-0 w-8 h-[2px] bg-white/20"></div>
    </div>
  );
};