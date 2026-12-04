import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import HeaderStats from './components/HeaderStats';
import LiveFeedGrid from './components/LiveFeedGrid';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import RealtimePedestrianMonitor from './components/RealtimePedestrianMonitor';
import SuspiciousPersonDetector from './components/SuspiciousPersonDetector';
import AutoReportGenerator from './components/AutoReportGenerator';
import DigitalTwinMap from './components/DigitalTwinMap';
import MarlSimulator from './components/MarlSimulator';
import AiModelStudio from './components/AiModelStudio';
import AiAnomalyGenerator from './components/AiAnomalyGenerator';
import DroneSwarmControl from './components/DroneSwarmControl';
import TrafficSignalOptimizer from './components/TrafficSignalOptimizer';
import PredictiveAnalytics from './components/PredictiveAnalytics';
import ResourceDispatch from './components/ResourceDispatch';
import ExplainableAI from './components/ExplainableAI';
import OperatorAiAssistant from './components/OperatorAiAssistant';
import IncidentIntelligence from './components/IncidentIntelligence';
import FeatureGuideExplainer from './components/FeatureGuideExplainer';
import EmergencyChatbotWidget from './components/EmergencyChatbotWidget';
import CommandPalette from './components/CommandPalette';
import AlertModal from './components/AlertModal';
import { Bell, CheckCircle2, X } from 'lucide-react';

import { INITIAL_CAMERAS, INITIAL_DRONES, INITIAL_ROBOTS, EMERGENCY_UNITS } from './engine/simulationData';

const INITIAL_SIGNALS = [
  { id: 'SIG-101', intersection: 'Central Plaza & 4th Ave', status: 'GREEN', phaseSec: 45, emergencyOverride: false },
  { id: 'SIG-102', intersection: 'Financial District Gate C', status: 'RED', phaseSec: 12, emergencyOverride: false },
  { id: 'SIG-103', intersection: 'Metro Station Corridor', status: 'EMERGENCY_GREEN', phaseSec: 90, emergencyOverride: true },
  { id: 'SIG-104', intersection: 'Waterfront Promenade West', status: 'GREEN', phaseSec: 30, emergencyOverride: false }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('command_center');
  const [crisisMode, setCrisisMode] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [isEmergencyChatOpen, setIsEmergencyChatOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const [cameras, setCameras] = useState(INITIAL_CAMERAS);
  const [drones, setDrones] = useState(INITIAL_DRONES);
  const [robots] = useState(INITIAL_ROBOTS);
  const [emergencyUnits, setEmergencyUnits] = useState(EMERGENCY_UNITS);
  const [signals, setSignals] = useState(INITIAL_SIGNALS);
  const [activeAlgo, setActiveAlgo] = useState('MAPPO');
  const [customReports, setCustomReports] = useState([]);
  const [toast, setToast] = useState(null);

  const [eventFeed, setEventFeed] = useState([
    { id: 1, time: 'LIVE', type: 'CRITICAL', message: 'CAM-101 detected Severe Vehicle Collision in Sector 1' },
    { id: 2, time: 'LIVE', type: 'ALERT', message: 'CAM-103 Thermal IR flagged Smoke Outbreak near Transit Gate B' },
    { id: 3, time: 'SYNC', type: 'INFO', message: 'MARL Joint Policy Mesh (MAPPO-v4) active across 5 nodes' }
  ]);

  const [marlMetrics, setMarlMetrics] = useState({
    reward: 84.5,
    coverage: 92.4,
    responseTime: 2.4,
    energyEfficiency: 91.2,
    detectionRate: 96.8
  });

  const pushEvent = useCallback((type, message) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setEventFeed(prev => [{ id: Date.now() + Math.random(), time, type, message }, ...prev].slice(0, 12));
    setToast({ type, message, id: Date.now() });
  }, []);

  // Auto-dismiss HUD toast
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(timer);
  }, [toast]);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Live Traffic Signal countdown loop
  useEffect(() => {
    const timer = setInterval(() => {
      setSignals(prev =>
        prev.map(sig => {
          if (sig.emergencyOverride) {
            return { ...sig, status: 'EMERGENCY_GREEN' };
          }
          if (sig.phaseSec > 1) {
            return { ...sig, phaseSec: sig.phaseSec - 1 };
          }
          const nextStatus = sig.status === 'GREEN' ? 'RED' : 'GREEN';
          return { ...sig, status: nextStatus, phaseSec: nextStatus === 'GREEN' ? 40 : 25 };
        })
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleTriggerAlert = () => {
    setIsAlertOpen(true);
  };

  const handleConfirmDispatch = (target = null) => {
    setCrisisMode(true);
    let dispatchedUnitName = 'Police Unit #101';

    if (typeof target === 'string') {
      setEmergencyUnits(prev =>
        prev.map(u => {
          if (u.id === target) {
            dispatchedUnitName = u.name;
            return { ...u, status: 'DISPATCHED', eta: '1m 20s' };
          }
          return u;
        })
      );
    } else {
      const targetSector = target?.sectorId || 'SEC-1';
      setEmergencyUnits(prev => {
        const candidate =
          prev.find(u => u.status === 'STANDBY' || u.status === 'AVAILABLE') || prev[0];
        if (!candidate) return prev;
        dispatchedUnitName = candidate.name;
        return prev.map(u =>
          u.id === candidate.id
            ? { ...u, status: 'DISPATCHED', sector: target?.sector || u.sector, targetSectorId: targetSector, eta: '1m 15s' }
            : u
        );
      });
    }

    setDrones(prev =>
      prev.map(d => d.id === 'DRONE-01' ? { ...d, status: 'EN_ROUTE_SECTOR_1', target: target?.name || 'Sector 1 Incident' } : d)
    );

    const locText = target?.name ? ` to ${target.name}` : ' to Active Incident Zone';
    pushEvent('DISPATCH', `${dispatchedUnitName} + SkyGuard Alpha dispatched${locText}`);
  };

  const handleInjectAnomaly = (preset) => {
    const targetCamId = preset.targetCamId || 'CAM-101';
    setCameras(prev =>
      prev.map(cam =>
        cam.id === targetCamId
          ? {
              ...cam,
              anomalyDetected: true,
              anomalyType: preset.title,
              severity: preset.severity,
              suspiciousTargetsCount: (cam.suspiciousTargetsCount || 0) + 1
            }
          : cam
      )
    );
    pushEvent('CRITICAL', `Synthetic Threat Injected on ${targetCamId}: ${preset.title}`);
  };

  const handleResolveCameraAnomaly = (camId) => {
    setCameras(prev =>
      prev.map(cam =>
        cam.id === camId
          ? { ...cam, anomalyDetected: false, anomalyType: 'None', severity: 'NOMINAL' }
          : cam
      )
    );
    pushEvent('INFO', `Anomaly cleared on ${camId} — sector returned to NOMINAL`);
  };

  const handleDroneUpdate = (droneId, patch) => {
    setDrones(prev => prev.map(d => (d.id === droneId ? { ...d, ...patch } : d)));
    pushEvent('INFO', `${droneId} status updated: ${patch.status || 'Telemetry updated'}`);
  };

  const handleToggleSignalCorridor = (sigId) => {
    setSignals(prev =>
      prev.map(s => {
        if (s.id !== sigId) return s;
        const nextOverride = !s.emergencyOverride;
        pushEvent(
          nextOverride ? 'DISPATCH' : 'INFO',
          `${s.intersection}: ${nextOverride ? 'EMERGENCY GREEN CORRIDOR LOCKED' : 'Normal signal timing restored'}`
        );
        return {
          ...s,
          emergencyOverride: nextOverride,
          status: nextOverride ? 'EMERGENCY_GREEN' : 'GREEN',
          phaseSec: nextOverride ? 90 : 35
        };
      })
    );
  };

  const handleGenerateReportFromThreat = (threat) => {
    const newReport = {
      id: `REP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      title: `${(threat.category || 'THREAT').toUpperCase()} INCIDENT REPORT: ${threat.id}`,
      generatedTime: new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC',
      sector: threat.sector,
      cameraId: threat.camera,
      threatLevel: threat.threatScore > 85 ? 'CRITICAL' : 'HIGH',
      pedestrianCountAtIncident: 312,
      suspectId: threat.id,
      summary: `Automated detection of ${threat.behavior}. Profile: ${threat.clothing}. Telemetry: ${threat.gaitAnomaly}.`,
      recommendedDispatch: 'Dispatch Police Unit #101 + Airborne SkyGuard Drone',
      status: 'AUTOMATICALLY_FILED'
    };

    setCustomReports(prev => [newReport, ...prev]);
    pushEvent('ALERT', `Automated Threat Dossier ${newReport.id} filed for ${threat.id}`);
    setActiveTab('auto_reports');
  };

  const handleExecutePaletteAction = (action) => {
    if (action === 'toggle_crisis') {
      setCrisisMode(prev => {
        const next = !prev;
        pushEvent(next ? 'CRITICAL' : 'INFO', next ? 'CRISIS MODE ACTIVATED CITYWIDE' : 'Crisis Mode stood down to Standard');
        return next;
      });
    } else if (action === 'open_copilot') {
      setIsEmergencyChatOpen(true);
    } else if (action === 'trigger_alert') {
      setIsAlertOpen(true);
    }
  };

  const activeIncidentsCount = cameras.filter(c => c.anomalyDetected).length;

  return (
    <div className={`cyber-bg min-h-screen flex flex-col text-slate-100 font-sans ${crisisMode ? 'ring-2 ring-inset ring-rose-500/40' : ''}`}>
      {/* Top Fixed Navbar */}
      <Navbar
        crisisMode={crisisMode}
        setCrisisMode={(val) => {
          setCrisisMode(val);
          pushEvent(val ? 'CRITICAL' : 'INFO', val ? 'CRISIS MODE ACTIVATED' : 'Standard surveillance mode restored');
        }}
        onTriggerAlert={handleTriggerAlert}
        activeIncidentsCount={activeIncidentsCount}
        marlCoverage={marlMetrics.coverage}
        activeAlgo={activeAlgo}
        onOpenFeatureGuide={() => setActiveTab('features_guide')}
        onOpenEmergencyChat={() => setIsEmergencyChatOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onToggleMobileMenu={() => setIsMobileSidebarOpen(prev => !prev)}
      />

      {/* Live Telemetry Event Ticker Strip */}
      <div className="bg-slate-950/95 border-b border-slate-800/80 px-4 lg:px-6 py-1.5 flex items-center justify-between gap-4 text-[11px] font-mono overflow-hidden">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-[9px] font-bold shrink-0">
            LIVE TELEMETRY
          </span>
          <span className="text-slate-300 truncate">
            [{eventFeed[0]?.time}] <strong className={eventFeed[0]?.type === 'CRITICAL' ? 'text-rose-400' : eventFeed[0]?.type === 'DISPATCH' ? 'text-amber-300' : 'text-cyan-300'}>{eventFeed[0]?.type}:</strong> {eventFeed[0]?.message}
          </span>
        </div>
        <div className="hidden md:flex items-center gap-3 text-[10px] text-slate-400 shrink-0 whitespace-nowrap">
          <span>MARL: <strong className="text-emerald-400">{activeAlgo}</strong></span>
          <span>•</span>
          <span>Coverage: <strong className="text-cyan-400">{marlMetrics.coverage}%</strong></span>
          <span>•</span>
          <span>Incidents: <strong className={activeIncidentsCount > 0 ? 'text-rose-400' : 'text-emerald-400'}>{activeIncidentsCount}</strong></span>
          <span>•</span>
          <span>Units En Route: <strong className="text-rose-400">{emergencyUnits.filter(u => u.status === 'DISPATCHED' || u.status === 'EN_ROUTE').length}</strong></span>
          <span>•</span>
          <span>Green Corridors: <strong className="text-emerald-400">{signals.filter(s => s.emergencyOverride).length}</strong></span>
        </div>
      </div>

      {/* Main Layout Container */}
      <div className="flex flex-1 relative">
        {/* Left Navigation Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            setIsMobileSidebarOpen(false);
          }}
          activeIncidentsCount={activeIncidentsCount}
          camerasCount={cameras.length}
          dronesCount={drones.length}
          robotsCount={robots.length}
          coverage={marlMetrics.coverage}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        {/* Main Content Viewport */}
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto max-w-7xl mx-auto w-full pb-24">
          {/* Top Live Metrics Overview Bar */}
          <HeaderStats marlMetrics={marlMetrics} />

          {/* Dynamic Module View Switcher */}
          {activeTab === 'command_center' && (
            <LiveFeedGrid
              cameras={cameras}
              onDispatchUnit={handleConfirmDispatch}
              onResolveCameraAnomaly={handleResolveCameraAnomaly}
              crisisMode={crisisMode}
            />
          )}

          {activeTab === 'analytics_graphs' && <AnalyticsDashboard />}

          {activeTab === 'pedestrian_monitor' && (
            <RealtimePedestrianMonitor sharedCameras={cameras} />
          )}

          {activeTab === 'suspicious_detector' && (
            <SuspiciousPersonDetector
              onDispatchUnit={handleConfirmDispatch}
              onGenerateReport={handleGenerateReportFromThreat}
            />
          )}

          {activeTab === 'auto_reports' && (
            <AutoReportGenerator customReports={customReports} />
          )}

          {activeTab === 'digital_twin' && (
            <DigitalTwinMap
              cameras={cameras}
              drones={drones}
              robots={robots}
              emergencyUnits={emergencyUnits}
              onSelectNode={() => setActiveTab('command_center')}
              onDispatchUnit={handleConfirmDispatch}
            />
          )}

          {activeTab === 'marl_sim' && (
            <MarlSimulator
              marlMetrics={marlMetrics}
              setMarlMetrics={setMarlMetrics}
              selectedAlgo={activeAlgo}
              setSelectedAlgo={setActiveAlgo}
            />
          )}

          {activeTab === 'ai_studio' && <AiModelStudio />}

          {activeTab === 'ai_generator' && (
            <AiAnomalyGenerator
              onDispatchUnit={handleConfirmDispatch}
              onTriggerAlert={handleTriggerAlert}
              onInjectAnomaly={handleInjectAnomaly}
              onNavigateToFeeds={() => setActiveTab('command_center')}
            />
          )}

          {activeTab === 'drone_swarm' && (
            <DroneSwarmControl
              sharedDrones={drones}
              onUpdateDrone={handleDroneUpdate}
            />
          )}

          {activeTab === 'traffic_signals' && (
            <TrafficSignalOptimizer
              sharedSignals={signals}
              onToggleCorridor={handleToggleSignalCorridor}
            />
          )}

          {activeTab === 'predictive' && <PredictiveAnalytics />}

          {activeTab === 'dispatch' && (
            <ResourceDispatch
              sharedUnits={emergencyUnits}
              onConfirmDispatch={handleConfirmDispatch}
            />
          )}

          {activeTab === 'explainable_ai' && <ExplainableAI />}

          {activeTab === 'operator_ai' && (
            <OperatorAiAssistant
              onDispatchUnit={handleConfirmDispatch}
              onTriggerAlert={handleTriggerAlert}
            />
          )}

          {activeTab === 'incidents' && <IncidentIntelligence />}

          {activeTab === 'features_guide' && (
            <FeatureGuideExplainer onNavigateTab={(tab) => setActiveTab(tab)} />
          )}
        </main>
      </div>

      {/* Live Action HUD Toast */}
      {toast && (
        <div className="fixed top-28 right-6 z-50 max-w-sm glass-panel glass-panel-cyan px-4 py-3 border border-cyan-500/50 shadow-2xl flex items-start gap-3">
          {toast.type === 'CRITICAL' || toast.type === 'DISPATCH' ? (
            <Bell className="w-4 h-4 text-rose-400 shrink-0 mt-0.5 animate-pulse" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          )}
          <div className="text-xs font-mono text-slate-100 flex-1">{toast.message}</div>
          <button onClick={() => setToast(null)} className="text-slate-400 hover:text-white">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating 24/7 Emergency AI Copilot Widget */}
      <EmergencyChatbotWidget
        isOpen={isEmergencyChatOpen}
        setIsOpen={setIsEmergencyChatOpen}
        onDispatchUnit={handleConfirmDispatch}
        onTriggerAlert={handleTriggerAlert}
        onNavigateTab={(tab) => setActiveTab(tab)}
      />

      {/* Ctrl+K Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectTab={(tab) => setActiveTab(tab)}
        onExecuteAction={handleExecutePaletteAction}
      />

      {/* Interactive Threat Alert Modal */}
      <AlertModal
        isOpen={isAlertOpen}
        onClose={() => setIsAlertOpen(false)}
        onConfirmDispatch={handleConfirmDispatch}
      />
    </div>
  );
}
