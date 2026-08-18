import React from 'react';
import { Camera, ShieldCheck, Zap, Clock, Navigation } from 'lucide-react';

export default function HeaderStats({ marlMetrics }) {
  const stats = [
    {
      title: 'ANOMALY DETECTION RATE',
      value: `${marlMetrics.detectionRate}%`,
      change: '+4.2% vs static CCTV',
      icon: ShieldCheck,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10 border-emerald-500/30'
    },
    {
      title: 'AVG DISPATCH RESPONSE',
      value: `${marlMetrics.responseTime}s`,
      change: '-68% faster allocation',
      icon: Clock,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10 border-cyan-500/30'
    },
    {
      title: 'BLINDSPOT COVERAGE',
      value: `${marlMetrics.coverage}%`,
      change: '+32.8% MARL optimized',
      icon: Camera,
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10 border-amber-500/30'
    },
    {
      title: 'CAMERA ENERGY SAVINGS',
      value: `${marlMetrics.energyEfficiency}%`,
      change: 'PTZ movement minimized',
      icon: Zap,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10 border-purple-500/30'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div key={i} className="glass-panel p-4 flex items-center justify-between border border-slate-800/80">
            <div>
              <p className="text-[10px] font-hud text-slate-400 uppercase tracking-wider">{stat.title}</p>
              <h3 className={`text-2xl font-bold font-mono mt-1 ${stat.color}`}>{stat.value}</h3>
              <p className="text-[11px] text-slate-500 mt-0.5">{stat.change}</p>
            </div>
            <div className={`p-3 rounded-xl border ${stat.bgColor} ${stat.color}`}>
              <Icon className="w-5 h-5" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
