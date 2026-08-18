import React, { useState } from 'react';
import { Bot, Send, Sparkles, Zap, Shield, ArrowRight, CornerDownLeft, RefreshCw } from 'lucide-react';

export default function AICopilot({
  onDispatchAgent,
  onSelectCamera,
  onTriggerScenario,
  cameras,
  agents
}) {
  const [messages, setMessages] = useState([
    {
      sender: 'copilot',
      text: 'Greetings Commander. VisionRL Sentinel AI Copilot is online. I am continuously monitoring live surveillance feeds, spatial risk vectors, and MARL agent policies.',
      timestamp: '14:38:16',
      actions: [
        { label: 'Dispatch Drone 01 to Sector 1 Collision', type: 'DISPATCH_DRONE_1' },
        { label: 'Show Camera CAM-301 Thermal Stream', type: 'SHOW_THERMAL_CAM' }
      ]
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const presets = [
    'What is the highest risk sector?',
    'Dispatch Drone 02 to Metro Transit',
    'Simulate CCTV failover in Sector 2',
    'Summarize current active alerts'
  ];

  const handleSend = (textToSend) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    // Add user message
    const userMsg = {
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString()
    };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputQuery('');
    setIsThinking(true);

    // AI Thinking Response Simulation
    setTimeout(() => {
      let responseText = '';
      let actions = [];

      const qLower = query.toLowerCase();

      if (qLower.includes('sector') || qLower.includes('risk')) {
        responseText = 'Analysis Complete: Sector SEC-04 (Metro Transit Terminal) currently exhibits the highest risk score (91%), driven by rush-hour pedestrian bottlenecks. MARL policy recommends maintaining AeroScout Beta coverage.';
        actions = [{ label: 'Focus Metro Terminal (SEC-04)', type: 'FOCUS_SEC_04' }];
      } else if (qLower.includes('drone') || qLower.includes('dispatch')) {
        responseText = 'Executed PPO Action: Re-routing AeroScout Alpha (DRONE-01) to high-priority incident coordinates in Sector 1. Target ETA 45 seconds.';
        onDispatchAgent('DRONE-01', 'SEC-01');
        actions = [{ label: 'View DRONE-01 Telemetry', type: 'VIEW_DRONE_1' }];
      } else if (qLower.includes('failover') || qLower.includes('simulate')) {
        responseText = 'Simulating CCTV CAM-201 hardware offline failover. MARL multi-agent swarm is automatically adjusting FOV angles to close the coverage gap.';
        onTriggerScenario({ id: 'SCENARIO_BLINDSPOT', name: 'Blindspot Failover', targetSector: 'SEC-02' });
      } else if (qLower.includes('alert') || qLower.includes('summary')) {
        responseText = 'Current Incident Summary: 1 CRITICAL (Multi-vehicle collision Downtown), 1 HIGH (Thermal smoke Industrial Port), 1 MEDIUM (Crowd surge Metro Transit). Emergency units dispatched.';
      } else {
        responseText = `Copilot Processed query "${query}". All system sensors operating at 99.4% precision. MARL reinforcement learning reward steady at 94.2.`;
        actions = [{ label: 'Run Full Diagnostic', type: 'RUN_DIAG' }];
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'copilot',
          text: responseText,
          timestamp: new Date().toLocaleTimeString(),
          actions
        }
      ]);
      setIsThinking(false);
    }, 600);
  };

  const handleActionClick = (action) => {
    if (action.type === 'DISPATCH_DRONE_1') {
      onDispatchAgent('DRONE-01', 'SEC-01');
    } else if (action.type === 'SHOW_THERMAL_CAM') {
      const cam = cameras.find((c) => c.id === 'CAM-301');
      if (cam) onSelectCamera(cam);
    } else if (action.type === 'FOCUS_SEC_04') {
      const cam = cameras.find((c) => c.id === 'CAM-401');
      if (cam) onSelectCamera(cam);
    }
  };

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div className="panel-header">
        <div className="panel-title">
          <Bot size={16} /> VISIONRL SENTINEL AI COPILOT
        </div>
        <span className="badge badge-cyan">
          <Sparkles size={10} /> LLM COPILOT ACTIVE
        </span>
      </div>

      {/* Messages Stream */}
      <div style={{ flex: 1, padding: '14px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', background: 'rgba(0,0,0,0.2)' }}>
        {messages.map((msg, idx) => {
          const isCopilot = msg.sender === 'copilot';
          return (
            <div
              key={idx}
              style={{
                alignSelf: isCopilot ? 'flex-start' : 'flex-end',
                maxWidth: '85%',
                background: isCopilot ? 'rgba(14, 21, 37, 0.85)' : 'rgba(0, 242, 254, 0.15)',
                border: isCopilot ? '1px solid var(--border-card)' : '1px solid rgba(0, 242, 254, 0.4)',
                borderRadius: isCopilot ? '4px 12px 12px 12px' : '12px 4px 12px 12px',
                padding: '10px 14px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <span style={{ fontSize: '0.68rem', fontWeight: 'bold', color: isCopilot ? 'var(--accent-cyan)' : '#ffffff', fontFamily: 'var(--font-mono)' }}>
                  {isCopilot ? '✦ SENTINEL COPILOT' : 'OPERATOR'}
                </span>
                <span style={{ fontSize: '0.62rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', marginLeft: '8px' }}>
                  {msg.timestamp}
                </span>
              </div>

              <p style={{ fontSize: '0.78rem', color: 'var(--text-main)', lineHeight: '1.4' }}>
                {msg.text}
              </p>

              {/* Action Buttons inside Copilot Response */}
              {msg.actions && msg.actions.length > 0 && (
                <div style={{ marginTop: '8px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {msg.actions.map((act, aIdx) => (
                    <button
                      key={aIdx}
                      className="btn-hud btn-hud-success"
                      style={{ fontSize: '0.65rem', padding: '3px 8px' }}
                      onClick={() => handleActionClick(act)}
                    >
                      <Zap size={10} /> {act.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {isThinking && (
          <div style={{ alignSelf: 'flex-start', background: 'rgba(14, 21, 37, 0.85)', padding: '8px 12px', borderRadius: '4px 12px 12px 12px', fontSize: '0.72rem', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <RefreshCw size={12} className="spin" /> SENTINEL COPILOT THINKING...
          </div>
        )}
      </div>

      {/* Preset Chips */}
      <div style={{ padding: '8px 12px', background: 'rgba(0,0,0,0.3)', borderTop: '1px solid var(--border-card)', display: 'flex', gap: '6px', overflowX: 'auto' }}>
        {presets.map((preset, pIdx) => (
          <button
            key={pIdx}
            className="btn-hud"
            style={{ fontSize: '0.62rem', padding: '3px 8px', whiteSpace: 'nowrap' }}
            onClick={() => handleSend(preset)}
          >
            {preset}
          </button>
        ))}
      </div>

      {/* Query Input */}
      <div style={{ padding: '10px 12px', borderTop: '1px solid var(--border-card)', display: 'flex', gap: '8px', background: 'rgba(7, 10, 18, 0.9)' }}>
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask Sentinel AI Copilot or issue voice command..."
          style={{
            flex: 1,
            background: 'rgba(0,0,0,0.5)',
            border: '1px solid rgba(0, 242, 254, 0.3)',
            borderRadius: '6px',
            padding: '8px 12px',
            color: '#ffffff',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.78rem',
            outline: 'none'
          }}
        />
        <button className="btn-hud btn-hud-active" onClick={() => handleSend()}>
          <Send size={14} />
        </button>
      </div>

    </div>
  );
}
