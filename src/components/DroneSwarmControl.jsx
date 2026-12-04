import React, { useState, useEffect, useRef } from 'react';
import { render360CameraFeed } from '../engine/camera360Engine';
import { INITIAL_DRONES } from '../engine/simulationData';
import { Radio, Navigation, RotateCw, Play } from 'lucide-react';

export default function DroneSwarmControl({ sharedDrones, onUpdateDrone }) {
  const [localDrones, setLocalDrones] = useState(INITIAL_DRONES);
  const drones = sharedDrones || localDrones;

  const [selectedDroneId, setSelectedDroneId] = useState(drones[0]?.id || 'DRONE-01');
  const [thermalMode, setThermalMode] = useState(false);
  const canvasRef = useRef(null);
  const loopConfigRef = useRef({ selectedDrone: drones[0], thermalMode });

  const selectedDrone = drones.find(d => d.id === selectedDroneId) || drones[0];

  useEffect(() => {
    loopConfigRef.current = { selectedDrone, thermalMode };
  }, [selectedDrone, thermalMode]);

  useEffect(() => {
    let animationFrameId;
    let tick = 0;

    const renderLoop = () => {
      tick += 0.05;
      const canvas = canvasRef.current;
      const { selectedDrone: curDrone, thermalMode: isThermal } = loopConfigRef.current;

      if (canvas && curDrone) {
        if (canvas.width !== 640 || canvas.height !== 360) {
          canvas.width = 640;
          canvas.height = 360;
        }

        const dummyCam = {
          id: curDrone.id,
          name: curDrone.name,
          fps: 60,
          feedUrl: '/assets/cctv_drone_view.jpg',
          ptzAngle: { pan: (tick * 18) % 360, tilt: -22, zoom: 1.5 },
          detections: [
            { type: 'Aerial Scan', label: `Airborne FOV (${curDrone.sector})`, confidence: 0.98, bbox: [190, 110, 190, 115] },
            { type: 'Thermal Target', label: 'Heat Signature Tracked', confidence: 0.94, bbox: [390, 175, 110, 80], warning: true }
          ]
        };

        render360CameraFeed(canvas, dummyCam, dummyCam.ptzAngle, {
          showBoxes: true,
          thermalMode: isThermal,
          renderMode: 'optical',
          tick
        });
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    animationFrameId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const updateDroneState = (id, patch) => {
    if (onUpdateDrone) {
      onUpdateDrone(id, patch);
    } else {
      setLocalDrones(prev => prev.map(d => (d.id === id ? { ...d, ...patch } : d)));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <Radio className="w-5 h-5 text-purple-400 animate-pulse" />
          <div>
            <h2 className="text-sm font-hud text-white">Autonomous Drone Swarm 360° Aerial Control Hub</h2>
            <p className="text-[11px] text-slate-400 font-mono">Airborne Surveillance Nodes, Thermal IR Optics & Live Recall Controls</p>
          </div>
        </div>

        <div className="badge badge-cyan font-mono">
          {drones.filter(d => d.status !== 'RETURNING_TO_BASE').length} / {drones.length} DRONES AIRBORNE
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Drone Cards */}
        <div className="space-y-4">
          {drones.map((drone) => {
            const isSelected = selectedDrone?.id === drone.id;
            return (
              <div
                key={drone.id}
                onClick={() => setSelectedDroneId(drone.id)}
                className={`glass-panel p-4 cursor-pointer transition-all border space-y-3 ${
                  isSelected ? 'border-purple-500 bg-purple-950/20 shadow-lg shadow-purple-500/15' : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🛸</span>
                    <div>
                      <h4 className="text-xs font-hud font-bold text-white">{drone.name}</h4>
                      <p className="text-[10px] text-slate-400 font-mono">{drone.id}</p>
                    </div>
                  </div>
                  <span className={`badge ${drone.battery < 50 || drone.status === 'RETURNING_TO_BASE' ? 'badge-rose' : 'badge-emerald'}`}>
                    {drone.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-[11px] font-mono text-slate-300">
                  <div className="p-2 bg-slate-900 rounded border border-slate-800">
                    <span className="text-slate-500 block text-[9px]">BATTERY</span>
                    <span className={`font-bold ${drone.battery < 50 ? 'text-rose-400' : 'text-emerald-400'}`}>{drone.battery}%</span>
                  </div>
                  <div className="p-2 bg-slate-900 rounded border border-slate-800">
                    <span className="text-slate-500 block text-[9px]">ALTITUDE</span>
                    <span className="text-cyan-400">{drone.altitude}</span>
                  </div>
                  <div className="p-2 bg-slate-900 rounded border border-slate-800">
                    <span className="text-slate-500 block text-[9px]">SECTOR</span>
                    <span className="text-purple-400">{drone.sector}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right 2 Columns: Selected Drone Live Feed & Telemetry */}
        {selectedDrone && (
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-panel p-5 border border-slate-800 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xs font-hud text-purple-300 uppercase tracking-wider flex items-center gap-2">
                    <RotateCw className="w-4 h-4 text-purple-400 animate-spin-slow" />
                    <span>360° Drone Optics & Telemetry ({selectedDrone.name})</span>
                  </h3>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">Target Waypoint: {selectedDrone.target}</p>
                </div>

                <button
                  onClick={() => setThermalMode(!thermalMode)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-hud transition-all ${
                    thermalMode ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50' : 'bg-slate-900 text-cyan-400 border border-slate-700'
                  }`}
                >
                  {thermalMode ? 'THERMAL IR MODE' : 'OPTICAL RGB MODE'}
                </button>
              </div>

              <div className="relative aspect-video rounded-xl overflow-hidden border border-purple-500/30 bg-black">
                <canvas ref={canvasRef} className="w-full h-full object-cover block" />

                <div className="absolute top-8 left-3 bg-slate-950/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-purple-500/40 text-xs font-mono text-purple-300 space-y-0.5">
                  <div>AIRBORNE TELEMETRY STREAM</div>
                  <div className="text-[10px] text-slate-400">ALT: {selectedDrone.altitude} • BAT: {selectedDrone.battery}%</div>
                </div>

                <div className="absolute bottom-7 right-3 flex gap-2">
                  {selectedDrone.status === 'RETURNING_TO_BASE' ? (
                    <button
                      onClick={() => updateDroneState(selectedDrone.id, { status: 'PATROLLING', target: `${selectedDrone.sector} Grid` })}
                      className="btn-cyber text-xs"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Deploy Back to Patrol</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => updateDroneState(selectedDrone.id, { status: 'RETURNING_TO_BASE', target: 'Home Dock' })}
                      className="btn-cyber btn-cyber-rose text-xs"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Recall Drone to Dock</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
