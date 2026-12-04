import React, { useState } from 'react';
import { DETECTED_THREATS } from '../engine/simulationData';
import {
  ShieldAlert,
  AlertTriangle,
  Zap,
  FileText,
  Car,
  Gauge,
  UserX,
  CheckCircle2,
  Cpu
} from 'lucide-react';

const THREAT_CATEGORIES = [
  { id: 'ALL', label: 'All Threats', icon: ShieldAlert },
  { id: 'Robbery', label: 'Robbery', icon: AlertTriangle },
  { id: 'Crash Vehicles', label: 'Crash Vehicles', icon: Car },
  { id: 'Speed Racing', label: 'Speed Racing', icon: Gauge },
  { id: 'Suspicious Person', label: 'Suspicious Person', icon: UserX }
];

export default function SuspiciousPersonDetector({ onDispatchUnit, onGenerateReport }) {
  const [threats, setThreats] = useState(DETECTED_THREATS);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedThreatId, setSelectedThreatId] = useState(DETECTED_THREATS[0]?.id);

  const filteredThreats =
    activeCategory === 'ALL'
      ? threats
      : threats.filter((t) => t.category === activeCategory);

  const selectedThreat =
    filteredThreats.find((t) => t.id === selectedThreatId) ||
    filteredThreats[0] ||
    threats[0];

  const handlePingPolice = (threat) => {
    setThreats((prev) =>
      prev.map((t) => (t.id === threat.id ? { ...t, status: 'POLICE_NOTIFIED' } : t))
    );
    if (onDispatchUnit) {
      onDispatchUnit({ name: threat.camera, sector: threat.sector });
    }
  };

  const getCategoryStyle = (category) => {
    switch (category) {
      case 'Robbery':
        return { badge: 'badge-rose', text: 'text-rose-400', icon: AlertTriangle };
      case 'Crash Vehicles':
        return { badge: 'badge-amber', text: 'text-amber-400', icon: Car };
      case 'Speed Racing':
        return { badge: 'badge-cyan', text: 'text-cyan-400', icon: Gauge };
      default:
        return { badge: 'badge-rose', text: 'text-purple-400', icon: UserX };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-rose-400 animate-pulse" />
          <div>
            <h2 className="text-sm font-hud text-white">Multi-Threat AI Detector (Robbery, Crash Vehicles & Speed Racing)</h2>
            <p className="text-[11px] text-slate-400 font-mono">
              Real-Time Robbery Detection, Vehicle Collision Telemetry, Street Racing Speed Traps & Behavioral Threat Tracking
            </p>
          </div>
        </div>

        <span className="badge badge-rose font-mono">
          {threats.length} ACTIVE DETECTED THREATS
        </span>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {THREAT_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const count = cat.id === 'ALL' ? threats.length : threats.filter((t) => t.category === cat.id).length;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono flex items-center gap-2 border transition-all ${
                isActive
                  ? 'bg-rose-500/20 border-rose-500/60 text-rose-200 shadow-sm shadow-rose-500/20 font-bold'
                  : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
              <span className="px-1.5 py-0.5 rounded bg-slate-950/80 text-[10px] text-cyan-300">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Threat Cards + Dossier Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Threat Cards List */}
        <div className="space-y-3 max-h-[680px] overflow-y-auto pr-1">
          {filteredThreats.map((threat) => {
            const isSelected = selectedThreat?.id === threat.id;
            const isHighThreat = threat.threatScore > 85;
            const catStyle = getCategoryStyle(threat.category);
            const CatIcon = catStyle.icon;

            return (
              <div
                key={threat.id}
                onClick={() => setSelectedThreatId(threat.id)}
                className={`glass-panel p-4 cursor-pointer transition-all border space-y-2.5 ${
                  isSelected
                    ? 'border-rose-500 bg-rose-950/20 shadow-lg shadow-rose-500/15'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 shrink-0">
                      <CatIcon className={`w-4 h-4 ${catStyle.text}`} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-hud font-bold text-white truncate">{threat.id}</h4>
                      <p className="text-[10px] text-slate-400 font-mono truncate">{threat.camera}</p>
                    </div>
                  </div>
                  <span className={`badge shrink-0 ${isHighThreat ? 'badge-rose' : 'badge-amber'}`}>
                    SCORE: {threat.threatScore}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`badge text-[9px] ${catStyle.badge}`}>{threat.category}</span>
                  <span className="text-[10px] font-mono text-slate-400">{threat.timestamp}</span>
                </div>

                <p className="text-xs text-rose-200 font-mono font-semibold leading-snug">{threat.behavior}</p>

                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-800/70">
                  <span>Confidence: {threat.confidence}</span>
                  <span className={threat.status === 'POLICE_NOTIFIED' ? 'text-emerald-400 font-bold' : 'text-cyan-400'}>
                    {threat.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right 2 Columns: Selected Threat Dossier */}
        {selectedThreat && (
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-panel p-5 border border-slate-800 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-hud text-rose-300 font-bold">THREAT DOSSIER: {selectedThreat.id}</h3>
                    <span className={`badge text-[10px] ${getCategoryStyle(selectedThreat.category).badge}`}>
                      {selectedThreat.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                    {selectedThreat.camera} | {selectedThreat.sector}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 font-mono block">Threat Severity Score</span>
                  <span className="text-2xl font-bold font-mono text-rose-400">{selectedThreat.threatScore} / 100</span>
                </div>
              </div>

              {/* Live Evidence Frame Preview */}
              {selectedThreat.image && (
                <div className="relative aspect-[16/7] rounded-xl overflow-hidden border border-rose-500/30 bg-slate-950">
                  <img
                    src={selectedThreat.image}
                    alt={selectedThreat.behavior}
                    className="w-full h-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60" />
                  <div className="absolute top-3 left-3 flex items-center gap-2 px-2.5 py-1 rounded-lg bg-rose-950/90 border border-rose-500/60 text-[10px] font-mono text-rose-200">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                    <span>LIVE THREAT CAPTURE • {selectedThreat.category.toUpperCase()}</span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
                    <div className="flex flex-wrap gap-1.5">
                      {(selectedThreat.models || []).map((m) => (
                        <span key={m} className="px-2 py-0.5 rounded bg-slate-950/90 border border-cyan-500/40 text-cyan-300 flex items-center gap-1">
                          <Cpu className="w-3 h-3" /> {m}
                        </span>
                      ))}
                    </div>
                    <span className="px-2 py-0.5 rounded bg-slate-950/90 border border-slate-700 text-slate-300">
                      {selectedThreat.timestamp}
                    </span>
                  </div>
                </div>
              )}

              {/* Threat Features Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-slate-500 text-[10px] uppercase">Detected Threat Incident</span>
                  <p className="text-rose-300 font-bold">{selectedThreat.behavior}</p>
                </div>

                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-slate-500 text-[10px] uppercase">Suspect / Vehicle Profile</span>
                  <p className="text-slate-200">{selectedThreat.clothing}</p>
                </div>

                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-slate-500 text-[10px] uppercase">Kinematics, Speed & ANPR Telemetry</span>
                  <p className="text-amber-400">{selectedThreat.gaitAnomaly}</p>
                </div>

                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-slate-500 text-[10px] uppercase">AI Vision Confidence</span>
                  <p className="text-emerald-400 font-bold">{selectedThreat.confidence}</p>
                </div>
              </div>

              {/* Threat Meter Progress Bar */}
              <div className="space-y-1 font-mono text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Threat Severity Index</span>
                  <span className="text-rose-400 font-bold">{selectedThreat.threatScore}%</span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
                  <div
                    className="bg-gradient-to-r from-amber-500 to-rose-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${selectedThreat.threatScore}%` }}
                  ></div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-800">
                <button
                  onClick={() => handlePingPolice(selectedThreat)}
                  className="btn-cyber btn-cyber-rose text-xs flex-1 justify-center py-2.5"
                >
                  {selectedThreat.status === 'POLICE_NOTIFIED' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>POLICE DISPATCHED FOR {selectedThreat.id}</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      <span>ALERT POLICE & DISPATCH NEAREST UNIT</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => onGenerateReport(selectedThreat)}
                  className="btn-cyber text-xs flex-1 justify-center py-2.5"
                >
                  <FileText className="w-4 h-4" />
                  <span>AUTOMATICALLY GENERATE THREAT REPORT</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
