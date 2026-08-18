import React, { useRef, useEffect, useState } from 'react';
import { Eye, Layers, Radio, ShieldAlert, Cpu } from 'lucide-react';

export default function CityMapCanvas({
  sectors,
  cameras,
  agents,
  selectedCamera,
  setSelectedCamera,
  selectedAgent,
  setSelectedAgent,
  selectedSector,
  setSelectedSector
}) {
  const canvasRef = useRef(null);
  
  const [showFov, setShowFov] = useState(true);
  const [showTrajectories, setShowTrajectories] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showGrid, setShowGrid] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Draw City Sector Grid & Base Floor
      if (showGrid) {
        ctx.strokeStyle = 'rgba(0, 242, 254, 0.05)';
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
      }

      // 2. Draw City Sectors with distinct color themes
      sectors.forEach((sector) => {
        const { x, y, w, h } = sector.bounds;
        const isSelected = selectedSector === sector.id || selectedSector === 'ALL';
        const baseColor = sector.color || '#00f2fe';
        
        // Sector Fill Gradient
        const fillGradient = ctx.createLinearGradient(x, y, x + w, y + h);
        if (sector.riskScore > 75) {
          fillGradient.addColorStop(0, 'rgba(255, 42, 95, 0.12)');
          fillGradient.addColorStop(1, 'rgba(255, 42, 95, 0.02)');
        } else {
          fillGradient.addColorStop(0, `${baseColor}15`);
          fillGradient.addColorStop(1, `${baseColor}03`);
        }

        ctx.fillStyle = fillGradient;
        ctx.fillRect(x, y, w, h);

        // Border
        ctx.strokeStyle = sector.riskScore > 75 
          ? '#ff2a5f' 
          : isSelected 
            ? baseColor 
            : 'rgba(255, 255, 255, 0.12)';
        ctx.lineWidth = isSelected ? 2 : 1;
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(x, y, w, h);
        ctx.setLineDash([]);

        // Sector Header Text
        ctx.fillStyle = sector.riskScore > 75 ? '#ff2a5f' : baseColor;
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.fillText(`${sector.id} • ${sector.name.toUpperCase()}`, x + 10, y + 20);

        // Risk Score Badge
        ctx.fillStyle = sector.riskScore > 75 ? 'rgba(255, 42, 95, 0.25)' : 'rgba(14, 21, 37, 0.7)';
        ctx.fillRect(x + w - 75, y + 8, 65, 18);
        ctx.fillStyle = sector.riskScore > 75 ? '#ff2a5f' : baseColor;
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.fillText(`RISK: ${sector.riskScore}%`, x + w - 70, y + 20);
      });

      // 3. Draw Heatmap (Blindspots / Risk Hotspots)
      if (showHeatmap) {
        sectors.forEach((sec) => {
          if (sec.riskScore > 60) {
            const centerX = sec.bounds.x + sec.bounds.w / 2;
            const centerY = sec.bounds.y + sec.bounds.h / 2;
            const heatRad = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, 110);
            heatRad.addColorStop(0, sec.riskScore > 75 ? 'rgba(255, 42, 95, 0.3)' : 'rgba(255, 183, 3, 0.2)');
            heatRad.addColorStop(1, 'transparent');
            ctx.fillStyle = heatRad;
            ctx.beginPath();
            ctx.arc(centerX, centerY, 110, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }

      // 4. Draw Camera FOV Cones & Nodes with Camera's DISTINCT Theme Color
      cameras.forEach((cam) => {
        const isCamSelected = selectedCamera?.id === cam.id;
        const camColor = cam.themeColor || '#00f2fe';
        
        if (showFov) {
          ctx.save();
          ctx.translate(cam.x, cam.y);
          const startRad = ((cam.angle - cam.fov / 2) * Math.PI) / 180;
          const endRad = ((cam.angle + cam.fov / 2) * Math.PI) / 180;
          const fovRadius = 90;

          const fovGrad = ctx.createRadialGradient(0, 0, 5, 0, 0, fovRadius);
          if (cam.incident) {
            fovGrad.addColorStop(0, 'rgba(255, 42, 95, 0.45)');
            fovGrad.addColorStop(1, 'rgba(255, 42, 95, 0.02)');
          } else {
            fovGrad.addColorStop(0, `${camColor}40`);
            fovGrad.addColorStop(1, `${camColor}03`);
          }

          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, fovRadius, startRad, endRad);
          ctx.closePath();
          ctx.fillStyle = fovGrad;
          ctx.fill();

          ctx.strokeStyle = cam.incident ? '#ff2a5f' : camColor;
          ctx.lineWidth = isCamSelected ? 2 : 1;
          ctx.stroke();
          ctx.restore();
        }

        // Camera Node Icon Marker
        ctx.beginPath();
        ctx.arc(cam.x, cam.y, isCamSelected ? 11 : 7, 0, Math.PI * 2);
        ctx.fillStyle = cam.incident ? '#ff2a5f' : camColor;
        ctx.fill();
        ctx.strokeStyle = isCamSelected ? '#ffffff' : '#070a12';
        ctx.lineWidth = isCamSelected ? 3 : 2;
        ctx.stroke();

        // Label
        ctx.fillStyle = isCamSelected ? '#ffffff' : camColor;
        ctx.font = isCamSelected ? 'bold 10px "JetBrains Mono", monospace' : '9px "JetBrains Mono", monospace';
        ctx.fillText(cam.id, cam.x + 12, cam.y + 4);
      });

      // 5. Draw MARL Agents (Drones & Rovers) with Trajectories
      agents.forEach((agent) => {
        const isAgentSelected = selectedAgent?.id === agent.id;
        const agentColor = agent.color || '#00ff9d';

        if (showTrajectories && agent.targetX && agent.targetY) {
          ctx.beginPath();
          ctx.moveTo(agent.x, agent.y);
          ctx.lineTo(agent.targetX, agent.targetY);
          ctx.strokeStyle = `${agentColor}80`;
          ctx.setLineDash([5, 5]);
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.beginPath();
          ctx.arc(agent.targetX, agent.targetY, 4, 0, Math.PI * 2);
          ctx.strokeStyle = agentColor;
          ctx.stroke();
        }

        ctx.save();
        ctx.translate(agent.x, agent.y);

        if (agent.type.includes('Drone')) {
          ctx.beginPath();
          ctx.moveTo(0, -9);
          ctx.lineTo(9, 0);
          ctx.lineTo(0, 9);
          ctx.lineTo(-9, 0);
          ctx.closePath();
          ctx.fillStyle = isAgentSelected ? '#ffffff' : agentColor;
          ctx.fill();
          ctx.strokeStyle = '#070a12';
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, 16, 0, Math.PI * 2);
          ctx.strokeStyle = `${agentColor}50`;
          ctx.lineWidth = 1;
          ctx.stroke();
        } else {
          ctx.fillStyle = isAgentSelected ? '#ffffff' : agentColor;
          ctx.fillRect(-7, -7, 14, 14);
          ctx.strokeStyle = '#070a12';
          ctx.lineWidth = 2;
          ctx.strokeRect(-7, -7, 14, 14);
        }
        ctx.restore();

        ctx.fillStyle = agentColor;
        ctx.font = 'bold 9px "JetBrains Mono", monospace';
        ctx.fillText(`${agent.id} [${agent.battery}%]`, agent.x + 12, agent.y - 6);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [sectors, cameras, agents, selectedCamera, selectedAgent, selectedSector, showFov, showTrajectories, showHeatmap, showGrid]);

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    for (let cam of cameras) {
      const dist = Math.hypot(clickX - cam.x, clickY - cam.y);
      if (dist <= 16) {
        setSelectedCamera(cam);
        setSelectedAgent(null);
        return;
      }
    }

    for (let agent of agents) {
      const dist = Math.hypot(clickX - agent.x, clickY - agent.y);
      if (dist <= 18) {
        setSelectedAgent(agent);
        setSelectedCamera(null);
        return;
      }
    }

    for (let sec of sectors) {
      const { x, y, w, h } = sec.bounds;
      if (clickX >= x && clickX <= x + w && clickY >= y && clickY <= y + h) {
        setSelectedSector(sec.id);
        return;
      }
    }
  };

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      <div className="panel-header">
        <div className="panel-title">
          <Eye size={16} /> 2D TACTICAL CITY MAP MATRIX
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            className={`btn-hud ${showFov ? 'btn-hud-active' : ''}`}
            onClick={() => setShowFov(!showFov)}
            title="Toggle CCTV Vision Cones"
          >
            <Eye size={12} /> FOV
          </button>
          <button
            className={`btn-hud ${showTrajectories ? 'btn-hud-active' : ''}`}
            onClick={() => setShowTrajectories(!showTrajectories)}
            title="Toggle MARL Trajectories"
          >
            <Radio size={12} /> MARL PATHS
          </button>
          <button
            className={`btn-hud ${showHeatmap ? 'btn-hud-active' : ''}`}
            onClick={() => setShowHeatmap(!showHeatmap)}
            title="Toggle Risk Heatmap"
          >
            <Layers size={12} /> HEATMAP
          </button>
        </div>
      </div>

      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: '#05070d' }}>
        <canvas
          ref={canvasRef}
          width={1000}
          height={520}
          onClick={handleCanvasClick}
          style={{
            width: '100%',
            height: '100%',
            cursor: 'crosshair',
            display: 'block'
          }}
        />

        <div style={{
          position: 'absolute',
          bottom: '12px',
          left: '12px',
          background: 'rgba(7, 10, 18, 0.85)',
          border: '1px solid rgba(0, 242, 254, 0.2)',
          borderRadius: '6px',
          padding: '8px 12px',
          display: 'flex',
          gap: '14px',
          fontSize: '0.7rem',
          fontFamily: 'var(--font-mono)'
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00f2fe' }}></span> CAM-101 (Cyan)
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#a855f7' }}></span> CAM-201 (Purple)
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ffb703' }}></span> CAM-301 (Gold)
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff2a5f' }}></span> CAM-401 (Crimson)
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00ff9d' }}></span> CAM-501 (Emerald)
          </span>
        </div>
      </div>

    </div>
  );
}
