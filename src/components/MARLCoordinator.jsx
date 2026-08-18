import React, { useState } from 'react';
import { Bot, Battery, Zap, Cpu, Activity, ArrowUpRight, Shield, ToggleLeft, ToggleRight, Radio } from 'lucide-react';

export default function MARLCoordinator({
  agents,
  metrics,
  selectedAgent,
  setSelectedAgent,
  onDispatchAgent
}) {
  const [isAutonomous, setIsAutonomous] = useState(true);

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div className="panel-header">
        <div className="panel-title">
          <Bot size={16} /> MARL MULTI-AGENT FLEET COORDINATOR
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
            POLICY: {isAutonomous ? 'AUTONOMOUS PPO-MARL' : 'MANUAL OVERRIDE'}
          </span>
          <button
            className={`btn-hud ${isAutonomous ? 'btn-hud-success' : 'btn-hud-danger'}`}
            onClick={() => setIsAutonomous(!isAutonomous)}
          >
            {isAutonomous ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
            {isAutonomous ? 'AUTO MESH' : 'MANUAL'}
          </button>
        </div>
      </div>

      <div style={{ flex: 1, padding: '14px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        
        {/* Key MARL Mesh Performance Metrics Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
          <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-card)', padding: '10px', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>COVERAGE EFFICIENCY</div>
            <div style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>
              {metrics.coverageEfficiency}%
            </div>
            <div style={{ fontSize: '0.62rem', color: 'var(--accent-green)', display: 'flex', alignItems: 'center', gap: '2px' }}>
              <ArrowUpRight size={10} /> +12.4% vs static CCTV
            </div>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-card)', padding: '10px', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>BLINDSPOT REDUCTION</div>
            <div style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--accent-green)', fontFamily: 'var(--font-mono)' }}>
              {metrics.blindspotReduction}%
            </div>
            <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>Dynamic mesh coverage</div>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-card)', padding: '10px', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>RESPONSE LATENCY</div>
            <div style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--accent-purple)', fontFamily: 'var(--font-mono)' }}>
              {metrics.responseLatency}
            </div>
            <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>Continuous RL Policy</div>
          </div>
        </div>

        {/* MARL Reward Convergence Graph (SVG) */}
        <div style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border-card)', padding: '12px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>
              MARL REWARD CONVERGENCE (PPO POLICY ITERATIONS)
            </span>
            <span className="badge badge-cyan">AVG REWARD: {metrics.averageReward}</span>
          </div>

          <div style={{ width: '100%', height: '70px', position: 'relative' }}>
            <svg width="100%" height="70" style={{ overflow: 'visible' }}>
              <defs>
                <linearGradient id="rewardGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00f2fe" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#00f2fe" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Grid lines */}
              <line x1="0" y1="15" x2="100%" y2="15" stroke="rgba(255,255,255,0.05)" />
              <line x1="0" y1="40" x2="100%" y2="40" stroke="rgba(255,255,255,0.05)" />

              {/* Area */}
              <polygon
                points="0,60 20,48 40,32 60,18 80,12 100,5 100,65 0,65"
                fill="url(#rewardGrad)"
              />

              {/* Line */}
              <polyline
                points="0,60 20,48 40,32 60,18 80,12 100,5"
                fill="none"
                stroke="#00f2fe"
                strokeWidth="2"
              />

              {/* Data Dots */}
              <circle cx="0" cy="60" r="3" fill="#00f2fe" />
              <circle cx="20" cy="48" r="3" fill="#00f2fe" />
              <circle cx="40" cy="32" r="3" fill="#00f2fe" />
              <circle cx="60" cy="18" r="3" fill="#00f2fe" />
              <circle cx="80" cy="12" r="3" fill="#00f2fe" />
              <circle cx="100" cy="5" r="4" fill="#00ff9d" />
            </svg>
          </div>
        </div>

        {/* Fleet Agents List */}
        <div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>
            AUTONOMOUS AGENT FLEET ({agents.length} ACTIVE UNITS)
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {agents.map((agent) => {
              const isSelected = selectedAgent?.id === agent.id;
              return (
                <div
                  key={agent.id}
                  onClick={() => setSelectedAgent(agent)}
                  style={{
                    background: isSelected ? 'rgba(0, 242, 254, 0.12)' : 'rgba(14, 21, 37, 0.6)',
                    border: isSelected ? '1px solid #00f2fe' : '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '8px',
                    padding: '10px 12px',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: agent.status.includes('DISPATCHED') ? '#ff2a5f' : '#00ff9d'
                      }}></span>
                      <span style={{ fontWeight: 'bold', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: '#ffffff' }}>
                        {agent.id} • {agent.name}
                      </span>
                    </div>
                    <span className="badge badge-cyan">
                      <Battery size={10} /> {agent.battery}%
                    </span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', marginTop: '6px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    <span>ACTION: <strong style={{ color: 'var(--accent-cyan)' }}>{agent.policyAction}</strong></span>
                    <span>REWARD: <strong style={{ color: 'var(--accent-green)' }}>+{agent.currentReward}</strong></span>
                  </div>

                  {isSelected && (
                    <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px stroke rgba(255,255,255,0.08)', display: 'flex', gap: '6px' }}>
                      <button
                        className="btn-hud btn-hud-success"
                        style={{ fontSize: '0.65rem', padding: '4px 8px' }}
                        onClick={(e) => { e.stopPropagation(); onDispatchAgent(agent.id, 'SEC-01'); }}
                      >
                        DISPATCH SEC-01
                      </button>
                      <button
                        className="btn-hud"
                        style={{ fontSize: '0.65rem', padding: '4px 8px' }}
                        onClick={(e) => { e.stopPropagation(); onDispatchAgent(agent.id, 'SEC-03'); }}
                      >
                        REASSIGN PORT
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
