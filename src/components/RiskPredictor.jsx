import React, { useState } from 'react';
import { TrendingUp, AlertTriangle, ShieldAlert, BarChart2, Activity, Calendar, Compass } from 'lucide-react';

export default function RiskPredictor({ sectors, predictions }) {
  const [activeTab, setActiveTab] = useState('HOURLY_TRENDS');

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div className="panel-header">
        <div className="panel-title">
          <TrendingUp size={16} /> SPATIO-TEMPORAL RISK PREDICTOR
        </div>
        <div style={{ display: 'flex', gap: '4px' }}>
          <button
            className={`btn-hud ${activeTab === 'HOURLY_TRENDS' ? 'btn-hud-active' : ''}`}
            onClick={() => setActiveTab('HOURLY_TRENDS')}
          >
            24H FORECAST
          </button>
          <button
            className={`btn-hud ${activeTab === 'SECTOR_RANKINGS' ? 'btn-hud-active' : ''}`}
            onClick={() => setActiveTab('SECTOR_RANKINGS')}
          >
            HOTSPOTS
          </button>
        </div>
      </div>

      <div style={{ flex: 1, padding: '14px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        
        {activeTab === 'HOURLY_TRENDS' ? (
          <>
            {/* Forecast Chart Container */}
            <div style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border-card)', padding: '12px', borderRadius: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>
                  LSTM/GNN SPATIO-TEMPORAL INCIDENT PROBABILITY MATRIX
                </span>
                <span className="badge badge-amber">PEAK RISK: 17:00</span>
              </div>

              {/* Bar Chart Visualizer */}
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '110px', paddingTop: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                {predictions.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, gap: '6px' }}>
                    <div style={{ display: 'flex', gap: '3px', alignItems: 'flex-end', height: '80px' }}>
                      {/* Downtown Bar */}
                      <div
                        title={`Downtown: ${item.Downtown}%`}
                        style={{
                          width: '8px',
                          height: `${item.Downtown * 0.75}px`,
                          background: item.Downtown > 80 ? 'var(--accent-red)' : 'var(--accent-cyan)',
                          borderRadius: '2px 2px 0 0',
                          transition: 'height 0.3s ease'
                        }}
                      />
                      {/* Metro Transit Bar */}
                      <div
                        title={`Metro Transit: ${item['Metro Transit']}%`}
                        style={{
                          width: '8px',
                          height: `${item['Metro Transit'] * 0.75}px`,
                          background: item['Metro Transit'] > 80 ? '#ffb703' : 'var(--accent-green)',
                          borderRadius: '2px 2px 0 0',
                          transition: 'height 0.3s ease'
                        }}
                      />
                    </div>
                    <span style={{ fontSize: '0.62rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>

              {/* Chart Legend */}
              <div style={{ display: 'flex', gap: '14px', marginTop: '10px', fontSize: '0.68rem', fontFamily: 'var(--font-mono)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent-cyan)' }}>
                  <span style={{ width: '8px', height: '8px', background: 'var(--accent-cyan)' }}></span> Downtown
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent-amber)' }}>
                  <span style={{ width: '8px', height: '8px', background: 'var(--accent-amber)' }}></span> Metro Terminal
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent-red)' }}>
                  <span style={{ width: '8px', height: '8px', background: 'var(--accent-red)' }}></span> Critical Threshold (&gt;80%)
                </span>
              </div>
            </div>

            {/* Predictive Insights Box */}
            <div style={{ background: 'rgba(255, 42, 95, 0.08)', border: '1px solid rgba(255, 42, 95, 0.25)', padding: '12px', borderRadius: '8px' }}>
              <div style={{ fontSize: '0.72rem', color: '#ff2a5f', fontWeight: 'bold', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <AlertTriangle size={14} /> AI PREDICTIVE RISK ADVISORY
              </div>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-main)', marginTop: '4px', lineHeight: '1.4' }}>
                Neural models project a <strong>98% high-risk peak at 17:00</strong> in SEC-04 (Metro Transit) driven by rush-hour overcrowding and rain forecasts. Recommending auto-deploying AeroScout Beta to sector.
              </p>
            </div>
          </>
        ) : (
          /* Hotspot Sector Rankings */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {sectors.map((sec) => (
              <div
                key={sec.id}
                style={{
                  background: 'rgba(0,0,0,0.3)',
                  border: sec.riskScore > 75 ? '1px solid rgba(255, 42, 95, 0.4)' : '1px solid var(--border-card)',
                  padding: '10px 12px',
                  borderRadius: '8px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
                      {sec.id} • {sec.name}
                    </span>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                      CCTV: {sec.activeCameras} • DRONES: {sec.activeDrones} • INCIDENTS: {sec.incidentsCount}
                    </div>
                  </div>

                  <span className={`badge ${sec.riskScore > 75 ? 'badge-red' : sec.riskScore > 50 ? 'badge-amber' : 'badge-green'}`}>
                    RISK {sec.riskScore}%
                  </span>
                </div>

                {/* Progress bar */}
                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.08)', borderRadius: '2px', marginTop: '8px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${sec.riskScore}%`,
                    height: '100%',
                    background: sec.riskScore > 75 ? '#ff2a5f' : sec.riskScore > 50 ? '#ffb703' : '#00ff9d',
                    transition: 'width 0.5s ease'
                  }}></div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
}
