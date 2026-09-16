import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, Send, User, Sparkles, AlertTriangle, ShieldAlert, 
  Flame, HeartPulse, Shield, Car, Radio, X, Minimize2, 
  Maximize2, Volume2, VolumeX, CheckCircle, Clock, Siren, 
  ChevronDown, ExternalLink, HelpCircle
} from 'lucide-react';

export default function EmergencyChatbotWidget({ 
  isOpen, 
  setIsOpen, 
  onDispatchUnit, 
  onTriggerAlert, 
  onNavigateTab 
}) {
  const [minimized, setMinimized] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeSop, setActiveSop] = useState(null);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      time: 'LIVE',
      title: '🚨 VisionRL 911 Emergency Command AI',
      text: 'Emergency Copilot online. Directly connected to City Emergency Dispatch Grid (Police, Fire, EMS, Drone Swarm). Tap a Quick Triage code below or ask for immediate response coordination.'
    }
  ]);

  const quickTriages = [
    { 
      code: 'RED', 
      label: 'Fire / Smoke', 
      icon: Flame, 
      color: 'text-rose-400 bg-rose-500/10 border-rose-500/30 hover:bg-rose-500/25', 
      sop: 'SOP-201 (Thermal Anomaly & Fire Suppression)',
      dispatchMsg: 'EMERGENCY DISPATCH: Fire Engine #01 & SkyGuard Alpha Drone dispatched to Sector 3 Gate B. Water pressure routing prioritized.'
    },
    { 
      code: 'BLUE', 
      label: 'Medical / Trauma', 
      icon: HeartPulse, 
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30 hover:bg-cyan-500/25', 
      sop: 'SOP-104 (Mass Casualty & Rapid Ambulance Corridor)',
      dispatchMsg: 'EMERGENCY DISPATCH: Ambulance Unit Med-02 dispatched. Green wave traffic signals active on Corridor 4. ETA: 2m 10s.'
    },
    { 
      code: 'POLICE', 
      label: 'Hostile / Violence', 
      icon: ShieldAlert, 
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/30 hover:bg-amber-500/25', 
      sop: 'SOP-303 (Active Threat Neutralization & PTZ Tracking)',
      dispatchMsg: 'EMERGENCY DISPATCH: Tactical Patrol Unit #101 rerouted to Sector 1 Central Plaza. AI PTZ lock-on engaged.'
    },
    { 
      code: 'CRASH', 
      label: 'Vehicle Collision', 
      icon: Car, 
      color: 'text-purple-400 bg-purple-500/10 border-purple-500/30 hover:bg-purple-500/25', 
      sop: 'SOP-405 (Highway Collision & Traffic Divert)',
      dispatchMsg: 'EMERGENCY DISPATCH: Traffic Police & Tow Unit assigned. Dynamic lane closure warnings pushed to smart signboards.'
    }
  ];

  // Play audio cue using synthetic web audio oscillator
  const playAlertSound = () => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    } catch (e) {
      // Audio context might be restricted before interaction
    }
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, activeSop]);

  const handleTriageClick = (triage) => {
    playAlertSound();
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      text: `EMERGENCY ALERT TRIGGERED: ${triage.label} [CODE ${triage.code}]`
    };

    const aiMsg = {
      id: Date.now() + 1,
      sender: 'ai',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      title: `⚡ AUTO-RESPONSE ENGAGED: ${triage.sop}`,
      text: triage.dispatchMsg,
      action: 'DISPATCH_TRIGGERED',
      sopDetails: triage.sop
    };

    setMessages(prev => [...prev, userMsg, aiMsg]);
    setActiveSop(triage.sop);
    if (onDispatchUnit) onDispatchUnit();
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    setInput('');
    playAlertSound();

    const newMsg = {
      id: Date.now(),
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      text: userText
    };

    setMessages(prev => [...prev, newMsg]);

    setTimeout(() => {
      const q = userText.toLowerCase();
      let responseTitle = "🤖 VisionRL Tactical Response";
      let replyText = "Analyzing situational data across CCTV, MARL telemetry, and emergency dispatch queues...";
      let action = null;

      if (q.includes('fire') || q.includes('smoke') || q.includes('burn')) {
        responseTitle = "🔥 FIRE / HAZMAT PROTOCOL";
        replyText = "Thermal sensors flagged elevated reading (140°C) at Sector 3 Gate B. Fire Engine #01 dispatched. Emergency green wave active on 3rd Ave.";
        action = 'DISPATCH';
        if (onDispatchUnit) onDispatchUnit();
      } else if (q.includes('police') || q.includes('fight') || q.includes('gun') || q.includes('violence') || q.includes('threat') || q.includes('robbery')) {
        responseTitle = "🚨 CODE 10: TACTICAL POLICE DISPATCH";
        replyText = "Critical security anomaly flagged. Police Unit #101 dispatched to Sector 1 Central Plaza. PTZ Camera #1 locked into high-res continuous 4K tracking.";
        action = 'DISPATCH';
        if (onDispatchUnit) onDispatchUnit();
        if (onTriggerAlert) onTriggerAlert();
      } else if (q.includes('ambulance') || q.includes('medical') || q.includes('heart') || q.includes('casualty') || q.includes('injury')) {
        responseTitle = "🚑 EMERGENCY MEDICAL SERVICES";
        replyText = "Ambulance Unit Med-02 en route to Sector 2. Autonomous traffic preemption system initiated to clear intersections.";
        action = 'DISPATCH';
        if (onDispatchUnit) onDispatchUnit();
      } else if (q.includes('traffic') || q.includes('signal') || q.includes('green wave')) {
        responseTitle = "🚦 TRAFFIC CORRIDOR OPTIMIZATION";
        replyText = "Emergency corridor locked. Signals synced for rapid emergency vehicle pass-through. Delays on transverse streets limited to 45s.";
      } else if (q.includes('drone') || q.includes('aerial')) {
        responseTitle = "🛸 AIRBORNE DRONE FLEET";
        replyText = "Drone SkyGuard Alpha has redirected to provide overhead thermal and optical reconnaissance. Battery: 88%. Altitude: 120m.";
      } else if (q.includes('how') || q.includes('feature') || q.includes('explain') || q.includes('what is')) {
        responseTitle = "💡 SYSTEM CAPABILITY EXPLAINER";
        replyText = "VisionRL combines YOLOv8 object detection, Multi-Agent Reinforcement Learning (MAPPO), Spatial GNN risk prediction, and automated dispatch. Check our full 'Feature Guide' tab for in-depth architecture!";
      } else if (q.includes('status') || q.includes('report') || q.includes('summary')) {
        responseTitle = "📊 URBAN SITUATIONAL SUMMARY";
        replyText = "All 5 Camera nodes active. 4 Drones patrolling. MARL coverage index: 98.4%. 1 active alert under mitigation. No system failures detected.";
      } else {
        responseTitle = "🛡️ AI OPERATOR CONFIRMATION";
        replyText = `Understood. Operator instruction "${userText}" has been logged and correlated against MARL behavioral policies. Emergency dispatch stands ready.`;
      }

      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          title: responseTitle,
          text: replyText,
          action
        }
      ]);
      playAlertSound();
    }, 450);
  };

  if (!isOpen) {
    return (
      <aside 
        aria-label="Emergency AI Assistant Dock"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 animate-fade-in"
      >
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-rose-500/40 backdrop-blur-md text-xs font-mono text-rose-300 shadow-xl shadow-rose-950/40">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
          <span>EMERGENCY AI COPILOT</span>
        </div>

        <button
          id="btn-open-emergency-chatbot"
          onClick={() => setIsOpen(true)}
          className="relative group p-3.5 rounded-2xl bg-gradient-to-br from-rose-600 to-red-700 hover:from-rose-500 hover:to-red-600 text-white shadow-2xl shadow-rose-600/50 border border-rose-400/50 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center cursor-pointer"
          title="Open Emergency Chatbot & Triage"
        >
          <div className="absolute -inset-1.5 rounded-2xl bg-rose-500/30 blur-md group-hover:bg-rose-500/50 transition-all animate-pulse"></div>
          <Siren className="w-6 h-6 relative z-10 animate-bounce" />
          <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[9px] font-bold font-mono">
            911 AI
          </span>
        </button>
      </aside>
    );
  }

  return (
    <aside 
      aria-label="Emergency AI Command Chatbot"
      className={`fixed right-6 bottom-6 z-50 transition-all duration-300 ${
        minimized ? 'w-80 h-14' : 'w-96 md:w-[440px] h-[600px]'
      } rounded-2xl bg-slate-950/95 border border-rose-500/50 shadow-2xl shadow-rose-950/60 backdrop-blur-xl flex flex-col overflow-hidden font-sans`}
    >
      {/* Top Header Bar */}
      <div className="px-4 py-3 bg-gradient-to-r from-rose-950/80 via-slate-900 to-slate-950 border-b border-rose-500/30 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-rose-500/20 border border-rose-500/50 flex items-center justify-center text-rose-400">
            <Siren className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-hud text-xs text-white font-bold tracking-wide">EMERGENCY AI CHATBOT</h3>
              <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 text-[9px] font-mono font-bold">
                911 MESH
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono">Autonomous Urban Incident Triage & Dispatch</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
            title={soundEnabled ? 'Mute Audio Alerts' : 'Unmute Audio Alerts'}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-cyan-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-500" />}
          </button>
          <button
            onClick={() => setMinimized(!minimized)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
            title={minimized ? 'Expand' : 'Minimize'}
          >
            {minimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
            title="Close Emergency Chatbot"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!minimized && (
        <>
          {/* Rapid Triage Action Grid */}
          <div className="p-3 bg-slate-900/60 border-b border-slate-800/80 shrink-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-hud text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-3 h-3" /> One-Touch Emergency Triage
              </span>
              <span className="text-[9px] font-mono text-slate-400">Instant Automated SOP</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {quickTriages.map((triage) => {
                const Icon = triage.icon;
                return (
                  <button
                    key={triage.code}
                    onClick={() => handleTriageClick(triage)}
                    className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all ${triage.color} active:scale-95`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <div className="overflow-hidden">
                      <div className="text-[11px] font-bold font-hud truncate">{triage.label}</div>
                      <div className="text-[9px] font-mono opacity-80">CODE {triage.code}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Standard Operating Procedure (SOP) Alert Banner if active */}
          {activeSop && (
            <div className="px-3 py-1.5 bg-rose-500/10 border-b border-rose-500/30 flex items-center justify-between text-[10px] font-mono text-rose-300 shrink-0">
              <div className="flex items-center gap-1.5 truncate">
                <Clock className="w-3 h-3 text-rose-400 shrink-0" />
                <span className="truncate">Active Protocol: <strong>{activeSop}</strong></span>
              </div>
              <button 
                onClick={() => setActiveSop(null)}
                className="text-slate-400 hover:text-white ml-2 text-[10px] underline"
              >
                Clear
              </button>
            </div>
          )}

          {/* Conversation History */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'ai' && (
                  <div className="w-7 h-7 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] p-3 rounded-2xl text-xs space-y-1 ${
                    m.sender === 'user'
                      ? 'bg-gradient-to-r from-rose-600/30 to-red-600/30 border border-rose-500/40 text-rose-100 rounded-br-xs'
                      : 'bg-slate-900/90 border border-slate-800 text-slate-200 rounded-bl-xs shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[9px] font-mono text-slate-400 border-b border-white/5 pb-1 mb-1">
                    <span className="font-bold text-rose-400">{m.title || (m.sender === 'user' ? 'OPERATOR' : 'AI COPILOT')}</span>
                    <span>{m.time}</span>
                  </div>
                  <p className="font-sans leading-relaxed text-slate-200">{m.text}</p>
                  
                  {m.action && (
                    <div className="pt-1.5 flex items-center gap-1 text-[10px] text-emerald-400 font-mono font-bold">
                      <CheckCircle className="w-3 h-3" />
                      <span>DISPATCH SIGNAL BROADCASTED</span>
                    </div>
                  )}
                </div>

                {m.sender === 'user' && (
                  <div className="w-7 h-7 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-300 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Help & Question Suggestions */}
          <div className="px-3 py-1.5 bg-slate-950/80 border-t border-slate-800/80 flex items-center gap-1.5 overflow-x-auto text-[10px] font-mono text-slate-400 shrink-0">
            <span className="text-slate-400 shrink-0 font-bold">Quick Ask:</span>
            <button
              onClick={() => setInput('Dispatch nearest ambulance to Sector 2')}
              className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 hover:text-cyan-300 hover:border-cyan-500/40 shrink-0"
            >
              🚑 Dispatch Ambulance
            </button>
            <button
              onClick={() => setInput('Clear traffic signals on 5th Avenue for green wave')}
              className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 hover:text-emerald-300 hover:border-emerald-500/40 shrink-0"
            >
              🚦 Green Wave
            </button>
            <button
              onClick={() => setInput('Explain how VisionRL multi-agent RL works')}
              className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 hover:text-amber-300 hover:border-amber-500/40 shrink-0"
            >
              💡 Explain MARL
            </button>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="p-3 bg-slate-950 border-t border-slate-800/80 flex gap-2 shrink-0">
            <input
              id="emergency-chatbot-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Report emergency or ask AI (e.g., 'Fire in Sector 3')..."
              className="flex-1 bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 font-sans focus:outline-none focus:border-rose-500 transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-hud text-xs flex items-center justify-center transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-rose-600/20"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Footer Guide Link */}
          <div className="px-3 py-1.5 bg-slate-950/90 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              911 Telemetry Synced
            </span>
            <button
              onClick={() => {
                setIsOpen(false);
                if (onNavigateTab) onNavigateTab('features_guide');
              }}
              className="text-cyan-400 hover:underline flex items-center gap-1"
            >
              System Feature Explainer <ExternalLink className="w-2.5 h-2.5" />
            </button>
          </div>
        </>
      )}
    </aside>
  );
}
