import React, { useState, useRef, useEffect } from 'react';
import { HUDFrame } from './components/layout/HUDFrame';
import { ScanlineOverlay } from './components/ui/ScanlineOverlay';
import { Reticle } from './components/scanner/Reticle';
import { LogEntryItem } from './components/log/LogEntryItem';
import { ActionControls } from './components/controls/ActionControls';
import { ErrorModal } from './components/ui/ErrorModal';
import { SystemState, LogEntry } from './types';
import { MOCK_PRODUCTS } from './constants';
import { TechnicalText } from './components/ui/TechnicalText';

const App: React.FC = () => {
  const [systemState, setSystemState] = useState<SystemState>(SystemState.IDLE);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [currentMock, setCurrentMock] = useState(MOCK_PRODUCTS[0]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStream, setHasStream] = useState(false);
  
  // Camera Logic
  const enableCamera = async () => {
    if (hasStream) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setHasStream(true);
      }
    } catch (err) {
      console.error("Camera access denied:", err);
      // Fallback or alert could go here
    }
  };

  // Simulation Logic
  const startScan = async () => {
    if (systemState !== SystemState.IDLE && systemState !== SystemState.COMPLETED && systemState !== SystemState.ERROR) return;
    
    // Attempt to start camera
    await enableCamera();

    // Pick random product
    const randomProduct = MOCK_PRODUCTS[Math.floor(Math.random() * MOCK_PRODUCTS.length)];
    setCurrentMock(randomProduct);

    setSystemState(SystemState.SCANNING);

    // Timeline for simulation
    setTimeout(() => {
      setSystemState(SystemState.DETECTED);
      
      setTimeout(() => {
        setSystemState(SystemState.LINKING);
        
        setTimeout(() => {
          setSystemState(SystemState.COMPLETED);
          addLog(randomProduct, 'SUCCESS');
        }, 1200); // Animation duration for link
      }, 1000); // Duration for detection pause
    }, 2000); // Duration for scanning
  };

  const forceError = async () => {
    if (systemState !== SystemState.IDLE && systemState !== SystemState.COMPLETED && systemState !== SystemState.ERROR) return;
    
    await enableCamera();
    setSystemState(SystemState.SCANNING);
    
    setTimeout(() => {
      setSystemState(SystemState.ERROR);
      addLog({
        name: "INVALID CODE // 无效条码",
        di: "ERR-NULL",
        lot: "???",
        exp: "???"
      }, 'ERROR');
    }, 1500);
  };

  const resetSystem = () => {
      setSystemState(SystemState.IDLE);
  };

  const addLog = (product: any, status: 'SUCCESS' | 'ERROR') => {
    const newEntry: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      productName: product.name,
      di: product.di,
      pi: product.di, // Mock logic
      lot: product.lot,
      exp: product.exp,
      status
    };
    setLogs(prev => [newEntry, ...prev].slice(0, 5)); // Keep last 5
  };

  return (
    <div className="relative w-full h-screen bg-[#141414] overflow-hidden flex flex-col items-center justify-center selection:bg-[#00E5FF] selection:text-black">
      
      {/* Video Background Layer */}
      <video 
        ref={videoRef}
        playsInline
        muted
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${hasStream ? 'opacity-100' : 'opacity-0'}`}
      />
      
      {/* Dark Overlay for UI readability if camera is on */}
      <div className={`absolute inset-0 bg-black/40 transition-opacity ${hasStream ? 'opacity-100' : 'opacity-0'}`}></div>

      <ScanlineOverlay />
      
      {/* Main HUD Frame */}
      <HUDFrame systemState={systemState} />
      
      {/* Error Modal */}
      {systemState === SystemState.ERROR && (
        <ErrorModal onClose={resetSystem} />
      )}

      {/* Central Viewport (Scanner) */}
      <main className="relative z-20 flex-grow flex flex-col items-center justify-center w-full max-w-4xl pointer-events-none">
         <div className="w-full h-[60vh] relative">
            <Reticle state={systemState} mockData={{ di: currentMock.di, pi: currentMock.lot }} />
         </div>

         {/* Control Deck */}
         <div className="mb-8 z-30 pointer-events-auto">
            <ActionControls 
                systemState={systemState} 
                onScan={startScan} 
                onError={forceError} 
                onReset={resetSystem}
            />
         </div>
      </main>

      {/* Bottom Log Console */}
      <div className="absolute bottom-16 w-full max-w-2xl px-4 z-20">
         <div className="mb-2 flex items-center gap-2">
             <div className="w-2 h-2 bg-[#00E5FF]"></div>
             <TechnicalText>>> SYSTEM_LOG // 系统日志</TechnicalText>
         </div>
         <div className="flex flex-col gap-2 max-h-48 overflow-y-auto scrollbar-hide mask-image-b">
            {logs.length === 0 && (
                <div className="text-[#607D8B]/50 font-mono text-sm border border-dashed border-[#607D8B]/30 p-4">
                    // NO SCAN DATA // 无扫描数据
                </div>
            )}
            {logs.map((log, index) => (
              <LogEntryItem key={log.id} entry={log} isLatest={index === 0} />
            ))}
         </div>
      </div>
      
      {/* Glitch Effect Overlay on Error */}
      {systemState === SystemState.ERROR && (
          <div className="absolute inset-0 bg-[#FF3D00]/10 mix-blend-color-dodge pointer-events-none z-40 glitch-active"></div>
      )}
    </div>
  );
};

export default App;