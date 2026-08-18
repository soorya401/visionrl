import React, { useState, useRef, useEffect } from 'react';
import { drawVisionOverlays } from '../engine/visionOverlayEngine';
import { 
  Camera, 
  Maximize2, 
  Layers, 
  Sliders, 
  AlertTriangle, 
  Flame, 
  Users, 
  ShieldAlert, 
  CheckCircle2, 
  Radio, 
  Video, 
  Zap,
  Play,
  RotateCw
} from 'lucide-react';

export default function LiveFeedGrid({ cameras, onDispatchUnit, crisisMode }) {
  const [selectedCamera, setSelectedCamera] = useState(cameras[0]);
  const [activeModel, setActiveModel] = useState('YOLOv8');
  const [showBoxes, setShowBoxes] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [ptzState, setPtzState] = useState({ pan: 42, tilt: -12, zoom: 2.4 });

  const canvasRefs = useRef({});

  // Render bounding box overlays on canvas for each camera feed
  useEffect(() => {
    cameras.forEach((cam) => {
      const canvas = canvasRefs.current[cam.id];
      if (canvas) {
        const ctx = canvas.getContext('2d');
        const img = new Image();
        img.src = cam.feedUrl;
        img.onload = () => {
          canvas.width = img.width || 640;
          canvas.height = img.height || 360;
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          drawVisionOverlays(ctx, canvas.width, canvas.height, cam.detections, {
            showBoundingBoxes: showBoxes,
            showLabels: true,
            showHeatmap: showHeatmap || (cam.id === 'CAM-102'),
            activeModel
          });
        };
      }
    });
  }, [cameras, showBoxes, showHeatmap, activeModel]);

  const handlePtzAdjust = (axis, delta) => {
    setPtzState(prev => ({
      ...prev,
      [axis]: parseFloat((prev[axis] + delta).toFixed(1))
    }));
  };

  return (
    <div className="space-y-6">
      {/* Top Controls & Feed Filters */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <Video className="w-5 h-5 text-cyan-400" />
          <h2 className="text-sm font-hud text-white">Live Camera Matrix & Vision Engine</h2>
          <span className="badge badge-cyan font-mono">5 ACTIVE FEEDS</span>
        </div>

        {/* Vision Filter Toggles */}
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-xs text-slate-400 flex items-center gap-2 cursor-pointer">
            <input 
              type="checkbox" 
              checked={showBoxes} 
              onChange={(e) => setShowBoxes(e.target.checked)} 
              className="rounded bg-slate-900 border-slate-700 text-cyan-500 focus:ring-cyan-500" 
            />
            <span>AI Bounding Boxes</span>
          </label>

          <label className="text-xs text-slate-400 flex items-center gap-2 cursor-pointer">
            <input 
              type="checkbox" 
              checked={showHeatmap} 
              onChange={(e) => setShowHeatmap(e.target.checked)} 
              className="rounded bg-slate-900 border-slate-700 text-rose-500 focus:ring-rose-500" 
            />
            <span>Crowd Density Heatmap</span>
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
        {/* Left 2 Columns: Live Video Matrix */}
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
                  <span className="font-mono text-[10px] text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800">{cam.type}</span>
                </div>

                {/* Video Canvas Container */}
                <div className="relative aspect-video bg-black overflow-hidden scanline-effect">
                  <canvas 
                    ref={el => canvasRefs.current[cam.id] = el} 
                    className="w-full h-full object-cover"
                  />

                  {/* Anomaly Overlay Alert Badge if triggered */}
                  {cam.anomalyDetected && (
                    <div className="absolute top-3 left-3 bg-rose-950/90 border border-rose-500/80 px-2.5 py-1 rounded-lg flex items-center gap-2 text-rose-300 text-[11px] font-mono animate-pulse shadow-lg">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                      <span>{cam.anomalyType}</span>
                    </div>
                  )}

                  {/* Camera Control HUD Bar */}
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between bg-slate-950/85 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-slate-800 text-[10px] font-mono text-slate-400 opacity-90 group-hover:opacity-100 transition-opacity">
                    <div>PAN: {cam.ptzAngle.pan}° | TILT: {cam.ptzAngle.tilt}° | ZOOM: {cam.ptzAngle.zoom}x</div>
                    <div className="text-emerald-400">60 FPS</div>
                  </div>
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
                  <span className="text-[10px] text-slate-500 font-mono">{cam.sectorId}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Selected Feed Inspector & PTZ Override Controls */}
        <div className="space-y-6">
          {/* PTZ Controller Card */}
          <div className="glass-panel p-5 space-y-4 border border-slate-800">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-hud text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <RotateCw className="w-4 h-4 text-cyan-400" />
                <span>PTZ Manual Override Controls</span>
              </h3>
              <span className="text-[10px] font-mono text-slate-400">{selectedCamera.id}</span>
            </div>

            <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 text-xs space-y-3">
              <div className="text-slate-300 font-semibold">{selectedCamera.name}</div>
              
              {/* PTZ Directional Buttons */}
              <div className="grid grid-cols-3 gap-2 w-36 mx-auto my-2 text-center font-hud text-xs">
                <div></div>
                <button onClick={() => handlePtzAdjust('tilt', 2)} className="p-2 bg-slate-800 hover:bg-cyan-600/40 rounded border border-slate-700 text-cyan-300">▲</button>
                <div></div>
                <button onClick={() => handlePtzAdjust('pan', -5)} className="p-2 bg-slate-800 hover:bg-cyan-600/40 rounded border border-slate-700 text-cyan-300">◄</button>
                <button className="p-2 bg-slate-950 text-slate-500 rounded border border-slate-800 text-[10px]">RESET</button>
                <button onClick={() => handlePtzAdjust('pan', 5)} className="p-2 bg-slate-800 hover:bg-cyan-600/40 rounded border border-slate-700 text-cyan-300">►</button>
                <div></div>
                <button onClick={() => handlePtzAdjust('tilt', -2)} className="p-2 bg-slate-800 hover:bg-cyan-600/40 rounded border border-slate-700 text-cyan-300">▼</button>
                <div></div>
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
              <span>Real-time Anomaly Stream</span>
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
