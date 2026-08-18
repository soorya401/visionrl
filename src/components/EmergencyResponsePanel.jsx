import React, { useState } from 'react';
import { ShieldAlert, Ambulance, Truck, Flame, Radio, CheckCircle, Clock, Send, AlertTriangle, FileText } from 'lucide-react';

export default function EmergencyResponsePanel({
  incidents,
  onResolveIncident,
  onTriggerResponse,
  onOpenDossier
}) {
  const [dispatchedIncidents, setDispatchedIncidents] = useState({});

  const handleDispatch = (incId) => {
    setDispatchedIncidents((prev) => ({
      ...prev,
      [incId]: { dispatched: true, eta: '03:45', status: 'UNITS_EN_ROUTE' }
    }));
    onTriggerResponse(incId);
  };

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div className="panel-header">
        <div className="panel-title">
          <ShieldAlert size={16} /> AUTOMATED EMERGENCY RESPONSE & DISPATCH
        </div>
        <span className="badge badge-red">
          <AlertTriangle size={10} /> {incidents.length} ACTIVE ALERTS
        </span>
      </div>

      <div style={{ flex: 1, padding: '14px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        
        {incidents.map((inc) => {
          const dispatchState = dispatchedIncidents[inc.id];
          const isCritical = inc.severity === 'CRITICAL';

          return (
            <div
              key={inc.id}
              style={{
                background: isCritical ? 'rgba(255, 42, 95, 0.08)' : 'rgba(14, 21, 37, 0.6)',
                border: isCritical ? '1px solid rgba(255, 42, 95, 0.4)' : '1px solid var(--border-card)',
                borderRadius: '8px',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}
            >
              {/* Top info */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span className={`badge ${isCritical ? 'badge-red' : 'badge-amber'}`}>
                      {inc.severity}
                    </span>
                    <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
                      {inc.id} • {inc.title}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                    SECTOR: {inc.sector} • TIME: {inc.timestamp} • CONFIDENCE: {inc.confidence}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    className="btn-hud"
                    style={{ fontSize: '0.68rem', padding: '4px 8px' }}
                    onClick={() => onOpenDossier(inc)}
                    title="Generate AI Evidence Dossier Report"
                  >
                    <FileText size={12} /> AI DOSSIER
                  </button>

                  {dispatchState?.dispatched ? (
                    <span className="badge badge-green">
                      <Clock size={10} /> ETA {dispatchState.eta}
                    </span>
                  ) : (
                    <button
                      className="btn-hud btn-hud-danger"
                      onClick={() => handleDispatch(inc.id)}
                      style={{ fontSize: '0.7rem' }}
                    >
                      <Send size={12} /> DISPATCH
                    </button>
                  )}
                </div>
              </div>

              {/* AI Recommended Response Plan */}
              <div style={{
                background: 'rgba(0,0,0,0.3)',
                padding: '8px 10px',
                borderRadius: '6px',
                borderLeft: '3px solid var(--accent-cyan)',
                fontSize: '0.72rem',
                color: 'var(--text-main)'
              }}>
                <strong style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>AI ADVISORY PROTOCOL: </strong>
                {inc.recommendedResponse}
              </div>

              {/* Actions Taken Audit Trail */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {inc.actionsTaken.map((action, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: '0.62rem',
                      fontFamily: 'var(--font-mono)',
                      background: 'rgba(0, 242, 254, 0.1)',
                      color: 'var(--accent-cyan)',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <CheckCircle size={8} /> {action}
                  </span>
                ))}
              </div>

              {/* Resolve button if dispatched */}
              {dispatchState?.dispatched && (
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '4px' }}>
                  <button
                    className="btn-hud btn-hud-success"
                    onClick={() => onResolveIncident(inc.id)}
                    style={{ fontSize: '0.65rem' }}
                  >
                    <CheckCircle size={12} /> MARK INCIDENT RESOLVED
                  </button>
                </div>
              )}
            </div>
          );
        })}

        {incidents.length === 0 && (
          <div style={{ textAlign: 'center', padding: '30px 10px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
            <CheckCircle size={24} style={{ color: 'var(--accent-green)', marginBottom: '8px' }} />
            <br />
            ALL URBAN SECTORS CLEAR. NO ACTIVE EMERGENCY DISPATCHES REQUIRED.
          </div>
        )}

      </div>

    </div>
  );
}
