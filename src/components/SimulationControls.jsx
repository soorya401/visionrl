import React from 'react';
import { Play, Pause, FastForward, RotateCcw, Zap, AlertTriangle, Shield, Sliders } from 'lucide-react';

export default function SimulationControls({
  isPaused,
  setIsPaused,
  simSpeed,
  setSimSpeed,
  scenarios,
  onTriggerScenario,
  onResetSim
}) {
  return (
    <div className="glass-panel" style={{ padding: '12px 18px', borderRadius: '10px', marginTop: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
        
        {/* Play / Pause / Speed */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            className={`btn-hud ${!isPaused ? 'btn-hud-success' : 'btn-hud-active'}`}
            onClick={() => setIsPaused(!isPaused)}
          >
            {isPaused ? <Play size={14} /> : <Pause size={14} />}
            {isPaused ? 'RUN SIMULATION' : 'PAUSE'}
          </button>

          <div style={{ display: 'flex', gap: '4px', background: 'rgba(0,0,0,0.4)', padding: '3px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.08)' }}>
            {[1, 2, 5].map((speed) => (
              <button
                key={speed}
                onClick={() => setSimSpeed(speed)}
                style={{
                  background: simSpeed === speed ? 'var(--accent-cyan)' : 'transparent',
                  color: simSpeed === speed ? '#070a12' : 'var(--text-muted)',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '3px 8px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                {speed}x
              </button>
            ))}
          </div>

          <button className="btn-hud" onClick={onResetSim} title="Reset Simulation State">
            <RotateCcw size={14} /> RESET
          </button>
        </div>

        {/* Preset Scenario Injectors */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflowX: 'auto' }}>
          <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap' }}>
            TRIGGER SCENARIOS:
          </span>
          {scenarios.map((scen) => (
            <button
              key={scen.id}
              className="btn-hud btn-hud-danger"
              style={{ fontSize: '0.68rem', padding: '5px 10px', whiteSpace: 'nowrap' }}
              onClick={() => onTriggerScenario(scen)}
            >
              <Zap size={11} /> {scen.name.split(' ')[0]} {scen.name.split(' ')[1]}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
