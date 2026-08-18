import React, { useState } from 'react';
import { ShieldCheck, Cpu, CheckCircle2, HelpCircle, AlertTriangle, Layers, Brain } from 'lucide-react';

export default function ExplainableAI() {
  const [selectedDecision, setSelectedDecision] = useState('INC-2026-9041');

  const decisions = [
    {
      id: 'INC-2026-9041',
      title: 'Autonomous Dispatch of Fire Engine #01 to Sector 3',
      timestamp: '10:04:12 AM',
      modelConfidence: 0.964,
      riskFormula: 'R = 0.4(Thermal) + 0.35(SlowFast Smoke) + 0.25(Transit Foot Traffic)',
      attributions: [
        { feature: 'Thermal Infrared Signature > 140°C', weight: '42%' },
        { feature: '3D-CNN Smoke Plume Dispersion Velocity', weight: '35%' },
        { feature: 'High Transit Passenger Density (Sector 3)', weight: '15%' },
        { feature: 'Historical Recurrence Index', weight: '8%' }
      ],
      safetyGuardrails: [
        { check: 'Human Operator Override Timeout (< 15s)', status: 'PASSED' },
        { check: 'Proximity Threshold to Nearest Fire Station', status: 'PASSED' },
        { check: 'Zero False Positive Guarantee Verification', status: 'PASSED' }
      ]
    },
    {
      id: 'INC-2026-9040',
      title: 'PTZ CAM-102 Auto-Zoom & PatrolBot Sentinel 1 Deployment',
      timestamp: '09:58:34 AM',
      modelConfidence: 0.887,
      riskFormula: 'R = 0.5(MediaPipe Gesture) + 0.3(Crowd Density AE) + 0.2(Audio Spectrum)',
      attributions: [
        { feature: 'MediaPipe Keypoint Velocity (Aggressive Motion)', weight: '50%' },
        { feature: 'Crowd Density AutoEncoder Surge (4.2 pers/m²)', weight: '30%' },
        { feature: 'Acoustic Decibel Peak Anomaly', weight: '20%' }
      ],
      safetyGuardrails: [
        { check: 'De-escalation Protocol Compliance', status: 'PASSED' },
        { check: 'Non-Lethal Perimeter Verification', status: 'PASSED' }
      ]
    }
  ];

  const current = decisions.find(d => d.id === selectedDecision) || decisions[0];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <Brain className="w-5 h-5 text-purple-400" />
          <div>
            <h2 className="text-sm font-hud text-white">Explainable AI (XAI) Decision Support System</h2>
            <p className="text-[11px] text-slate-400 font-mono">Transparent Model Attribution, Feature Importance & Safety Boundaries</p>
          </div>
        </div>

        <div className="badge badge-cyan font-mono">
          XAI ENGINE: ACTIVE (SHAP / LIME)
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Decision Selector List */}
        <div className="space-y-3">
          <p className="text-[10px] font-hud text-slate-500 uppercase px-1">Autonomous AI Decisions Log</p>
          {decisions.map(dec => {
            const isSelected = dec.id === selectedDecision;
            return (
              <div
                key={dec.id}
                onClick={() => setSelectedDecision(dec.id)}
                className={`glass-panel p-4 cursor-pointer transition-all border ${
                  isSelected ? 'border-purple-500 bg-purple-950/20' : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-mono text-purple-400 font-bold">{dec.id}</span>
                  <span className="text-[10px] text-slate-400">{dec.timestamp}</span>
                </div>
                <h4 className="text-xs font-semibold text-slate-200 line-clamp-2">{dec.title}</h4>
                <div className="flex items-center justify-between mt-3 text-[10px] font-mono">
                  <span className="text-slate-400">Confidence:</span>
                  <span className="text-emerald-400 font-bold">{(dec.modelConfidence * 100).toFixed(1)}%</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right 2 Columns: XAI Deep Inspector */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-5 border border-slate-800 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-hud text-purple-300 font-bold">{current.title}</h3>
                <p className="text-[11px] text-slate-400 font-mono">Decision ID: {current.id} | Timestamp: {current.timestamp}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-slate-400 font-mono">AI Model Confidence</p>
                <p className="text-xl font-bold font-mono text-emerald-400">{(current.modelConfidence * 100).toFixed(1)}%</p>
              </div>
            </div>

            {/* Feature Attribution Bar Chart */}
            <div className="space-y-3">
              <h4 className="text-xs font-hud text-cyan-400 uppercase tracking-wider">Feature Attribution Weights (SHAP Analysis)</h4>
              
              <div className="space-y-2.5">
                {current.attributions.map((attr, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-300 font-mono">
                      <span>{attr.feature}</span>
                      <span className="text-cyan-400 font-bold">{attr.weight}</span>
                    </div>
                    <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-cyan-500 h-full rounded-full"
                        style={{ width: attr.weight }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Safety Guardrails Verification */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-hud text-emerald-400 uppercase tracking-wider">Safety & Regulatory Guardrails</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {current.safetyGuardrails.map((guard, gIdx) => (
                  <div key={gIdx} className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span className="font-mono text-[10px] font-bold">{guard.status}</span>
                    </div>
                    <p className="text-[11px] text-slate-400">{guard.check}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
