import React, { useState, useEffect, useRef } from 'react';
import { render360CameraFeed } from '../engine/camera360Engine';
import { INITIAL_CAMERAS } from '../engine/simulationData';
import { Users, Activity, TrendingUp, AlertTriangle, Video, ArrowUpRight, ArrowDownRight, Eye, LineChart, RotateCw } from 'lucide-react';

export default function RealtimePedestrianMonitor() {
  const [cameras, setCameras] = useState(INITIAL_CAMERAS);
  const [selectedCam, setSelectedCam] = useState(cameras[0]);
  const canvasRef = useRef(null);

  // Historical data points for graph
  const [history, setHistory] = useState([
    { t: '10:00', count: 280 },
    { t: '10:10', count: 310 },
    { t: '10:20', count: 295 },
    { t: '10:30', count: 340 },
    { t: '10:40', count: 380 },
    { t: '10:50', count: 420 },
    { t: '11:00', count: 482 }
  ]);

  // Simulate live fluctuation in pedestrian counts
  useEffect(() => {
    const interval = setInterval(() => {
      setCameras(prev =>
        prev.map(cam => {
          const delta = Math.floor(Math.random() * 7) - 3;
          const newCount = Math.max(20, cam.pedestrianCount + delta);
          return {
            ...cam,
            pedestrianCount: newCount,
            inflowRate: Math.max(1, cam.inflowRate + Math.floor(Math.random() * 3) - 1),
            outflowRate: Math.max(1, cam.outflowRate + Math.floor(Math.random() * 3) - 1)
          };
        })
      );
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  // 360 Canvas Rotation Animation Loop
  useEffect(() => {
    let animationFrameId;
    let tick = 0;

    const renderLoop = () => {
      tick += 0.05;
      const canvas = canvasRef.current;
      if (canvas) {
        if (canvas.width !== 640 || canvas.height !== 360) {
          canvas.width = 640;
          canvas.height = 360;
        }

        const currentPtz = {
          pan: (selectedCam.ptzAngle.pan + tick * 15) % 360,
          tilt: selectedCam.ptzAngle.tilt,
          zoom: selectedCam.ptzAngle.zoom
        };

        render360CameraFeed(canvas, selectedCam, currentPtz, {
          showBoxes: true,
          tick
        });
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    renderLoop();
    return () => cancelAnimationFrame(animationFrameId);
  }, [selectedCam]);

  const totalPedestrians = cameras.reduce((acc, c) => acc + c.pedestrianCount, 0);

  return (
    <div className="space-y-6 font-sans">
      {/* Top Header Banner */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <Users className="w-5 h-5 text-cyan-400" />
          <div>
            <h2 className="text-sm font-hud text-white">360° Rotating Pedestrian & Crowd Monitoring Stream</h2>
            <p className="text-[11px] text-slate-400 font-mono">Continuous 360° Vision Pan, Inflow/Outflow Counters & Density Surge Detection</p>
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono">
          <span className="badge badge-cyan">
            TOTAL CITY PEDESTRIANS: {totalPedestrians}
          </span>
          <span className="badge badge-emerald">
            360° ROTATION: ACTIVE
          </span>
        </div>
      </div>

      {/* Grid of Sector Pedestrian Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 font-mono">
        {cameras.map(cam => {
          const isSelected = selectedCam.id === cam.id;
          return (
            <div
              key={cam.id}
              onClick={() => setSelectedCam(cam)}
              className={`glass-panel p-4 cursor-pointer transition-all border space-y-2 ${
                isSelected ? 'border-cyan-500 bg-cyan-950/20 shadow-lg shadow-cyan-500/15' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-hud font-bold text-slate-200 truncate">{cam.name}</span>
                <span className="text-[10px] text-cyan-400">{cam.id}</span>
              </div>

              <div className="flex items-baseline justify-between pt-1">
                <span className="text-2xl font-bold text-cyan-300">{cam.pedestrianCount}</span>
                <span className="text-[10px] text-slate-400">PEDS</span>
              </div>

              <div className="flex justify-between text-[10px] text-slate-400 border-t border-slate-800/80 pt-2">
                <span className="text-emerald-400 flex items-center gap-0.5">
                  <ArrowUpRight className="w-3 h-3" /> +{cam.inflowRate}/m
                </span>
                <span className="text-rose-400 flex items-center gap-0.5">
                  <ArrowDownRight className="w-3 h-3" /> -{cam.outflowRate}/m
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Selected 360 Stream Viewport + Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 360 Live Video Feed */}
        <div className="lg:col-span-2 glass-panel p-5 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-hud text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <RotateCw className="w-4 h-4 text-cyan-400 animate-spin-slow" />
              <span>360° Rotating Stream: {selectedCam.name} ({selectedCam.sector})</span>
            </h3>
            <span className="font-mono text-xs text-emerald-400">360-rotation-v4</span>
          </div>

          <div className="relative aspect-video rounded-xl overflow-hidden border border-cyan-500/30">
            <canvas
              ref={canvasRef}
              className="w-full h-full object-cover"
            />

            {/* Live Count HUD Overlay */}
            <div className="absolute top-8 left-4 bg-slate-950/90 backdrop-blur-md px-3 py-2 rounded-xl border border-cyan-500/40 font-mono text-xs text-cyan-300 space-y-1">
              <div className="font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                LIVE COUNTER: {selectedCam.pedestrianCount} PEDESTRIANS
              </div>
              <div className="text-[10px] text-slate-400">
                INFLOW: +{selectedCam.inflowRate}/min | OUTFLOW: -{selectedCam.outflowRate}/min
              </div>
            </div>

            {selectedCam.suspiciousTargetsCount > 0 && (
              <div className="absolute bottom-4 left-4 bg-rose-950/90 backdrop-blur-md px-3 py-2 rounded-xl border border-rose-500/60 font-mono text-xs text-rose-300 flex items-center gap-2 animate-pulse">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                <span>⚠️ {selectedCam.suspiciousTargetsCount} SUSPICIOUS PERSONS DETECTED IN FOV</span>
              </div>
            )}
          </div>
        </div>

        {/* Live Pedestrian Count Graph */}
        <div className="glass-panel p-5 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-hud text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <LineChart className="w-4 h-4 text-cyan-400" />
              <span>Pedestrian Count Graph</span>
            </h3>
            <span className="font-mono text-xs text-cyan-300">Live</span>
          </div>

          <div className="h-44 w-full relative bg-slate-950 rounded-xl p-3 border border-slate-800 flex items-end">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 300 120">
              <polyline
                fill="none"
                stroke="#06b6d4"
                strokeWidth="2.5"
                points={history.map((h, i) => `${(i / (history.length - 1)) * 300},${120 - (h.count / 500) * 100}`).join(' ')}
              />
            </svg>
          </div>

          <div className="space-y-2 font-mono text-xs">
            <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase">Current Density</span>
              <div className="text-sm font-bold text-amber-400">4.2 pers/m² (Surge Threshold)</div>
            </div>

            <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase">Transit Velocity</span>
              <div className="text-sm font-bold text-cyan-400">1.2 m/s (Normal)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
