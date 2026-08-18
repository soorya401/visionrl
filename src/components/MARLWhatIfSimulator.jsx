import React, { useState } from 'react';
import { Sliders, AlertTriangle, ShieldCheck, Activity, Cpu, RotateCcw, Zap } from 'lucide-react';

export default function MARLWhatIfSimulator({ cameras, agents, onTriggerScenario }) {
  const [offlineCamId, setOfflineCamId] = useState(null);
  const [epsilon, setEpsilon] = useState(0.15); // Epsilon greedy

  const handleToggleCamFail = (camId) => {
    if (offlineCamId === camId) {
      setOfflineCamId(null);
    } else {
      setOfflineCamId(camId);
      onTriggerScenario({ id: 'SCENARIO_BLINDSPOT', name: 'Camera Failover', targetSector: 'SEC-02' });
    }
  };

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div className="panel-header">
        <div className="panel-title">
          <Sliders size={16} /> MARL "WHAT-IF" COUNTERFACTUAL SIMULATOR
        </div>
        <span className="badge badge-purple">PPO POLICY TESTING</span>
      </div>

      <div style={{ flex: 1, padding: '14px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        
        {/* Hardware Failover Test Panel */}
        <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-card)', padding: '12px', borderRadius: '8px' }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)', fontWeight: 'bold', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>
            SIMULATE HARDWARE BLINDSPOT FAILOVER
          </div>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
            Click a camera to simulate hardware outage. Watch MARL swarm dynamically reposition drones to heal coverage gaps:
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
            {cameras.slice(0, 4).map((cam) => {
              const isOffline = offlineCamId === cam.id;
              return (
                <button
                  key={cam.id}
                  onClick={() => handleToggleCamFail(cam.id)}
                  className={`btn-hud ${isOffline ? 'btn-hud-danger' : ''}`}
                  style={{ fontSize: '0.68rem', justifyContent: 'space-between' }}
                >
                  <span>{cam.id}</span>
                  <span style={{ fontSize: '0.62rem', opacity: 0.8 }}>
                    {isOffline ? 'OFFLINE (FAILOVER)' : 'ONLINE'}
                  </span>
                </button>
              );
            })}
          </div>

          {offlineCamId && (
            <div style={{ marginTop: '10px', background: 'rgba(255, 42, 95, 0.1)', border: '1px solid rgba(255, 42, 95, 0.3)', padding: '8px 10px', borderRadius: '6px', fontSize: '0.7rem', color: '#ff2a5f' }}>
              <AlertTriangle size={12} style={{ display: 'inline', marginRight: '4px' }} />
              <strong>{offlineCamId} FAULT DETECTED:</strong> AeroScout Beta automatically re-routed to cover blindspot (Swarm Self-Healing: +94.2% recovery).
            </div>
          )}
        </div>

        {/* Epsilon Greedy Policy Tuning Slider */}
        <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-card)', padding: '12px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>
              RL POLICY HYPERPARAMETER Tuning (ε-GREEDY)
            </span>
            <span className="badge badge-cyan">ε = {epsilon.toFixed(2)}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>EXPLOIT (0.05)</span>
            <input
              type="range"
              min="0.05"
              max="0.50"
              step="0.05"
              value={epsilon}
              onChange={(e) => setEpsilon(parseFloat(e.target.value))}
              style={{ flex: 1, accentColor: 'var(--accent-cyan)', cursor: 'pointer' }}
            />
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>EXPLORE (0.50)</span>
          </div>

          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '8px', lineHeight: '1.3' }}>
            {epsilon > 0.3 ? (
              <span style={{ color: 'var(--accent-amber)' }}>High Exploration mode active: Drones scan unseen city perimeters for emerging stealth threats.</span>
            ) : (
              <span style={{ color: 'var(--accent-green)' }}>Strict Exploitation mode active: Drones focus 95% resources on confirmed high-risk incident zones.</span>
            )}
          </div>
        </div>

        {/* Swarm Resilience Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
          <div style={{ background: 'rgba(0,0,0,0.4)', padding: '8px 12px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ fontSize: '0.62rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>SWARM SELF-HEAL TIME</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--accent-green)', fontFamily: 'var(--font-mono)' }}>3.4s</div>
          </div>
          <div style={{ background: 'rgba(0,0,0,0.4)', padding: '8px 12px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ fontSize: '0.62rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>COVERAGE LOSS RISKS</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>1.2%</div>
          </div>
        </div>

      </div>

    </div>
  );
}
