import React, { useState, useEffect } from 'react';
import { Eye, ShieldAlert, Cpu, Activity, Bell, Radio, AlertTriangle, BookOpen, Siren } from 'lucide-react';

export default function Navbar({ 
  crisisMode, 
  setCrisisMode, 
  onTriggerAlert, 
  activeIncidentsCount, 
  onOpenFeatureGuide, 
  onOpenEmergencyChat 
}) {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-16 bg-slate-950/90 border-b border-slate-800/80 px-6 flex items-center justify-between backdrop-blur-md sticky top-0 z-50">
      {/* Brand Logo & Name */}
      <div className="flex items-center gap-3">
        <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/40 text-cyan-400 shadow-lg shadow-cyan-500/20">
          <Eye className="w-6 h-6 animate-pulse" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-hud text-lg font-extrabold text-white tracking-wider">Vision<span className="text-cyan-400 glow-cyan">RL</span></h1>
            <span className="badge badge-cyan">v2.4 Autonomous MARL</span>
          </div>
          <p className="text-[10px] text-slate-400 tracking-wider uppercase font-mono">Smart City Autonomous Intelligence Platform</p>
        </div>
      </div>

      {/* Center Status Indicators */}
      <div className="hidden lg:flex items-center gap-6">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs">
          <Cpu className="w-4 h-4 text-cyan-400" />
          <span className="text-slate-400">MARL Mesh:</span>
          <span className="text-emerald-400 font-mono font-semibold">ONLINE (MAPPO-v4)</span>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs">
          <Activity className="w-4 h-4 text-cyan-400" />
          <span className="text-slate-400">AI Coverage:</span>
          <span className="text-cyan-400 font-mono font-semibold">98.4% City Grid</span>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs">
          <Radio className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-slate-400">Live Incidents:</span>
          <span className="text-rose-400 font-mono font-bold">{activeIncidentsCount} Active</span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Real-time Clock */}
        <div className="hidden md:block font-mono text-sm text-cyan-300 bg-slate-900/90 px-3 py-1.5 rounded-lg border border-cyan-500/20">
          {time}
        </div>

        {/* Feature Explainer Quick Button */}
        <button
          onClick={onOpenFeatureGuide}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-hud transition-all hover:scale-105"
          title="Open System Architecture & Feature Guide"
        >
          <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
          <span>Feature Guide</span>
        </button>

        {/* 911 Emergency Chat Quick Button */}
        <button
          onClick={onOpenEmergencyChat}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/50 text-rose-200 text-xs font-hud transition-all hover:scale-105 shadow-sm shadow-rose-950"
          title="Open Emergency Command Chatbot"
        >
          <Siren className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
          <span className="hidden md:inline">911 AI Copilot</span>
        </button>

        {/* Crisis Mode Toggle */}
        <button
          onClick={() => setCrisisMode(!crisisMode)}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-hud transition-all ${
            crisisMode
              ? 'bg-rose-600/30 border border-rose-500 text-rose-200 animate-pulse shadow-lg shadow-rose-500/30'
              : 'bg-slate-900 border border-slate-700 text-slate-300 hover:border-slate-500'
          }`}
        >
          <ShieldAlert className={`w-4 h-4 ${crisisMode ? 'text-rose-400' : 'text-slate-400'}`} />
          <span>{crisisMode ? 'CRISIS MODE' : 'STANDARD'}</span>
        </button>

        {/* Simulate Scenario Alert */}
        <button
          onClick={onTriggerAlert}
          className="btn-cyber btn-cyber-rose text-xs hidden sm:inline-flex"
        >
          <AlertTriangle className="w-4 h-4" />
          <span>Threat</span>
        </button>
      </div>
    </header>
  );
}
