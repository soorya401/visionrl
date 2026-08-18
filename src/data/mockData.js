export const CITY_SECTORS = [
  { id: 'SEC-01', name: 'Downtown Central', riskScore: 82, activeCameras: 4, activeDrones: 2, incidentsCount: 2, bounds: { x: 50, y: 50, w: 280, h: 220 }, color: '#00f2fe' },
  { id: 'SEC-02', name: 'Financial District', riskScore: 35, activeCameras: 3, activeDrones: 1, incidentsCount: 0, bounds: { x: 350, y: 50, w: 300, h: 220 }, color: '#a855f7' },
  { id: 'SEC-03', name: 'Industrial Port & Logistics', riskScore: 68, activeCameras: 2, activeDrones: 1, incidentsCount: 1, bounds: { x: 670, y: 50, w: 280, h: 220 }, color: '#ffb703' },
  { id: 'SEC-04', name: 'Metro Transit Terminal', riskScore: 91, activeCameras: 3, activeDrones: 2, incidentsCount: 2, bounds: { x: 50, y: 290, w: 280, h: 220 }, color: '#ff2a5f' },
  { id: 'SEC-05', name: 'Innovation Tech Park', riskScore: 24, activeCameras: 2, activeDrones: 1, incidentsCount: 0, bounds: { x: 350, y: 290, w: 300, h: 220 }, color: '#00ff9d' },
  { id: 'SEC-06', name: 'Residential East Hub', riskScore: 48, activeCameras: 2, activeDrones: 0, incidentsCount: 0, bounds: { x: 670, y: 290, w: 280, h: 220 }, color: '#38bdf8' },
];

export const CAMERAS = [
  {
    id: 'CAM-101',
    name: 'Main St & 4th Ave Intersection',
    sectorId: 'SEC-01',
    x: 140,
    y: 120,
    angle: 45,
    fov: 65,
    status: 'ONLINE',
    type: 'STATIC_PTZ',
    resolution: '4K 60FPS',
    themeColor: '#00f2fe', // Cyber Cyan
    bgGradient: 'linear-gradient(135deg, #091926 0%, #032b45 50%, #05141f 100%)',
    sceneType: 'INTERSECTION_ACCIDENT',
    image: '/visionrl_cctv_accident.jpg',
    incident: {
      type: 'Multi-Vehicle Collision',
      severity: 'CRITICAL',
      confidence: 0.94,
      timestamp: '14:38:12',
      details: 'High-speed two-car impact detected. Airbag deployment signature identified.',
      boxes: [
        { label: 'Vehicle Collision [94%]', x: 35, y: 40, w: 32, h: 30, type: 'critical', color: '#ff2a5f' },
        { label: 'Debris Field [88%]', x: 68, y: 50, w: 20, h: 18, type: 'warning', color: '#ffb703' },
        { label: 'Pedestrian Safe [99%]', x: 12, y: 65, w: 10, h: 22, type: 'normal', color: '#00ff9d' }
      ]
    }
  },
  {
    id: 'CAM-102',
    name: 'Downtown Plaza West',
    sectorId: 'SEC-01',
    x: 230,
    y: 180,
    angle: 135,
    fov: 70,
    status: 'ONLINE',
    type: 'STATIC_FIXED',
    resolution: '4K 30FPS',
    themeColor: '#38bdf8', // Sky Electric Blue
    bgGradient: 'linear-gradient(135deg, #061e36 0%, #102a45 50%, #051627 100%)',
    sceneType: 'PLAZA_MONITORING',
    image: null,
    incident: null
  },
  {
    id: 'CAM-201',
    name: 'Stock Exchange Boulevard',
    sectorId: 'SEC-02',
    x: 480,
    y: 110,
    angle: 90,
    fov: 60,
    status: 'ONLINE',
    type: 'STATIC_PTZ',
    resolution: '4K 60FPS',
    themeColor: '#a855f7', // Regal Neon Purple
    bgGradient: 'linear-gradient(135deg, #1d0936 0%, #321054 50%, #150527 100%)',
    sceneType: 'FINANCIAL_BOULEVARD',
    image: null,
    incident: null
  },
  {
    id: 'CAM-301',
    name: 'Port Container Yard 4',
    sectorId: 'SEC-03',
    x: 760,
    y: 140,
    angle: 210,
    fov: 75,
    status: 'ONLINE',
    type: 'THERMAL_PTZ',
    resolution: '1080p IR',
    themeColor: '#ffb703', // Flame Industrial Gold
    bgGradient: 'linear-gradient(135deg, #361f06 0%, #54310a 50%, #271403 100%)',
    sceneType: 'INDUSTRIAL_FIRE_THERMAL',
    image: null,
    incident: {
      type: 'Industrial Smoke / Fire',
      severity: 'HIGH',
      confidence: 0.89,
      timestamp: '14:35:40',
      details: 'Thermal anomaly exceeding 380°C detected in Bay B4.',
      boxes: [
        { label: 'Thermal Anomaly 385°C [89%]', x: 48, y: 28, w: 32, h: 36, type: 'critical', color: '#ff2a5f' },
        { label: 'Hazmat Container [96%]', x: 18, y: 48, w: 26, h: 32, type: 'warning', color: '#ffb703' }
      ]
    }
  },
  {
    id: 'CAM-401',
    name: 'Metro Underground Concourse',
    sectorId: 'SEC-04',
    x: 160,
    y: 380,
    angle: 315,
    fov: 80,
    status: 'ONLINE',
    type: 'WIDE_ANGLE',
    resolution: '4K 60FPS',
    themeColor: '#ff2a5f', // Alert Crimson Red
    bgGradient: 'linear-gradient(135deg, #360613 0%, #540a1e 50%, #27030b 100%)',
    sceneType: 'SUBWAY_CROWD_SURGE',
    image: null,
    incident: {
      type: 'Crowd Surge Anomaly',
      severity: 'MEDIUM',
      confidence: 0.86,
      timestamp: '14:36:05',
      details: 'Rapid flow velocity surge toward Gate 3 escalators (>3.2 m/s).',
      boxes: [
        { label: 'Crowd Surge Bottleneck [86%]', x: 28, y: 32, w: 48, h: 42, type: 'warning', color: '#ffb703' }
      ]
    }
  },
  {
    id: 'CAM-501',
    name: 'Tech Campus Esplanade',
    sectorId: 'SEC-05',
    x: 510,
    y: 360,
    angle: 180,
    fov: 65,
    status: 'ONLINE',
    type: 'STATIC_FIXED',
    resolution: '4K 30FPS',
    themeColor: '#00ff9d', // Bio Matrix Emerald Green
    bgGradient: 'linear-gradient(135deg, #063620 0%, #0a5433 50%, #032716 100%)',
    sceneType: 'TECH_PARK_ESPLANADE',
    image: null,
    incident: null
  }
];

export const MARL_AGENTS = [
  {
    id: 'DRONE-01',
    name: 'AeroScout Alpha',
    type: 'Autonomous VTOL Drone',
    sectorId: 'SEC-01',
    x: 170,
    y: 100,
    targetX: 150,
    targetY: 130,
    speed: 12.4,
    battery: 84,
    status: 'DISPATCHED_RESPONDING',
    marlState: 'HIGH_PRIORITY_DISPATCH',
    currentReward: 94.2,
    policyAction: 'CLOSE_RANGE_RECON',
    sensorFov: 90,
    color: '#00f2fe'
  },
  {
    id: 'DRONE-02',
    name: 'AeroScout Beta',
    type: 'Autonomous VTOL Drone',
    sectorId: 'SEC-04',
    x: 130,
    y: 350,
    targetX: 160,
    targetY: 380,
    speed: 14.1,
    battery: 92,
    status: 'PATROLLING_COVERAGE',
    marlState: 'DYNAMIC_BLINDSPOT_FILLING',
    currentReward: 88.7,
    policyAction: 'BLINDSPOT_PATROL',
    sensorFov: 85,
    color: '#ff2a5f'
  },
  {
    id: 'DRONE-03',
    name: 'AeroScout Gamma',
    type: 'Thermal Drone',
    sectorId: 'SEC-03',
    x: 740,
    y: 120,
    targetX: 760,
    targetY: 140,
    speed: 10.8,
    battery: 67,
    status: 'DISPATCHED_RESPONDING',
    marlState: 'THERMAL_ISOLATION',
    currentReward: 91.5,
    policyAction: 'PERIMETER_MONITOR',
    sensorFov: 75,
    color: '#ffb703'
  },
  {
    id: 'ROVER-01',
    name: 'Sentinel Rover 1',
    type: 'UGV Ground Patrol',
    sectorId: 'SEC-01',
    x: 200,
    y: 160,
    targetX: 145,
    targetY: 125,
    speed: 5.2,
    battery: 78,
    status: 'EN_ROUTE_SURFACE',
    marlState: 'TRAFFIC_CONTROL_ESCORT',
    currentReward: 82.1,
    policyAction: 'INTERSECTION_BLOCKADE',
    sensorFov: 120,
    color: '#a855f7'
  }
];

export const MARL_METRICS = {
  policyVersion: 'v4.2-PPO-MARL',
  episodesCompleted: 148290,
  averageReward: 92.4,
  coverageEfficiency: 96.8,
  blindspotReduction: 84.5,
  responseLatency: '4.2s',
  rewardHistory: [
    { episode: 100, reward: 42.1 },
    { episode: 300, reward: 58.4 },
    { episode: 600, reward: 72.3 },
    { episode: 900, reward: 84.0 },
    { episode: 1200, reward: 89.6 },
    { episode: 1500, reward: 94.2 }
  ]
};

export const RISK_PREDICTIONS = [
  { time: '14:00', 'Downtown': 65, 'Metro Transit': 75, 'Port Zone': 40, 'Financial': 30 },
  { time: '15:00', 'Downtown': 82, 'Metro Transit': 91, 'Port Zone': 68, 'Financial': 35 },
  { time: '16:00', 'Downtown': 88, 'Metro Transit': 94, 'Port Zone': 72, 'Financial': 42 },
  { time: '17:00', 'Downtown': 92, 'Metro Transit': 98, 'Port Zone': 55, 'Financial': 60 },
  { time: '18:00', 'Downtown': 85, 'Metro Transit': 95, 'Port Zone': 48, 'Financial': 52 },
  { time: '19:00', 'Downtown': 70, 'Metro Transit': 80, 'Port Zone': 40, 'Financial': 30 }
];

export const INCIDENT_LOGS = [
  {
    id: 'INC-9041',
    sector: 'SEC-01 (Downtown Central)',
    title: 'Multi-Vehicle Collision at 4th Ave',
    severity: 'CRITICAL',
    status: 'ACTIVE_DISPATCH',
    timestamp: '14:38:12',
    confidence: '94%',
    assignedAgents: ['DRONE-01', 'ROVER-01'],
    actionsTaken: ['Traffic Signals set to Red Evac Flow', 'AeroScout Alpha Aerial Stream Active', 'Ambulance & Fire Unit Dispatched'],
    recommendedResponse: 'Dispatch EMS Unit 4 + Alert Traffic Control Center'
  },
  {
    id: 'INC-9040',
    sector: 'SEC-03 (Industrial Port)',
    title: 'Thermal Anomaly Bay B4',
    severity: 'HIGH',
    status: 'INVESTIGATING',
    timestamp: '14:35:40',
    confidence: '89%',
    assignedAgents: ['DRONE-03'],
    actionsTaken: ['AeroScout Gamma IR Scan Active', 'Port Safety Officer Alerted'],
    recommendedResponse: 'Deploy Hazmat Unit + Activate Automated Sprinkler System'
  },
  {
    id: 'INC-9039',
    sector: 'SEC-04 (Metro Transit)',
    title: 'Crowd Surge Concourse Level 2',
    severity: 'MEDIUM',
    status: 'MONITORING',
    timestamp: '14:36:05',
    confidence: '86%',
    assignedAgents: ['DRONE-02'],
    actionsTaken: ['Turnstile Gate 3 Speed Metering Engaged'],
    recommendedResponse: 'Open Overflow Exit Gates 4 & 5'
  }
];

export const PRESET_SCENARIOS = [
  {
    id: 'SCENARIO_ACCIDENT',
    name: 'Downtown Intersection Collision',
    description: 'High-speed multi-car impact creating traffic blockage and blind spot in Downtown Sector 1.',
    targetSector: 'SEC-01',
    severity: 'CRITICAL',
    triggerAction: 'DRONE_01_DISPATCH'
  },
  {
    id: 'SCENARIO_FIRE',
    name: 'Industrial Port Smoke & Thermal Outbreak',
    description: 'Rapid heat escalation in container bay B4 triggering thermal anomaly detectors.',
    targetSector: 'SEC-03',
    severity: 'HIGH',
    triggerAction: 'DRONE_03_THERMAL'
  },
  {
    id: 'SCENARIO_CROWD',
    name: 'Metro Transit Evening Peak Crowd Surge',
    description: 'Pedestrian density bottleneck at escalators requiring dynamic crowd redirection.',
    targetSector: 'SEC-04',
    severity: 'MEDIUM',
    triggerAction: 'DRONE_02_REBOOT'
  },
  {
    id: 'SCENARIO_BLINDSPOT',
    name: 'Camera Failover & Blindspot Intrusion',
    description: 'Simulates CCTV CAM-201 hardware failure. MARL agents automatically reposition to cover blindspot.',
    targetSector: 'SEC-02',
    severity: 'HIGH',
    triggerAction: 'MARL_SELF_HEAL'
  }
];
