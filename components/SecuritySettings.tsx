
import React from 'react';
import { Shield, Lock, Key, Eye, UserCheck, Smartphone } from 'lucide-react';

const SecuritySettings: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-3 mb-8">
        <Shield className="w-8 h-8 text-emerald-500" />
        <h2 className="text-3xl font-bold">Security & Compliance</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Encryption Policy */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-emerald-400 font-bold">
            <Lock className="w-5 h-5" />
            <h3>Encryption Standard</h3>
          </div>
          <p className="text-sm text-slate-400">All data streams are encrypted using X25519 for key exchange and AES-256-GCM for packet encryption.</p>
          <div className="flex items-center justify-between p-4 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-sm font-medium">Rotation Interval</span>
            <span className="text-xs font-mono text-slate-500">30 Seconds</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-sm font-medium">PFS Enabled</span>
            <div className="w-10 h-5 bg-emerald-600 rounded-full relative">
               <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Access Control */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-blue-400 font-bold">
            <UserCheck className="w-5 h-5" />
            <h3>Access Control</h3>
          </div>
          <p className="text-sm text-slate-400">Manage how technicians authenticate and what permissions they have on remote machines.</p>
          <button className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold rounded-lg border border-slate-700 transition-all">
            Configure LDAP / AD
          </button>
          <button className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold rounded-lg border border-slate-700 transition-all">
            Managed Trusted Devices
          </button>
        </div>

        {/* 2FA & MFA */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 col-span-1 md:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-purple-400 font-bold">
              <Smartphone className="w-5 h-5" />
              <h3>Multi-Factor Authentication (Enforced)</h3>
            </div>
            <span className="text-xs font-bold px-2 py-1 bg-purple-500/20 text-purple-400 rounded">High Security Mode</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 border-l-4 border-l-blue-500">
              <h5 className="font-bold text-sm mb-1">One-Time Code</h5>
              <p className="text-xs text-slate-500">Dynamic 6-digit pin generated for every session.</p>
            </div>
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 border-l-4 border-l-emerald-500">
              <h5 className="font-bold text-sm mb-1">Approval Prompt</h5>
              <p className="text-xs text-slate-500">Host must click "Accept" to allow incoming stream.</p>
            </div>
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 border-l-4 border-l-orange-500">
              <h5 className="font-bold text-sm mb-1">Hardware Key</h5>
              <p className="text-xs text-slate-500">Support for Yubikey/FIDO2 for technician login.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;
