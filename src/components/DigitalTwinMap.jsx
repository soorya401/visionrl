import React, { useRef, useEffect, useState } from 'react';
import { Map, Compass, Eye, Zap, Radio, ShieldAlert } from 'lucide-react';

export default function DigitalTwinMap({
  cameras,
  drones,
  robots,
  emergencyUnits = [],
  onSelectNode,
  onDispatchUnit
}) {
  const canvasRef = useRef(null);
  const [selectedEntity, setSelectedEntity] = useState(null);
  const [layerVisibility, setLayerVisibility] = useState({
    cameras: true,
    drones: true,
    robots: true,
    units: true,
    heatmap: true,
    fov: true,
    traffic: true
  });

  const entitiesRef = useRef([]);
  const stateRef = useRef({ cameras, drones, robots, emergencyUnits, layerVisibility, selectedEntity });

  useEffect(() => {
    stateRef.current = { cameras, drones, robots, emergencyUnits, layerVisibility, selectedEntity };
  }, [cameras, drones, robots, emergencyUnits, layerVisibility, selectedEntity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let tick = 0;

    const render = () => {
      tick += 0.03;
      const {
        cameras: cams,
        drones: drns,
        robots: bots,
        emergencyUnits: units,
        layerVisibility: layers,
        selectedEntity: sel
      } = stateRef.current;

      const hitList = [];
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Dark Cyber City Background Grid
      ctx.fillStyle = '#060913';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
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

      // 2. Major City Road Artery Network
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.16)';
      ctx.lineWidth = 16;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      ctx.moveTo(80, 260);
      ctx.lineTo(760, 260);
      ctx.moveTo(420, 60);
      ctx.lineTo(420, 440);
      ctx.moveTo(170, 390);
      ctx.lineTo(660, 140);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(6, 182, 212, 0.3)';
      ctx.lineWidth = 1;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(80, 260);
      ctx.lineTo(760, 260);
      ctx.moveTo(420, 60);
      ctx.lineTo(420, 440);
      ctx.stroke();
      ctx.setLineDash([]);

      // 3. Traffic Flow Particles
      if (layers.traffic) {
        ctx.fillStyle = '#06b6d4';
        for (let i = 0; i < 12; i++) {
          const offsetX = (tick * 40 + i * 60) % 680;
          ctx.beginPath();
          ctx.arc(80 + offsetX, 260, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 4. Dynamic Risk Heatmap Blobs synced with active camera anomalies
      if (layers.heatmap) {
        cams.filter(c => c.anomalyDetected).forEach((cam) => {
          const radius = cam.severity === 'CRITICAL' ? 115 : 85;
          const grad = ctx.createRadialGradient(cam.x, cam.y, 10, cam.x, cam.y, radius);
          grad.addColorStop(0, cam.severity === 'CRITICAL' ? 'rgba(244, 63, 94, 0.42)' : 'rgba(245, 158, 11, 0.35)');
          grad.addColorStop(0.6, 'rgba(245, 158, 11, 0.14)');
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(cam.x, cam.y, radius, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // 5. Camera Nodes & Rotating FOV Cones
      if (layers.cameras) {
        cams.forEach(cam => {
          const { x, y, fovAngle, ptzAngle, anomalyDetected } = cam;
          const isSel = sel?.id === cam.id;

          if (layers.fov) {
            const radAngle = ((ptzAngle.pan + tick * 20 - 90) * Math.PI) / 180;
            const halfFov = ((fovAngle * Math.PI) / 180) / 2;
            const fovLength = 72;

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

          ctx.fillStyle = anomalyDetected ? '#f43f5e' : '#06b6d4';
          ctx.beginPath();
          ctx.arc(x, y, isSel ? 9 : 7, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = isSel ? '#ffffff' : (anomalyDetected ? 'rgba(244, 63, 94, 0.85)' : 'rgba(6, 182, 212, 0.8)');
          ctx.lineWidth = isSel ? 2.5 : 1.5;
          ctx.beginPath();
          ctx.arc(x, y, 11 + Math.sin(tick * 3) * 3, 0, Math.PI * 2);
          ctx.stroke();

          ctx.font = '10px "JetBrains Mono", monospace';
          ctx.fillStyle = '#e2e8f0';
          ctx.fillText(cam.id, x + 13, y + 4);

          hitList.push({ kind: 'Camera', x, y, data: cam });
        });
      }

      // 6. Airborne Drones
      if (layers.drones) {
        drns.forEach(drone => {
          const droneX = drone.x + Math.sin(tick + drone.battery) * 16;
          const droneY = drone.y + Math.cos(tick + drone.battery) * 16;
          const isSel = sel?.id === drone.id;

          ctx.strokeStyle = 'rgba(168, 85, 247, 0.45)';
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(drone.x, drone.y);
          ctx.lineTo(droneX, droneY);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = '#a855f7';
          ctx.beginPath();
          ctx.arc(droneX, droneY, isSel ? 8 : 6, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = isSel ? '#ffffff' : '#c084fc';
          ctx.lineWidth = isSel ? 2 : 1;
          ctx.beginPath();
          ctx.arc(droneX, droneY, 14 + Math.sin(tick * 6) * 2, 0, Math.PI * 2);
          ctx.stroke();

          ctx.font = '9px "Orbitron", sans-serif';
          ctx.fillStyle = '#c084fc';
          ctx.fillText(drone.name, droneX + 16, droneY - 4);

          hitList.push({ kind: 'Drone', x: droneX, y: droneY, data: drone });
        });
      }

      // 7. Patrol Robots
      if (layers.robots) {
        bots.forEach(bot => {
          const botX = bot.x + Math.cos(tick * 0.8) * 12;
          const isSel = sel?.id === bot.id;

          ctx.fillStyle = '#10b981';
          ctx.fillRect(botX - 6, bot.y - 6, 12, 12);
          if (isSel) {
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.strokeRect(botX - 9, bot.y - 9, 18, 18);
          }

          ctx.font = '9px "JetBrains Mono", monospace';
          ctx.fillStyle = '#34d399';
          ctx.fillText(bot.name, botX + 14, bot.y + 3);

          hitList.push({ kind: 'Robot', x: botX, y: bot.y, data: bot });
        });
      }

      // 8. Emergency Units & Active Dispatch Route Vectors
      if (layers.units) {
        const primaryAlertCam = cams.find(c => c.anomalyDetected) || cams[0];
        units.forEach((unit, idx) => {
          const baseX = unit.x || (140 + idx * 140);
          const baseY = unit.y || 350;
          const isDispatched = unit.status === 'DISPATCHED' || unit.status === 'EN_ROUTE';
          const isSel = sel?.id === unit.id;

          let ux = baseX;
          let uy = baseY;

          if (isDispatched && primaryAlertCam) {
            const progress = (Math.sin(tick * 1.4 + idx) + 1) / 2;
            ux = baseX + (primaryAlertCam.x - baseX) * progress * 0.75;
            uy = baseY + (primaryAlertCam.y - baseY) * progress * 0.75;

            ctx.strokeStyle = 'rgba(244, 63, 94, 0.7)';
            ctx.lineWidth = 2;
            ctx.setLineDash([6, 5]);
            ctx.beginPath();
            ctx.moveTo(baseX, baseY);
            ctx.lineTo(primaryAlertCam.x, primaryAlertCam.y);
            ctx.stroke();
            ctx.setLineDash([]);
          }

          ctx.fillStyle = isDispatched ? (Math.sin(tick * 8) > 0 ? '#f43f5e' : '#3b82f6') : '#38bdf8';
          ctx.beginPath();
          ctx.moveTo(ux, uy - 8);
          ctx.lineTo(ux + 8, uy + 6);
          ctx.lineTo(ux - 8, uy + 6);
          ctx.closePath();
          ctx.fill();

          if (isSel) {
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(ux, uy, 12, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.font = '9px "JetBrains Mono", monospace';
          ctx.fillStyle = isDispatched ? '#fda4af' : '#7dd3fc';
          ctx.fillText(unit.id, ux + 12, uy + 3);

          hitList.push({ kind: 'EmergencyUnit', x: ux, y: uy, data: unit });
        });
      }

      entitiesRef.current = hitList;
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clickX = (e.clientX - rect.left) * scaleX;
    const clickY = (e.clientY - rect.top) * scaleY;

    let closest = null;
    let minDist = 28;
    for (const item of entitiesRef.current) {
      const dist = Math.hypot(item.x - clickX, item.y - clickY);
      if (dist < minDist) {
        minDist = dist;
        closest = item;
      }
    }
    setSelectedEntity(closest ? { kind: closest.kind, ...closest.data } : null);
  };

  return (
    <div className="space-y-6">
      {/* Top Map Layer Bar */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <Map className="w-5 h-5 text-cyan-400" />
          <div>
            <h2 className="text-sm font-hud text-white">Smart City Digital Twin Map Engine</h2>
            <p className="text-[10px] font-mono text-slate-400">Click any camera, drone, robot, or responder node on the grid to inspect</p>
          </div>
          <span className="badge badge-emerald font-mono hidden sm:inline-flex">60 FPS SYNCHRONIZED</span>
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

      {/* Main Canvas Viewport + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 glass-panel p-4 relative overflow-hidden border border-slate-800">
          <div className="relative aspect-[16/9] w-full bg-slate-950 rounded-xl overflow-hidden border border-slate-800">
            <canvas
              ref={canvasRef}
              width={840}
              height={480}
              onClick={handleCanvasClick}
              className="w-full h-full object-contain cursor-crosshair"
            />

            {/* Compass & Scale Overlay */}
            <div className="hidden sm:block absolute top-4 right-4 bg-slate-950/85 backdrop-blur-md p-3 rounded-xl border border-slate-800 text-xs space-y-1.5 pointer-events-none">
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
            <div className="hidden sm:block absolute bottom-4 left-4 bg-slate-950/85 backdrop-blur-md p-3 rounded-xl border border-slate-800 text-[11px] font-mono space-y-1 text-slate-300 pointer-events-none">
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
                <span>High Risk / Dispatched Route</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Node Telemetry Inspector */}
        <div className="glass-panel p-5 border border-slate-800 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-xs font-hud text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <Radio className="w-4 h-4" />
                <span>Node Telemetry Inspector</span>
              </h3>
            </div>

            {selectedEntity ? (
              <div className="space-y-3 text-xs font-mono">
                <div className="flex items-center justify-between">
                  <span className="badge badge-cyan">{selectedEntity.kind}</span>
                  <span className="text-slate-400">{selectedEntity.id}</span>
                </div>
                <div className="text-sm font-hud text-white">{selectedEntity.name}</div>

                <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 space-y-1.5 text-[11px]">
                  {selectedEntity.sector && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">Sector:</span>
                      <span className="text-slate-200">{selectedEntity.sector}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-slate-400">Status:</span>
                    <span className={selectedEntity.anomalyDetected ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
                      {selectedEntity.status || 'ACTIVE'}
                    </span>
                  </div>
                  {selectedEntity.battery !== undefined && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">Battery:</span>
                      <span className="text-cyan-400">{selectedEntity.battery}%</span>
                    </div>
                  )}
                  {selectedEntity.eta && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">ETA:</span>
                      <span className="text-amber-400">{selectedEntity.eta}</span>
                    </div>
                  )}
                  {selectedEntity.anomalyDetected && (
                    <div className="pt-1.5 border-t border-slate-800 text-rose-300 flex items-center gap-1.5">
                      <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                      <span>{selectedEntity.anomalyType}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2 pt-2">
                  {selectedEntity.kind === 'Camera' && onSelectNode && (
                    <button
                      onClick={() => onSelectNode(selectedEntity)}
                      className="w-full btn-cyber text-xs justify-center"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Open Live Camera Feed</span>
                    </button>
                  )}
                  {onDispatchUnit && (
                    <button
                      onClick={() => onDispatchUnit(selectedEntity)}
                      className="w-full btn-cyber btn-cyber-rose text-xs justify-center"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>Dispatch Unit to Node</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs font-mono text-slate-400 space-y-2">
                <p className="text-slate-300">No entity selected.</p>
                <p>Click any node on the 60 FPS Digital Twin canvas to inspect live telemetry, active anomalies, or dispatch responders.</p>
              </div>
            )}
          </div>

          <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-[10px] font-mono text-slate-400 space-y-1">
            <div className="flex justify-between">
              <span>Active Anomalies:</span>
              <span className="text-rose-400 font-bold">{cameras.filter(c => c.anomalyDetected).length}</span>
            </div>
            <div className="flex justify-between">
              <span>Dispatched Responders:</span>
              <span className="text-cyan-400 font-bold">
                {emergencyUnits.filter(u => u.status === 'DISPATCHED' || u.status === 'EN_ROUTE').length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
