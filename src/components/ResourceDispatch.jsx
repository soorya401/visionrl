import React, { useState } from 'react';
import { EMERGENCY_UNITS } from '../engine/simulationData';
import { Siren, Shield, Flame, Ambulance, Navigation, Send } from 'lucide-react';

export default function ResourceDispatch({ sharedUnits, onConfirmDispatch }) {
  const [localUnits, setLocalUnits] = useState(EMERGENCY_UNITS);
  const units = sharedUnits || localUnits;

  const handleManualDispatch = (unitId) => {
    if (onConfirmDispatch) {
      onConfirmDispatch(unitId);
    } else {
      setLocalUnits(prev =>
        prev.map(u => (u.id === unitId ? { ...u, status: 'DISPATCHED', eta: '1m 30s' } : u))
      );
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'POLICE': return Shield;
      case 'FIRE': return Flame;
      case 'AMBULANCE': return Ambulance;
      default: return Navigation;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <Siren className="w-5 h-5 text-rose-400 animate-pulse" />
          <div>
            <h2 className="text-sm font-hud text-white">Smart Emergency Resource Allocation & Dispatch Matrix</h2>
            <p className="text-[11px] text-slate-400 font-mono">Autonomous Proximity Pathfinding & Real-Time Digital Twin Sync</p>
          </div>
        </div>

        <div className="badge badge-rose text-xs font-mono">
          {units.filter(u => u.status === 'EN_ROUTE' || u.status === 'DISPATCHED').length} UNITS EN ROUTE
        </div>
      </div>

      {/* Dispatch Cards Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {units.map((unit) => {
          const Icon = getIcon(unit.type);
          const isEnRoute = unit.status === 'EN_ROUTE' || unit.status === 'DISPATCHED';

          return (
            <div
              key={unit.id}
              className={`glass-panel p-5 border space-y-4 transition-all ${
                isEnRoute ? 'border-rose-500/40 bg-rose-950/10' : 'border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className={`p-2 rounded-lg ${isEnRoute ? 'bg-rose-500/20 text-rose-400' : 'bg-cyan-500/20 text-cyan-400'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-hud font-bold text-white">{unit.name}</h3>
                    <p className="text-[10px] text-slate-400 font-mono">{unit.id}</p>
                  </div>
                </div>
                <span className={`badge ${isEnRoute ? 'badge-rose' : 'badge-emerald'}`}>
                  {unit.status}
                </span>
              </div>

              {/* Proximity Stats */}
              <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 text-xs space-y-1.5 font-mono">
                <div className="flex justify-between text-slate-400">
                  <span>Current Sector:</span>
                  <span className="text-slate-200">{unit.sector}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Proximity Distance:</span>
                  <span className="text-cyan-400">{unit.distance}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Target ETA:</span>
                  <span className="text-emerald-400 font-bold">{unit.eta}</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                disabled={isEnRoute}
                onClick={() => handleManualDispatch(unit.id)}
                className={`w-full btn-cyber text-xs justify-center ${isEnRoute ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isEnRoute ? 'UNIT IN ROUTE' : 'DISPATCH UNIT IMMEDIATELY'}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
