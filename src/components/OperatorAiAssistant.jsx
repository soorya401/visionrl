import React, { useState } from 'react';
import { Bot, Send, User, Sparkles, AlertTriangle, ShieldCheck, Zap } from 'lucide-react';

export default function OperatorAiAssistant({ onDispatchUnit, onTriggerAlert }) {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Greetings, Commander. I am your VisionRL AI Command Assistant. I am monitoring 5 live camera sectors, 4 airborne drone nodes, and MARL agent policies. How can I assist urban operations?'
    }
  ]);

  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    const newMessages = [...messages, { sender: 'user', text: userText }];
    setMessages(newMessages);
    setInput('');

    // Generate intelligent AI command responses
    setTimeout(() => {
      let reply = "Processing request through VisionRL Multi-Agent Policy Engine...";
      const query = userText.toLowerCase();

      if (query.includes('status') || query.includes('summary')) {
        reply = "City Grid Status: 5 Cameras active. MARL Policy: MAPPO-v4. Current Anomaly Rate: 96.8%. Sector 1 & Sector 3 require elevated monitoring.";
      } else if (query.includes('dispatch') || query.includes('police') || query.includes('help')) {
        reply = "Executing autonomous dispatch protocol for Police Unit #101 to Sector 1 Central Plaza. Drone SkyGuard Alpha rerouted.";
        onDispatchUnit();
      } else if (query.includes('fire') || query.includes('smoke')) {
        reply = "Thermal IR sensors report 140°C heat signature near Sector 3 Gate B. Fire Engine #01 dispatched.";
      } else if (query.includes('threat') || query.includes('alert')) {
        reply = "Simulating critical threat scenario in Sector 1. Alert modal raised for operator confirmation.";
        onTriggerAlert();
      }

      setMessages(prev => [...prev, { sender: 'ai', text: reply }]);
    }, 600);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <div>
            <h2 className="text-sm font-hud text-white">VisionRL Assistant — Conversational Command AI</h2>
            <p className="text-[11px] text-slate-400 font-mono">LLM Assistant for Natural Language City Surveillance & Automated Dispatch</p>
          </div>
        </div>

        <span className="badge badge-cyan font-mono">ASSISTANT: READY</span>
      </div>

      {/* Chat Container */}
      <div className="glass-panel p-5 border border-slate-800 space-y-4 flex flex-col h-[500px]">
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`p-3 rounded-xl text-xs max-w-lg font-mono ${
                msg.sender === 'user'
                  ? 'bg-cyan-600/30 border border-cyan-500/40 text-cyan-100'
                  : 'bg-slate-900/90 border border-slate-800 text-slate-200'
              }`}>
                {msg.text}
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-400 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Suggested Quick Action Chips */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
          <button
            onClick={() => { setInput("Give me a city-wide surveillance status summary"); }}
            className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40"
          >
            📊 City Status Summary
          </button>
          <button
            onClick={() => { setInput("Dispatch nearest police unit to Central Plaza"); }}
            className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40"
          >
            🚓 Dispatch Police
          </button>
          <button
            onClick={() => { setInput("Check smoke fire risk in Sector 3"); }}
            className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40"
          >
            🔥 Fire Risk Query
          </button>
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask AI Operator (e.g., 'Dispatch police unit to Sector 1' or 'Status report')..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 font-mono focus:outline-none focus:border-cyan-500"
          />
          <button type="submit" className="btn-cyber px-4">
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
