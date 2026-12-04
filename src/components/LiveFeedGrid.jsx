import React, { useState, useRef, useEffect } from 'react';
import { render360CameraFeed } from '../engine/camera360Engine';
import { ACCIDENT_PHASES } from '../engine/simulationData';
import {
  RotateCw,
  Sliders,
  AlertTriangle,
  ShieldAlert,
  Video,
  Zap,
  Compass,
  Flame,
  Maximize2,
  X,
  Eye,
  Radio,
  CheckCircle2,
  Layers
} from 'lucide-react';

const PHASE_KEYS = ['NORMAL', 'IMPACT', 'EMERGENCY', 'DIAGNOSTIC'];

export default function LiveFeedGrid({ cameras, onDispatchUnit, onResolveCameraAnomaly }) {
  const [selectedCamId, setSelectedCamId] = useState(cameras[0]?.id || 'CAM-101');
  const [expandedCamId, setExpandedCamId] = useState(null);
  const [activeModel, setActiveModel] = useState('YOLOv8');
  const [renderMode, setRenderMode] = useState('optical'); // 'optical' | 'radar'
  const [showBoxes, setShowBoxes] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [thermalMode, setThermalMode] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [accidentPhaseKey, setAccidentPhaseKey] = useState('IMPACT');
  const [ptzDisplay, setPtzDisplay] = useState({ pan: 42, tilt: -12, zoom: 1.4 });

  const canvasRefs = useRef({});
  const expandedCanvasRef = useRef(null);
  const ptzRef = useRef({ pan: 42, tilt: -12, zoom: 1.4 });
  const optionsRef = useRef({
    cameras,
    selectedCamId,
    expandedCamId,
    activeModel,
    renderMode,
    showBoxes,
    showHeatmap,
    thermalMode,
    autoRotate,
    accidentPhaseKey
  });

  useEffect(() => {
    optionsRef.current = {
      cameras,
      selectedCamId,
      expandedCamId,
      activeModel,
      renderMode,
      showBoxes,
      showHeatmap,
      thermalMode,
      autoRotate,
      accidentPhaseKey
    };
  }, [cameras, selectedCamId, expandedCamId, activeModel, renderMode, showBoxes, showHeatmap, thermalMode, autoRotate, accidentPhaseKey]);

  const selectedCamera = cameras.find(c => c.id === selectedCamId) || cameras[0];
  const expandedCamera = expandedCamId ? cameras.find(c => c.id === expandedCamId) : null;

  const selectCamera = (cam) => {
    setSelectedCamId(cam.id);
    if (cam?.ptzAngle) {
      const next = {
        pan: cam.ptzAngle.pan,
        tilt: cam.ptzAngle.tilt,
        zoom: Math.min(3.5, Math.max(1, cam.ptzAngle.zoom || 1.2))
      };
      ptzRef.current = next;
      setPtzDisplay(next);
    }
  };

  // Single continuous 60fps render loop without React state churn
  useEffect(() => {
    let animationFrameId;
    let tick = 0;

    const renderLoop = () => {
      tick += 0.045;
      const cfg = optionsRef.current;

      if (cfg.autoRotate) {
        ptzRef.current = {
          ...ptzRef.current,
          pan: (ptzRef.current.pan + 0.35) % 360
        };
      }

      const activePhase = ACCIDENT_PHASES[cfg.accidentPhaseKey];

      cfg.cameras.forEach((cam) => {
        const canvas = canvasRefs.current[cam.id];
        if (!canvas) return;
        if (canvas.width !== 640 || canvas.height !== 360) {
          canvas.width = 640;
          canvas.height = 360;
        }

        const isSelected = cfg.selectedCamId === cam.id;
        const currentPan = isSelected
          ? ptzRef.current.pan
          : (cam.ptzAngle.pan + (cfg.autoRotate ? tick * 12 : 0)) % 360;

        const currentPtz = isSelected
          ? ptzRef.current
          : { ...cam.ptzAngle, pan: currentPan, zoom: 1.1 };

        const camPhaseOverride = cam.id === 'CAM-101' && activePhase ? activePhase : null;

        render360CameraFeed(canvas, cam, currentPtz, {
          showBoxes: cfg.showBoxes,
          showHeatmap: cfg.showHeatmap || (cam.id === 'CAM-103' && cam.anomalyDetected),
          thermalMode: cfg.thermalMode,
          activeModel: cfg.activeModel,
          renderMode: cfg.renderMode,
          overrideImage: camPhaseOverride?.image,
          overrideDetections: camPhaseOverride?.detections,
          tick
        });
      });

      if (cfg.expandedCamId && expandedCanvasRef.current) {
        const expCam = cfg.cameras.find(c => c.id === cfg.expandedCamId);
        if (expCam) {
          const expCanvas = expandedCanvasRef.current;
          if (expCanvas.width !== 960 || expCanvas.height !== 540) {
            expCanvas.width = 960;
            expCanvas.height = 540;
          }
          const camPhaseOverride = expCam.id === 'CAM-101' && activePhase ? activePhase : null;
          render360CameraFeed(expCanvas, expCam, ptzRef.current, {
            showBoxes: cfg.showBoxes,
            showHeatmap: cfg.showHeatmap,
            thermalMode: cfg.thermalMode,
            activeModel: cfg.activeModel,
            renderMode: cfg.renderMode,
            overrideImage: camPhaseOverride?.image,
            overrideDetections: camPhaseOverride?.detections,
            tick
          });
        }
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    animationFrameId = requestAnimationFrame(renderLoop);

    const hudSyncInterval = setInterval(() => {
      if (optionsRef.current.autoRotate) {
        setPtzDisplay({ ...ptzRef.current });
      }
    }, 150);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(hudSyncInterval);
    };
  }, []);

  const handlePtzAdjust = (axis, delta) => {
    const cur = ptzRef.current;
    let val = cur[axis] + delta;
    if (axis === 'pan') val = (val + 360) % 360;
    if (axis === 'tilt') val = Math.max(-35, Math.min(35, val));
    if (axis === 'zoom') val = Math.min(4, Math.max(1, val));
    const next = { ...cur, [axis]: parseFloat(val.toFixed(1)) };
    ptzRef.current = next;
    setPtzDisplay(next);
  };

  const currentPhase = ACCIDENT_PHASES[accidentPhaseKey];

  return (
    <div className="space-y-6">
      {/* Top Controls & Vision Pipeline Bar */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <Video className="w-5 h-5 text-cyan-400" />
          <div>
            <h2 className="text-sm font-hud text-white">Autonomous Vision Matrix & PTZ Command</h2>
            <p className="text-[10px] font-mono text-slate-400">
              Dual Optical-4K / 360° Kinematic Stream • {cameras.filter(c => c.anomalyDetected).length} Active Anomalies
            </p>
          </div>
          <span className="badge badge-cyan font-mono hidden sm:inline-flex">{cameras.length} LIVE NODES</span>
        </div>

        {/* Vision Filter & Mode Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Optical vs 360 Radar Toggle */}
          <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800 text-[11px] font-mono">
            <button
              onClick={() => setRenderMode('optical')}
              className={`px-2.5 py-1 rounded flex items-center gap-1.5 transition-all ${
                renderMode === 'optical' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Eye className="w-3 h-3" />
              <span>Optical CCTV</span>
            </button>
            <button
              onClick={() => setRenderMode('radar')}
              className={`px-2.5 py-1 rounded flex items-center gap-1.5 transition-all ${
                renderMode === 'radar' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Radio className="w-3 h-3" />
              <span>360° Radar</span>
            </button>
          </div>

          <button
            onClick={() => setAutoRotate(prev => !prev)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-hud flex items-center gap-1.5 transition-all ${
              autoRotate
                ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
                : 'bg-slate-900 border-slate-700 text-slate-400'
            }`}
          >
            <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin-slow text-cyan-400' : ''}`} />
            <span>{autoRotate ? 'AUTO PAN: ON' : 'PAN: MANUAL'}</span>
          </button>

          <button
            onClick={() => setThermalMode(prev => !prev)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-mono flex items-center gap-1.5 transition-all ${
              thermalMode
                ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Thermal IR</span>
          </button>

          <button
            onClick={() => setShowHeatmap(prev => !prev)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-mono flex items-center gap-1.5 transition-all ${
              showHeatmap
                ? 'bg-rose-500/20 border-rose-500/50 text-rose-300'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Heatmap</span>
          </button>

          <label className="text-xs text-slate-300 flex items-center gap-1.5 cursor-pointer bg-slate-900 px-2.5 py-1.5 rounded-lg border border-slate-800">
            <input
              type="checkbox"
              checked={showBoxes}
              onChange={(e) => setShowBoxes(e.target.checked)}
              className="rounded bg-slate-900 border-slate-700 text-cyan-500 focus:ring-cyan-500"
            />
            <span className="font-mono text-[11px]">AI Boxes</span>
          </label>

          <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 text-xs">
            <Sliders className="w-3.5 h-3.5 text-cyan-400" />
            <select
              value={activeModel}
              onChange={(e) => setActiveModel(e.target.value)}
              className="bg-transparent text-cyan-300 font-mono focus:outline-none text-xs"
            >
              <option value="YOLOv8" className="bg-slate-900">YOLOv8 + RT-DETR</option>
              <option value="SlowFast-3D" className="bg-slate-900">SlowFast-3D Motion</option>
              <option value="SAM-Segmentation" className="bg-slate-900">SAM Mask Segmenter</option>
              <option value="AutoEncoder-AE" className="bg-slate-900">AutoEncoder Anomaly</option>
            </select>
          </div>
        </div>
      </div>

      {/* 4-Phase Collision Reconstruction Bar for CAM-101 */}
      <div className="glass-panel p-3.5 border border-slate-800/90 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="px-2 py-0.5 rounded bg-rose-500/15 border border-rose-500/40 text-rose-300 font-mono text-[10px] font-bold">
            CAM-101 TIMELINE
          </span>
          <span className="text-xs font-sans text-slate-300">{currentPhase?.description}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {PHASE_KEYS.map((key) => {
            const p = ACCIDENT_PHASES[key];
            const active = accidentPhaseKey === key;
            return (
              <button
                key={key}
                onClick={() => setAccidentPhaseKey(key)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono border transition-all ${
                  active
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold shadow-sm shadow-cyan-500/20'
                    : 'bg-slate-900/90 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {p.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid + Sidebar Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Camera Video Matrix */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {cameras.map((cam) => {
            const isSelected = selectedCamera?.id === cam.id;
            const detections = cam.id === 'CAM-101' ? (currentPhase?.detections || cam.detections) : cam.detections;
            return (
              <div
                key={cam.id}
                onClick={() => selectCamera(cam)}
                className={`glass-panel overflow-hidden relative group cursor-pointer transition-all ${
                  isSelected ? 'ring-2 ring-cyan-500 shadow-xl shadow-cyan-500/20' : ''
                }`}
              >
                {/* Camera Header Banner */}
                <div className="p-2.5 bg-slate-950/85 border-b border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 truncate">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${cam.anomalyDetected ? 'bg-rose-500 animate-ping' : 'bg-emerald-400'}`}></span>
                    <span className="font-hud text-slate-200 truncate">{cam.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="font-mono text-[10px] text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800">
                      {cam.id}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        selectCamera(cam);
                        setExpandedCamId(cam.id);
                      }}
                      className="p-1 rounded bg-slate-900 hover:bg-cyan-500/20 text-slate-400 hover:text-cyan-300 border border-slate-800 transition-colors"
                      title="Expand Tactical Inspector"
                    >
                      <Maximize2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Canvas Stream Viewport */}
                <div className="relative aspect-video bg-black overflow-hidden">
                  <canvas
                    ref={el => { canvasRefs.current[cam.id] = el; }}
                    className="w-full h-full object-cover block"
                  />

                  {cam.anomalyDetected && (
                    <div className="absolute top-8 left-2.5 bg-rose-950/90 border border-rose-500/80 px-2.5 py-1 rounded-lg flex items-center gap-1.5 text-rose-200 text-[10px] font-mono shadow-lg">
                      <AlertTriangle className="w-3 h-3 text-rose-400 shrink-0" />
                      <span className="truncate max-w-[200px]">{cam.anomalyType}</span>
                    </div>
                  )}
                </div>

                {/* Detection Summary Pills */}
                <div className="p-2.5 bg-slate-900/70 flex items-center justify-between gap-2 text-[11px] text-slate-400">
                  <div className="flex gap-1.5 overflow-hidden">
                    {detections.slice(0, 3).map((d, idx) => (
                      <span
                        key={idx}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono truncate ${
                          d.critical || d.alert
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {d.type}
                      </span>
                    ))}
                  </div>
                  <span className="text-[10px] text-cyan-400 font-mono shrink-0">PEDS: {cam.pedestrianCount}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: PTZ Controls & Live Anomaly Dispatch */}
        <div className="space-y-6">
          {/* PTZ Controller Card */}
          <div className="glass-panel p-5 space-y-4 border border-slate-800">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-hud text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <Compass className="w-4 h-4 text-cyan-400" />
                <span>360° Joystick & PTZ Telemetry</span>
              </h3>
              <span className="text-[10px] font-mono text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
                {selectedCamera?.id}
              </span>
            </div>

            <div className="p-3.5 bg-slate-900/80 rounded-xl border border-slate-800 text-xs space-y-3 font-mono">
              <div className="flex items-center justify-between">
                <span className="text-slate-200 font-semibold truncate">{selectedCamera?.name}</span>
                <span className="text-[10px] text-slate-400">{selectedCamera?.fps || 60} FPS</span>
              </div>

              {/* Pan Controls */}
              <div className="flex items-center justify-center gap-3 py-1">
                <button
                  onClick={() => handlePtzAdjust('pan', -15)}
                  className="px-3 py-2 bg-slate-800 hover:bg-cyan-600/40 rounded-xl border border-slate-700 text-cyan-300 font-hud text-[11px]"
                >
                  ◄ 15°
                </button>
                <div className="text-center min-w-[78px]">
                  <div className="text-xl font-bold text-cyan-400">{Math.round(((ptzDisplay.pan % 360) + 360) % 360)}°</div>
                  <div className="text-[9px] text-slate-500">PAN ANGLE</div>
                </div>
                <button
                  onClick={() => handlePtzAdjust('pan', 15)}
                  className="px-3 py-2 bg-slate-800 hover:bg-cyan-600/40 rounded-xl border border-slate-700 text-cyan-300 font-hud text-[11px]"
                >
                  15° ►
                </button>
              </div>

              {/* Zoom Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Optical Zoom</span>
                  <span className="font-mono text-cyan-400">{ptzDisplay.zoom.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="4"
                  step="0.1"
                  value={ptzDisplay.zoom}
                  onChange={(e) => {
                    const z = parseFloat(e.target.value);
                    ptzRef.current = { ...ptzRef.current, zoom: z };
                    setPtzDisplay(p => ({ ...p, zoom: z }));
                  }}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>

              {/* Tilt Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Vertical Tilt</span>
                  <span className="font-mono text-cyan-400">{Math.round(ptzDisplay.tilt)}°</span>
                </div>
                <input
                  type="range"
                  min="-35"
                  max="35"
                  step="1"
                  value={ptzDisplay.tilt}
                  onChange={(e) => {
                    const t = parseFloat(e.target.value);
                    ptzRef.current = { ...ptzRef.current, tilt: t };
                    setPtzDisplay(p => ({ ...p, tilt: t }));
                  }}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>
            </div>
          </div>

          {/* Real-time Anomaly Action Log */}
          <div className="glass-panel p-5 space-y-4 border border-slate-800">
            <h3 className="text-xs font-hud text-rose-400 uppercase tracking-wider flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span>Active Anomaly Stream ({cameras.filter(c => c.anomalyDetected).length})</span>
            </h3>

            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
              {cameras.filter(c => c.anomalyDetected).length === 0 ? (
                <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-xs font-mono text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>All monitored camera sectors nominal.</span>
                </div>
              ) : (
                cameras.filter(c => c.anomalyDetected).map((cam) => (
                  <div key={cam.id} className="p-3 bg-slate-900/90 rounded-xl border border-rose-500/30 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-rose-300 font-bold truncate">{cam.anomalyType}</span>
                      <span className="badge badge-rose text-[9px] shrink-0">{cam.severity}</span>
                    </div>
                    <p className="text-[11px] text-slate-400">{cam.name} ({cam.sector})</p>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => onDispatchUnit(cam)}
                        className="btn-cyber btn-cyber-rose text-[10px] flex-1 justify-center py-1.5"
                      >
                        <Zap className="w-3 h-3" />
                        <span>Dispatch Unit</span>
                      </button>
                      {onResolveCameraAnomaly && (
                        <button
                          onClick={() => onResolveCameraAnomaly(cam.id)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-emerald-500/20 border border-slate-700 hover:border-emerald-500/40 text-slate-300 hover:text-emerald-300 text-[10px] font-mono transition-colors"
                          title="Mark anomaly contained"
                        >
                          Resolve
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Tactical Camera Inspector Modal */}
      {expandedCamera && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setExpandedCamId(null)}
        >
          <div
            className="glass-panel glass-panel-cyan max-w-5xl w-full p-5 space-y-4 border border-cyan-500/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <span className={`w-2.5 h-2.5 rounded-full ${expandedCamera.anomalyDetected ? 'bg-rose-500 animate-ping' : 'bg-emerald-400'}`}></span>
                <div>
                  <h3 className="text-sm font-hud font-bold text-white">{expandedCamera.name} — Tactical Node Inspector</h3>
                  <p className="text-[11px] font-mono text-slate-400">{expandedCamera.id} • {expandedCamera.sector} • {expandedCamera.type}</p>
                </div>
              </div>
              <button
                onClick={() => setExpandedCamId(null)}
                className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-slate-800">
              <canvas ref={expandedCanvasRef} className="w-full h-full object-contain block" />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                <span className="badge badge-cyan">MODEL: {activeModel}</span>
                <span className="badge badge-emerald">PEDS: {expandedCamera.pedestrianCount}</span>
                {expandedCamera.anomalyDetected && (
                  <span className="badge badge-rose">{expandedCamera.anomalyType}</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onDispatchUnit(expandedCamera)}
                  className="btn-cyber btn-cyber-rose text-xs"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Dispatch Emergency Unit</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
