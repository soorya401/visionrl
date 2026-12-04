import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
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
  ShieldAlert,
  AlertTriangle,
  CornerDownLeft,
  X
} from 'lucide-react';

const COMMAND_ITEMS = [
  { id: 'nav:command_center', type: 'module', tab: 'command_center', label: 'Command Center Matrix', hint: 'Live Optical & 360° PTZ Feeds', icon: Video },
  { id: 'nav:digital_twin', type: 'module', tab: 'digital_twin', label: 'City Digital Twin', hint: 'Interactive 60 FPS Spatial Map', icon: Map },
  { id: 'nav:analytics_graphs', type: 'module', tab: 'analytics_graphs', label: 'Analytics Graphs', hint: 'Multi-Range Trends & Risk Charts', icon: BarChart3 },
  { id: 'nav:pedestrian_monitor', type: 'module', tab: 'pedestrian_monitor', label: 'Pedestrian Counter', hint: 'Real-Time Crowd Density & Flow', icon: Users },
  { id: 'nav:suspicious_detector', type: 'module', tab: 'suspicious_detector', label: 'Suspicious Person Detector', hint: 'Gait & Threat Tracking', icon: UserX },
  { id: 'nav:auto_reports', type: 'module', tab: 'auto_reports', label: 'Auto-Report Generator', hint: 'Automated Police Dossiers', icon: FileText },
  { id: 'nav:marl_sim', type: 'module', tab: 'marl_sim', label: 'MARL RL Simulator', hint: 'MAPPO / QMIX Joint Policy Engine', icon: Bot },
  { id: 'nav:ai_studio', type: 'module', tab: 'ai_studio', label: 'AI Model Studio', hint: 'Neural Weights & Loss Curves', icon: Cpu },
  { id: 'nav:ai_generator', type: 'module', tab: 'ai_generator', label: 'AI Threat Generator', hint: 'Inject Synthetic Urban Anomalies', icon: Zap },
  { id: 'nav:drone_swarm', type: 'module', tab: 'drone_swarm', label: 'Drone Swarm Hub', hint: 'Airborne Optics & Recall Controls', icon: Radio },
  { id: 'nav:traffic_signals', type: 'module', tab: 'traffic_signals', label: 'Traffic Signal Optimizer', hint: 'Emergency Green Wave Corridors', icon: Sliders },
  { id: 'nav:predictive', type: 'module', tab: 'predictive', label: 'Predictive Intelligence', hint: 'GNN 24h Risk Forecasting', icon: TrendingUp },
  { id: 'nav:dispatch', type: 'module', tab: 'dispatch', label: 'Smart Dispatch Matrix', hint: 'Police, Fire & Ambulance Allocation', icon: Siren },
  { id: 'nav:explainable_ai', type: 'module', tab: 'explainable_ai', label: 'Explainable AI (XAI)', hint: 'SHAP Weights & Guardrails', icon: ShieldCheck },
  { id: 'nav:operator_ai', type: 'module', tab: 'operator_ai', label: 'Operator AI Chat', hint: 'Conversational Command Assistant', icon: Sparkles },
  { id: 'nav:incidents', type: 'module', tab: 'incidents', label: 'Incident Intelligence', hint: 'Root Cause & Forensics', icon: FileSearch },
  { id: 'nav:features_guide', type: 'module', tab: 'features_guide', label: 'System Feature Guide', hint: 'Architecture & Module Explainer', icon: BookOpen },
  { id: 'act:crisis', type: 'action', action: 'toggle_crisis', label: 'Toggle Crisis Mode', hint: 'Activate or stand down citywide high-alert', icon: ShieldAlert },
  { id: 'act:copilot', type: 'action', action: 'open_copilot', label: 'Open 911 AI Copilot', hint: 'Launch floating emergency triage widget', icon: Siren },
  { id: 'act:alert', type: 'action', action: 'trigger_alert', label: 'Simulate Critical Threat Alert', hint: 'Open immediate dispatch confirmation modal', icon: AlertTriangle }
];

export default function CommandPalette({ isOpen, onClose, onSelectTab, onExecuteAction }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const filtered = COMMAND_ITEMS.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q);
  });

  const safeActiveIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  if (!isOpen) return null;

  const handleClose = () => {
    setQuery('');
    setActiveIndex(0);
    onClose();
  };

  const runItem = (item) => {
    if (!item) return;
    if (item.type === 'module') {
      onSelectTab(item.tab);
    } else if (item.type === 'action') {
      onExecuteAction(item.action);
    }
    handleClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((safeActiveIndex + 1) % Math.max(1, filtered.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((safeActiveIndex - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runItem(filtered[safeActiveIndex]);
    } else if (e.key === 'Escape') {
      handleClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-slate-950/95 border border-cyan-500/40 shadow-2xl shadow-cyan-950/60 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800 bg-slate-900/60">
          <Search className="w-4 h-4 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to module or execute tactical command..."
            className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none font-sans"
          />
          <button
            onClick={handleClose}
            className="p-1 rounded text-slate-400 hover:text-white"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs font-mono text-slate-500">
              No matching VisionRL modules or commands found.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isHighlighted = idx === safeActiveIndex;
              return (
                <button
                  key={item.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => runItem(item)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-colors ${
                    isHighlighted
                      ? 'bg-cyan-500/20 border border-cyan-500/40 text-white'
                      : 'border border-transparent text-slate-300 hover:bg-slate-900/80'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`p-1.5 rounded-lg shrink-0 ${
                        item.type === 'action'
                          ? 'bg-rose-500/20 text-rose-400'
                          : 'bg-cyan-500/15 text-cyan-400'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold truncate">{item.label}</div>
                      <div className="text-[10px] text-slate-400 font-mono truncate">{item.hint}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    <span
                      className={`text-[9px] font-mono px-1.5 py-0.5 rounded uppercase ${
                        item.type === 'action'
                          ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {item.type}
                    </span>
                    {isHighlighted && <CornerDownLeft className="w-3.5 h-3.5 text-cyan-400" />}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2 bg-slate-900/80 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-500">
          <span>↑↓ Navigate • ↵ Execute • ESC Close</span>
          <span className="text-cyan-400">VisionRL Command Mesh</span>
        </div>
      </div>
    </div>
  );
}
