// VisionRL — Smart City Simulation Data Engine

export const CITY_SECTORS = [
  { id: 'SEC-1', name: 'Downtown Central Plaza', riskScore: 78, cameras: 4, drones: 2, status: 'HIGH RISK' },
  { id: 'SEC-2', name: 'Financial District & Hub', riskScore: 34, cameras: 3, drones: 1, status: 'NORMAL' },
  { id: 'SEC-3', name: 'Metro Transit Interchange', riskScore: 82, cameras: 3, drones: 1, status: 'CRITICAL' },
  { id: 'SEC-4', name: 'Industrial & Freight Yard', riskScore: 45, cameras: 1, drones: 0, status: 'NORMAL' },
  { id: 'SEC-5', name: 'West Waterfront Promenade', riskScore: 28, cameras: 2, drones: 1, status: 'LOW' }
];

export const INITIAL_CAMERAS = [
  {
    id: 'CAM-101',
    name: 'Central Plaza Intersect #1',
    sectorId: 'SEC-1',
    sector: 'Downtown Central Plaza',
    status: 'ACTIVE',
    type: 'PTZ 4K HDR',
    fps: 60,
    ptzAngle: { pan: 42, tilt: -12, zoom: 2.4 },
    lat: 37.7749,
    lng: -122.4194,
    x: 420,
    y: 280,
    fovAngle: 65,
    feedUrl: '/assets/cctv_intersection.jpg',
    pedestrianCount: 312,
    inflowRate: 24,
    outflowRate: 18,
    suspiciousTargetsCount: 2,
    models: ['YOLOv8', 'RT-DETR', 'SlowFast-Action', 'ANPR-v3', 'PedestrianCounter-v4'],
    detections: [
      { type: 'Vehicle', label: 'Car #402', confidence: 0.94, bbox: [120, 180, 160, 90] },
      { type: 'Pedestrian', label: 'Pedestrian #104', confidence: 0.96, bbox: [320, 140, 70, 110] },
      { type: 'Suspicious Person', label: 'Target #901: Concealed Face & Loitering (8m)', confidence: 0.92, bbox: [410, 160, 80, 120], critical: true },
      { type: 'Traffic Violation', label: 'Illegal Parking', confidence: 0.91, bbox: [510, 220, 110, 80], warning: true }
    ],
    anomalyDetected: true,
    anomalyType: 'Suspicious Loitering & Masked Concealment',
    severity: 'HIGH'
  },
  {
    id: 'CAM-102',
    name: 'Plaza West Promenade',
    sectorId: 'SEC-1',
    sector: 'Downtown Central Plaza',
    status: 'ACTIVE',
    type: 'Dual Thermal / Optical',
    fps: 60,
    ptzAngle: { pan: 110, tilt: -5, zoom: 1.0 },
    lat: 37.7755,
    lng: -122.4180,
    x: 480,
    y: 210,
    fovAngle: 85,
    feedUrl: '/assets/cctv_crowd_plaza.jpg',
    pedestrianCount: 482,
    inflowRate: 45,
    outflowRate: 32,
    suspiciousTargetsCount: 3,
    models: ['MediaPipe-Pose', 'ViolenceNet-3D', 'CrowdDensity-AE', 'GaitAnalyzer'],
    detections: [
      { type: 'Crowd Density', label: 'Density: 4.8 pers/m²', confidence: 0.98, bbox: [100, 80, 480, 220], warning: true },
      { type: 'Suspicious Person', label: 'Target #904: Sudden Directional Shift & Running', confidence: 0.94, bbox: [240, 160, 85, 110], alert: true }
    ],
    anomalyDetected: true,
    anomalyType: 'Agitated Crowd & Aggressive Altercation',
    severity: 'HIGH'
  },
  {
    id: 'CAM-103',
    name: 'Aerial Drone Patrol #01',
    sectorId: 'SEC-3',
    sector: 'Metro Transit Interchange',
    status: 'AUTONOMOUS_PATROL',
    type: '4K Drone Swarm Node',
    fps: 60,
    ptzAngle: { pan: 0, tilt: -90, zoom: 1.8 },
    lat: 37.7730,
    lng: -122.4210,
    x: 290,
    y: 410,
    fovAngle: 110,
    feedUrl: '/assets/cctv_drone_view.jpg',
    pedestrianCount: 189,
    inflowRate: 12,
    outflowRate: 15,
    suspiciousTargetsCount: 1,
    models: ['Thermal-IR', 'MARL-Planner-V4', 'FireSmoke-YOLO'],
    detections: [
      { type: 'Fire/Smoke', label: 'Smoke Plume Detected', confidence: 0.95, bbox: [300, 110, 140, 120], critical: true },
      { type: 'Emergency Vehicle', label: 'Fire Truck F-01 (In Route)', confidence: 0.97, bbox: [180, 260, 90, 60] }
    ],
    anomalyDetected: true,
    anomalyType: 'Smoke Outbreak near Transit Gate B',
    severity: 'CRITICAL'
  },
  {
    id: 'CAM-104',
    name: 'Financial Hub Security Gate',
    sectorId: 'SEC-2',
    sector: 'Financial District & Hub',
    status: 'ACTIVE',
    type: 'ANPR + Facial Recognition',
    fps: 60,
    ptzAngle: { pan: 180, tilt: 0, zoom: 3.0 },
    lat: 37.7760,
    lng: -122.4150,
    x: 650,
    y: 160,
    fovAngle: 50,
    feedUrl: '/assets/cctv_intersection.jpg',
    pedestrianCount: 64,
    inflowRate: 5,
    outflowRate: 6,
    suspiciousTargetsCount: 0,
    models: ['ANPR-v3', 'FaceNet-V2', 'Intrusion-AE'],
    detections: [
      { type: 'ANPR', label: 'Plate: 7XYZ89 (Authorized)', confidence: 0.99, bbox: [200, 200, 180, 70] },
      { type: 'Intrusion', label: 'Secure Zone Clear', confidence: 0.99, bbox: [50, 50, 500, 300] }
    ],
    anomalyDetected: false,
    anomalyType: 'None',
    severity: 'LOW'
  },
  {
    id: 'CAM-105',
    name: 'Waterfront Dock Watch',
    sectorId: 'SEC-5',
    sector: 'West Waterfront Promenade',
    status: 'ACTIVE',
    type: 'NightVision Optical',
    fps: 60,
    ptzAngle: { pan: 270, tilt: -15, zoom: 1.5 },
    lat: 37.7710,
    lng: -122.4250,
    x: 180,
    y: 200,
    fovAngle: 75,
    feedUrl: '/assets/cctv_crowd_plaza.jpg',
    pedestrianCount: 142,
    inflowRate: 10,
    outflowRate: 14,
    suspiciousTargetsCount: 1,
    models: ['YOLOv8', 'AbandonedObject-Detector'],
    detections: [
      { type: 'Abandoned Object', label: 'Unattended Bag (14 mins)', confidence: 0.92, bbox: [380, 240, 60, 50], warning: true }
    ],
    anomalyDetected: true,
    anomalyType: 'Abandoned Object Detected',
    severity: 'MEDIUM'
  }
];

export const SUSPICIOUS_PERSON_TARGETS = [
  {
    id: 'TARGET-901',
    camera: 'CAM-101 (Central Plaza)',
    sector: 'Sector 1 (Downtown)',
    threatScore: 92,
    behavior: 'Concealed Face & Prolonged Loitering (8 mins)',
    clothing: 'Black Hoodie, Tactical Backpack, Surgical Mask',
    gaitAnomaly: 'Abnormal Pacing near Vault Entrance',
    status: 'ACTIVE_TRACKING',
    timestamp: '11:04:12 AM',
    confidence: '94.8%'
  },
  {
    id: 'TARGET-904',
    camera: 'CAM-102 (Plaza West)',
    sector: 'Sector 1 (Downtown)',
    threatScore: 88,
    behavior: 'Rapid Directional Shift & Sprinting away from crowd',
    clothing: 'Red Jacket, Grey Sweatpants',
    gaitAnomaly: 'High-Velocity Panic Gait',
    status: 'ACTIVE_TRACKING',
    timestamp: '11:02:45 AM',
    confidence: '92.4%'
  },
  {
    id: 'TARGET-908',
    camera: 'CAM-105 (Waterfront)',
    sector: 'Sector 5 (Waterfront)',
    threatScore: 76,
    behavior: 'Object Abandonment (Bag left at 10:48 AM)',
    clothing: 'Dark Blue Windbreaker',
    gaitAnomaly: 'Quick Egress after Object Drop',
    status: 'POLICE_PINGED',
    timestamp: '10:48:30 AM',
    confidence: '91.0%'
  }
];

export const AUTOMATED_REPORTS = [
  {
    id: 'REP-2026-0908',
    title: 'CRITICAL THREAT REPORT: Suspicious Person & Loitering Alert',
    generatedTime: '2026-09-08 11:05:00 UTC',
    sector: 'Sector 1 (Downtown Central Plaza)',
    cameraId: 'CAM-101',
    threatLevel: 'HIGH',
    pedestrianCountAtIncident: 312,
    suspectId: 'TARGET-901',
    summary: 'AI Vision Engine detected Target #901 wearing face concealment and loitering near Central Vault perimeter for 8+ minutes. MARL drone SkyGuard Alpha redirected to track target.',
    recommendedDispatch: 'Police Unit #101 + PatrolBot Sentinel 1',
    status: 'AUTOMATICALLY_FILED'
  },
  {
    id: 'REP-2026-0907',
    title: 'CROWD DENSITY & AGITATION THREAT REPORT',
    generatedTime: '2026-09-08 10:58:14 UTC',
    sector: 'Sector 1 (Plaza West Promenade)',
    cameraId: 'CAM-102',
    threatLevel: 'HIGH',
    pedestrianCountAtIncident: 482,
    suspectId: 'TARGET-904',
    summary: 'Pedestrian count reached surge threshold (4.8 pers/m²). MediaPipe 3D-CNN detected aggressive physical gestures and rapid movement vectors.',
    recommendedDispatch: 'Dispatch Police Rapid Unit #102',
    status: 'AUTOMATICALLY_FILED'
  }
];

export const INITIAL_DRONES = [
  { id: 'DRONE-01', name: 'SkyGuard Alpha', sector: 'SEC-1', battery: 88, status: 'RE-ROUTING', altitude: '120m', target: 'Central Plaza', x: 440, y: 260 },
  { id: 'DRONE-02', name: 'SkyGuard Beta', sector: 'SEC-3', battery: 64, status: 'TRACKING_INCIDENT', altitude: '95m', target: 'Metro Gate B', x: 300, y: 390 },
  { id: 'DRONE-03', name: 'SkyGuard Gamma', sector: 'SEC-2', battery: 95, status: 'PATROLLING', altitude: '150m', target: 'Financial Hub', x: 620, y: 180 },
  { id: 'DRONE-04', name: 'SkyGuard Delta', sector: 'SEC-5', battery: 42, status: 'RETURNING_BASE', altitude: '50m', target: 'Dock Charger', x: 190, y: 170 }
];

export const INITIAL_ROBOTS = [
  { id: 'ROBOT-1', name: 'PatrolBot Sentinel 1', sector: 'SEC-1', battery: 79, speed: '12 km/h', status: 'DISPATCHED_TO_CROWD', x: 460, y: 230 },
  { id: 'ROBOT-2', name: 'PatrolBot Sentinel 2', sector: 'SEC-3', battery: 91, speed: '18 km/h', status: 'INVESTIGATING_SMOKE', x: 320, y: 400 }
];

export const EMERGENCY_UNITS = [
  { id: 'POLICE-101', name: 'Police Unit #101', type: 'POLICE', status: 'EN_ROUTE', sector: 'SEC-1', eta: '2m 10s', lat: 37.7745, lng: -122.4190, distance: '0.6 km' },
  { id: 'POLICE-102', name: 'Police Rapid Unit #102', type: 'POLICE', status: 'AVAILABLE', sector: 'SEC-2', eta: '5m 40s', lat: 37.7762, lng: -122.4140, distance: '2.1 km' },
  { id: 'FIRE-01', name: 'Fire Engine #01', type: 'FIRE', status: 'DISPATCHED', sector: 'SEC-3', eta: '1m 45s', lat: 37.7725, lng: -122.4205, distance: '0.4 km' },
  { id: 'AMB-03', name: 'EMS Medic #03', type: 'AMBULANCE', status: 'DISPATCHED', sector: 'SEC-3', eta: '3m 15s', lat: 37.7735, lng: -122.4220, distance: '1.1 km' },
  { id: 'TRAFFIC-04', name: 'Traffic Control #04', type: 'TRAFFIC', status: 'AVAILABLE', sector: 'SEC-1', eta: '4m 00s', lat: 37.7740, lng: -122.4170, distance: '1.4 km' }
];

export const INCIDENT_LOGS = [
  {
    id: 'INC-2026-9041',
    time: '10:04:12 AM',
    sector: 'SEC-3 (Metro Transit Interchange)',
    type: 'Fire & Smoke Hazard',
    severity: 'CRITICAL',
    status: 'ACTIVE_DISPATCH',
    aiConfidence: '96.4%',
    modelsUsed: ['Thermal-IR', 'SlowFast-3D', 'Fire-YOLOv8'],
    description: 'Dense smoke plume detected near Transit Gate B entrance. MARL drone SkyGuard Beta redirected to verify. Fire Engine #01 dispatched.',
    actionTaken: 'Autonomous Dispatch Executed (Fire + EMS + Drone Swarm)',
    recommendedAction: 'Evacuate Sector 3 Gate B; Set Signal #14 to Emergency Red'
  },
  {
    id: 'INC-2026-9040',
    time: '09:58:34 AM',
    sector: 'SEC-1 (Downtown Central Plaza)',
    type: 'Crowd Violence & Altercation',
    severity: 'HIGH',
    status: 'UNDER_MONITORING',
    aiConfidence: '88.7%',
    modelsUsed: ['MediaPipe-Pose', 'ViolenceNet-3D', 'CrowdDensity-AE'],
    description: 'Rapid surge in crowd density (4.2 pers/m²) accompanied by aggressive motion gestures detected near Plaza West.',
    actionTaken: 'PTZ CAM-102 Auto-Zoomed (2.4x); PatrolBot Sentinel 1 deployed',
    recommendedAction: 'Dispatch Police Unit #101 for de-escalation'
  }
];

export const MARL_ALGORITHMS = [
  { id: 'MAPPO', name: 'Multi-Agent PPO (MAPPO)', description: 'Centralized critic with decentralized execution for camera PTZ & drone positioning.' },
  { id: 'QMIX', name: 'QMIX Value Factorization', description: 'Monotonic value function factorization for cooperative agent team rewards.' },
  { id: 'PPO', name: 'Proximal Policy Optimization', description: 'Independent single-agent PPO baseline for dynamic FOV tracking.' },
  { id: 'SAC', name: 'Soft Actor-Critic (SAC)', description: 'Off-policy maximum entropy RL for smooth continuous PTZ control.' }
];

export const PREDICTIVE_CRIME_HOTSPOTS = [
  { sector: 'Sector 1 (Central Plaza)', currentRisk: 78, projectedRisk24h: 89, primaryFactors: ['High Crowd Density', 'Evening Event', 'Low Lighting Zone B'] },
  { sector: 'Sector 2 (Financial District)', currentRisk: 34, projectedRisk24h: 42, primaryFactors: ['Bank Vault Transit', 'ATM Foot Traffic'] },
  { sector: 'Sector 3 (Metro Transit)', currentRisk: 82, projectedRisk24h: 94, primaryFactors: ['Transit Peak Hours', 'Smoke Incident Recurrence', 'Narrow Evacuation Corridors'] },
  { sector: 'Sector 4 (Industrial Yard)', currentRisk: 45, projectedRisk24h: 38, primaryFactors: ['Freight Unloading', 'Solitary Perimeter Patrol'] },
  { sector: 'Sector 5 (Waterfront)', currentRisk: 28, projectedRisk24h: 55, primaryFactors: ['Nightlife Surge', 'Unattended Baggage Risk'] }
];
