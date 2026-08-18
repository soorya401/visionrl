import React from 'react';
import { Shield, FileText, CheckCircle, AlertTriangle, Download, X, Lock, Cpu, Camera } from 'lucide-react';

export default function AIIncidentDossierModal({ incident, onClose }) {
  if (!incident) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(5, 8, 16, 0.85)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: '20px'
    }}>
      <div className="glass-panel glass-panel-glow" style={{ width: '100%', maxWidth: '750px', maxHeight: '90vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        
        {/* Header */}
        <div className="panel-header" style={{ padding: '16px 20px' }}>
          <div className="panel-title" style={{ fontSize: '1rem' }}>
            <FileText size={18} /> GENERATIVE AI INCIDENT EVIDENCE DOSSIER • {incident.id}
          </div>
          <button className="btn-hud" onClick={onClose} style={{ padding: '4px 8px' }}>
            <X size={16} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Top Metadata Banner */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.4)', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-card)' }}>
            <div>
              <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
                {incident.title}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                SECTOR: {incident.sector} • TIMESTAMP: {incident.timestamp} • CONFIDENCE: {incident.confidence}
              </div>
            </div>
            <span className={`badge ${incident.severity === 'CRITICAL' ? 'badge-red' : 'badge-amber'}`} style={{ fontSize: '0.8rem', padding: '6px 12px' }}>
              {incident.severity} SEVERITY
            </span>
          </div>

          {/* Keyframe Evidence Image Stream */}
          <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border-card)', position: 'relative', height: '220px', background: '#000' }}>
            <img
              src="/visionrl_cctv_accident.jpg"
              alt="Evidence Keyframe"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{ position: 'absolute', bottom: '10px', left: '10px', background: 'rgba(7,10,18,0.85)', padding: '6px 12px', borderRadius: '4px', fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>
              ✦ AI KEYFRAME EXTRACTION #4092 • HASH: 0x8F92...A41C
            </div>
          </div>

          {/* Computer Vision & MARL Telemetry Details */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-card)' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)', fontWeight: 'bold', fontFamily: 'var(--font-mono)', marginBottom: '6px' }}>
                COMPUTER VISION TELEMETRY
              </div>
              <ul style={{ fontSize: '0.72rem', color: 'var(--text-muted)', listStyle: 'none', lineHeight: '1.6' }}>
                <li>• Anomaly Classification: <strong>{incident.title}</strong></li>
                <li>• Detection Model: YOLOv10-ViT Urban Transformer</li>
                <li>• Object Velocity at Impact: 54.2 km/h</li>
                <li>• Optical Flow Vector Delta: +14.8 rad/s</li>
              </ul>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-card)' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--accent-green)', fontWeight: 'bold', fontFamily: 'var(--font-mono)', marginBottom: '6px' }}>
                MARL AGENT & DISPATCH TIMELINE
              </div>
              <ul style={{ fontSize: '0.72rem', color: 'var(--text-muted)', listStyle: 'none', lineHeight: '1.6' }}>
                <li>• 14:38:12 - Incident Detected by CAM-101</li>
                <li>• 14:38:14 - AeroScout Alpha Dispatched (ETA 45s)</li>
                <li>• 14:38:16 - Emergency EMS & Fire Unit Alerted</li>
                <li>• 14:38:18 - Traffic Signal Evac Sequence Engaged</li>
              </ul>
            </div>
          </div>

          {/* Legal & Privacy Compliance Section */}
          <div style={{ background: 'rgba(0, 255, 157, 0.08)', border: '1px solid rgba(0, 255, 157, 0.3)', padding: '12px 16px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--accent-green)', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Shield size={14} /> PRIVACY & LEGAL COMPLIANCE VERIFIED
              </div>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-main)', marginTop: '2px' }}>
                Facial blur anonymization applied. Cryptographic hash signature generated for court evidence chain of custody.
              </div>
            </div>
            <span className="badge badge-green">GDPR COMPLIANT</span>
          </div>

        </div>

        {/* Footer */}
        <div className="panel-header" style={{ padding: '12px 20px', justifyContent: 'flex-end', gap: '10px' }}>
          <button className="btn-hud" onClick={onClose}>
            CLOSE
          </button>
          <button className="btn-hud btn-hud-success" onClick={() => alert('Downloading official AI Evidence Dossier PDF...')}>
            <Download size={14} /> EXPORT EVIDENCE DOSSIER PDF
          </button>
        </div>

      </div>
    </div>
  );
}
