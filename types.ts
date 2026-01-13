
export interface Session {
  id: string;
  alias: string;
  status: 'online' | 'offline' | 'busy';
  os: 'windows' | 'macos' | 'linux';
  ip: string;
  lastConnected: string;
}

export interface ChatMessage {
  id: string;
  sender: 'technician' | 'client';
  text: string;
  timestamp: Date;
}

export enum ViewMode {
  DASHBOARD = 'DASHBOARD',
  REMOTE_VIEW = 'REMOTE_VIEW',
  ARCHITECTURE = 'ARCHITECTURE',
  SECURITY = 'SECURITY'
}
