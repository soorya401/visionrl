import React, { useState } from 'react';
import { SUSPICIOUS_PERSON_TARGETS } from '../engine/simulationData';
import { ShieldAlert, UserX, AlertTriangle, Eye, Zap, FileText, CheckCircle2, Shield } from 'lucide-react';

export default function SuspiciousPersonDetector({ onDispatchUnit, onGenerateReport }) {
  const [targets, setTargets] = useState(SUSPICIOUS_PERSON_TARGETS);
  const [selectedTarget, setSelectedTarget] = useState(targets[0]);

  const handlePingPolice = (targetId) => {
    setTargets(prev =>
      prev.map(t => t.id === targetId ? { ...t, status: 'POLICE_NOTIFIED' } : t)
    );
    onDispatchUnit();
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <UserX className="w-5 h-5 text-rose-400 animate-pulse" />
          <div>
            <h2 className="text-sm font-hud text-white">Suspicious Person Detection & Threat Tracking Engine</h2>
            <p className="text-[11px] text-slate-400 font-mono">Gait Anomaly Analysis, Concealment Identification & Loitering Alerts</p>
          </div>
        </div>

        <span className="badge badge-rose font-mono">
          {targets.length} ACTIVE SUSPICIOUS TARGETS
        </span>
      </div>

      {/* Target Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Target Cards List */}
        <div className="space-y-4">
          {targets.map(target => {
            const isSelected = selectedTarget.id === target.id;
            const isHighThreat = target.threatScore > 85;
            return (
              <div
                key={target.id}
                onClick={() => setSelectedTarget(target)}
                className={`glass-panel p-4 cursor-pointer transition-all border space-y-3 ${
                  isSelected
                    ? 'border-rose-500 bg-rose-950/20 shadow-lg shadow-rose-500/15'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🎯</span>
                    <div>
                      <h4 className="text-xs font-hud font-bold text-white">{target.id}</h4>
                      <p className="text-[10px] text-slate-400 font-mono">{target.camera}</p>
                    </div>
                  </div>
                  <span className={`badge ${isHighThreat ? 'badge-rose' : 'badge-amber'}`}>
                    THREAT SCORE: {target.threatScore}
                  </span>
                </div>

                <p className="text-xs text-rose-300 font-mono font-semibold">{target.behavior}</p>

                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1">
                  <span>Confidence: {target.confidence}</span>
                  <span className="text-cyan-400">{target.status}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right 2 Columns: Selected Target Dossier */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-5 border border-slate-800 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-hud text-rose-300 font-bold">SUSPECT DOSSIER: {selectedTarget.id}</h3>
                <p className="text-[11px] text-slate-400 font-mono">{selectedTarget.camera} | Sector: {selectedTarget.sector}</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 font-mono block">Threat Level Score</span>
                <span className="text-2xl font-bold font-mono text-rose-400">{selectedTarget.threatScore} / 100</span>
              </div>
            </div>

            {/* Suspect Features Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-500 text-[10px] uppercase">Detected Behavior Pattern</span>
                <p className="text-rose-300 font-bold">{selectedTarget.behavior}</p>
              </div>

              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-500 text-[10px] uppercase">Clothing & Concealment Profile</span>
                <p className="text-slate-200">{selectedTarget.clothing}</p>
              </div>

              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-500 text-[10px] uppercase">Gait Anomaly Index</span>
                <p className="text-amber-400">{selectedTarget.gaitAnomaly}</p>
              </div>

              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-500 text-[10px] uppercase">AI Vision Confidence</span>
                <p className="text-emerald-400 font-bold">{selectedTarget.confidence}</p>
              </div>
            </div>

            {/* Threat Meter Progress Bar */}
            <div className="space-y-1 font-mono text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Threat Severity Index</span>
                <span className="text-rose-400 font-bold">{selectedTarget.threatScore}%</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div
                  className="bg-gradient-to-r from-amber-500 to-rose-500 h-full rounded-full"
                  style={{ width: `${selectedTarget.threatScore}%` }}
                ></div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-800">
              <button
                onClick={() => handlePingPolice(selectedTarget.id)}
                className="btn-cyber btn-cyber-rose text-xs flex-1 justify-center py-2.5"
              >
                <Zap className="w-4 h-4" />
                <span>ALERT POLICE & DISPATCH NEAREST UNIT</span>
              </button>

              <button
                onClick={() => onGenerateReport(selectedTarget)}
                className="btn-cyber text-xs flex-1 justify-center py-2.5"
              >
                <FileText className="w-4 h-4" />
                <span>AUTOMATICALLY GENERATE POLICE REPORT</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
