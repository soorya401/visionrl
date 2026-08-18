import React, { useState, useEffect } from 'react';
import { MarlSimulationEngine } from '../engine/marlEngine';
import { MARL_ALGORITHMS } from '../engine/simulationData';
import { Bot, Play, RefreshCw, Cpu, Activity, Zap, ShieldCheck, AlertCircle, Sparkles } from 'lucide-react';

export default function MarlSimulator({ marlMetrics, setMarlMetrics }) {
  const [selectedAlgo, setSelectedAlgo] = useState('MAPPO');
  const [engine] = useState(() => new MarlSimulationEngine('MAPPO'));
  const [history, setHistory] = useState(engine.rewardHistory);
  const [isRunning, setIsRunning] = useState(true);
  const [activeScenario, setActiveScenario] = useState(null);

  useEffect(() => {
    engine.setAlgorithm(selectedAlgo);
  }, [selectedAlgo, engine]);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      const { history: newHistory, metrics } = engine.nextStep(activeScenario);
      setHistory([...newHistory]);
      setMarlMetrics(metrics);
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning, activeScenario, engine, setMarlMetrics]);

  const handleScenarioTrigger = (scenKey) => {
    setActiveScenario(scenKey);
    setTimeout(() => setActiveScenario(null), 8000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <Bot className="w-5 h-5 text-cyan-400" />
          <div>
            <h2 className="text-sm font-hud text-white">Multi-Agent Reinforcement Learning (MARL) Control Mesh</h2>
            <p className="text-[11px] text-slate-400 font-mono">Autonomous Camera PTZ, Drone Swarm & Patrol Robot Joint Policy Engine</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`btn-cyber text-xs ${isRunning ? 'btn-cyber-rose' : ''}`}
          >
            {isRunning ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isRunning ? 'PAUSE POLICY STEPPER' : 'RESUME POLICY'}</span>
          </button>
        </div>
      </div>

      {/* Algorithm Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {MARL_ALGORITHMS.map((algo) => {
          const isSelected = selectedAlgo === algo.id;
          return (
            <div
              key={algo.id}
              onClick={() => setSelectedAlgo(algo.id)}
              className={`glass-panel p-4 cursor-pointer transition-all border ${
                isSelected
                  ? 'border-cyan-500 bg-cyan-950/20 shadow-lg shadow-cyan-500/15'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-hud text-xs font-bold text-cyan-300">{algo.id}</span>
                {isSelected && <span className="badge badge-cyan text-[9px]">ACTIVE POLICY</span>}
              </div>
              <p className="text-[11px] text-slate-400">{algo.description}</p>
            </div>
          );
        })}
      </div>

      {/* Live Reward Curve Graph & Policy Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Graph Card */}
        <div className="lg:col-span-2 glass-panel p-5 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-hud text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" />
              <span>Real-Time Policy Reward & Coverage Convergence</span>
            </h3>
            <span className="font-mono text-xs text-emerald-400">Step t={history[history.length - 1]?.step}</span>
          </div>

          {/* SVG Line Chart */}
          <div className="h-64 w-full relative bg-slate-950 rounded-xl p-4 border border-slate-800 flex items-end">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 500 200">
              {/* Grid Lines */}
              <line x1="0" y1="50" x2="500" y2="50" stroke="rgba(255,255,255,0.05)" strokeDasharray="4" />
              <line x1="0" y1="100" x2="500" y2="100" stroke="rgba(255,255,255,0.05)" strokeDasharray="4" />
              <line x1="0" y1="150" x2="500" y2="150" stroke="rgba(255,255,255,0.05)" strokeDasharray="4" />

              {/* Reward Path (Cyan) */}
              <polyline
                fill="none"
                stroke="#06b6d4"
                strokeWidth="3"
                points={history.map((h, i) => `${(i / (history.length - 1)) * 500},${200 - (h.reward * 1.8)}`).join(' ')}
              />

              {/* Coverage Path (Emerald) */}
              <polyline
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="4"
                points={history.map((h, i) => `${(i / (history.length - 1)) * 500},${200 - (h.coverage * 1.8)}`).join(' ')}
              />
            </svg>

            {/* Legend */}
            <div className="absolute top-3 left-3 flex gap-4 text-[10px] font-mono">
              <div className="flex items-center gap-1.5 text-cyan-400">
                <span className="w-3 h-1 bg-cyan-400"></span>
                <span>Cumulative Reward R_t</span>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-3 h-1 bg-emerald-400 border-dashed"></span>
                <span>Blindspot Coverage %</span>
              </div>
            </div>
          </div>
        </div>

        {/* MARL Scenario Stress Tester */}
        <div className="glass-panel p-5 border border-slate-800 space-y-4">
          <h3 className="text-xs font-hud text-amber-400 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Urban Scenario Stress Test</span>
          </h3>

          <p className="text-[11px] text-slate-400">
            Inject unexpected real-world urban anomalies to test MARL agent policy adaptability.
          </p>

          <div className="space-y-3 pt-2">
            <button
              onClick={() => handleScenarioTrigger('FLASH_MOB')}
              className={`w-full text-left p-3 rounded-xl border text-xs font-mono transition-all ${
                activeScenario === 'FLASH_MOB'
                  ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="font-bold flex items-center justify-between">
                <span>🚨 Sector 1 Flash Mob Surge</span>
                <span className="text-[10px] text-rose-400">+400 Pedestrians</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Tests PTZ auto-clustering & drone re-routing.</p>
            </button>

            <button
              onClick={() => handleScenarioTrigger('SMOKE_OUTBREAK')}
              className={`w-full text-left p-3 rounded-xl border text-xs font-mono transition-all ${
                activeScenario === 'SMOKE_OUTBREAK'
                  ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="font-bold flex items-center justify-between">
                <span>🔥 Sector 3 Gate B Smoke Fire</span>
                <span className="text-[10px] text-amber-400">Vision Obscured</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Switches drones to Thermal IR imaging mode.</p>
            </button>
          </div>

          {activeScenario && (
            <div className="p-3 bg-cyan-950/60 border border-cyan-500/40 rounded-xl text-[11px] text-cyan-300 font-mono animate-pulse">
              ⚡ MARL Policy re-calculating optimal state Q-values for scenario: {activeScenario}...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
