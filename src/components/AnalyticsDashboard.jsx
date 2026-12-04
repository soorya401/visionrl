import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Activity,
  PieChart,
  Cpu,
  Users,
  ShieldCheck,
  Clock,
  AlertTriangle
} from 'lucide-react';

const DATASETS = {
  '6h': {
    subtitle: 'Last 6 Hours • Early Morning Tactical Window',
    peakLabel: 'Peak: 05:00 (9 Incidents)',
    highestSector: 'Sector 1 (84%)',
    avgLatency: '9.4 ms',
    kpis: [
      { label: 'Incidents Detected', value: '26', delta: '-12% vs prior 6h', color: 'text-rose-400', icon: AlertTriangle },
      { label: 'Pedestrian Volume', value: '2,145', delta: '+18% dawn transit', color: 'text-cyan-400', icon: Users },
      { label: 'MARL Mitigation', value: '94.2%', delta: '24/26 auto-triaged', color: 'text-emerald-400', icon: ShieldCheck },
      { label: 'Mean Response Time', value: '1.9s', delta: 'Fastest night window', color: 'text-amber-400', icon: Clock }
    ],
    trend: [
      { label: '00:00', incidents: 2, peds: 210 },
      { label: '01:00', incidents: 1, peds: 145 },
      { label: '02:00', incidents: 4, peds: 190 },
      { label: '03:00', incidents: 3, peds: 260 },
      { label: '04:00', incidents: 7, peds: 410 },
      { label: '05:00', incidents: 9, peds: 620 },
      { label: '06:00', incidents: 5, peds: 780 }
    ],
    sectors: [
      { sector: 'Sector 1 (Central Plaza)', risk: 84, color: '#f43f5e' },
      { sector: 'Sector 3 (Metro Transit)', risk: 76, color: '#f59e0b' },
      { sector: 'Sector 4 (Industrial Yard)', risk: 58, color: '#a855f7' },
      { sector: 'Sector 2 (Financial District)', risk: 24, color: '#38bdf8' },
      { sector: 'Sector 5 (Waterfront)', risk: 19, color: '#10b981' }
    ],
    threats: [
      { type: 'Perimeter Intrusion', percentage: 38, count: 10, color: '#f43f5e' },
      { type: 'Smoke / Thermal Hazard', percentage: 27, count: 7, color: '#a855f7' },
      { type: 'Suspicious Loitering', percentage: 19, count: 5, color: '#f59e0b' },
      { type: 'Illegal Parking', percentage: 11, count: 3, color: '#38bdf8' },
      { type: 'Abandoned Object', percentage: 5, count: 1, color: '#10b981' }
    ],
    models: [
      { name: 'YOLOv8-Urban (IR)', accuracy: '96.8%', latency: '7.4 ms', fps: '60 FPS', frames: '1.29M frames' },
      { name: 'RT-DETR Transformer', accuracy: '98.4%', latency: '11.2 ms', fps: '60 FPS', frames: '1.29M frames' },
      { name: 'SlowFast-3D Action', accuracy: '93.9%', latency: '15.6 ms', fps: '58 FPS', frames: '648K clips' }
    ]
  },
  '24h': {
    subtitle: 'Last 24 Hours • Full Diurnal Urban Cycle',
    peakLabel: 'Peak: 20:00 (15 Incidents)',
    highestSector: 'Sector 3 (92%)',
    avgLatency: '12.0 ms',
    kpis: [
      { label: 'Incidents Detected', value: '111', delta: '+4.8% vs 24h avg', color: 'text-rose-400', icon: AlertTriangle },
      { label: 'Pedestrian Volume', value: '32,350', delta: 'Peak 16:00 rush', color: 'text-cyan-400', icon: Users },
      { label: 'MARL Mitigation', value: '96.8%', delta: '107/111 resolved', color: 'text-emerald-400', icon: ShieldCheck },
      { label: 'Mean Response Time', value: '2.4s', delta: '-68% vs static CCTV', color: 'text-amber-400', icon: Clock }
    ],
    trend: [
      { label: '00:00', incidents: 2, peds: 120 },
      { label: '04:00', incidents: 1, peds: 45 },
      { label: '08:00', incidents: 6, peds: 510 },
      { label: '12:00', incidents: 9, peds: 780 },
      { label: '16:00', incidents: 12, peds: 940 },
      { label: '20:00', incidents: 15, peds: 690 },
      { label: '23:00', incidents: 6, peds: 280 }
    ],
    sectors: [
      { sector: 'Sector 3 (Metro Transit)', risk: 92, color: '#f43f5e' },
      { sector: 'Sector 1 (Central Plaza)', risk: 88, color: '#f43f5e' },
      { sector: 'Sector 5 (Waterfront)', risk: 58, color: '#10b981' },
      { sector: 'Sector 4 (Industrial Yard)', risk: 45, color: '#f59e0b' },
      { sector: 'Sector 2 (Financial District)', risk: 34, color: '#38bdf8' }
    ],
    threats: [
      { type: 'Suspicious Loitering', percentage: 38, count: 42, color: '#f43f5e' },
      { type: 'Crowd Agitation', percentage: 26, count: 28, color: '#f59e0b' },
      { type: 'Illegal Parking', percentage: 18, count: 20, color: '#38bdf8' },
      { type: 'Smoke / Fire Hazard', percentage: 12, count: 14, color: '#a855f7' },
      { type: 'Abandoned Object', percentage: 6, count: 7, color: '#10b981' }
    ],
    models: [
      { name: 'YOLOv8-Urban', accuracy: '97.4%', latency: '8.2 ms', fps: '60 FPS', frames: '5.18M frames' },
      { name: 'RT-DETR Transformer', accuracy: '98.9%', latency: '14.5 ms', fps: '60 FPS', frames: '5.18M frames' },
      { name: 'SlowFast-3D Action', accuracy: '94.8%', latency: '18.0 ms', fps: '60 FPS', frames: '2.59M clips' }
    ]
  },
  '7d': {
    subtitle: 'Last 7 Days • Weekly Behavioral & Surge Profile',
    peakLabel: 'Peak: Fri (48 Incidents)',
    highestSector: 'Sector 1 (91%)',
    avgLatency: '11.3 ms',
    kpis: [
      { label: 'Incidents Detected', value: '565', delta: 'Fri-Sat +34% surge', color: 'text-rose-400', icon: AlertTriangle },
      { label: 'Pedestrian Volume', value: '241.4K', delta: '34.5K daily average', color: 'text-cyan-400', icon: Users },
      { label: 'MARL Mitigation', value: '97.5%', delta: '551/565 mitigated', color: 'text-emerald-400', icon: ShieldCheck },
      { label: 'Mean Response Time', value: '2.1s', delta: 'Green wave active', color: 'text-amber-400', icon: Clock }
    ],
    trend: [
      { label: 'Mon', incidents: 22, peds: 4200 },
      { label: 'Tue', incidents: 26, peds: 4650 },
      { label: 'Wed', incidents: 31, peds: 5100 },
      { label: 'Thu', incidents: 29, peds: 4950 },
      { label: 'Fri', incidents: 48, peds: 6840 },
      { label: 'Sat', incidents: 44, peds: 6300 },
      { label: 'Sun', incidents: 28, peds: 4100 }
    ],
    sectors: [
      { sector: 'Sector 1 (Central Plaza)', risk: 91, color: '#f43f5e' },
      { sector: 'Sector 3 (Metro Transit)', risk: 83, color: '#f59e0b' },
      { sector: 'Sector 5 (Waterfront)', risk: 74, color: '#10b981' },
      { sector: 'Sector 4 (Industrial Yard)', risk: 51, color: '#a855f7' },
      { sector: 'Sector 2 (Financial District)', risk: 42, color: '#38bdf8' }
    ],
    threats: [
      { type: 'Crowd Agitation', percentage: 34, count: 192, color: '#f59e0b' },
      { type: 'Suspicious Loitering', percentage: 29, count: 164, color: '#f43f5e' },
      { type: 'Illegal Parking', percentage: 21, count: 119, color: '#38bdf8' },
      { type: 'Smoke / Fire Hazard', percentage: 10, count: 56, color: '#a855f7' },
      { type: 'Abandoned Object', percentage: 6, count: 34, color: '#10b981' }
    ],
    models: [
      { name: 'YOLOv8-Urban', accuracy: '97.9%', latency: '7.9 ms', fps: '60 FPS', frames: '36.2M frames' },
      { name: 'RT-DETR Transformer', accuracy: '99.1%', latency: '13.4 ms', fps: '60 FPS', frames: '36.2M frames' },
      { name: 'SlowFast-3D Action', accuracy: '95.6%', latency: '16.8 ms', fps: '60 FPS', frames: '18.1M clips' }
    ]
  },
  '30d': {
    subtitle: 'Last 30 Days • Monthly Macro Intelligence & Policy Drift',
    peakLabel: 'Peak: Wk 3 (186 Incidents)',
    highestSector: 'Sector 4 (79%)',
    avgLatency: '10.6 ms',
    kpis: [
      { label: 'Incidents Detected', value: '2,260', delta: '-9.4% vs prev month', color: 'text-rose-400', icon: AlertTriangle },
      { label: 'Pedestrian Volume', value: '1.08M', delta: '+11.2% city mobility', color: 'text-cyan-400', icon: Users },
      { label: 'MARL Mitigation', value: '98.3%', delta: 'RL policy converged', color: 'text-emerald-400', icon: ShieldCheck },
      { label: 'Mean Response Time', value: '1.8s', delta: '-0.6s monthly gain', color: 'text-amber-400', icon: Clock }
    ],
    trend: [
      { label: 'Wk 1', incidents: 142, peds: 24400 },
      { label: 'Wk 2', incidents: 158, peds: 29200 },
      { label: 'Wk 3', incidents: 186, peds: 36900 },
      { label: 'Wk 4', incidents: 129, peds: 27500 }
    ],
    sectors: [
      { sector: 'Sector 3 (Metro Transit)', risk: 89, color: '#f43f5e' },
      { sector: 'Sector 4 (Industrial Yard)', risk: 79, color: '#a855f7' },
      { sector: 'Sector 1 (Central Plaza)', risk: 72, color: '#f59e0b' },
      { sector: 'Sector 5 (Waterfront)', risk: 54, color: '#10b981' },
      { sector: 'Sector 2 (Financial District)', risk: 38, color: '#38bdf8' }
    ],
    threats: [
      { type: 'Traffic & Illegal Parking', percentage: 33, count: 746, color: '#38bdf8' },
      { type: 'Suspicious Loitering', percentage: 28, count: 633, color: '#f43f5e' },
      { type: 'Crowd Agitation', percentage: 22, count: 497, color: '#f59e0b' },
      { type: 'Smoke / Fire Hazard', percentage: 11, count: 249, color: '#a855f7' },
      { type: 'Abandoned Object', percentage: 6, count: 135, color: '#10b981' }
    ],
    models: [
      { name: 'YOLOv8-Urban (v8.4)', accuracy: '98.4%', latency: '7.1 ms', fps: '60 FPS', frames: '155M frames' },
      { name: 'RT-DETR Transformer', accuracy: '99.3%', latency: '12.6 ms', fps: '60 FPS', frames: '155M frames' },
      { name: 'SlowFast-3D Action', accuracy: '96.2%', latency: '15.4 ms', fps: '60 FPS', frames: '77.5M clips' }
    ]
  }
};

export default function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState('24h');
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const active = DATASETS[timeRange];
  const maxIncidents = Math.max(...active.trend.map(d => d.incidents));
  const maxPeds = Math.max(...active.trend.map(d => d.peds));

  const pedPoints = active.trend.map((d, i) => ({
    x: (i / (active.trend.length - 1)) * 500,
    y: 175 - (d.peds / maxPeds) * 135
  }));

  const incPoints = active.trend.map((d, i) => ({
    x: (i / (active.trend.length - 1)) * 500,
    y: 175 - (d.incidents / maxIncidents) * 135
  }));

  const pedLineStr = pedPoints.map(p => `${p.x},${p.y}`).join(' ');
  const incLineStr = incPoints.map(p => `${p.x},${p.y}`).join(' ');
  const pedAreaStr = `0,175 ${pedLineStr} 500,175`;
  const incAreaStr = `0,175 ${incLineStr} 500,175`;

  // Donut segments calculation (immutable)
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const donutSegments = active.threats.reduce((acc, t) => {
    const prevOffset = acc.length > 0 ? acc[acc.length - 1].nextOffset : 0;
    const segLength = (t.percentage / 100) * circumference;
    acc.push({
      ...t,
      segLength,
      strokeDasharray: `${segLength} ${circumference - segLength}`,
      strokeDashoffset: -prevOffset,
      nextOffset: prevOffset + segLength
    });
    return acc;
  }, []);

  return (
    <div className="space-y-6 font-sans">
      {/* Header Banner */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <BarChart3 className="w-5 h-5 text-cyan-400" />
          <div>
            <h2 className="text-sm font-hud text-white">Smart City AI Analytics & Real-Time Intelligence Graphs</h2>
            <p className="text-[11px] text-slate-400 font-mono">{active.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-mono">
          {['6h', '24h', '7d', '30d'].map(range => (
            <button
              key={range}
              onClick={() => {
                setTimeRange(range);
                setHoveredIdx(null);
              }}
              className={`px-3.5 py-1.5 rounded-lg transition-all ${
                timeRange === range
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Timeframe-Specific KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {active.kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="glass-panel p-4 border border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-hud text-slate-400 uppercase tracking-wider">{kpi.label} ({timeRange})</p>
                <div className={`text-2xl font-bold font-mono mt-1 ${kpi.color}`}>{kpi.value}</div>
                <p className="text-[10px] font-mono text-slate-500 mt-0.5">{kpi.delta}</p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
                <Icon className={`w-4 h-4 ${kpi.color}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Top 2 Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Incident & Pedestrian Surge Area/Line Graph */}
        <div className="glass-panel p-5 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-hud text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              <span>Incidents & Pedestrian Surge ({timeRange})</span>
            </h3>
            <span className="font-mono text-xs text-emerald-400">{active.peakLabel}</span>
          </div>

          <div className="h-64 w-full relative bg-slate-950 rounded-xl p-4 border border-slate-800 flex items-end">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 500 200">
              <defs>
                <linearGradient id="pedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              <line x1="0" y1="45" x2="500" y2="45" stroke="rgba(255,255,255,0.06)" strokeDasharray="4" />
              <line x1="0" y1="90" x2="500" y2="90" stroke="rgba(255,255,255,0.06)" strokeDasharray="4" />
              <line x1="0" y1="135" x2="500" y2="135" stroke="rgba(255,255,255,0.06)" strokeDasharray="4" />
              <line x1="0" y1="175" x2="500" y2="175" stroke="rgba(255,255,255,0.1)" />

              <polygon fill="url(#pedGrad)" points={pedAreaStr} />
              <polygon fill="url(#incGrad)" points={incAreaStr} />

              <polyline fill="none" stroke="#06b6d4" strokeWidth="2.5" points={pedLineStr} />
              <polyline fill="none" stroke="#f43f5e" strokeWidth="3" points={incLineStr} />

              {active.trend.map((d, i) => {
                const cx = incPoints[i].x;
                const cy = incPoints[i].y;
                const pcy = pedPoints[i].y;
                const isHov = hoveredIdx === i;
                return (
                  <g key={d.label} onMouseEnter={() => setHoveredIdx(i)} className="cursor-pointer">
                    {isHov && <line x1={cx} y1="25" x2={cx} y2="175" stroke="rgba(56,189,248,0.4)" strokeDasharray="3" />}
                    <circle cx={cx} cy={pcy} r={isHov ? 5 : 3} fill="#06b6d4" />
                    <circle cx={cx} cy={cy} r={isHov ? 7 : 4.5} fill="#f43f5e" stroke="#fff" strokeWidth={isHov ? 2 : 0} />
                    <text x={cx} y="194" fontSize="9" fill={isHov ? '#38bdf8' : '#94a3b8'} textAnchor="middle" fontFamily="monospace">
                      {d.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="absolute top-3 left-3 flex gap-4 text-[10px] font-mono">
              <div className="flex items-center gap-1.5 text-rose-400">
                <span className="w-3 h-1 bg-rose-400"></span>
                <span>Active AI Incidents</span>
              </div>
              <div className="flex items-center gap-1.5 text-cyan-400">
                <span className="w-3 h-1 bg-cyan-400"></span>
                <span>Pedestrian Flow</span>
              </div>
            </div>

            {hoveredIdx !== null && active.trend[hoveredIdx] && (
              <div className="absolute top-3 right-3 px-2.5 py-1.5 rounded-lg bg-slate-900/95 border border-cyan-500/40 text-[10px] font-mono text-slate-200">
                <span className="text-cyan-400 font-bold">{active.trend[hoveredIdx].label}</span> •{' '}
                <span className="text-rose-400">{active.trend[hoveredIdx].incidents} incidents</span> •{' '}
                <span>{active.trend[hoveredIdx].peds.toLocaleString()} peds</span>
              </div>
            )}
          </div>
        </div>

        {/* Chart 2: Sector Threat Index Comparison Bar Graph */}
        <div className="glass-panel p-5 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-hud text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4 text-amber-400" />
              <span>Sector Threat Index ({timeRange})</span>
            </h3>
            <span className="font-mono text-xs text-rose-400">Highest: {active.highestSector}</span>
          </div>

          <div className="space-y-3 font-mono text-xs pt-2">
            {active.sectors.map((sec) => (
              <div key={sec.sector} className="space-y-1">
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

      {/* Bottom 2 Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel p-5 border border-slate-800 space-y-4">
          <h3 className="text-xs font-hud text-purple-400 uppercase tracking-wider flex items-center gap-2">
            <PieChart className="w-4 h-4 text-purple-400" />
            <span>Incident Classification ({timeRange})</span>
          </h3>

          {/* Dynamic SVG Donut Chart */}
          <div className="flex items-center justify-center py-1">
            <svg width="116" height="116" viewBox="0 0 116 116">
              {donutSegments.map((t) => (
                <circle
                  key={t.type}
                  cx="58"
                  cy="58"
                  r={radius}
                  fill="transparent"
                  stroke={t.color}
                  strokeWidth="14"
                  strokeDasharray={t.strokeDasharray}
                  strokeDashoffset={t.strokeDashoffset}
                  transform="rotate(-90 58 58)"
                  className="transition-all duration-500"
                />
              ))}
              <text x="58" y="55" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="bold" fontFamily="monospace">
                {active.kpis[0].value}
              </text>
              <text x="58" y="70" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">
                EVENTS
              </text>
            </svg>
          </div>

          <div className="space-y-2 font-mono text-xs">
            {active.threats.map((t) => (
              <div key={t.type} className="p-2 bg-slate-900/80 rounded-xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: t.color }}></span>
                  <span className="text-slate-200 truncate">{t.type}</span>
                </div>
                <div className="text-right shrink-0 ml-2">
                  <span className="font-bold text-white">{t.percentage}%</span>
                  <span className="text-[10px] text-slate-500 ml-1.5">({t.count})</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 glass-panel p-5 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-hud text-emerald-400 uppercase tracking-wider flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-400" />
              <span>AI Vision Engine Performance ({timeRange})</span>
            </h3>
            <span className="font-mono text-xs text-cyan-300">Avg Latency: {active.avgLatency}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
            {active.models.map((m, idx) => {
              const colorClass = idx === 0 ? 'text-cyan-400' : idx === 1 ? 'text-emerald-400' : 'text-purple-400';
              const barColor = idx === 0 ? '#06b6d4' : idx === 1 ? '#10b981' : '#a855f7';
              const pct = parseFloat(m.accuracy);
              return (
                <div key={m.name} className="p-4 bg-slate-900/90 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-slate-400 text-[10px] uppercase block">{m.name}</span>
                  <div className={`text-xl font-bold ${colorClass}`}>{m.accuracy}</div>
                  <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: barColor }} />
                  </div>
                  <div className="text-[10px] text-slate-400">Latency: {m.latency} | {m.fps}</div>
                  <div className="text-[10px] text-slate-500">Processed: {m.frames}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
