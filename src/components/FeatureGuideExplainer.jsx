import React, { useState } from 'react';
import { 
  BookOpen, Sparkles, Cpu, Video, Map, Bot, Zap, Radio, 
  Sliders, TrendingUp, Siren, ShieldCheck, FileSearch, 
  ArrowRight, Search, CheckCircle, HelpCircle, Layers, 
  Play, Activity, Eye, ShieldAlert, ChevronRight, Terminal
} from 'lucide-react';

export default function FeatureGuideExplainer({ onNavigateTab }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeAccordion, setActiveAccordion] = useState(0);

  const categories = [
    { id: 'all', label: 'All Modules' },
    { id: 'cv_vision', label: 'Computer Vision & Sensors' },
    { id: 'rl_marl', label: 'Multi-Agent RL (MARL)' },
    { id: 'emergency', label: 'Emergency & Dispatch' },
    { id: 'analytics', label: 'Predictive & Explainability' }
  ];

  const features = [
    {
      id: 'command_center',
      tabId: 'command_center',
      category: 'cv_vision',
      title: 'Live Command Center Matrix',
      subtitle: 'Real-Time Edge Detection & Video Feed Overlays',
      icon: Video,
      color: 'cyan',
      aiModel: 'YOLOv8x + RT-DETR + SAM (Segment Anything)',
      metrics: '45+ FPS at 4K • 98.4% Confidence',
      summary: 'Aggregates live camera feeds across urban sectors. Overlays neural bounding boxes, license plate recognition (ANPR), dynamic PTZ pan-tilt-zoom manual overrides, and human action recognition (SlowFast-3D).',
      keyBenefits: [
        'Automatic detection of unattended luggage, falls, and fighting',
        'Sub-50ms inference latency running on edge tensor cores',
        'Real-time optical zoom targeting verified anomalies'
      ]
    },
    {
      id: 'digital_twin',
      tabId: 'digital_twin',
      category: 'cv_vision',
      title: 'Smart City Digital Twin (Canvas 2D/3D)',
      subtitle: 'HTML5 60 FPS Real-Time Spatial Telemetry',
      icon: Map,
      color: 'blue',
      aiModel: 'Spatial Geometry Engine + Vector FOV Cones',
      metrics: '60 FPS Canvas • 100% Vector Accuracy',
      summary: 'Interactive spatial simulation of the city grid. Renders rotating camera field-of-view (FOV) cones, airborne drone vectors, ground patrol robots, dynamic vehicle traffic flows, and risk heatmaps.',
      keyBenefits: [
        'Visualizes real-time surveillance blind spots across all sectors',
        'Directly links physical camera locations to digital GIS coordinates',
        'Live tracking of emergency units with estimated route vectors'
      ]
    },
    {
      id: 'marl_sim',
      tabId: 'marl_sim',
      category: 'rl_marl',
      title: 'MARL Reinforcement Learning Simulator',
      subtitle: 'Multi-Agent Cooperative Policy Optimization',
      icon: Bot,
      color: 'indigo',
      aiModel: 'MAPPO (Multi-Agent PPO) & QMIX Cooperative RL',
      metrics: '92.4% Area Coverage • 2.4 min Avg Response',
      summary: 'Cooperative Multi-Agent Reinforcement Learning where cameras, drones, and robots act as autonomous agents collaborating to maximize urban coverage, minimize camera motor wear, and reduce response time.',
      keyBenefits: [
        'Centralized Training with Decentralized Execution (CTDE)',
        'Joint reward function balances blind-spot elimination and energy savings',
        'Self-adapting swarm behavior during peak urban hours'
      ]
    },
    {
      id: 'emergency_chatbot',
      tabId: 'operator_ai',
      category: 'emergency',
      title: '24/7 AI Emergency Chatbot & Dispatch Copilot',
      subtitle: 'Real-Time Crisis Triage & Voice/Text Dispatch',
      icon: Siren,
      color: 'rose',
      aiModel: 'Fine-Tuned Urban Safety LLM + Dispatch API Hook',
      metrics: '< 1s Triage Latency • 1-Touch Rapid SOPs',
      summary: 'Available globally across the platform. Operators or citizens can report incidents via natural language or one-touch triage codes (Code Red Fire, Code Blue Medical, Code 10 Police). Automatically executes SOPs and triggers dispatch.',
      keyBenefits: [
        'One-touch triage for Fire, Medical Trauma, Hostility, and Crashes',
        'Autonomous routing of closest police, fire, ambulance, and drone units',
        'Audio alert synthesis and automated Standard Operating Procedure generation'
      ]
    },
    {
      id: 'ai_studio',
      tabId: 'ai_studio',
      category: 'rl_marl',
      title: 'AI Neural Model Studio',
      subtitle: 'Hyperparameter Tuning & Live Weights Convergence',
      icon: Cpu,
      color: 'purple',
      aiModel: 'YOLOv8s, RT-DETR, SAM-ViT, Spatial-GNN',
      metrics: '96.8% mAP@0.5 • Live Loss Convergence',
      summary: 'Allows system engineers and data scientists to adjust model learning rates, batch sizes, IoU confidence thresholds, and trigger synthetic fine-tuning runs with live loss and mAP curves.',
      keyBenefits: [
        'Compare performance metrics across edge vision models in real-time',
        'On-the-fly threshold tuning to eliminate false positives in foggy weather',
        'Export and hot-reload weights directly into production edge cameras'
      ]
    },
    {
      id: 'ai_generator',
      tabId: 'ai_generator',
      category: 'cv_vision',
      title: 'Synthetic AI Threat Generator',
      subtitle: 'Edge Resilience & Adversarial Scenario Benchmarking',
      icon: Zap,
      color: 'amber',
      aiModel: 'Generative Adversarial Anomaly Injector',
      metrics: '12 Scenario Templates • Instant Stress Testing',
      summary: 'Allows operators to stress-test platform readiness by synthesizing high-stakes scenarios: multi-vehicle collisions, unattended luggage, crowd violence, and smoke plumes to benchmark AI latency.',
      keyBenefits: [
        'Verify operator reaction time and automated dispatch response',
        'Benchmark model sensitivity against edge-case lighting and weather',
        'Validate failover protocols without requiring physical rehearsals'
      ]
    },
    {
      id: 'drone_swarm',
      tabId: 'drone_swarm',
      category: 'emergency',
      title: 'Drone Swarm Telemetry Hub',
      subtitle: 'Airborne Optical & Thermal Fleet Coordination',
      icon: Radio,
      color: 'emerald',
      aiModel: 'Autonomous Pathfinding + Thermal IR Optical Tracking',
      metrics: '4 Airborne Units • 88% Mean Battery Fleet',
      summary: 'Monitors the city aerial drone fleet (SkyGuard Alpha, Sentinel Beta, Falcon Gamma, Phoenix Delta). Features dual-spectrum optical RGB and FLIR Thermal infrared heat sensing.',
      keyBenefits: [
        'Instant aerial rerouting to incidents with sub-90s arrival',
        'Thermal vision penetrates smoke, fog, and total darkness',
        'Automated return-to-home (RTH) protocol on battery critical threshold'
      ]
    },
    {
      id: 'traffic_signals',
      tabId: 'traffic_signals',
      category: 'emergency',
      title: 'Traffic Signal Optimizer & Green Waves',
      subtitle: 'Emergency Vehicle Preemption & Flow Synchronization',
      icon: Sliders,
      color: 'cyan',
      aiModel: 'Reinforcement Learning Traffic Queue Optimizer',
      metrics: '-42% Congestion • Instant Corridor Lock',
      summary: 'Dynamically coordinates smart traffic intersections. Automatically creates priority "Green Wave" corridors for approaching police cars, fire engines, and ambulances, cutting travel time by up to 50%.',
      keyBenefits: [
        'Prioritizes emergency responders through synchronized light cycles',
        'Minimizes overall gridlock during city evacuation scenarios',
        'Integrates with city transit feeds to balance bus and pedestrian flow'
      ]
    },
    {
      id: 'predictive',
      tabId: 'predictive',
      category: 'analytics',
      title: 'Predictive Intelligence Engine',
      subtitle: 'Spatial-Temporal Graph Neural Network (GNN)',
      icon: TrendingUp,
      color: 'indigo',
      aiModel: 'Spatial-Temporal GNN + Temporal Transformer',
      metrics: '24h Forward Horizon • 91.2% Predictive Accuracy',
      summary: 'Forecasts crime hotspots, crowd congestion spikes, and traffic accidents up to 24 hours in advance by analyzing historical incidents, weather, and real-time movement graphs.',
      keyBenefits: [
        'Proactive patrol dispatch before incidents escalate into emergencies',
        'Crime risk probability heatmapping for every city block',
        'Dynamic risk factor correlation (lighting, footfall, historical anomalies)'
      ]
    },
    {
      id: 'dispatch',
      tabId: 'dispatch',
      category: 'emergency',
      title: 'Autonomous Smart Resource Dispatch',
      subtitle: 'Nearest-Unit Shortest Path Allocation',
      icon: Siren,
      color: 'rose',
      aiModel: 'Dijkstra / A* Dynamic Road Network Pathfinding',
      metrics: '1.2m Avg Dispatched ETA • 4 Active Squads',
      summary: 'Automates nearest-unit allocation for Police, Fire, Ambulance, and Drone responders based on real-time GPS locations, road traffic delays, and incident severity indices.',
      keyBenefits: [
        'Eliminates manual dispatcher routing delays during mass incidents',
        'Multi-agency coordination (combines Police + EMS in one single ticket)',
        'Real-time ETA recalculation based on live road obstacles'
      ]
    },
    {
      id: 'explainable_ai',
      tabId: 'explainable_ai',
      category: 'analytics',
      title: 'Explainable AI (XAI) & Decision Transparency',
      subtitle: 'SHAP Feature Attribution & Algorithmic Guardrails',
      icon: ShieldCheck,
      color: 'emerald',
      aiModel: 'SHAP (SHapley Additive exPlanations) + Guardrail Checkers',
      metrics: '100% Audit Trail • Transparent Feature Weights',
      summary: 'Provides human operators with mathematical proof and feature importance rankings behind every alert, ensuring trust, eliminating racial/demographic bias, and complying with ethical AI standards.',
      keyBenefits: [
        'Visualizes exact weights: Rapid Motion, Thermal Spike, Object Proximity',
        'Hard safety guardrails prevent automated actions without human approval',
        'Complete forensic audit log for legal and municipal compliance'
      ]
    },
    {
      id: 'incidents',
      tabId: 'incidents',
      category: 'analytics',
      title: 'Incident Intelligence & Multi-Modal Forensics',
      subtitle: 'Automated Post-Incident Dossiers & Root Cause Analysis',
      icon: FileSearch,
      color: 'purple',
      aiModel: 'Multi-Modal Evidence Synthesis Engine',
      metrics: 'Instant PDF Dossiers • Video Timestamp Bookmarks',
      summary: 'Compiles full digital dossiers for resolved incidents, combining synchronized multi-camera snapshots, thermal telemetry, operator audio logs, and automated incident severity indices.',
      keyBenefits: [
        'Generates courtroom-ready forensic summaries in seconds',
        'Root-cause analysis to prevent recurring urban vulnerabilities',
        'Historical trend visualization across calendar quarters'
      ]
    }
  ];

  const faqs = [
    {
      q: 'How does Multi-Agent Reinforcement Learning (MARL) optimize camera coverage?',
      a: 'VisionRL models each PTZ camera, drone, and ground robot as an independent RL agent using MAPPO (Multi-Agent Proximal Policy Optimization). Agents receive rewards for overlapping surveillance coverage on high-risk sectors while receiving negative penalties for redundant coverage or excessive mechanical motor wear.'
    },
    {
      q: 'How does the Emergency AI Chatbot trigger autonomous dispatch?',
      a: 'The Emergency Chatbot is integrated directly into the city dispatch queue. When an operator or citizen selects a triage code (or types an emergency report), the chatbot evaluates the incident type, queries the GPS coordinates of nearby emergency units (Police, EMS, Fire), and submits an autonomous dispatch call with pre-calculated ETAs.'
    },
    {
      q: 'What is the Emergency "Green Wave" corridor?',
      a: 'When an emergency unit is dispatched, VisionRL communicates with the municipal traffic light controller. It predicts the vehicle arrival at each subsequent intersection and forces lights along that path to remain green, clearing traffic queues ahead of time and slashing emergency arrival delays by up to 50%.'
    },
    {
      q: 'How is privacy and ethical compliance maintained?',
      a: 'VisionRL incorporates Explainable AI (XAI) and anonymization layers. Face and demographic traits are masked at the edge before storage. The system relies strictly on spatial motion dynamics and behavioral anomalies, audited by SHAP mathematical attribution models to ensure fair and unbiased detection.'
    }
  ];

  const filteredFeatures = features.filter((feat) => {
    const matchesCategory = selectedCategory === 'all' || feat.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      feat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      feat.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      feat.aiModel.toLowerCase().includes(searchQuery.toLowerCase()) ||
      feat.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Explainer Header */}
      <div className="relative rounded-2xl overflow-hidden border border-cyan-500/30 bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950/40 p-8 shadow-2xl shadow-cyan-950/40">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none hidden lg:block">
          <BookOpen className="w-64 h-64 text-cyan-400" />
        </div>

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 text-xs font-hud font-bold tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              SYSTEM ARCHITECTURE & FEATURE EXPLAINER
            </span>
            <span className="badge badge-emerald">Interactive Knowledge Center</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold font-hud text-white tracking-wide leading-tight">
            How Vision<span className="text-cyan-400 glow-cyan">RL</span> Works: Comprehensive Feature Guide
          </h1>

          <p className="text-sm text-slate-300 font-sans leading-relaxed">
            VisionRL bridges Computer Vision, Multi-Agent Reinforcement Learning (MARL), and autonomous dispatch into an integrated urban operating system. Explore each module, its underlying AI algorithms, and jump directly into any feature.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-cyan-400" />
              <span>12 Integrated AI Modules</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>MAPPO & QMIX Multi-Agent Policy</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-rose-400" />
              <span>24/7 AI Emergency Chatbot</span>
            </div>
          </div>
        </div>
      </div>

      {/* Visual System Pipeline Architecture Flow */}
      <div className="glass-panel p-6 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-cyan-400" />
            <h2 className="text-sm font-hud text-white">VisionRL 5-Stage Autonomous Urban Pipeline</h2>
          </div>
          <span className="text-[11px] font-mono text-slate-400">End-to-End Operational Lifecycle</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2">
          <div className="p-3.5 rounded-xl bg-slate-900/80 border border-cyan-500/30 space-y-2 relative group hover:border-cyan-400 transition-colors">
            <div className="flex items-center justify-between text-[11px] font-hud text-cyan-400">
              <span>01. INGESTION</span>
              <Video className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-white">4K Edge Vision</h3>
            <p className="text-[11px] text-slate-400 font-sans">YOLOv8 & RT-DETR stream analysis at 45 FPS with ANPR & crowd action recognition.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/80 border border-blue-500/30 space-y-2 relative group hover:border-blue-400 transition-colors">
            <div className="flex items-center justify-between text-[11px] font-hud text-blue-400">
              <span>02. COORDINATION</span>
              <Bot className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-white">MARL Optimization</h3>
            <p className="text-[11px] text-slate-400 font-sans">MAPPO policy adjusts camera PTZ angles and drone vectors to cover blind spots.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/80 border border-purple-500/30 space-y-2 relative group hover:border-purple-400 transition-colors">
            <div className="flex items-center justify-between text-[11px] font-hud text-purple-400">
              <span>03. PREDICTION</span>
              <TrendingUp className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-white">Spatial-Temporal GNN</h3>
            <p className="text-[11px] text-slate-400 font-sans">Forecasts crime and congestion hotspots across 24h risk horizons.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/80 border border-rose-500/30 space-y-2 relative group hover:border-rose-400 transition-colors">
            <div className="flex items-center justify-between text-[11px] font-hud text-rose-400">
              <span>04. DISPATCH</span>
              <Siren className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-white">911 Triage & Waves</h3>
            <p className="text-[11px] text-slate-400 font-sans">Emergency Chatbot triggers nearest police/EMS and clears green traffic waves.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/80 border border-emerald-500/30 space-y-2 relative group hover:border-emerald-400 transition-colors">
            <div className="flex items-center justify-between text-[11px] font-hud text-emerald-400">
              <span>05. FORENSICS</span>
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-white">SHAP & Audit Logs</h3>
            <p className="text-[11px] text-slate-400 font-sans">Explainable AI feature weights, safety guardrails, and digital incident dossiers.</p>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Pill Buttons */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-hud transition-all ${
                selectedCategory === cat.id
                  ? 'bg-cyan-500/20 border border-cyan-500/50 text-cyan-300 shadow-md shadow-cyan-500/10'
                  : 'bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search features, AI models..."
            className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans"
          />
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFeatures.map((feat) => {
          const Icon = feat.icon;
          return (
            <div
              key={feat.id}
              className="glass-panel p-5 border border-slate-800 flex flex-col justify-between hover:border-cyan-500/40 transition-all group"
            >
              <div className="space-y-3">
                {/* Header with Icon and Metrics Badge */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-hud text-sm text-white group-hover:text-cyan-300 transition-colors">
                        {feat.title}
                      </h3>
                      <p className="text-[10px] text-slate-400 font-mono">{feat.subtitle}</p>
                    </div>
                  </div>
                </div>

                {/* AI Model Tag */}
                <div className="px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-800/80 flex items-center gap-2 text-[10px] font-mono text-slate-300">
                  <Cpu className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="truncate">{feat.aiModel}</span>
                </div>

                {/* Plain English Summary */}
                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  {feat.summary}
                </p>

                {/* Bullet Points */}
                <ul className="space-y-1.5 pt-1">
                  {feat.keyBenefits.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-[11px] text-slate-400 font-sans">
                      <ChevronRight className="w-3 h-3 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Action / Jump Button */}
              <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[10px] font-mono text-emerald-400 font-bold">
                  {feat.metrics}
                </span>
                <button
                  onClick={() => onNavigateTab(feat.tabId)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-hud transition-all hover:translate-x-0.5"
                >
                  <span>Launch Module</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive FAQ & Deep-Dive Section */}
      <div className="glass-panel p-6 border border-slate-800 space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-amber-400" />
          <h2 className="text-sm font-hud text-white">Frequently Asked Architectural Questions</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = activeAccordion === idx;
            return (
              <div
                key={idx}
                className="rounded-xl bg-slate-900/60 border border-slate-800/80 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setActiveAccordion(isOpen ? -1 : idx)}
                  className="w-full px-4 py-3 text-left flex items-center justify-between text-xs font-semibold text-slate-200 hover:text-cyan-300 transition-colors"
                >
                  <span className="font-hud tracking-wide">{faq.q}</span>
                  <ChevronRight className={`w-4 h-4 text-cyan-400 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-slate-400 font-sans leading-relaxed border-t border-slate-800/40 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
