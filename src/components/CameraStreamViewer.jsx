import React, { useState } from 'react';
import { Video, Flame, ZoomIn, ZoomOut, AlertTriangle, ShieldCheck, Navigation, Users, Scan, Layers } from 'lucide-react';

export default function CameraStreamViewer({
  cameras,
  selectedCamera,
  setSelectedCamera
}) {
  const [isThermal, setIsThermal] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showBoxes, setShowBoxes] = useState(true);
  const [showOpticalFlow, setShowOpticalFlow] = useState(true);
  const [showDensityMap, setShowDensityMap] = useState(false);

  if (!selectedCamera) {
    selectedCamera = cameras[0];
  }

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.25, 1));

  const themeColor = selectedCamera.themeColor || '#00f2fe';

  // Render procedural visual feed for each unique camera
  const renderCameraFeedContent = () => {
    // 1. CAM-101: Intersection Collision Image
    if (selectedCamera.image) {
      return (
        <img
          src={selectedCamera.image}
          alt={selectedCamera.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      );
    }

    // 2. CAM-102: Downtown Plaza West (Sky Electric Blue Theme)
    if (selectedCamera.id === 'CAM-102') {
      return (
        <div style={{ width: '100%', height: '100%', background: selectedCamera.bgGradient, position: 'relative', overflow: 'hidden' }}>
          <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
            {/* Plaza Architecture grid */}
            <circle cx="50%" cy="55%" r="120" fill="none" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="2" strokeDasharray="6,6" />
            <circle cx="50%" cy="55%" r="180" fill="none" stroke="rgba(56, 189, 248, 0.15)" strokeWidth="1" />
            <path d="M 0,200 L 1000,200 M 0,350 L 1000,350 M 500,0 L 500,600" stroke="rgba(56, 189, 248, 0.1)" strokeWidth="2" />
            
            {/* Moving Pedestrian dots */}
            <circle cx="45%" cy="50%" r="5" fill="#38bdf8" />
            <circle cx="52%" cy="48%" r="4" fill="#38bdf8" />
            <circle cx="58%" cy="62%" r="6" fill="#00ff9d" />
            <circle cx="38%" cy="58%" r="5" fill="#38bdf8" />
            <circle cx="65%" cy="40%" r="4" fill="#38bdf8" />

            {/* Pedestrian Group AI Box */}
            <rect x="42%" y="44%" width="18%" height="22%" fill="none" stroke="#38bdf8" strokeWidth="2" rx="4" />
            <text x="42%" y="42%" fill="#38bdf8" fontSize="11" fontFamily="var(--font-mono)" fontWeight="bold">Pedestrian Density Nominal [99%]</text>
          </svg>
        </div>
      );
    }

    // 3. CAM-201: Stock Exchange Boulevard (Neon Purple Theme)
    if (selectedCamera.id === 'CAM-201') {
      return (
        <div style={{ width: '100%', height: '100%', background: selectedCamera.bgGradient, position: 'relative', overflow: 'hidden' }}>
          <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
            {/* Financial Skyscrapers silhouette */}
            <rect x="5%" y="15%" width="18%" height="85%" fill="rgba(168, 85, 247, 0.15)" stroke="rgba(168, 85, 247, 0.4)" strokeWidth="1.5" />
            <rect x="26%" y="5%" width="22%" height="95%" fill="rgba(168, 85, 247, 0.2)" stroke="rgba(168, 85, 247, 0.5)" strokeWidth="1.5" />
            <rect x="51%" y="25%" width="20%" height="75%" fill="rgba(168, 85, 247, 0.12)" stroke="rgba(168, 85, 247, 0.3)" strokeWidth="1.5" />
            <rect x="74%" y="10%" width="22%" height="90%" fill="rgba(168, 85, 247, 0.18)" stroke="rgba(168, 85, 247, 0.45)" strokeWidth="1.5" />

            {/* Financial Ticker tape line */}
            <line x1="0" y1="80%" x2="100%" y2="80%" stroke="#a855f7" strokeWidth="2" strokeDasharray="10,5" />

            {/* Executive Vehicle AI Box */}
            <rect x="28%" y="70%" width="18%" height="14%" fill="none" stroke="#a855f7" strokeWidth="2" rx="4" />
            <text x="28%" y="67%" fill="#a855f7" fontSize="11" fontFamily="var(--font-mono)" fontWeight="bold">Executive Patrol Convoy [97%]</text>
          </svg>
        </div>
      );
    }

    // 4. CAM-301: Port Container Yard 4 (Thermal Gold Theme)
    if (selectedCamera.id === 'CAM-301') {
      return (
        <div style={{ width: '100%', height: '100%', background: selectedCamera.bgGradient, position: 'relative', overflow: 'hidden' }}>
          <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
            {/* Container Stacks */}
            <rect x="10%" y="40%" width="25%" height="30%" fill="rgba(255, 183, 3, 0.2)" stroke="#ffb703" strokeWidth="1.5" />
            <rect x="10%" y="15%" width="25%" height="24%" fill="rgba(255, 183, 3, 0.15)" stroke="#ffb703" strokeWidth="1.5" />
            <rect x="60%" y="30%" width="30%" height="40%" fill="rgba(255, 42, 95, 0.25)" stroke="#ff2a5f" strokeWidth="2" />

            {/* Thermal Heat Outbreak Anomaly Glow */}
            <circle cx="75%" cy="50%" r="65" fill="radial-gradient(circle, rgba(255,42,95,0.6) 0%, transparent 70%)" />
            <circle cx="75%" cy="50%" r="45" fill="rgba(255, 183, 3, 0.4)" />

            {/* Anomaly Box */}
            <rect x="58%" y="28%" width="34%" height="44%" fill="none" stroke="#ff2a5f" strokeWidth="2.5" rx="4" />
            <text x="58%" y="25%" fill="#ff2a5f" fontSize="12" fontFamily="var(--font-mono)" fontWeight="bold">THERMAL ANOMALY 385°C [89%]</text>
          </svg>
        </div>
      );
    }

    // 5. CAM-401: Metro Underground Concourse (Alert Crimson Red Theme)
    if (selectedCamera.id === 'CAM-401') {
      return (
        <div style={{ width: '100%', height: '100%', background: selectedCamera.bgGradient, position: 'relative', overflow: 'hidden' }}>
          <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
            {/* Escalators & Tunnel Arches */}
            <path d="M 100,500 L 400,200 L 700,200 L 1000,500" stroke="#ff2a5f" strokeWidth="2" fill="none" strokeDasharray="8,4" />
            <ellipse cx="500" cy="200" rx="300" ry="120" stroke="rgba(255, 42, 95, 0.3)" strokeWidth="2" fill="none" />

            {/* Crowd Density Cluster Heat Map */}
            <ellipse cx="520" cy="340" rx="160" ry="80" fill="rgba(255, 42, 95, 0.35)" />
            <ellipse cx="520" cy="340" rx="90" ry="45" fill="rgba(255, 183, 3, 0.5)" />

            {/* Crowd Surge AI Box */}
            <rect x="32%" y="30%" width="42%" height="45%" fill="none" stroke="#ff2a5f" strokeWidth="2" rx="4" />
            <text x="32%" y="27%" fill="#ff2a5f" fontSize="12" fontFamily="var(--font-mono)" fontWeight="bold">CROWD SURGE VECTOR 3.8m/s [86%]</text>
          </svg>
        </div>
      );
    }

    // 6. CAM-501: Tech Campus Esplanade (Matrix Emerald Green Theme)
    return (
      <div style={{ width: '100%', height: '100%', background: selectedCamera.bgGradient, position: 'relative', overflow: 'hidden' }}>
        <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
          {/* Glass Innovation Atrium */}
          <polygon points="200,500 400,100 800,100 900,500" fill="rgba(0, 255, 157, 0.08)" stroke="#00ff9d" strokeWidth="1.5" />
          <line x1="500" y1="100" x2="500" y2="500" stroke="rgba(0, 255, 157, 0.2)" strokeWidth="1.5" />

          {/* Autonomous Patrol Rover Track */}
          <rect x="42%" y="55%" width="16%" height="20%" fill="none" stroke="#00ff9d" strokeWidth="2" rx="4" />
          <text x="42%" y="52%" fill="#00ff9d" fontSize="11" fontFamily="var(--font-mono)" fontWeight="bold">Autonomous Rover Track [99%]</text>
        </svg>
      </div>
    );
  };

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div className="panel-header" style={{ borderBottom: `1px solid ${themeColor}40` }}>
        <div className="panel-title" style={{ color: themeColor }}>
          <Video size={16} /> LIVE STREAM • {selectedCamera.id} ({selectedCamera.name.split(' ')[0]} {selectedCamera.name.split(' ')[1]})
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            className={`btn-hud ${showOpticalFlow ? 'btn-hud-active' : ''}`}
            onClick={() => setShowOpticalFlow(!showOpticalFlow)}
            title="Toggle Optical Flow Motion Vectors"
          >
            <Navigation size={12} /> FLOW
          </button>
          <button
            className={`btn-hud ${showDensityMap ? 'btn-hud-active' : ''}`}
            onClick={() => setShowDensityMap(!showDensityMap)}
            title="Toggle Crowd Density Grid"
          >
            <Users size={12} /> DENSITY
          </button>
          <button
            className={`btn-hud ${isThermal ? 'btn-hud-active' : ''}`}
            onClick={() => setIsThermal(!isThermal)}
            title="Toggle Thermal IR Filter"
          >
            <Flame size={12} /> THERMAL
          </button>
          <button className="btn-hud" onClick={handleZoomIn} title="Zoom In">
            <ZoomIn size={12} />
          </button>
          <button className="btn-hud" onClick={handleZoomOut} title="Zoom Out">
            <ZoomOut size={12} />
          </button>
        </div>
      </div>

      {/* Main Stream Display Area */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: '#000000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        
        {/* Visual Stream Content Container */}
        <div style={{
          width: '100%',
          height: '100%',
          transform: `scale(${zoomLevel})`,
          transition: 'transform 0.2s ease',
          position: 'relative',
          overflow: 'hidden'
        }} className={isThermal ? 'thermal-filter' : ''}>
          
          {renderCameraFeedContent()}

          {/* Crowd Density Overlay */}
          {showDensityMap && (
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              background: `radial-gradient(circle at 50% 50%, ${themeColor}50 0%, transparent 70%)`,
              pointerEvents: 'none'
            }} />
          )}

          {/* AI Bounding Boxes overlay for specific incident cameras */}
          {showBoxes && selectedCamera.incident?.boxes && (
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none' }}>
              {selectedCamera.incident.boxes.map((box, idx) => (
                <div
                  key={idx}
                  style={{
                    position: 'absolute',
                    left: `${box.x}%`,
                    top: `${box.y}%`,
                    width: `${box.w}%`,
                    height: `${box.h}%`,
                    border: `2px solid ${box.color || themeColor}`,
                    boxShadow: `0 0 15px ${box.color || themeColor}80`,
                    borderRadius: '4px'
                  }}
                >
                  <span style={{
                    position: 'absolute',
                    top: '-20px',
                    left: '-2px',
                    background: box.color || themeColor,
                    color: '#070a12',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    fontWeight: '800',
                    padding: '2px 6px',
                    borderRadius: '2px 2px 0 0',
                    whiteSpace: 'nowrap'
                  }}>
                    {box.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Telemetry Overlay Top Left */}
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          background: 'rgba(7, 10, 18, 0.88)',
          backdropFilter: 'blur(8px)',
          border: `1px solid ${themeColor}60`,
          borderRadius: '6px',
          padding: '8px 12px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem'
        }}>
          <div style={{ color: themeColor, fontWeight: 'bold' }}>{selectedCamera.name}</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.65rem', marginTop: '2px' }}>
            TYPE: {selectedCamera.type} • RES: {selectedCamera.resolution} • PALETTE: {selectedCamera.id}
          </div>
        </div>

        {/* Status / Incident Badge Top Right */}
        {selectedCamera.incident ? (
          <div style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'rgba(255, 42, 95, 0.25)',
            border: '1px solid #ff2a5f',
            borderRadius: '6px',
            padding: '8px 12px',
            color: '#ffffff',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            animation: 'pulse-red 2s infinite'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ff2a5f', fontWeight: 'bold' }}>
              <AlertTriangle size={14} /> {selectedCamera.incident.type.toUpperCase()}
            </div>
            <div style={{ fontSize: '0.65rem', marginTop: '2px', color: '#f1f5f9' }}>
              CONFIDENCE: {(selectedCamera.incident.confidence * 100).toFixed(0)}% • {selectedCamera.incident.timestamp}
            </div>
          </div>
        ) : (
          <div style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: `${themeColor}20`,
            border: `1px solid ${themeColor}50`,
            borderRadius: '6px',
            padding: '6px 10px',
            color: themeColor,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <ShieldCheck size={12} /> NOMINAL STREAM • NO INCIDENTS
          </div>
        )}

        {/* Bottom LPR Badge */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          right: '12px',
          background: 'rgba(14, 21, 37, 0.9)',
          border: `1px solid ${themeColor}`,
          borderRadius: '6px',
          padding: '6px 10px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.68rem',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          color: '#ffffff'
        }}>
          <Scan size={12} style={{ color: themeColor }} />
          <span>PALETTE: <strong style={{ color: themeColor }}>{selectedCamera.id} ACTIVE</strong></span>
        </div>

      </div>

      {/* Multi-Color Camera Stream Switcher Bar */}
      <div style={{
        padding: '10px 12px',
        borderTop: '1px solid var(--border-card)',
        background: 'rgba(0, 0, 0, 0.4)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        overflowX: 'auto'
      }}>
        <span style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap' }}>
          SELECT STREAM:
        </span>
        {cameras.map((cam) => {
          const isSelected = selectedCamera.id === cam.id;
          const camTheme = cam.themeColor || '#00f2fe';
          return (
            <button
              key={cam.id}
              onClick={() => setSelectedCamera(cam)}
              style={{
                background: isSelected ? `${camTheme}30` : 'rgba(14, 21, 37, 0.8)',
                border: isSelected ? `2px solid ${camTheme}` : `1px solid ${camTheme}40`,
                borderRadius: '6px',
                padding: '6px 12px',
                color: isSelected ? '#ffffff' : camTheme,
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                whiteSpace: 'nowrap',
                boxShadow: isSelected ? `0 0 12px ${camTheme}60` : 'none',
                transition: 'all 0.15s ease'
              }}
            >
              <span style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: camTheme,
                boxShadow: `0 0 6px ${camTheme}`
              }}></span>
              {cam.id}
            </button>
          );
        })}
      </div>

    </div>
  );
}
