import React, { useState, useEffect } from 'react';
import {
  Eye,
  ShieldAlert,
  Cpu,
  Activity,
  Radio,
  AlertTriangle,
  BookOpen,
  Siren,
  Search,
  Menu
} from 'lucide-react';

export default function Navbar({
  crisisMode,
  setCrisisMode,
  onTriggerAlert,
  activeIncidentsCount,
  marlCoverage = 92.4,
  activeAlgo = 'MAPPO',
  onOpenFeatureGuide,
  onOpenEmergencyChat,
  onOpenCommandPalette,
  onToggleMobileMenu
}) {
  const [time, setTime] = useState(() => new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-16 bg-slate-950/95 border-b border-slate-800/80 px-4 lg:px-6 flex items-center justify-between gap-4 backdrop-blur-md sticky top-0 z-50">
      {/* Left: Mobile Drawer Toggle + Brand */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          onClick={onToggleMobileMenu}
          className="lg:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400"
          aria-label="Toggle navigation menu"
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/40 text-cyan-400 shadow-lg shadow-cyan-500/20 shrink-0">
          <Eye className="w-5 h-5 animate-pulse" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
        </div>

        <div className="whitespace-nowrap">
          <div className="flex items-center gap-2">
            <h1 className="font-hud text-base sm:text-lg font-extrabold text-white tracking-wider leading-none">
              Vision<span className="text-cyan-400 glow-cyan">RL</span>
            </h1>
            <span className="px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-mono text-[10px] font-semibold whitespace-nowrap hidden sm:inline-flex">
              v2.5 MARL
            </span>
          </div>
          <p className="text-[10px] text-slate-400 tracking-wider uppercase font-mono mt-0.5 hidden sm:block">
            Autonomous Urban Intelligence
          </p>
        </div>
      </div>

      {/* Center Live Telemetry Pills (shown only on extra-wide screens to prevent header collision) */}
      <div className="hidden 2xl:flex items-center gap-3 shrink-0">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/85 border border-slate-800 text-xs whitespace-nowrap">
          <Cpu className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="text-slate-400">MARL:</span>
          <span className="text-emerald-400 font-mono font-semibold">{activeAlgo}</span>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/85 border border-slate-800 text-xs whitespace-nowrap">
          <Activity className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="text-slate-400">Coverage:</span>
          <span className="text-cyan-400 font-mono font-semibold">{marlCoverage}%</span>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/85 border border-slate-800 text-xs whitespace-nowrap">
          <Radio className="w-3.5 h-3.5 text-amber-400 animate-pulse shrink-0" />
          <span className="text-slate-400">Incidents:</span>
          <span className={`font-mono font-bold ${activeIncidentsCount > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
            {activeIncidentsCount} Active
          </span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Command Palette Trigger */}
        <button
          onClick={onOpenCommandPalette}
          className="hidden md:flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-300 text-xs font-mono whitespace-nowrap transition-colors"
          title="Open Tactical Command Palette (Ctrl+K)"
        >
          <Search className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="hidden lg:inline">Command</span>
          <kbd className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-700 text-[9px] text-slate-400">Ctrl+K</kbd>
        </button>

        {/* Real-time Clock */}
        <div className="hidden xl:flex items-center font-mono text-xs text-cyan-300 bg-slate-900/90 px-2.5 py-1.5 rounded-lg border border-cyan-500/20 whitespace-nowrap">
          {time}
        </div>

        {/* Feature Explainer Quick Button */}
        <button
          onClick={onOpenFeatureGuide}
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-hud whitespace-nowrap transition-all"
          title="Open System Architecture & Feature Guide"
        >
          <BookOpen className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="hidden lg:inline">Guide</span>
        </button>

        {/* 911 Emergency Chat Quick Button */}
        <button
          onClick={onOpenEmergencyChat}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/50 text-rose-200 text-xs font-hud whitespace-nowrap transition-all shadow-sm shadow-rose-950"
          title="Open Emergency Command Chatbot"
        >
          <Siren className="w-3.5 h-3.5 text-rose-400 animate-pulse shrink-0" />
          <span className="hidden md:inline">911 AI</span>
        </button>

        {/* Crisis Mode Toggle */}
        <button
          onClick={() => setCrisisMode(!crisisMode)}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-hud whitespace-nowrap transition-all ${
            crisisMode
              ? 'bg-rose-600/30 border border-rose-500 text-rose-200 animate-pulse shadow-lg shadow-rose-500/30'
              : 'bg-slate-900 border border-slate-700 text-slate-300 hover:border-slate-500'
          }`}
        >
          <ShieldAlert className={`w-3.5 h-3.5 shrink-0 ${crisisMode ? 'text-rose-400' : 'text-slate-400'}`} />
          <span className="hidden sm:inline">{crisisMode ? 'CRISIS' : 'STANDARD'}</span>
        </button>

        {/* Simulate Scenario Alert */}
        <button
          onClick={onTriggerAlert}
          className="btn-cyber btn-cyber-rose text-xs whitespace-nowrap hidden sm:inline-flex"
        >
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          <span>Threat</span>
        </button>
      </div>
    </header>
  );
}
