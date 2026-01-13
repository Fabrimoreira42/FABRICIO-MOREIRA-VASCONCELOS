
import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  ChevronRight, 
  Terminal, 
  Activity, 
  MousePointer2, 
  Keyboard, 
  MessageSquare, 
  FileUp, 
  Maximize,
  RefreshCw,
  Send,
  Zap,
  HardDrive,
  Settings,
  // Fix: Add missing icons to imports
  Monitor,
  Cpu,
  Wifi
} from 'lucide-react';
import { Session, ChatMessage } from '../types';
import { getDiagnosticHelp } from '../services/geminiService';

interface RemoteViewerProps {
  session: Session;
  onClose: () => void;
}

const RemoteViewer: React.FC<RemoteViewerProps> = ({ session, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [activeTab, setActiveTab] = useState<'chat' | 'files' | 'logs'>('chat');
  const [isDiagnosticLoading, setIsDiagnosticLoading] = useState(false);
  const [diagnosticResult, setDiagnosticResult] = useState<string | null>(null);
  const [latency, setLatency] = useState(12);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Randomize latency slightly for realism
    const interval = setInterval(() => {
      setLatency(prev => Math.max(8, Math.min(60, prev + (Math.random() - 0.5) * 5)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const msg: ChatMessage = {
      id: Math.random().toString(36).substr(2, 9),
      sender: 'technician',
      text: chatInput,
      timestamp: new Date()
    };
    setMessages([...messages, msg]);
    setChatInput('');
    
    // Auto-reply simulation
    setTimeout(() => {
      const reply: ChatMessage = {
        id: Math.random().toString(36).substr(2, 9),
        sender: 'client',
        text: 'Received. Checking the issue now.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, reply]);
    }, 1000);
  };

  const runDiagnostic = async () => {
    setIsDiagnosticLoading(true);
    const mockLogs = `
      [SYSTEM] ERROR: Disk I/O timeout on /dev/sda1
      [KERNEL] WARN: Page fault at 0x000034a1
      [APP] FATAL: Buffer overflow in networking service
      [MONITOR] High temperature detected on Core #3 (94°C)
    `;
    const result = await getDiagnosticHelp(mockLogs);
    setDiagnosticResult(result);
    setIsDiagnosticLoading(false);
    setActiveTab('logs');
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col gap-6 animate-in zoom-in-95 duration-300">
      <div className="flex-1 flex gap-6 min-h-0">
        {/* Remote Screen Sim */}
        <div className="flex-1 flex flex-col bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl relative">
          {/* Toolstrip */}
          <div className="h-12 bg-slate-800 border-b border-slate-700 flex items-center justify-between px-4">
            <div className="flex items-center gap-4">
              <span className="text-xs font-mono font-bold text-slate-300 bg-slate-700 px-2 py-1 rounded">H.265 / 60FPS</span>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Low Latency: {latency.toFixed(0)}ms</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-1.5 hover:bg-slate-700 rounded transition-colors" title="Control Mouse"><MousePointer2 className="w-4 h-4 text-blue-400" /></button>
              <button className="p-1.5 hover:bg-slate-700 rounded transition-colors" title="Control Keyboard"><Keyboard className="w-4 h-4 text-slate-400" /></button>
              <div className="w-px h-4 bg-slate-700 mx-2"></div>
              <button className="p-1.5 hover:bg-slate-700 rounded transition-colors"><Maximize className="w-4 h-4 text-slate-400" /></button>
              <button onClick={onClose} className="p-1.5 hover:bg-red-500/20 rounded transition-colors group">
                <X className="w-4 h-4 text-red-500 group-hover:text-red-400" />
              </button>
            </div>
          </div>

          {/* Canvas Wrapper */}
          <div className="flex-1 bg-black relative flex items-center justify-center group overflow-hidden">
             {/* Simulated Remote Desktop Desktop Wallpaper */}
             <div className="absolute inset-0 opacity-40 bg-gradient-to-tr from-indigo-900 via-blue-900 to-slate-900 blur-3xl"></div>
             
             {/* Mock Desktop Icons */}
             <div className="absolute top-8 left-8 space-y-8">
                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <div className="w-12 h-12 bg-blue-500/20 border border-blue-500/30 rounded-lg flex items-center justify-center backdrop-blur-md">
                    <Monitor className="w-6 h-6 text-blue-300" />
                  </div>
                  <span className="text-[10px] text-white/70">Computer</span>
                </div>
                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <div className="w-12 h-12 bg-emerald-500/20 border border-emerald-500/30 rounded-lg flex items-center justify-center backdrop-blur-md">
                    <Terminal className="w-6 h-6 text-emerald-300" />
                  </div>
                  <span className="text-[10px] text-white/70">Terminal</span>
                </div>
             </div>

             <div className="z-10 text-center">
                <div className="w-24 h-24 bg-blue-600/10 border border-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <Monitor className="w-10 h-10 text-blue-500" />
                </div>
                <h2 className="text-xl font-bold text-white mb-2">Secure P2P Linked</h2>
                <p className="text-slate-400 text-sm">Receiving encrypted stream from {session.alias}</p>
             </div>

             {/* Mouse Cursor Simulation */}
             <div className="absolute pointer-events-none transition-all duration-75" style={{ top: '40%', left: '60%' }}>
                <MousePointer2 className="w-5 h-5 text-white fill-blue-600 drop-shadow-lg rotate-[315deg]" />
             </div>
          </div>
        </div>

        {/* Side Panel (Chat / Logs / Files) */}
        <div className="w-96 flex flex-col bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
          <div className="flex border-b border-slate-800">
            <button 
              onClick={() => setActiveTab('chat')}
              className={`flex-1 py-3 text-sm font-semibold transition-all ${activeTab === 'chat' ? 'text-blue-400 border-b-2 border-blue-500 bg-blue-500/5' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Chat
            </button>
            <button 
              onClick={() => setActiveTab('logs')}
              className={`flex-1 py-3 text-sm font-semibold transition-all ${activeTab === 'logs' ? 'text-blue-400 border-b-2 border-blue-500 bg-blue-500/5' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Diagnostic
            </button>
            <button 
              onClick={() => setActiveTab('files')}
              className={`flex-1 py-3 text-sm font-semibold transition-all ${activeTab === 'files' ? 'text-blue-400 border-b-2 border-blue-500 bg-blue-500/5' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Files
            </button>
          </div>

          <div className="flex-1 min-h-0 relative">
            {activeTab === 'chat' && (
              <div className="h-full flex flex-col p-4">
                <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto mb-4 pr-2 custom-scrollbar">
                  {messages.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                      <MessageSquare className="w-12 h-12 mb-2" />
                      <p className="text-xs">No messages yet. Use chat to communicate with the client.</p>
                    </div>
                  )}
                  {messages.map((m) => (
                    <div key={m.id} className={`flex flex-col ${m.sender === 'technician' ? 'items-end' : 'items-start'}`}>
                      <div className={`max-w-[85%] px-3 py-2 rounded-xl text-sm ${m.sender === 'technician' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-slate-800 text-slate-200 rounded-bl-none'}`}>
                        {m.text}
                      </div>
                      <span className="text-[10px] text-slate-500 mt-1 uppercase tracking-tighter">
                        {m.sender === 'technician' ? 'You' : 'Client'} • {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Type a message..." 
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <button 
                    onClick={handleSendMessage}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-blue-500 hover:text-blue-400 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'logs' && (
              <div className="h-full flex flex-col p-4 overflow-y-auto custom-scrollbar">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs font-bold uppercase text-slate-500 tracking-wider">AI Insight Engine</h4>
                  <button 
                    onClick={runDiagnostic}
                    disabled={isDiagnosticLoading}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-all disabled:opacity-50"
                  >
                    {isDiagnosticLoading ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Zap className="w-3 h-3" />}
                    Analyze Logs
                  </button>
                </div>
                
                {diagnosticResult ? (
                  <div className="prose prose-invert prose-sm max-w-none">
                    <div className="bg-slate-950/50 rounded-xl p-4 border border-indigo-500/20 text-indigo-100/90 leading-relaxed text-xs">
                      {diagnosticResult}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center flex-1 text-center opacity-40">
                    <Activity className="w-12 h-12 mb-2" />
                    <p className="text-xs">Fetch logs and use Gemini to diagnose issues instantly.</p>
                  </div>
                )}

                <div className="mt-6 space-y-4">
                  <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Cpu className="w-4 h-4 text-orange-400" />
                      <span className="text-xs font-medium">CPU (8 Cores)</span>
                    </div>
                    <span className="text-xs font-mono text-orange-400">42%</span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <HardDrive className="w-4 h-4 text-blue-400" />
                      <span className="text-xs font-medium">RAM (32GB)</span>
                    </div>
                    <span className="text-xs font-mono text-blue-400">12.4GB</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'files' && (
              <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center mb-4">
                  <FileUp className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="font-bold mb-2">Drag & Drop Files</h3>
                <p className="text-xs text-slate-500 mb-6">Instantly transfer files between your machine and the remote desktop.</p>
                <button className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold rounded-lg border border-slate-700 transition-all">
                  Browse Local Storage
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="h-10 flex items-center justify-between px-4 bg-slate-900/50 border border-slate-800 rounded-xl text-[10px] uppercase font-bold text-slate-500 tracking-widest">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Lock className="w-3 h-3 text-emerald-500" />
            <span>End-to-End Encrypted (AES-256-GCM)</span>
          </div>
          <div className="flex items-center gap-2">
            <Wifi className="w-3 h-3 text-blue-500" />
            <span>Connection Strength: Excellent</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span>Relay Node: AMS-02</span>
          <span>Tunnel ID: TCP_443_SSL</span>
        </div>
      </div>
    </div>
  );
};

export default RemoteViewer;
