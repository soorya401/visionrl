import React, { useState } from 'react';
import { Sparkles, Zap, CheckCircle2, Eye } from 'lucide-react';

export default function AiAnomalyGenerator({
  onTriggerAlert,
  onInjectAnomaly,
  onNavigateToFeeds
}) {
  const [activePreset, setActivePreset] = useState(null);

  const presets = [
    {
      id: 'ANOM-01',
      targetCamId: 'CAM-101',
      title: 'Vehicle Collision & Traffic Bottleneck',
      sector: 'Sector 1 (Central Plaza Highway)',
      severity: 'HIGH',
      confidence: '98.2%',
      models: ['YOLOv8-Traffic', 'ANPR-v3', 'OpticalFlow'],
      desc: 'High-speed two-vehicle collision detected at 10:14 AM. Secondary lane obstruction forming.'
    },
    {
      id: 'ANOM-02',
      targetCamId: 'CAM-105',
      title: 'Unattended Baggage (Bomb Threat Protocol)',
      sector: 'Sector 5 (Waterfront Promenade)',
      severity: 'MEDIUM',
      confidence: '94.6%',
      models: ['AbandonedObject-AE', 'SAM-Segmenter'],
      desc: 'Solitary black bag left motionless near public seating bench for >14 minutes.'
    },
    {
      id: 'ANOM-03',
      targetCamId: 'CAM-103',
      title: 'Aggressive Crowd Altercation & Weapon Threat',
      sector: 'Sector 3 (Metro Transit Gate B)',
      severity: 'CRITICAL',
      confidence: '96.8%',
      models: ['SlowFast-3D', 'MediaPipe-Pose', 'Weapon-YOLO'],
      desc: 'Rapid crowd density surge accompanied by fight gestures and metallic object detection.'
    }
  ];

  const handleRunSimulation = (preset) => {
    setActivePreset(preset);
    if (onInjectAnomaly) {
      onInjectAnomaly(preset);
    }
    if (onTriggerAlert) {
      onTriggerAlert();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <div>
            <h2 className="text-sm font-hud text-white">AI Anomaly Scene Generator & Synthetic Threat Injector</h2>
            <p className="text-[11px] text-slate-400 font-mono">Inject Synthetic Threats directly into Live Cameras & Digital Twin Heatmap</p>
          </div>
        </div>

        <span className="badge badge-amber font-mono">SYNTHETIC INJECTOR: READY</span>
      </div>

      {activePreset && (
        <div className="glass-panel p-4 border border-emerald-500/40 bg-emerald-950/20 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs font-mono text-emerald-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              Injected <strong>{activePreset.title}</strong> into <strong>{activePreset.targetCamId}</strong> ({activePreset.sector})
            </span>
          </div>
          {onNavigateToFeeds && (
            <button onClick={onNavigateToFeeds} className="btn-cyber text-xs">
              <Eye className="w-3.5 h-3.5" />
              <span>Inspect in Command Center</span>
            </button>
          )}
        </div>
      )}

      {/* Preset Scenario Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {presets.map((preset) => (
          <div key={preset.id} className="glass-panel p-5 border border-slate-800 space-y-4 hover:border-amber-500/40 transition-all">
            <div className="flex items-center justify-between">
              <span className="font-hud text-xs font-bold text-amber-400">{preset.id} → {preset.targetCamId}</span>
              <span className={`badge ${preset.severity === 'CRITICAL' ? 'badge-rose' : 'badge-amber'}`}>
                {preset.severity}
              </span>
            </div>

            <h3 className="text-xs font-bold text-slate-200">{preset.title}</h3>
            <p className="text-[11px] text-slate-400">{preset.desc}</p>

            <div className="p-2.5 bg-slate-900/80 rounded-xl border border-slate-800 text-[10px] font-mono text-cyan-300 space-y-1">
              <div>Target: {preset.sector}</div>
              <div>AI Model Confidence: {preset.confidence}</div>
              <div className="text-slate-400">Models: {preset.models.join(' • ')}</div>
            </div>

            <button
              onClick={() => handleRunSimulation(preset)}
              className="w-full btn-cyber text-xs justify-center"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>GENERATE & INJECT ANOMALY</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
