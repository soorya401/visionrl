import React, { useState } from 'react';
import { BarChart3, TrendingUp, Activity, PieChart, ShieldAlert, Cpu, Zap, Radio } from 'lucide-react';

export default function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState('24h');

  // Synthetic data points for 24h Incident Trend
  const incidentTrendData = [
    { hour: '00:00', incidents: 2, peds: 120, threat: 18 },
    { hour: '04:00', incidents: 1, peds: 45, threat: 12 },
    { hour: '08:00', incidents: 5, peds: 450, threat: 42 },
    { hour: '12:00', incidents: 8, peds: 780, threat: 68 },
    { hour: '16:00', incidents: 12, peds: 920, threat: 84 },
    { hour: '20:00', incidents: 15, peds: 640, threat: 76 },
    { hour: '23:00', incidents: 6, peds: 280, threat: 35 }
  ];

  // Sector Risk Distribution
  const sectorRiskData = [
    { sector: 'Sector 1 (Central Plaza)', risk: 88, color: '#f43f5e' },
    { sector: 'Sector 2 (Financial District)', risk: 34, color: '#38bdf8' },
    { sector: 'Sector 3 (Metro Transit)', risk: 92, color: '#f43f5e' },
    { sector: 'Sector 4 (Industrial Yard)', risk: 45, color: '#f59e0b' },
    { sector: 'Sector 5 (Waterfront)', risk: 58, color: '#10b981' }
  ];

  // Threat Types Frequency
  const threatTypeData = [
    { type: 'Suspicious Loitering', percentage: 38, count: 42, color: '#f43f5e' },
    { type: 'Crowd Agitation', percentage: 26, count: 28, color: '#f59e0b' },
    { type: 'Illegal Parking', percentage: 18, count: 20, color: '#38bdf8' },
    { type: 'Smoke / Fire Hazard', percentage: 12, count: 14, color: '#a855f7' },
    { type: 'Abandoned Object', percentage: 6, count: 7, color: '#10b981' }
  ];

  return (
    <div className="space-y-6 font-sans">
      {/* Header Banner */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <BarChart3 className="w-5 h-5 text-cyan-400" />
          <div>
            <h2 className="text-sm font-hud text-white">Smart City AI Analytics & Real-Time Intelligence Graphs</h2>
            <p className="text-[11px] text-slate-400 font-mono">Spatial-Temporal Incident Trends, Threat Distributions & MARL Efficiency</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-mono">
          {['6h', '24h', '7d', '30d'].map(range => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                timeRange === range
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Top 2 Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: 24h Incident & Pedestrian Surge Line Graph */}
        <div className="glass-panel p-5 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-hud text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              <span>Incidents & Pedestrian Surge Line Graph ({timeRange})</span>
            </h3>
            <span className="font-mono text-xs text-emerald-400">Peak: 16:00 (15 Incidents)</span>
          </div>

          <div className="h-64 w-full relative bg-slate-950 rounded-xl p-4 border border-slate-800 flex items-end">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 500 200">
              {/* Grid Lines */}
              <line x1="0" y1="50" x2="500" y2="50" stroke="rgba(255,255,255,0.05)" strokeDasharray="4" />
              <line x1="0" y1="100" x2="500" y2="100" stroke="rgba(255,255,255,0.05)" strokeDasharray="4" />
              <line x1="0" y1="150" x2="500" y2="150" stroke="rgba(255,255,255,0.05)" strokeDasharray="4" />

              {/* Pedestrian Surge Line (Cyan) */}
              <polyline
                fill="none"
                stroke="#06b6d4"
                strokeWidth="2.5"
                points={incidentTrendData.map((d, i) => `${(i / (incidentTrendData.length - 1)) * 500},${200 - (d.peds / 920) * 160}`).join(' ')}
              />

              {/* Incident Count Line (Rose) */}
              <polyline
                fill="none"
                stroke="#f43f5e"
                strokeWidth="3"
                points={incidentTrendData.map((d, i) => `${(i / (incidentTrendData.length - 1)) * 500},${200 - (d.incidents / 15) * 160}`).join(' ')}
              />

              {/* Data points */}
              {incidentTrendData.map((d, i) => {
                const cx = (i / (incidentTrendData.length - 1)) * 500;
                const cy = 200 - (d.incidents / 15) * 160;
                return (
                  <g key={i}>
                    <circle cx={cx} cy={cy} r="4" fill="#f43f5e" />
                    <text x={cx} y="195" fontSize="9" fill="#94a3b8" textAnchor="middle" fontFamily="monospace">
                      {d.hour}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Legend */}
            <div className="absolute top-3 left-3 flex gap-4 text-[10px] font-mono">
              <div className="flex items-center gap-1.5 text-rose-400">
                <span className="w-3 h-1 bg-rose-400"></span>
                <span>Active AI Incidents</span>
              </div>
              <div className="flex items-center gap-1.5 text-cyan-400">
                <span className="w-3 h-1 bg-cyan-400"></span>
                <span>Pedestrian Flow Volume</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chart 2: Sector Threat Index Comparison Bar Graph */}
        <div className="glass-panel p-5 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-hud text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4 text-amber-400" />
              <span>Sector Threat Index Comparison Bar Graph</span>
            </h3>
            <span className="font-mono text-xs text-rose-400">Highest: Sector 3 (92%)</span>
          </div>

          <div className="space-y-3 font-mono text-xs pt-2">
            {sectorRiskData.map((sec, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-slate-300">
                  <span>{sec.sector}</span>
                  <span className="font-bold" style={{ color: sec.color }}>{sec.risk}% Threat</span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-3 overflow-hidden border border-slate-800">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${sec.risk}%`, backgroundColor: sec.color }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom 2 Charts: Threat Types Breakdown & Model Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Threat Classification Frequency Breakdown */}
        <div className="glass-panel p-5 border border-slate-800 space-y-4">
          <h3 className="text-xs font-hud text-purple-400 uppercase tracking-wider flex items-center gap-2">
            <PieChart className="w-4 h-4 text-purple-400" />
            <span>AI Incident Classification Breakdown</span>
          </h3>

          <div className="space-y-3 font-mono text-xs">
            {threatTypeData.map((t, i) => (
              <div key={i} className="p-2.5 bg-slate-900/80 rounded-xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.color }}></span>
                  <span className="text-slate-200">{t.type}</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-white block">{t.percentage}%</span>
                  <span className="text-[10px] text-slate-500">{t.count} Events</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Model Latency vs Accuracy Graph */}
        <div className="lg:col-span-2 glass-panel p-5 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-hud text-emerald-400 uppercase tracking-wider flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-400" />
              <span>AI Vision Engine Latency vs Accuracy Matrix</span>
            </h3>
            <span className="font-mono text-xs text-cyan-300">Avg Latency: 12ms</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase">YOLOv8-Urban</span>
              <div className="text-xl font-bold text-cyan-400">97.4% Accuracy</div>
              <div className="text-[10px] text-slate-500">Latency: 8.2 ms | 60 FPS</div>
            </div>

            <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase">RT-DETR Transformer</span>
              <div className="text-xl font-bold text-emerald-400">98.9% Accuracy</div>
              <div className="text-[10px] text-slate-500">Latency: 14.5 ms | 60 FPS</div>
            </div>

            <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase">SlowFast-3D Action</span>
              <div className="text-xl font-bold text-purple-400">94.8% Accuracy</div>
              <div className="text-[10px] text-slate-500">Latency: 18.0 ms | 60 FPS</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
