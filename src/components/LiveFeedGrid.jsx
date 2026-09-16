import React, { useState, useRef, useEffect } from 'react';
import { render360CameraFeed } from '../engine/camera360Engine';
import { 
  Camera, 
  RotateCw, 
  Sliders, 
  AlertTriangle, 
  ShieldAlert, 
  Video, 
  Zap,
  Play,
  Pause,
  Compass,
  RefreshCw
} from 'lucide-react';

export default function LiveFeedGrid({ cameras, onDispatchUnit, crisisMode }) {
  const [selectedCamera, setSelectedCamera] = useState(cameras[0]);
  const [activeModel, setActiveModel] = useState('YOLOv8');
  const [showBoxes, setShowBoxes] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [ptzState, setPtzState] = useState({ pan: 42, tilt: -12, zoom: 2.4 });

  const canvasRefs = useRef({});

  // Real-time animation loop for continuous 360 rotation rendering
  useEffect(() => {
    let animationFrameId;
    let tick = 0;

    const renderLoop = () => {
      tick += 0.05;

      cameras.forEach((cam) => {
        const canvas = canvasRefs.current[cam.id];
        if (canvas) {
          if (canvas.width !== 640 || canvas.height !== 360) {
            canvas.width = 640;
            canvas.height = 360;
          }

          // Compute pan angle: auto-rotate 360 degrees if enabled!
          const isSelected = selectedCamera.id === cam.id;
          const currentPan = isSelected 
            ? ptzState.pan 
            : (cam.ptzAngle.pan + (autoRotate ? tick * 15 : 0)) % 360;

          const currentPtz = isSelected ? ptzState : { ...cam.ptzAngle, pan: currentPan };

          render360CameraFeed(canvas, cam, currentPtz, {
            showBoxes,
            showHeatmap: showHeatmap || (cam.id === 'CAM-102'),
            activeModel,
            tick
          });
        }
      });

      if (autoRotate) {
        setPtzState(prev => ({
          ...prev,
          pan: (prev.pan + 0.5) % 360
        }));
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    renderLoop();

    return () => cancelAnimationFrame(animationFrameId);
  }, [cameras, showBoxes, showHeatmap, activeModel, autoRotate, selectedCamera, ptzState]);

  const handlePtzAdjust = (axis, delta) => {
    setPtzState(prev => {
      let val = prev[axis] + delta;
      if (axis === 'pan') val = (val + 360) % 360;
      if (axis === 'zoom') val = Math.min(10, Math.max(1, val));
      return { ...prev, [axis]: parseFloat(val.toFixed(1)) };
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Controls & Feed Filters */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <Video className="w-5 h-5 text-cyan-400" />
          <h2 className="text-sm font-hud text-white">360° Continuous Rotating Camera Matrix</h2>
          <span className="badge badge-cyan font-mono">5 ROTATING NODES</span>
        </div>

        {/* Vision Filter & 360 Rotation Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`btn-cyber text-xs ${autoRotate ? 'btn-cyber' : 'bg-slate-900 border-slate-700 text-slate-400'}`}
          >
            <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin-slow text-cyan-400' : ''}`} />
            <span>{autoRotate ? 'AUTO 360° PAN: ON' : 'AUTO 360° PAN: PAUSED'}</span>
          </button>

          <label className="text-xs text-slate-400 flex items-center gap-2 cursor-pointer">
            <input 
              type="checkbox" 
              checked={showBoxes} 
              onChange={(e) => setShowBoxes(e.target.checked)} 
              className="rounded bg-slate-900 border-slate-700 text-cyan-500 focus:ring-cyan-500" 
            />
            <span>AI Bounding Boxes</span>
          </label>

          <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 text-xs">
            <Sliders className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-400">Model:</span>
            <select 
              value={activeModel} 
              onChange={(e) => setActiveModel(e.target.value)}
              className="bg-transparent text-cyan-300 font-mono focus:outline-none"
            >
              <option value="YOLOv8">YOLOv8 + RT-DETR</option>
              <option value="SlowFast-3D">SlowFast-3D Action</option>
              <option value="SAM-Segmentation">SAM Segment Anything</option>
              <option value="AutoEncoder-AE">AutoEncoder Anomaly</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid + Sidebar Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: 360 Canvas Video Matrix */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {cameras.map((cam) => {
            const isSelected = selectedCamera.id === cam.id;
            return (
              <div 
                key={cam.id}
                onClick={() => setSelectedCamera(cam)}
                className={`glass-panel overflow-hidden relative group cursor-pointer transition-all ${
                  isSelected ? 'ring-2 ring-cyan-500 shadow-xl shadow-cyan-500/20' : ''
                }`}
              >
                {/* Camera Header Banner */}
                <div className="p-2.5 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 truncate">
                    <span className={`w-2 h-2 rounded-full ${cam.anomalyDetected ? 'bg-rose-500 animate-ping' : 'bg-emerald-400'}`}></span>
                    <span className="font-hud text-slate-200 truncate">{cam.name}</span>
                  </div>
                  <span className="font-mono text-[10px] text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800">360° PTZ</span>
                </div>

                {/* 360 Canvas Stream Viewport */}
                <div className="relative aspect-video bg-black overflow-hidden scanline-effect">
                  <canvas 
                    ref={el => canvasRefs.current[cam.id] = el} 
                    className="w-full h-full object-cover"
                  />

                  {/* Anomaly Overlay Alert Badge if triggered */}
                  {cam.anomalyDetected && (
                    <div className="absolute top-8 left-3 bg-rose-950/90 border border-rose-500/80 px-2.5 py-1 rounded-lg flex items-center gap-2 text-rose-300 text-[11px] font-mono animate-pulse shadow-lg">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                      <span>{cam.anomalyType}</span>
                    </div>
                  )}
                </div>

                {/* Detection Summary Pills */}
                <div className="p-2.5 bg-slate-900/60 flex items-center justify-between text-[11px] text-slate-400">
                  <div className="flex gap-2">
                    {cam.detections.map((d, idx) => (
                      <span key={idx} className={`px-2 py-0.5 rounded text-[10px] font-mono ${d.critical || d.alert ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'bg-slate-800 text-slate-300'}`}>
                        {d.type}
                      </span>
                    ))}
                  </div>
                  <span className="text-[10px] text-cyan-400 font-mono">PEDS: {cam.pedestrianCount}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: 360 Joystick & Pan Controls */}
        <div className="space-y-6">
          {/* PTZ Controller Card */}
          <div className="glass-panel p-5 space-y-4 border border-slate-800">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-hud text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <Compass className="w-4 h-4 text-cyan-400" />
                <span>360° Joystick & Pan Controls</span>
              </h3>
              <span className="text-[10px] font-mono text-slate-400">{selectedCamera.id}</span>
            </div>

            <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 text-xs space-y-3 font-mono">
              <div className="text-slate-300 font-semibold">{selectedCamera.name}</div>
              
              {/* 360 Degree Pan Dial */}
              <div className="flex items-center justify-center gap-4 py-2">
                <button onClick={() => handlePtzAdjust('pan', -15)} className="p-3 bg-slate-800 hover:bg-cyan-600/40 rounded-xl border border-slate-700 text-cyan-300 font-hud">
                  ◄ 15° LEFT
                </button>
                <div className="text-center">
                  <div className="text-xl font-bold text-cyan-400">{Math.round(ptzState.pan % 360)}°</div>
                  <div className="text-[9px] text-slate-500">PAN ANGLE</div>
                </div>
                <button onClick={() => handlePtzAdjust('pan', 15)} className="p-3 bg-slate-800 hover:bg-cyan-600/40 rounded-xl border border-slate-700 text-cyan-300 font-hud">
                  15° RIGHT ►
                </button>
              </div>

              {/* Zoom Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Zoom Multiplier</span>
                  <span className="font-mono text-cyan-400">{ptzState.zoom}x</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="10" 
                  step="0.2" 
                  value={ptzState.zoom} 
                  onChange={(e) => setPtzState(p => ({ ...p, zoom: parseFloat(e.target.value) }))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>
            </div>
          </div>

          {/* Real-time Anomaly Action Log */}
          <div className="glass-panel p-5 space-y-4 border border-slate-800">
            <h3 className="text-xs font-hud text-rose-400 uppercase tracking-wider flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span>360° Anomaly Detection Stream</span>
            </h3>

            <div className="space-y-3">
              {cameras.filter(c => c.anomalyDetected).map((cam) => (
                <div key={cam.id} className="p-3 bg-slate-900/90 rounded-xl border border-rose-500/30 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-rose-400 font-bold">{cam.anomalyType}</span>
                    <span className="badge badge-rose text-[9px]">{cam.severity}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">{cam.name} ({cam.sector})</p>
                  
                  <div className="flex items-center gap-2 pt-1">
                    <button 
                      onClick={() => onDispatchUnit(cam)}
                      className="btn-cyber btn-cyber-rose text-[10px] w-full justify-center"
                    >
                      <Zap className="w-3 h-3" />
                      <span>Auto-Dispatch Nearest Unit</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
