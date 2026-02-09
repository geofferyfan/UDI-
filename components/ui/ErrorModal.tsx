import React from 'react';
import { TechnicalText } from './TechnicalText';

interface ErrorModalProps {
  onClose: () => void;
}

export const ErrorModal: React.FC<ErrorModalProps> = ({ onClose }) => {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-md mx-4 bg-[#141414]/90 border border-[#FF3D00] shadow-[0_0_50px_rgba(255,61,0,0.3)]"
        style={{ clipPath: 'polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-[#FF3D00]/10 p-4 border-b border-[#FF3D00]/30">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#FF3D00] animate-pulse"></div>
            <TechnicalText color="crimson" className="text-lg">VALIDATION ERROR // 验证失败</TechnicalText>
          </div>
          <button 
            onClick={onClose}
            className="text-[#FF3D00] hover:text-white transition-colors p-1"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-8 flex flex-col items-center gap-4 text-center">
          <div className="w-16 h-16 border-2 border-[#FF3D00] rounded-full flex items-center justify-center mb-2 bg-[#FF3D00]/5">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FF3D00" strokeWidth="2">
              <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          
          <div className="space-y-1">
             <h2 className="text-2xl font-bold text-white tracking-wider">READ FAILED</h2>
             <p className="text-[#FF3D00] font-mono text-sm">无效的数据格式 / INVALID DATA FORMAT</p>
          </div>

          <p className="text-gray-400 text-xs font-mono max-w-[80%] leading-relaxed">
            The scanner was unable to decode the UDI sequence. Please ensure the barcode is clean and unobstructed.
            <br/>
            无法解析UDI序列，请确保条码清晰无遮挡。
          </p>

          <div className="w-full h-[1px] bg-[#FF3D00]/30 my-2"></div>

          <div className="flex justify-between w-full px-8">
             <TechnicalText color="dim">ERR_CODE</TechnicalText>
             <TechnicalText color="crimson">0x892A</TechnicalText>
          </div>
        </div>

        {/* Footer Action */}
        <div className="p-4 pt-0">
          <button
            onClick={onClose}
            className="w-full py-3 bg-[#FF3D00] hover:bg-[#FF5722] text-black font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
            style={{ clipPath: 'polygon(10px 0, 100% 0, 100% 100%, 0 100%, 0 10px)' }}
          >
            <span>DISMISS // 关闭警告</span>
          </button>
        </div>
      </div>
    </div>
  );
};