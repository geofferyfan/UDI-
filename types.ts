export enum SystemState {
  IDLE = 'IDLE',         // Standard wait state
  SCANNING = 'SCANNING', // Active searching
  DETECTED = 'DETECTED', // Found targets (DI/PI)
  LINKING = 'LINKING',   // Merging animation
  COMPLETED = 'COMPLETED', // Success result
  ERROR = 'ERROR'        // Protocol breach
}

export interface LogEntry {
  id: string;
  timestamp: string;
  productName: string;
  di: string;
  pi: string;
  lot: string;
  exp: string;
  status: 'SUCCESS' | 'ERROR';
}

export interface Coordinates {
  x: number;
  y: number;
  z: number;
}
