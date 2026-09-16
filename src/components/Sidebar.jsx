import React from 'react';
import { 
  Video, 
  Map, 
  Bot, 
  TrendingUp, 
  Siren, 
  FileSearch, 
  ShieldCheck,
  Radio,
  Sliders,
  Sparkles,
  Cpu,
  Zap,
  Users,
  UserX,
  FileText,
  BarChart3,
  ChevronRight
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, activeIncidentsCount }) {
  const menuItems = [
    { id: 'command_center', label: 'Command Center', sub: 'Live Feeds & Vision Overlays', icon: Video },
    { id: 'analytics_graphs', label: 'Analytics Graphs', sub: 'Spatial Trends & Metrics', icon: BarChart3 },
    { id: 'pedestrian_monitor', label: 'Pedestrian Counter', sub: 'Real-Time Crowd Density', icon: Users },
    { id: 'suspicious_detector', label: 'Suspicious Detector', sub: 'Gait & Threat Tracking', icon: UserX },
    { id: 'auto_reports', label: 'Auto-Report Generator', sub: 'Filing & Police Dossiers', icon: FileText },
    { id: 'digital_twin', label: 'City Digital Twin', sub: '2D/3D Urban Grid', icon: Map },
    { id: 'marl_sim', label: 'MARL RL Simulator', sub: 'Multi-Agent Policy', icon: Bot },
    { id: 'ai_studio', label: 'AI Model Studio', sub: 'Neural Weights & Tuning', icon: Cpu },
    { id: 'ai_generator', label: 'AI Threat Generator', sub: 'Synthetic Anomaly Bench', icon: Zap },
    { id: 'drone_swarm', label: 'Drone Swarm Hub', sub: 'Thermal Optics & Drones', icon: Radio },
    { id: 'traffic_signals', label: 'Traffic Signal Opt', sub: 'Emergency Green Waves', icon: Sliders },
    { id: 'predictive', label: 'Predictive Intelligence', sub: 'GNN Risk Forecasting', icon: TrendingUp },
    { id: 'dispatch', label: 'Smart Dispatch', sub: 'Emergency Allocation', icon: Siren, badge: activeIncidentsCount },
    { id: 'explainable_ai', label: 'Explainable AI (XAI)', sub: 'Decision Support & Confidence', icon: ShieldCheck },
    { id: 'operator_ai', label: 'Operator AI Chat', sub: 'Conversational Command', icon: Sparkles },
    { id: 'incidents', label: 'Incident Intelligence', sub: 'Analytics & Root Cause', icon: FileSearch }
  ];

  return (
    <aside className="w-64 bg-slate-950/80 border-r border-slate-800/80 flex flex-col justify-between shrink-0 h-[calc(100vh-4rem)] sticky top-16 backdrop-blur-md">
      {/* Main Navigation Links */}
      <div className="p-3 space-y-1 overflow-y-auto">
        <p className="px-3 py-1.5 text-[10px] font-hud text-slate-500 uppercase tracking-widest">Modules & Navigation</p>
        
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-all duration-200 group ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/10 border border-cyan-500/40 text-cyan-300 shadow-md shadow-cyan-500/10'
                  : 'text-slate-400 hover:bg-slate-900/80 hover:text-slate-200 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className={`p-1.5 rounded-lg ${isActive ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-900 text-slate-400 group-hover:text-slate-200'}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-xs font-semibold font-sans flex items-center gap-2">
                    {item.label}
                    {item.badge > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/40 text-[9px] font-mono">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="text-[9px] text-slate-500 truncate max-w-[130px]">{item.sub}</div>
                </div>
              </div>
              <ChevronRight className={`w-3 h-3 transition-transform ${isActive ? 'text-cyan-400 translate-x-0.5' : 'text-slate-600 opacity-0 group-hover:opacity-100'}`} />
            </button>
          );
        })}
      </div>

      {/* System Quick Stats Card at bottom */}
      <div className="p-3 m-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 space-y-2">
        <div className="flex justify-between items-center text-[11px]">
          <span className="text-slate-400">Autonomous PTZs:</span>
          <span className="text-cyan-400 font-mono font-bold">12 / 12</span>
        </div>
        <div className="flex justify-between items-center text-[11px]">
          <span className="text-slate-400">Active Drones:</span>
          <span className="text-emerald-400 font-mono font-bold">4 Airborne</span>
        </div>
        <div className="flex justify-between items-center text-[11px]">
          <span className="text-slate-400">Patrol Robots:</span>
          <span className="text-purple-400 font-mono font-bold">2 Ground</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1.5 mt-1 overflow-hidden">
          <div className="bg-cyan-500 h-full w-[92%] animate-pulse"></div>
        </div>
      </div>
    </aside>
  );
}
