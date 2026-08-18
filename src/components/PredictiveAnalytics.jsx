import React, { useState } from 'react';
import { PREDICTIVE_CRIME_HOTSPOTS } from '../engine/simulationData';
import { TrendingUp, Calendar, AlertTriangle, ShieldCheck, Cpu, Layers } from 'lucide-react';

export default function PredictiveAnalytics() {
  const [selectedHour, setSelectedHour] = useState(18); // 18:00 (6 PM evening peak)
  const [activeTab, setActiveTab] = useState('crime');

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <TrendingUp className="w-5 h-5 text-cyan-400" />
          <div>
            <h2 className="text-sm font-hud text-white">Predictive AI Intelligence & Spatial-Temporal GNN</h2>
            <p className="text-[11px] text-slate-400 font-mono">Temporal Transformer Forecasting for Crime Hotspots & Traffic Surges</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('crime')}
            className={`px-3 py-1.5 rounded-lg font-hud transition-all ${
              activeTab === 'crime' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Crime Hotspots
          </button>
          <button
            onClick={() => setActiveTab('traffic')}
            className={`px-3 py-1.5 rounded-lg font-hud transition-all ${
              activeTab === 'traffic' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Traffic Congestion
          </button>
        </div>
      </div>

      {/* 24-Hour Horizon Slider */}
      <div className="glass-panel p-5 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-hud text-cyan-400">
            <Calendar className="w-4 h-4" />
            <span>24-Hour Temporal Risk Forecast Horizon</span>
          </div>
          <span className="font-mono text-sm text-cyan-300 font-bold bg-cyan-950/60 px-3 py-1 rounded border border-cyan-800">
            PROJECTION TIME: {selectedHour.toString().padStart(2, '0')}:00 HRS
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="23"
          value={selectedHour}
          onChange={(e) => setSelectedHour(parseInt(e.target.value))}
          className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
        />

        <div className="flex justify-between text-[10px] text-slate-500 font-mono">
          <span>00:00 (Midnight)</span>
          <span>06:00 (Morning)</span>
          <span>12:00 (Noon)</span>
          <span>18:00 (Evening Peak)</span>
          <span>23:00 (Night)</span>
        </div>
      </div>

      {/* Grid of Sector Predictive Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PREDICTIVE_CRIME_HOTSPOTS.map((spot, idx) => {
          // Dynamically adjust risk based on selected hour for realism
          const hourOffset = Math.sin((selectedHour - 12) / 4) * 12;
          const adjustedRisk = Math.min(98, Math.max(15, Math.round(spot.projectedRisk24h + hourOffset)));
          const isHighRisk = adjustedRisk > 75;

          return (
            <div
              key={idx}
              className={`glass-panel p-5 border space-y-4 transition-all ${
                isHighRisk ? 'border-rose-500/40 bg-rose-950/10' : 'border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-hud text-xs font-bold text-white">{spot.sector}</span>
                <span className={`badge ${isHighRisk ? 'badge-rose' : 'badge-cyan'}`}>
                  {adjustedRisk}% RISK
                </span>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                  <span>Current: {spot.currentRisk}%</span>
                  <span>Predicted 24h Peak: {adjustedRisk}%</span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isHighRisk ? 'bg-gradient-to-r from-amber-500 to-rose-500' : 'bg-gradient-to-r from-emerald-500 to-cyan-500'
                    }`}
                    style={{ width: `${adjustedRisk}%` }}
                  ></div>
                </div>
              </div>

              {/* Primary AI Factors */}
              <div className="space-y-1.5 pt-1">
                <p className="text-[10px] font-hud text-slate-500 uppercase">Primary Spatial-Temporal Risk Drivers:</p>
                <div className="flex flex-wrap gap-1.5">
                  {spot.primaryFactors.map((fac, fIdx) => (
                    <span key={fIdx} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300">
                      {fac}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
