
import React, { useState } from 'react';
import { Monitor, Cpu, Network, ShieldCheck, Search, Plus, Filter, WindowsIcon, Apple, Terminal } from 'lucide-react';
import { Session } from '../types';

interface DashboardProps {
  sessions: Session[];
  onConnect: (session: Session) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ sessions, onConnect }) => {
  const [search, setSearch] = useState('');
  const [idInput, setIdInput] = useState('');

  const stats = [
    { label: 'Active Sessions', value: '42', icon: <Monitor className="w-5 h-5 text-blue-500" /> },
    { label: 'Avg Latency', value: '18ms', icon: <Network className="w-5 h-5 text-emerald-500" /> },
    { label: 'Encrypted Nodes', value: '12', icon: <ShieldCheck className="w-5 h-5 text-purple-500" /> },
    { label: 'CPU Usage', value: '12%', icon: <Cpu className="w-5 h-5 text-orange-500" /> },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-panel rounded-2xl p-6 border border-slate-800 flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
              <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
            </div>
            <div className="p-3 bg-slate-900 rounded-xl">
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Device List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Recent Connections</h2>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="text" 
                  placeholder="Filter devices..." 
                  className="bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-64"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <button className="p-2 bg-slate-900 border border-slate-800 rounded-lg hover:bg-slate-800 transition-colors">
                <Filter className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {sessions
              .filter(s => s.alias.toLowerCase().includes(search.toLowerCase()) || s.id.includes(search))
              .map((session) => (
                <div 
                  key={session.id} 
                  className="glass-panel p-4 rounded-xl border border-slate-800 hover:border-blue-500/30 transition-all flex items-center justify-between group cursor-pointer"
                  onClick={() => onConnect(session)}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg ${session.os === 'windows' ? 'bg-blue-500/10 text-blue-500' : session.os === 'macos' ? 'bg-slate-100/10 text-slate-100' : 'bg-orange-500/10 text-orange-500'}`}>
                      {session.os === 'windows' && <Monitor className="w-5 h-5" />}
                      {session.os === 'macos' && <Apple className="w-5 h-5" />}
                      {session.os === 'linux' && <Terminal className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-100">{session.alias}</h4>
                      <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                        <span className="font-mono">{session.id}</span>
                        <span>•</span>
                        <span>{session.ip}</span>
                        <span>•</span>
                        <span className={`flex items-center gap-1 ${session.status === 'online' ? 'text-emerald-400' : 'text-slate-500'}`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${session.status === 'online' ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`}></div>
                          {session.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">Last connected {session.lastConnected}</span>
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg transition-all shadow-lg shadow-blue-600/20 active:scale-95">
                      Connect
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Quick Connect & Security */}
        <div className="space-y-8">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800">
            <h3 className="text-lg font-bold mb-4">Start New Session</h3>
            <p className="text-sm text-slate-400 mb-6">Enter the 9-digit AnyConnect ID of the computer you want to control.</p>
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="Ex: 123-456-789"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xl font-mono text-center tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500/50 uppercase"
                value={idInput}
                onChange={(e) => setIdInput(e.target.value)}
              />
              <button 
                disabled={idInput.length < 9}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-bold rounded-xl transition-all shadow-xl shadow-blue-600/20 active:scale-[0.98]"
              >
                Establish Secure Tunnel
              </button>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-slate-800 bg-gradient-to-br from-indigo-900/10 to-transparent">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-blue-400" />
              Unattended Access
            </h3>
            <p className="text-sm text-slate-400 mb-4">Deploy a permanent access host for servers or remote workstations without user intervention.</p>
            <button className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold rounded-lg border border-slate-700 transition-all">
              Download Installer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Apple: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 384 512" width="100%" height="100%" fill="currentColor" className={className}>
    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
  </svg>
);

export default Dashboard;
