import React, { useState } from 'react';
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
import AlertModal from './components/AlertModal';

import { INITIAL_CAMERAS, INITIAL_DRONES, INITIAL_ROBOTS, EMERGENCY_UNITS } from './engine/simulationData';

export default function App() {
  const [activeTab, setActiveTab] = useState('command_center');
  const [crisisMode, setCrisisMode] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const [cameras, setCameras] = useState(INITIAL_CAMERAS);
  const [drones, setDrones] = useState(INITIAL_DRONES);
  const [robots, setRobots] = useState(INITIAL_ROBOTS);
  const [emergencyUnits, setEmergencyUnits] = useState(EMERGENCY_UNITS);
  const [customReports, setCustomReports] = useState([]);

  const [marlMetrics, setMarlMetrics] = useState({
    reward: 84.5,
    coverage: 92.4,
    responseTime: 2.4,
    energyEfficiency: 91.2,
    detectionRate: 96.8
  });

  const handleTriggerAlert = () => {
    setIsAlertOpen(true);
  };

  const handleConfirmDispatch = (cam = null) => {
    setCrisisMode(true);
    setEmergencyUnits(prev =>
      prev.map(u => u.id === 'POLICE-101' ? { ...u, status: 'DISPATCHED', eta: '1m 15s' } : u)
    );
    setDrones(prev =>
      prev.map(d => d.id === 'DRONE-01' ? { ...d, status: 'EN_ROUTE_SECTOR_1' } : d)
    );
  };

  const handleGenerateReportFromTarget = (target) => {
    const newReport = {
      id: `REP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      title: `SUSPICIOUS PERSON REPORT: ${target.id}`,
      generatedTime: new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC',
      sector: target.sector,
      cameraId: target.camera,
      threatLevel: target.threatScore > 85 ? 'CRITICAL' : 'HIGH',
      pedestrianCountAtIncident: 312,
      suspectId: target.id,
      summary: `Automated detection of ${target.behavior}. Clothing profile: ${target.clothing}. Gait Index: ${target.gaitAnomaly}.`,
      recommendedDispatch: 'Dispatch Police Unit #101 + Airborne SkyGuard Drone',
      status: 'AUTOMATICALLY_FILED'
    };

    setCustomReports([newReport, ...customReports]);
    setActiveTab('auto_reports');
  };

  const activeIncidentsCount = cameras.filter(c => c.anomalyDetected).length;

  return (
    <div className="cyber-bg min-h-screen flex flex-col text-slate-100 font-sans">
      {/* Top Fixed Navbar */}
      <Navbar 
        crisisMode={crisisMode} 
        setCrisisMode={setCrisisMode} 
        onTriggerAlert={handleTriggerAlert}
        activeIncidentsCount={activeIncidentsCount}
      />

      {/* Main Layout Container */}
      <div className="flex flex-1">
        {/* Left Fixed Sidebar */}
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          activeIncidentsCount={activeIncidentsCount}
        />

        {/* Main Content Viewport */}
        <main className="flex-1 p-6 overflow-y-auto max-w-7xl mx-auto w-full">
          {/* Top Live Metrics Overview Bar */}
          <HeaderStats marlMetrics={marlMetrics} />

          {/* Dynamic Module View Switcher */}
          {activeTab === 'command_center' && (
            <LiveFeedGrid 
              cameras={cameras} 
              onDispatchUnit={handleConfirmDispatch} 
              crisisMode={crisisMode}
            />
          )}

          {activeTab === 'analytics_graphs' && (
            <AnalyticsDashboard />
          )}

          {activeTab === 'pedestrian_monitor' && (
            <RealtimePedestrianMonitor />
          )}

          {activeTab === 'suspicious_detector' && (
            <SuspiciousPersonDetector 
              onDispatchUnit={handleConfirmDispatch}
              onGenerateReport={handleGenerateReportFromTarget}
            />
          )}

          {activeTab === 'auto_reports' && (
            <AutoReportGenerator 
              customReports={customReports}
            />
          )}

          {activeTab === 'digital_twin' && (
            <DigitalTwinMap 
              cameras={cameras} 
              drones={drones} 
              robots={robots} 
              emergencyUnits={emergencyUnits}
            />
          )}

          {activeTab === 'marl_sim' && (
            <MarlSimulator 
              marlMetrics={marlMetrics} 
              setMarlMetrics={setMarlMetrics} 
            />
          )}

          {activeTab === 'ai_studio' && (
            <AiModelStudio />
          )}

          {activeTab === 'ai_generator' && (
            <AiAnomalyGenerator 
              onDispatchUnit={handleConfirmDispatch}
              onTriggerAlert={handleTriggerAlert}
            />
          )}

          {activeTab === 'drone_swarm' && (
            <DroneSwarmControl />
          )}

          {activeTab === 'traffic_signals' && (
            <TrafficSignalOptimizer />
          )}

          {activeTab === 'predictive' && (
            <PredictiveAnalytics />
          )}

          {activeTab === 'dispatch' && (
            <ResourceDispatch 
              onConfirmDispatch={handleConfirmDispatch} 
            />
          )}

          {activeTab === 'explainable_ai' && (
            <ExplainableAI />
          )}

          {activeTab === 'operator_ai' && (
            <OperatorAiAssistant 
              onDispatchUnit={handleConfirmDispatch}
              onTriggerAlert={handleTriggerAlert}
            />
          )}

          {activeTab === 'incidents' && (
            <IncidentIntelligence />
          )}
        </main>
      </div>

      {/* Interactive Threat Alert Modal */}
      <AlertModal 
        isOpen={isAlertOpen} 
        onClose={() => setIsAlertOpen(false)} 
        onConfirmDispatch={handleConfirmDispatch} 
      />
    </div>
  );
}
