import React, { useState, useEffect } from 'react';
import { Cpu, Play, RefreshCw, Layers, Sliders, Activity, Sparkles, CheckCircle2, Database } from 'lucide-react';

export default function AiModelStudio() {
  const [selectedModel, setSelectedModel] = useState('YOLOv8-Urban');
  const [learningRate, setLearningRate] = useState(0.001);
  const [epochs, setEpochs] = useState(50);
  const [batchSize, setBatchSize] = useState(32);
  const [isTraining, setIsTraining] = useState(false);
  const [progress, setProgress] = useState(0);

  const [lossHistory, setLossHistory] = useState(
    Array.from({ length: 20 }, (_, i) => ({
      epoch: i + 1,
      boxLoss: parseFloat((0.85 * Math.exp(-i * 0.15) + 0.05 + Math.random() * 0.02).toFixed(3)),
      clsLoss: parseFloat((0.92 * Math.exp(-i * 0.18) + 0.04 + Math.random() * 0.02).toFixed(3)),
      mAP: parseFloat((0.45 + (1 - Math.exp(-i * 0.2)) * 0.52).toFixed(3))
    }))
  );

  const startTraining = () => {
    setIsTraining(true);
    setProgress(0);
  };

  useEffect(() => {
    if (!isTraining) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsTraining(false);
          return 100;
        }
        return prev + 5;
      });
    }, 400);
    return () => clearInterval(interval);
  }, [isTraining]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <Cpu className="w-5 h-5 text-cyan-400" />
          <div>
            <h2 className="text-sm font-hud text-white">AI Neural Network Training Studio & Edge Tuning</h2>
            <p className="text-[11px] text-slate-400 font-mono">Fine-Tune YOLOv8, RT-DETR, SAM & MARL Policy Models on Real-Time Smart City Datasets</p>
          </div>
        </div>

        <span className="badge badge-cyan font-mono">
          CUDA ACCELERATION: NVIDIA RTX 4090 ACTIVE
        </span>
      </div>

      {/* Model Selection & Hyperparameters Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Hyperparameter Controls */}
        <div className="glass-panel p-5 border border-slate-800 space-y-4">
          <h3 className="text-xs font-hud text-cyan-400 uppercase tracking-wider flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <span>Hyperparameter Tuning</span>
          </h3>

          <div className="space-y-3 text-xs font-mono">
            {/* Model Select */}
            <div className="space-y-1">
              <label className="text-slate-400">Target Model Architecture:</label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 text-cyan-300 rounded-lg p-2 focus:outline-none"
              >
                <option value="YOLOv8-Urban">YOLOv8-Urban (Object & ANPR)</option>
                <option value="RT-DETR-Vision">RT-DETR-Vision (Real-Time Transformer)</option>
                <option value="SlowFast-3D">SlowFast-3D (Violence & Action Recog)</option>
                <option value="MAPPO-Actor">MAPPO-Actor (Reinforcement Policy)</option>
                <option value="Spatial-GNN">Spatial-GNN (Predictive Crime Transformer)</option>
              </select>
            </div>

            {/* Learning Rate Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-slate-400">
                <span>Learning Rate (&eta;):</span>
                <span className="text-cyan-400">{learningRate}</span>
              </div>
              <input
                type="range"
                min="0.0001"
                max="0.01"
                step="0.0001"
                value={learningRate}
                onChange={(e) => setLearningRate(parseFloat(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Epochs Select */}
            <div className="space-y-1">
              <div className="flex justify-between text-slate-400">
                <span>Training Epochs:</span>
                <span className="text-emerald-400">{epochs}</span>
              </div>
              <input
                type="range"
                min="10"
                max="200"
                step="10"
                value={epochs}
                onChange={(e) => setEpochs(parseInt(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
            </div>

            {/* Batch Size Select */}
            <div className="space-y-1">
              <label className="text-slate-400">Batch Size:</label>
              <select
                value={batchSize}
                onChange={(e) => setBatchSize(parseInt(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700 text-slate-200 rounded-lg p-2 focus:outline-none"
              >
                <option value={16}>16 (Low VRAM)</option>
                <option value={32}>32 (Optimal)</option>
                <option value={64}>64 (High Throughput)</option>
              </select>
            </div>
          </div>

          <button
            onClick={startTraining}
            disabled={isTraining}
            className={`w-full btn-cyber text-xs justify-center py-2.5 ${isTraining ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isTraining ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            <span>{isTraining ? `TRAINING IN PROGRESS (${progress}%)` : 'START AI MODEL RETRAINING'}</span>
          </button>
        </div>

        {/* Right 2 Columns: Loss & mAP Accuracy Graphs */}
        <div className="lg:col-span-2 glass-panel p-5 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-hud text-emerald-400 uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span>Loss L_total & mAP@0.5 Convergence Curve</span>
            </h3>
            <span className="font-mono text-xs text-cyan-300">mAP@0.5: 97.4%</span>
          </div>

          {/* Progress Bar if training */}
          {isTraining && (
            <div className="space-y-1 font-mono text-xs">
              <div className="flex justify-between text-cyan-400">
                <span>Retraining Neural Weights...</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-emerald-400 h-full rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* SVG Loss Curve */}
          <div className="h-64 w-full relative bg-slate-950 rounded-xl p-4 border border-slate-800 flex items-end">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 500 200">
              {/* Grid Lines */}
              <line x1="0" y1="50" x2="500" y2="50" stroke="rgba(255,255,255,0.05)" strokeDasharray="4" />
              <line x1="0" y1="100" x2="500" y2="100" stroke="rgba(255,255,255,0.05)" strokeDasharray="4" />
              <line x1="0" y1="150" x2="500" y2="150" stroke="rgba(255,255,255,0.05)" strokeDasharray="4" />

              {/* Box Loss (Rose) */}
              <polyline
                fill="none"
                stroke="#f43f5e"
                strokeWidth="2"
                points={lossHistory.map((h, i) => `${(i / (lossHistory.length - 1)) * 500},${200 - (h.boxLoss * 180)}`).join(' ')}
              />

              {/* mAP Accuracy (Emerald) */}
              <polyline
                fill="none"
                stroke="#10b981"
                strokeWidth="3"
                points={lossHistory.map((h, i) => `${(i / (lossHistory.length - 1)) * 500},${200 - (h.mAP * 180)}`).join(' ')}
              />
            </svg>

            {/* Graph Legend */}
            <div className="absolute top-3 left-3 flex gap-4 text-[10px] font-mono">
              <div className="flex items-center gap-1.5 text-rose-400">
                <span className="w-3 h-1 bg-rose-400"></span>
                <span>Box Loss L_box</span>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-3 h-1 bg-emerald-400"></span>
                <span>mAP@0.5 Accuracy</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
