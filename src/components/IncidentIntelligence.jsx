import React from 'react';
import { INCIDENT_LOGS } from '../engine/simulationData';
import { FileSearch, Clock, ShieldAlert, CheckCircle2, ChevronRight, Filter } from 'lucide-react';

export default function IncidentIntelligence() {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <FileSearch className="w-5 h-5 text-cyan-400" />
          <div>
            <h2 className="text-sm font-hud text-white">Incident Intelligence & Historical Trend Analysis</h2>
            <p className="text-[11px] text-slate-400 font-mono">Automated Incident Classification, Severity Scoring & Evidence Compilation</p>
          </div>
        </div>

        <span className="badge badge-cyan font-mono">TOTAL RECORDED: {INCIDENT_LOGS.length} EVENTS</span>
      </div>

      {/* Incident Cards Timeline */}
      <div className="space-y-4">
        {INCIDENT_LOGS.map((inc) => (
          <div key={inc.id} className="glass-panel p-5 border border-slate-800 space-y-4 hover:border-cyan-500/40 transition-all">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="font-hud text-xs font-bold text-cyan-400">{inc.id}</span>
                <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  {inc.time}
                </span>
                <span className="text-xs text-slate-300 font-semibold">{inc.sector}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className={`badge ${inc.severity === 'CRITICAL' ? 'badge-rose' : inc.severity === 'HIGH' ? 'badge-amber' : 'badge-cyan'}`}>
                  {inc.severity}
                </span>
                <span className="badge badge-emerald">{inc.status}</span>
              </div>
            </div>

            <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-hud text-slate-200 font-bold">{inc.type}</span>
                <span className="text-emerald-400 font-mono font-bold">AI Confidence: {inc.aiConfidence}</span>
              </div>
              <p className="text-slate-400">{inc.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-2.5 bg-slate-950/60 rounded-lg border border-slate-800 text-slate-300">
                <span className="text-slate-500 block text-[10px]">ACTION EXECUTED:</span>
                <span className="text-cyan-300">{inc.actionTaken}</span>
              </div>
              <div className="p-2.5 bg-slate-950/60 rounded-lg border border-slate-800 text-slate-300">
                <span className="text-slate-500 block text-[10px]">RECOMMENDED PROTOCOL:</span>
                <span className="text-amber-300">{inc.recommendedAction}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
