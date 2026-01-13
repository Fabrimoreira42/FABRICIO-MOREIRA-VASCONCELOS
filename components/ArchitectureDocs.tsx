
import React from 'react';
import { Layers, Shield, Zap, Terminal, Globe, Smartphone, Code2, Link } from 'lucide-react';

const ArchitectureDocs: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-20">
      <section className="space-y-4">
        <div className="flex items-center gap-3 mb-6">
          <Layers className="w-8 h-8 text-blue-500" />
          <h2 className="text-3xl font-bold">High-Level System Architecture</h2>
        </div>
        <p className="text-slate-400 leading-relaxed">
          The AnyConnect system utilizes a <strong>Hub-and-Spoke Signaling Architecture</strong> with a distributed P2P (Peer-to-Peer) data mesh.
        </p>
        
        <div className="glass-panel p-8 rounded-2xl border border-slate-800 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-blue-600/20 rounded-lg flex items-center justify-center shrink-0">
              <span className="font-bold text-blue-400">1</span>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1">Signaling Layer (WebSockets/gRPC)</h4>
              <p className="text-sm text-slate-400">Technician and Host register with the signaling server. The server facilitates "handshakes" by exchanging SDP (Session Description Protocol) and ICE candidates.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-emerald-600/20 rounded-lg flex items-center justify-center shrink-0">
              <span className="font-bold text-emerald-400">2</span>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1">Transport Layer (WebRTC / QUIC)</h4>
              <p className="text-sm text-slate-400">Attempts to establish a direct UDP P2P connection. If NAT traversal fails (Symmetric NAT), the system falls back to TURN (Traversal Using Relays around NAT) servers for high-speed relaying.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-purple-600/20 rounded-lg flex items-center justify-center shrink-0">
              <span className="font-bold text-purple-400">3</span>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1">Media & Data Channels</h4>
              <p className="text-sm text-slate-400">The screen is streamed via an encrypted SRTP video track. Input events (Mouse/KB) and files are sent via reliable SCTP data channels.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <Zap className="w-8 h-8 text-orange-500" />
          <h2 className="text-3xl font-bold">Capture & Forwarding Mechanism</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800">
            <h4 className="font-bold mb-3 flex items-center gap-2">
              <Globe className="w-4 h-4 text-blue-400" />
              Screen Capture
            </h4>
            <ul className="text-sm text-slate-400 space-y-2 list-disc pl-4">
              <li>Native OS API hooks (Windows GDI/DXGI, macOS CoreGraphics, Linux X11/Wayland).</li>
              <li>Frame diffing: Only send changed pixel blocks to save bandwidth.</li>
              <li>H.264/H.265 hardware encoding using NVENC/QuickSync.</li>
            </ul>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-slate-800">
            <h4 className="font-bold mb-3 flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-emerald-400" />
              Input Forwarding
            </h4>
            <ul className="text-sm text-slate-400 space-y-2 list-disc pl-4">
              <li>Captures technician events via Electron/Native listener.</li>
              <li>Encapsulates events into custom binary packets for low latency.</li>
              <li>Remote side injects events using <code>SendInput</code> (Win) or <code>CGEvent</code> (Mac).</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <Code2 className="w-8 h-8 text-indigo-500" />
          <h2 className="text-3xl font-bold">Recommended Tech Stack</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-slate-900 rounded-xl border border-slate-800">
            <h5 className="font-bold mb-4 text-slate-300">Client Console</h5>
            <div className="space-y-2">
              <Badge>Electron + React</Badge>
              <Badge>Tailwind CSS</Badge>
              <Badge>WebRTC Native SDK</Badge>
            </div>
          </div>
          <div className="p-6 bg-slate-900 rounded-xl border border-slate-800">
            <h5 className="font-bold mb-4 text-slate-300">Backend / Edge</h5>
            <div className="space-y-2">
              <Badge>Go / Node.js</Badge>
              <Badge>Redis (Session store)</Badge>
              <Badge>Coturn (STUN/TURN)</Badge>
            </div>
          </div>
          <div className="p-6 bg-slate-900 rounded-xl border border-slate-800">
            <h5 className="font-bold mb-4 text-slate-300">Host Agent</h5>
            <div className="space-y-2">
              <Badge>Rust / C++</Badge>
              <Badge>FFmpeg (Encoding)</Badge>
              <Badge>Tokio-runtime</Badge>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <Terminal className="w-8 h-8 text-emerald-500" />
          <h2 className="text-3xl font-bold">Pseudocode: Event Transmission</h2>
        </div>
        <div className="code-block">
          <pre>{`// Technician Side (Sender)
function onMouseMove(event) {
  const payload = {
    type: 'MOUSE_MOVE',
    x: event.clientX / screen.width, // Normalized coordinates
    y: event.clientY / screen.height,
    timestamp: Date.now()
  };
  webrtcDataChannel.send(JSON.stringify(payload));
}

// Client Side (Receiver - Host Agent in Rust)
fn handle_event(data: Vec<u8>) {
  let event: InputEvent = serde_json::from_slice(&data).unwrap();
  match event.type {
    "MOUSE_MOVE" => {
       let screen = get_primary_monitor();
       let abs_x = event.x * screen.width;
       let abs_y = event.y * screen.height;
       native_os::move_cursor(abs_x, abs_y);
    },
    _ => unreachable!()
  }
}`}</pre>
        </div>
      </section>
    </div>
  );
};

const Badge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="block px-3 py-1 bg-slate-950 border border-slate-800 text-xs font-mono text-slate-400 rounded w-fit">
    {children}
  </span>
);

export default ArchitectureDocs;
