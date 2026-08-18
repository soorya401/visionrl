import React from 'react';
import { Shield, Activity, Radio, AlertTriangle, Cpu, Clock, Sparkles } from 'lucide-react';

export default function Header({
  threatLevel,
  activeScenario,
  simTime,
  isPaused,
  selectedSector,
  setSelectedSector,
  sectors
}) {
  return (
    <header className="glass-panel panel-glow" style={{ padding: '14px 20px', borderRadius: '0 0 12px 12px', marginBottom: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        
        {/* Logo & Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #00f2fe 0%, #7000ff 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'content',
            boxShadow: '0 0 20px rgba(0, 242, 254, 0.4)',
            padding: '8px'
          }}>
            <Shield style={{ width: '100%', height: '100%', color: '#070a12' }} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 style={{ fontSize: '1.25rem', fontWeight: '800', letterSpacing: '0.05em', color: '#ffffff', textTransform: 'uppercase' }}>
                VISION<span style={{ color: 'var(--accent-cyan)' }}>RL</span>
              </h1>
              <span className="badge badge-cyan">
                <Sparkles size={12} /> MARL v4.2
              </span>
            </div>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              AUTONOMOUS URBAN INTELLIGENCE & SURVEILLANCE PLATFORM
            </p>
          </div>
        </div>

        {/* Sector Fast Selection Tabs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', overflowX: 'auto', paddingBottom: '4px' }}>
          <button
            className={`btn-hud ${selectedSector === 'ALL' ? 'btn-hud-active' : ''}`}
            onClick={() => setSelectedSector('ALL')}
          >
            ALL SECTORS
          </button>
          {sectors.map((sec) => (
            <button
              key={sec.id}
              className={`btn-hud ${selectedSector === sec.id ? 'btn-hud-active' : ''}`}
              onClick={() => setSelectedSector(sec.id)}
            >
              {sec.name.split(' ')[0]}
              {sec.incidentsCount > 0 && (
                <span style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-red)',
                  boxShadow: '0 0 6px var(--accent-red)'
                }}></span>
              )}
            </button>
          ))}
        </div>

        {/* Global Telemetry & Status Badges */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          
          {/* Threat Level */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
              CITY THREAT INDEX
            </span>
            <div className={`badge ${threatLevel === 'HIGH' ? 'badge-red' : threatLevel === 'ELEVATED' ? 'badge-amber' : 'badge-green'}`}>
              <AlertTriangle size={12} /> {threatLevel} RISK LEVEL
            </div>
          </div>

          {/* MARL Mesh Status */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
              MARL AGENT MESH
            </span>
            <div className="badge badge-cyan">
              <Radio size={12} /> 4 DRONES • 2 UGVs
            </div>
          </div>

          {/* Live Clock / Sim Timer */}
          <div style={{
            background: 'rgba(0,0,0,0.4)',
            padding: '6px 12px',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem'
          }}>
            <Clock size={14} style={{ color: isPaused ? 'var(--accent-amber)' : 'var(--accent-green)' }} />
            <span>{simTime}</span>
            {isPaused && <span style={{ fontSize: '0.65rem', color: 'var(--accent-amber)' }}>[PAUSED]</span>}
          </div>

        </div>

      </div>
    </header>
  );
}
