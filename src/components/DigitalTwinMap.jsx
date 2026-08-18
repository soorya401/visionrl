import React, { useRef, useEffect, useState } from 'react';
import { Map, Layers, Radio, Navigation, Eye, Cpu, ShieldAlert, Compass } from 'lucide-react';

export default function DigitalTwinMap({ cameras, drones, robots, emergencyUnits, onSelectNode }) {
  const canvasRef = useRef(null);
  const [selectedEntity, setSelectedEntity] = useState(null);
  const [layerVisibility, setLayerVisibility] = useState({
    cameras: true,
    drones: true,
    robots: true,
    heatmap: true,
    fov: true,
    traffic: true
  });

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let tick = 0;

    const render = () => {
      tick += 0.03;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Draw Dark Cyber City Map Background Grid
      ctx.fillStyle = '#060913';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw Grid Lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // 2. Draw Major City Road Artery Network
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.15)';
      ctx.lineWidth = 16;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Arteries
      ctx.beginPath();
      ctx.moveTo(100, 280);
      ctx.lineTo(750, 280); // Main Avenue East-West
      ctx.moveTo(420, 80);
      ctx.lineTo(420, 520); // North-South Blvd
      ctx.moveTo(180, 420);
      ctx.lineTo(650, 160); // Diagonal Transit Highway
      ctx.stroke();

      // Road Lane Markings
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.3)';
      ctx.lineWidth = 1;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(100, 280);
      ctx.lineTo(750, 280);
      ctx.moveTo(420, 80);
      ctx.lineTo(420, 520);
      ctx.stroke();
      ctx.setLineDash([]);

      // 3. Draw Traffic Flow Particles if enabled
      if (layerVisibility.traffic) {
        ctx.fillStyle = '#06b6d4';
        for (let i = 0; i < 12; i++) {
          const offsetX = (tick * 40 + i * 65) % 650;
          ctx.beginPath();
          ctx.arc(100 + offsetX, 280, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 4. Draw Risk Heatmap Blobs
      if (layerVisibility.heatmap) {
        // Sector 1 High Risk Blob
        const grad1 = ctx.createRadialGradient(420, 280, 10, 420, 280, 120);
        grad1.addColorStop(0, 'rgba(244, 63, 94, 0.35)');
        grad1.addColorStop(0.6, 'rgba(245, 158, 11, 0.15)');
        grad1.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad1;
        ctx.beginPath();
        ctx.arc(420, 280, 120, 0, Math.PI * 2);
        ctx.fill();

        // Sector 3 Risk Blob
        const grad2 = ctx.createRadialGradient(300, 400, 10, 300, 400, 90);
        grad2.addColorStop(0, 'rgba(244, 63, 94, 0.4)');
        grad2.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad2;
        ctx.beginPath();
        ctx.arc(300, 400, 90, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Draw Camera Nodes & FOV Cones
      if (layerVisibility.cameras) {
        cameras.forEach(cam => {
          const { x, y, fovAngle, ptzAngle, anomalyDetected } = cam;

          // FOV Cones
          if (layerVisibility.fov) {
            const radAngle = (ptzAngle.pan - 90) * (Math.PI / 180);
            const halfFov = (fovAngle * Math.PI / 180) / 2;
            const fovLength = 70;

            ctx.fillStyle = anomalyDetected ? 'rgba(244, 63, 94, 0.18)' : 'rgba(6, 182, 212, 0.12)';
            ctx.strokeStyle = anomalyDetected ? 'rgba(244, 63, 94, 0.6)' : 'rgba(6, 182, 212, 0.4)';
            ctx.lineWidth = 1;

            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.arc(x, y, fovLength, radAngle - halfFov, radAngle + halfFov);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }

          // Camera Icon Circle
          ctx.fillStyle = anomalyDetected ? '#f43f5e' : '#06b6d4';
          ctx.beginPath();
          ctx.arc(x, y, 7, 0, Math.PI * 2);
          ctx.fill();

          // Outer Pulse Ring
          ctx.strokeStyle = anomalyDetected ? 'rgba(244, 63, 94, 0.8)' : 'rgba(6, 182, 212, 0.8)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(x, y, 10 + Math.sin(tick * 3) * 3, 0, Math.PI * 2);
          ctx.stroke();

          // Label
          ctx.font = '10px "JetBrains Mono", monospace';
          ctx.fillStyle = '#e2e8f0';
          ctx.fillText(cam.id, x + 12, y + 4);
        });
      }

      // 6. Draw Airborne Drones
      if (layerVisibility.drones) {
        drones.forEach(drone => {
          const droneX = drone.x + Math.sin(tick + drone.battery) * 15;
          const droneY = drone.y + Math.cos(tick + drone.battery) * 15;

          // Drone Trajectory Line
          ctx.strokeStyle = 'rgba(168, 85, 247, 0.4)';
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(drone.x, drone.y);
          ctx.lineTo(droneX, droneY);
          ctx.stroke();
          ctx.setLineDash([]);

          // Drone Icon Crosshair
          ctx.fillStyle = '#a855f7';
          ctx.beginPath();
          ctx.arc(droneX, droneY, 6, 0, Math.PI * 2);
          ctx.fill();

          // Rotor Blades Ring
          ctx.strokeStyle = '#c084fc';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(droneX, droneY, 14 + Math.sin(tick * 6) * 2, 0, Math.PI * 2);
          ctx.stroke();

          ctx.font = '9px "Orbitron", sans-serif';
          ctx.fillStyle = '#c084fc';
          ctx.fillText(`🛸 ${drone.name}`, droneX + 16, droneY - 4);
        });
      }

      // 7. Draw Patrol Robots
      if (layerVisibility.robots) {
        robots.forEach(bot => {
          const botX = bot.x + Math.cos(tick * 0.8) * 10;
          ctx.fillStyle = '#10b981';
          ctx.fillRect(botX - 6, bot.y - 6, 12, 12);

          ctx.font = '9px "JetBrains Mono", monospace';
          ctx.fillStyle = '#34d399';
          ctx.fillText(`🤖 ${bot.name}`, botX + 14, bot.y + 3);
        });
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [cameras, drones, robots, layerVisibility]);

  return (
    <div className="space-y-6">
      {/* Top Map Layer Bar */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <Map className="w-5 h-5 text-cyan-400" />
          <h2 className="text-sm font-hud text-white">Smart City Digital Twin Map Engine</h2>
          <span className="badge badge-emerald font-mono">60 FPS SYNCHRONIZED</span>
        </div>

        {/* Toggleable Layer Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {Object.keys(layerVisibility).map(key => (
            <button
              key={key}
              onClick={() => setLayerVisibility(prev => ({ ...prev, [key]: !prev[key] }))}
              className={`px-3 py-1 rounded-lg text-xs font-mono capitalize transition-all ${
                layerVisibility[key]
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
                  : 'bg-slate-900 text-slate-500 border border-slate-800'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      {/* Main Canvas Viewport */}
      <div className="glass-panel p-4 relative overflow-hidden border border-slate-800">
        <div className="relative aspect-[16/9] w-full bg-slate-950 rounded-xl overflow-hidden border border-slate-800">
          <canvas
            ref={canvasRef}
            width={840}
            height={480}
            className="w-full h-full object-contain cursor-crosshair"
          />

          {/* Compass & Scale Overlay */}
          <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md p-3 rounded-xl border border-slate-800 text-xs space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 font-hud text-[11px]">
              <Compass className="w-4 h-4 animate-spin-slow" />
              <span>GRID SECTOR MAP</span>
            </div>
            <div className="text-[10px] text-slate-400 font-mono">
              LAT: 37.7749 N<br />
              LNG: 122.4194 W
            </div>
          </div>

          {/* Legend Overlay */}
          <div className="absolute bottom-4 left-4 bg-slate-950/85 backdrop-blur-md p-3 rounded-xl border border-slate-800 text-[11px] font-mono space-y-1.5 text-slate-300">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
              <span>PTZ Camera Node</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400"></span>
              <span>Police Drone (Airborne)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded bg-emerald-400"></span>
              <span>Ground Patrol Robot</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span>
              <span>High Risk Anomaly Zone</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
