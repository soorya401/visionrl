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
  BookOpen,
  ChevronRight,
  X
} from 'lucide-react';

export default function Sidebar({
  activeTab,
  setActiveTab,
  activeIncidentsCount,
  camerasCount = 5,
  dronesCount = 4,
  robotsCount = 2,
  coverage = 92.4,
  isMobileOpen = false,
  onCloseMobile
}) {
  const sections = [
    {
      title: 'Surveillance & Vision',
      items: [
        { id: 'command_center', label: 'Command Center', sub: 'Optical & 360° Feeds', icon: Video },
        { id: 'pedestrian_monitor', label: 'Pedestrian Counter', sub: 'Real-Time Crowd Density', icon: Users },
        { id: 'suspicious_detector', label: 'Threat Detector', sub: 'Robbery, Crash & Racing', icon: UserX },
        { id: 'analytics_graphs', label: 'Analytics Graphs', sub: 'Spatial Trends & Metrics', icon: BarChart3 }
      ]
    },
    {
      title: 'Autonomous Mesh & RL',
      items: [
        { id: 'digital_twin', label: 'City Digital Twin', sub: 'Interactive 60 FPS Grid', icon: Map },
        { id: 'marl_sim', label: 'MARL RL Simulator', sub: 'Multi-Agent Policy', icon: Bot },
        { id: 'drone_swarm', label: 'Drone Swarm Hub', sub: 'Thermal Optics & Drones', icon: Radio },
        { id: 'traffic_signals', label: 'Traffic Signal Opt', sub: 'Emergency Green Waves', icon: Sliders }
      ]
    },
    {
      title: 'Emergency & Forensics',
      items: [
        { id: 'dispatch', label: 'Smart Dispatch', sub: 'Emergency Allocation', icon: Siren, badge: activeIncidentsCount },
        { id: 'auto_reports', label: 'Auto-Report Generator', sub: 'Filing & Police Dossiers', icon: FileText },
        { id: 'incidents', label: 'Incident Intelligence', sub: 'Analytics & Root Cause', icon: FileSearch },
        { id: 'ai_generator', label: 'AI Threat Generator', sub: 'Synthetic Anomaly Bench', icon: Zap }
      ]
    },
    {
      title: 'AI Lab & Governance',
      items: [
        { id: 'ai_studio', label: 'AI Model Studio', sub: 'Neural Weights & Tuning', icon: Cpu },
        { id: 'predictive', label: 'Predictive Intelligence', sub: 'GNN Risk Forecasting', icon: TrendingUp },
        { id: 'explainable_ai', label: 'Explainable AI (XAI)', sub: 'Decision Support & SHAP', icon: ShieldCheck },
        { id: 'operator_ai', label: 'Operator AI Chat', sub: 'Conversational Command', icon: Sparkles },
        { id: 'features_guide', label: 'Feature Guide', sub: 'Architecture & Manual', icon: BookOpen }
      ]
    }
  ];

  const sidebarBody = (
    <aside className="w-64 bg-slate-950/90 border-r border-slate-800/80 flex flex-col justify-between shrink-0 h-[calc(100vh-4rem)] sticky top-16 backdrop-blur-md">
      {/* Categorized Navigation Links */}
      <div className="p-3 space-y-4 overflow-y-auto">
        {isMobileOpen && (
          <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-800 lg:hidden">
            <span className="text-xs font-hud text-cyan-400">NAVIGATION</span>
            <button onClick={onCloseMobile} className="p-1 text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {sections.map((section) => (
          <div key={section.title} className="space-y-1">
            <p className="px-3 py-1 text-[9px] font-hud text-slate-500 uppercase tracking-widest">
              {section.title}
            </p>
            {section.items.map((item) => {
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
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`p-1.5 rounded-lg shrink-0 ${
                        isActive ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-900 text-slate-400 group-hover:text-slate-200'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold font-sans flex items-center gap-1.5">
                        <span className="truncate">{item.label}</span>
                        {item.badge > 0 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/40 text-[9px] font-mono">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-[9px] text-slate-500 truncate">{item.sub}</div>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-3 h-3 shrink-0 transition-transform ${
                      isActive ? 'text-cyan-400 translate-x-0.5' : 'text-slate-600 opacity-0 group-hover:opacity-100'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Live Fleet Stats Card at Bottom */}
      <div className="p-3 m-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 space-y-2">
        <div className="flex justify-between items-center text-[11px]">
          <span className="text-slate-400">Active Cameras:</span>
          <span className="text-cyan-400 font-mono font-bold">{camerasCount} / {camerasCount}</span>
        </div>
        <div className="flex justify-between items-center text-[11px]">
          <span className="text-slate-400">Active Drones:</span>
          <span className="text-emerald-400 font-mono font-bold">{dronesCount} Airborne</span>
        </div>
        <div className="flex justify-between items-center text-[11px]">
          <span className="text-slate-400">Patrol Robots:</span>
          <span className="text-purple-400 font-mono font-bold">{robotsCount} Ground</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1.5 mt-1 overflow-hidden">
          <div
            className="bg-cyan-500 h-full transition-all duration-500"
            style={{ width: `${Math.min(100, Math.max(10, coverage))}%` }}
          />
        </div>
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block">{sidebarBody}</div>
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onCloseMobile} />
          <div className="relative z-10">{sidebarBody}</div>
        </div>
      )}
    </>
  );
}
