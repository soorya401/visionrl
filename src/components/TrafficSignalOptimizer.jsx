import React, { useState } from 'react';
import { Sliders, Zap } from 'lucide-react';

const FALLBACK_SIGNALS = [
  { id: 'SIG-101', intersection: 'Central Plaza & 4th Ave', status: 'GREEN', phaseSec: 45, emergencyOverride: false },
  { id: 'SIG-102', intersection: 'Financial District Gate C', status: 'RED', phaseSec: 12, emergencyOverride: false },
  { id: 'SIG-103', intersection: 'Metro Station Corridor', status: 'EMERGENCY_GREEN', phaseSec: 90, emergencyOverride: true },
  { id: 'SIG-104', intersection: 'Waterfront Promenade West', status: 'GREEN', phaseSec: 30, emergencyOverride: false }
];

export default function TrafficSignalOptimizer({ sharedSignals, onToggleCorridor }) {
  const [localSignals, setLocalSignals] = useState(FALLBACK_SIGNALS);
  const signals = sharedSignals || localSignals;

  const toggleEmergencyGreen = (id) => {
    if (onToggleCorridor) {
      onToggleCorridor(id);
    } else {
      setLocalSignals(prev =>
        prev.map(s =>
          s.id === id
            ? { ...s, emergencyOverride: !s.emergencyOverride, status: !s.emergencyOverride ? 'EMERGENCY_GREEN' : 'GREEN' }
            : s
        )
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <Sliders className="w-5 h-5 text-amber-400" />
          <div>
            <h2 className="text-sm font-hud text-white">Smart Traffic Signal Optimization & Emergency Corridors</h2>
            <p className="text-[11px] text-slate-400 font-mono">Dynamic Green Wave Allocation & Live Signal Phase Synchronization</p>
          </div>
        </div>

        <span className="badge badge-amber font-mono">
          {signals.filter(s => s.emergencyOverride).length} GREEN CORRIDORS ACTIVE
        </span>
      </div>

      {/* Grid of Traffic Signal Junction Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {signals.map((sig) => (
          <div
            key={sig.id}
            className={`glass-panel p-5 border space-y-4 transition-all ${
              sig.emergencyOverride ? 'border-emerald-500/50 bg-emerald-950/15' : 'border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-hud font-bold text-white">{sig.intersection}</h4>
                <p className="text-[10px] text-slate-400 font-mono">{sig.id}</p>
              </div>
              <span
                className={`badge ${
                  sig.emergencyOverride ? 'badge-emerald animate-pulse' : sig.status === 'GREEN' ? 'badge-cyan' : 'badge-rose'
                }`}
              >
                {sig.status}
              </span>
            </div>

            <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 text-xs flex items-center justify-between font-mono">
              <span className="text-slate-400">
                {sig.emergencyOverride ? 'Emergency Corridor Hold:' : 'Phase Cycle Remaining:'}
              </span>
              <span className="text-amber-400 font-bold">{sig.emergencyOverride ? 'LOCKED' : `${sig.phaseSec}s`}</span>
            </div>

            <button
              onClick={() => toggleEmergencyGreen(sig.id)}
              className={`w-full btn-cyber text-xs justify-center ${
                sig.emergencyOverride ? 'btn-cyber-rose' : ''
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{sig.emergencyOverride ? 'CANCEL GREEN CORRIDOR' : 'TRIGGER EMERGENCY GREEN CORRIDOR'}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
