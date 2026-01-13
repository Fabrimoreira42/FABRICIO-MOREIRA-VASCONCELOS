
import React, { useState, useEffect } from 'react';
import { 
  Monitor, 
  Shield, 
  LayoutDashboard, 
  Settings, 
  Terminal, 
  Activity, 
  MousePointer2, 
  Keyboard, 
  MessageSquare, 
  FileUp, 
  ChevronRight,
  Info,
  Lock,
  Cpu,
  Wifi
} from 'lucide-react';
import { ViewMode, Session, ChatMessage } from './types';
import Dashboard from './components/Dashboard';
import RemoteViewer from './components/RemoteViewer';
import ArchitectureDocs from './components/ArchitectureDocs';
import SecuritySettings from './components/SecuritySettings';

const MOCK_SESSIONS: Session[] = [
  { id: '821-443-122', alias: 'Finance-Workstation-01', status: 'online', os: 'windows', ip: '192.168.1.45', lastConnected: '2 mins ago' },
  { id: '109-223-884', alias: 'Design-MBP-14', status: 'online', os: 'macos', ip: '10.0.0.12', lastConnected: '1 hour ago' },
  { id: '556-332-901', alias: 'Linux-Server-Cluster', status: 'busy', os: 'linux', ip: '172.16.0.5', lastConnected: 'Just now' },
  { id: '445-998-112', alias: 'Dev-Desktop-Ubuntu', status: 'offline', os: 'linux', ip: '192.168.1.15', lastConnected: '2 days ago' },
];

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewMode>(ViewMode.DASHBOARD);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);

  const navigateToSession = (session: Session) => {
    setSelectedSession(session);
    setActiveView(ViewMode.REMOTE_VIEW);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Sidebar */}
      <nav className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/20">
            <Monitor className="text-white w-6 h-6" />
          </div>
          <span className="font-bold text-xl tracking-tight">AnyConnect<span className="text-blue-500 font-black italic">PRO</span></span>
        </div>

        <div className="flex-1 px-4 py-6 space-y-2">
          <NavItem 
            icon={<LayoutDashboard className="w-5 h-5" />} 
            label="Dashboard" 
            active={activeView === ViewMode.DASHBOARD}
            onClick={() => setActiveView(ViewMode.DASHBOARD)}
          />
          <NavItem 
            icon={<Info className="w-5 h-5" />} 
            label="Architecture" 
            active={activeView === ViewMode.ARCHITECTURE}
            onClick={() => setActiveView(ViewMode.ARCHITECTURE)}
          />
          <NavItem 
            icon={<Shield className="w-5 h-5" />} 
            label="Security" 
            active={activeView === ViewMode.SECURITY}
            onClick={() => setActiveView(ViewMode.SECURITY)}
          />
        </div>

        <div className="p-4 border-t border-slate-800">
          <div className="glass-panel rounded-lg p-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-700 overflow-hidden">
              <img src="https://picsum.photos/32/32" alt="Avatar" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold truncate">Senior Architect</p>
              <p className="text-[10px] text-slate-500 uppercase">Pro License</p>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-950">
        <header className="sticky top-0 z-30 h-16 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-8">
          <h1 className="text-lg font-semibold text-slate-100">
            {activeView === ViewMode.DASHBOARD && "Command Center"}
            {activeView === ViewMode.REMOTE_VIEW && `Session: ${selectedSession?.alias}`}
            {activeView === ViewMode.ARCHITECTURE && "System Architecture Design"}
            {activeView === ViewMode.SECURITY && "Global Security Policies"}
          </h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 rounded-full border border-slate-800">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-xs font-medium text-slate-300">Relay Node: Frankfurt-01</span>
            </div>
            <button className="p-2 hover:bg-slate-800 rounded-full transition-colors">
              <Settings className="w-5 h-5 text-slate-400" />
            </button>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          {activeView === ViewMode.DASHBOARD && (
            <Dashboard sessions={MOCK_SESSIONS} onConnect={navigateToSession} />
          )}
          {activeView === ViewMode.REMOTE_VIEW && selectedSession && (
            <RemoteViewer session={selectedSession} onClose={() => setActiveView(ViewMode.DASHBOARD)} />
          )}
          {activeView === ViewMode.ARCHITECTURE && (
            <ArchitectureDocs />
          )}
          {activeView === ViewMode.SECURITY && (
            <SecuritySettings />
          )}
        </div>
      </main>
    </div>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode, label: string, active: boolean, onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
      active ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
    {active && <div className="ml-auto w-1 h-4 bg-blue-500 rounded-full"></div>}
  </button>
);

export default App;
