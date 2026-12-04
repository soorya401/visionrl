// VisionRL — Smart City Simulation Data Engine

export const CITY_SECTORS = [
  { id: 'SEC-1', name: 'Downtown Central Plaza', riskScore: 78, cameras: 4, drones: 2, status: 'HIGH RISK' },
  { id: 'SEC-2', name: 'Financial District & Hub', riskScore: 34, cameras: 3, drones: 1, status: 'NORMAL' },
  { id: 'SEC-3', name: 'Metro Transit Interchange', riskScore: 82, cameras: 3, drones: 1, status: 'CRITICAL' },
  { id: 'SEC-4', name: 'Industrial & Freight Yard', riskScore: 45, cameras: 1, drones: 0, status: 'NORMAL' },
  { id: 'SEC-5', name: 'West Waterfront Promenade', riskScore: 28, cameras: 2, drones: 1, status: 'LOW' }
];

export const ACCIDENT_PHASES = {
  NORMAL: {
    id: 'NORMAL',
    name: 'Phase 1: Pre-Impact Normal Flow',
    shortName: '1. PRE-CRASH',
    badge: 'NORMAL TRAFFIC',
    badgeColor: 'emerald',
    image: '/assets/cctv_intersection_normal.jpg',
    description: 'City intersection traffic navigating smoothly through green wave corridor at 35 km/h.',
    pedestrians: 140,
    severity: 'NOMINAL',
    detections: [
      { label: 'Sedan #201 [98.2%]', type: 'Vehicle', box: [640, 560, 200, 110], color: '#06b6d4' },
      { label: 'Sedan #204 [97.5%]', type: 'Vehicle', box: [360, 580, 190, 100], color: '#06b6d4' },
      { label: 'Taxi #88 [99.1%]', type: 'Vehicle', box: [270, 440, 110, 80], color: '#f59e0b' },
      { label: 'Van #12 [96.4%]', type: 'Vehicle', box: [760, 740, 260, 140], color: '#06b6d4' },
      { label: 'Pedestrian Crosswalk [Clear]', type: 'Zone', box: [40, 620, 180, 260], color: '#10b981' }
    ]
  },
  IMPACT: {
    id: 'IMPACT',
    name: 'Phase 2: High-Impact Vehicle Collision',
    shortName: '2. CRASH IMPACT',
    badge: 'COLLISION DETECTED',
    badgeColor: 'rose',
    image: '/assets/cctv_accident_impact.jpg',
    description: 'Severe t-bone collision at Main & 4th. Crumpled chassis, rising steam, shattered glass, real pedestrians shocked and calling 911.',
    pedestrians: 312,
    severity: 'CRITICAL',
    detections: [
      { label: 'CRASH VEHICLE A: Blue Sedan [99.4%]', type: 'Collision', box: [270, 430, 310, 220], color: '#f43f5e', critical: true },
      { label: 'CRASH VEHICLE B: Silver SUV [99.1%]', type: 'Collision', box: [530, 390, 280, 250], color: '#f43f5e', critical: true },
      { label: 'RADIATOR STEAM / AIRBAG [96.7%]', type: 'Hazard', box: [480, 160, 130, 270], color: '#fbbf24', warning: true },
      { label: 'DEBRIS SCATTER FIELD [95.2%]', type: 'Road Hazard', box: [340, 630, 420, 180], color: '#f59e0b', warning: true },
      { label: 'PEDESTRIAN #01: Eyewitness Shock / 911 [98.1%]', type: 'Pedestrian', box: [180, 700, 130, 290], color: '#38bdf8' },
      { label: 'PEDESTRIAN #02: Agitated Eyewitness [96.5%]', type: 'Pedestrian', box: [130, 570, 90, 280], color: '#38bdf8' },
      { label: 'PEDESTRIAN GROUP: Sidewalk Safe [95.0%]', type: 'Crowd', box: [10, 600, 130, 380], color: '#10b981' }
    ]
  },
  EMERGENCY: {
    id: 'EMERGENCY',
    name: 'Phase 3: Emergency Dispatch & Flashing Responders',
    shortName: '3. DISPATCH ARRIVAL',
    badge: 'DISPATCH ON SCENE',
    badgeColor: 'amber',
    image: '/assets/cctv_accident_emergency.jpg',
    description: 'Police Unit #101 with strobe lightbars on scene, ambulance EMS arriving, flare perimeter established, officers securing crash.',
    pedestrians: 85,
    severity: 'CONTAINED',
    detections: [
      { label: 'POLICE INTERCEPTOR #101 [99.8%]', type: 'Emergency', box: [270, 380, 190, 160], color: '#3b82f6', strobe: true },
      { label: 'AMBULANCE EMS-04 [99.6%]', type: 'Emergency', box: [640, 270, 130, 140], color: '#f43f5e', strobe: true },
      { label: 'CRASHED SEDAN (SECURED) [98.9%]', type: 'Incident', box: [450, 460, 220, 160], color: '#f59e0b' },
      { label: 'POLICE OFFICER #01 [98.4%]', type: 'Officer', box: [290, 580, 80, 190], color: '#3b82f6' },
      { label: 'POLICE OFFICER #02 [97.9%]', type: 'Officer', box: [700, 520, 60, 170], color: '#3b82f6' },
      { label: 'SAFETY FLARE PERIMETER [99.1%]', type: 'Perimeter', box: [200, 540, 580, 260], color: '#10b981' }
    ]
  },
  DIAGNOSTIC: {
    id: 'DIAGNOSTIC',
    name: 'Phase 4: Smart City Night Diagnostics',
    shortName: '4. AI RECONSTRUCTION',
    badge: 'AI RECONSTRUCTION',
    badgeColor: 'cyan',
    image: '/visionrl_cctv_accident.jpg',
    description: 'Multi-modal bounding tracking, telemetry speeds, spatial trajectory vectors & collision analysis.',
    pedestrians: 180,
    severity: 'HIGH',
    detections: [
      { label: 'INCIDENT DETECTED: COLLISION [CRITICAL 99%]', type: 'Collision', box: [390, 380, 260, 250], color: '#f43f5e', critical: true },
      { label: 'TAXI #B221 [96%]', type: 'Vehicle', box: [210, 730, 150, 120], color: '#06b6d4' },
      { label: 'BUS #TR88 [99%]', type: 'Vehicle', box: [660, 400, 80, 90], color: '#10b981' },
      { label: 'PEDESTRIAN (CROSSWALK) [98%]', type: 'Pedestrian', box: [460, 870, 50, 120], color: '#38bdf8' }
    ]
  }
};

export const REAL_WALKING_DETECTIONS = [
  {
    label: 'PED #101: Red Coat & Roller Bag [98.6%]',
    type: 'Pedestrian',
    box: [560, 360, 95, 270],
    color: '#06b6d4',
    speed: '1.35 m/s',
    gait: 'Normal Commuter',
    pose: {
      head: [605, 385],
      shoulders: [[585, 415], [625, 415]],
      hips: [[590, 485], [620, 485]],
      knees: [[575, 545], [625, 545]],
      feet: [[565, 615], [635, 615]]
    }
  },
  {
    label: 'PED #102: Dark Puffer & Beanie [98.1%]',
    type: 'Pedestrian',
    box: [250, 430, 115, 360],
    color: '#06b6d4',
    speed: '1.42 m/s',
    gait: 'Active Stride',
    pose: {
      head: [305, 460],
      shoulders: [[280, 500], [330, 500]],
      hips: [[285, 590], [325, 590]],
      knees: [[280, 670], [330, 670]],
      feet: [[280, 770], [345, 770]]
    }
  },
  {
    label: 'PED #103: Grey Beanie & Scarf [97.4%]',
    type: 'Pedestrian',
    box: [445, 420, 100, 330],
    color: '#06b6d4',
    speed: '1.20 m/s',
    gait: 'Casual Walk',
    pose: {
      head: [495, 445],
      shoulders: [[470, 485], [520, 485]],
      hips: [[475, 570], [515, 570]],
      knees: [[465, 645], [515, 645]],
      feet: [[460, 730], [525, 715]]
    }
  },
  {
    label: 'PED #104: Black Overcoat [96.9%]',
    type: 'Pedestrian',
    box: [620, 520, 125, 370],
    color: '#06b6d4',
    speed: '1.30 m/s',
    gait: 'Normal',
    pose: {
      head: [680, 550],
      shoulders: [[650, 600], [710, 600]],
      hips: [[655, 695], [705, 695]],
      knees: [[645, 780], [705, 780]],
      feet: [[640, 870], [715, 855]]
    }
  },
  {
    label: 'PED #105: Denim & Beanie [96.2%]',
    type: 'Pedestrian',
    box: [745, 520, 115, 350],
    color: '#06b6d4',
    speed: '1.38 m/s',
    gait: 'Active',
    pose: {
      head: [800, 550],
      shoulders: [[775, 595], [825, 595]],
      hips: [[780, 685], [820, 685]],
      knees: [[765, 765], [830, 765]],
      feet: [[755, 850], [835, 850]]
    }
  },
  {
    label: 'PED #106: Parka & Hood [95.7%]',
    type: 'Pedestrian',
    box: [860, 450, 100, 290],
    color: '#06b6d4',
    speed: '1.25 m/s',
    gait: 'Normal'
  },
  {
    label: 'PED #107: Long Coat & Scarf [97.0%]',
    type: 'Pedestrian',
    box: [150, 380, 80, 250],
    color: '#06b6d4',
    speed: '1.15 m/s',
    gait: 'Normal'
  },
  {
    label: 'CYCLIST #01 [94.5%]',
    type: 'Bicycle',
    box: [170, 300, 65, 155],
    color: '#f59e0b',
    speed: '4.8 m/s'
  }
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
    feedUrl: '/assets/cctv_accident_impact.jpg',
    currentAccidentPhase: 'IMPACT',
    pedestrianCount: 312,
    inflowRate: 24,
    outflowRate: 18,
    suspiciousTargetsCount: 2,
    models: ['YOLOv8', 'RT-DETR', 'SlowFast-Action', 'ANPR-v3', 'CollisionGuard-v4'],
    detections: ACCIDENT_PHASES.IMPACT.detections,
    anomalyDetected: true,
    anomalyType: 'Severe Vehicle Collision at Intersection',
    severity: 'CRITICAL'
  },
  {
    id: 'CAM-102',
    name: 'Plaza West Promenade',
    sectorId: 'SEC-1',
    sector: 'Downtown Central Plaza',
    status: 'ACTIVE',
    type: 'Dual Thermal / Optical 4K',
    fps: 60,
    ptzAngle: { pan: 110, tilt: -5, zoom: 1.0 },
    lat: 37.7755,
    lng: -122.4180,
    x: 480,
    y: 210,
    fovAngle: 85,
    feedUrl: '/assets/cctv_pedestrians_walking.jpg',
    pedestrianCount: 482,
    inflowRate: 45,
    outflowRate: 32,
    suspiciousTargetsCount: 3,
    models: ['MediaPipe-Pose', 'YOLOv8-Human', 'CrowdDensity-AE', 'GaitAnalyzer-v3'],
    detections: REAL_WALKING_DETECTIONS,
    anomalyDetected: false,
    anomalyType: 'Real Pedestrian Flow Tracking Active',
    severity: 'NOMINAL'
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

export const DETECTED_THREATS = [
  {
    id: 'THREAT-901',
    category: 'Robbery',
    camera: 'CAM-104 (Financial Hub Gate)',
    sector: 'Sector 2 (Financial District)',
    threatScore: 97,
    behavior: 'Armed Robbery & Forced Vault Perimeter Breach',
    clothing: '2 Masked Suspects • Black Tactical Gear • Metallic Weapon Detected',
    gaitAnomaly: 'Aggressive Forced Entry + Getaway Sedan Idling (Plate: 8KLM209)',
    models: ['Weapon-YOLO', 'ActionNet-3D', 'ANPR-v3'],
    image: '/assets/cctv_intersection.jpg',
    status: 'ACTIVE_TRACKING',
    timestamp: '12:48:19 PM',
    confidence: '97.6%'
  },
  {
    id: 'THREAT-902',
    category: 'Crash Vehicles',
    camera: 'CAM-101 (Central Plaza)',
    sector: 'Sector 1 (Downtown)',
    threatScore: 95,
    behavior: 'High-Impact T-Bone Vehicle Collision & Debris Field',
    clothing: 'Blue Sedan + Silver SUV • Crumpled Chassis & Airbag Deployment',
    gaitAnomaly: 'Sudden Deceleration 62→0 km/h • Radiator Steam & Road Obstruction',
    models: ['CollisionGuard-v4', 'YOLOv8-Traffic', 'OpticalFlow'],
    image: '/assets/cctv_accident_impact.jpg',
    status: 'ACTIVE_TRACKING',
    timestamp: '12:46:04 PM',
    confidence: '99.1%'
  },
  {
    id: 'THREAT-903',
    category: 'Speed Racing',
    camera: 'CAM-104 (Financial Hub Blvd)',
    sector: 'Sector 2 (Financial District)',
    threatScore: 91,
    behavior: 'Illegal Street Speed Racing (154 km/h in 50 km/h Zone)',
    clothing: 'Twin Modified Coupes (Matte Black & Crimson) • Plates: 9RCE412 / 4FST880',
    gaitAnomaly: 'Reckless Multi-Lane Weaving • +208% Speed Limit Violation',
    models: ['OpticalFlow-Speed', 'ANPR-v3', 'Trajectory-GNN'],
    image: '/assets/cctv_intersection_normal.jpg',
    status: 'ACTIVE_TRACKING',
    timestamp: '12:44:51 PM',
    confidence: '96.4%'
  },
  {
    id: 'THREAT-904',
    category: 'Robbery',
    camera: 'CAM-101 (Central Plaza)',
    sector: 'Sector 1 (Downtown)',
    threatScore: 92,
    behavior: 'Storefront Smash-and-Grab & Concealed Loitering (8 mins)',
    clothing: 'Black Hoodie, Tactical Backpack, Surgical Mask',
    gaitAnomaly: 'Pry-Tool Gesture + Pacing near Jewelry/Vault Entrance',
    models: ['MediaPipe-Pose', 'SlowFast-3D', 'RobberyNet-v2'],
    image: '/assets/cctv_crowd_plaza.jpg',
    status: 'ACTIVE_TRACKING',
    timestamp: '12:41:12 PM',
    confidence: '94.8%'
  },
  {
    id: 'THREAT-905',
    category: 'Crash Vehicles',
    camera: 'CAM-103 (Metro Transit Gate)',
    sector: 'Sector 3 (Metro Transit)',
    threatScore: 89,
    behavior: 'Multi-Vehicle Rear-End Crash & Smoke Hazard',
    clothing: 'Delivery Van + Compact Hatchback • Hazardous Fluid Leak',
    gaitAnomaly: 'Thermal Brake Signature 210°C • Traffic Bottleneck Forming',
    models: ['Thermal-IR', 'CollisionGuard-v4', 'FireSmoke-YOLO'],
    image: '/assets/cctv_accident_emergency.jpg',
    status: 'ACTIVE_TRACKING',
    timestamp: '12:38:27 PM',
    confidence: '95.3%'
  },
  {
    id: 'THREAT-906',
    category: 'Speed Racing',
    camera: 'CAM-105 (Waterfront Causeway)',
    sector: 'Sector 5 (Waterfront)',
    threatScore: 86,
    behavior: 'High-Velocity Street Drift & Pursuit Vector (132 km/h)',
    clothing: 'Silver Sports Coupe • Rear Tire Smoke Signature',
    gaitAnomaly: 'Lateral Skid Angle 38° • Pedestrian Crosswalk Near-Miss',
    models: ['OpticalFlow-Speed', 'YOLOv8-Traffic', 'ANPR-v3'],
    image: '/assets/cctv_drone_view.jpg',
    status: 'ACTIVE_TRACKING',
    timestamp: '12:35:09 PM',
    confidence: '93.7%'
  },
  {
    id: 'THREAT-907',
    category: 'Suspicious Person',
    camera: 'CAM-102 (Plaza West)',
    sector: 'Sector 1 (Downtown)',
    threatScore: 84,
    behavior: 'Rapid Directional Shift & Panic Sprinting from Crowd',
    clothing: 'Red Jacket, Grey Sweatpants',
    gaitAnomaly: 'High-Velocity Panic Gait (4.6 m/s)',
    models: ['MediaPipe-Pose', 'GaitAnalyzer-v3'],
    image: '/assets/cctv_pedestrians_walking.jpg',
    status: 'ACTIVE_TRACKING',
    timestamp: '12:32:45 PM',
    confidence: '92.4%'
  },
  {
    id: 'THREAT-908',
    category: 'Suspicious Person',
    camera: 'CAM-105 (Waterfront)',
    sector: 'Sector 5 (Waterfront)',
    threatScore: 76,
    behavior: 'Unattended Object Abandonment (Bag left 14 mins)',
    clothing: 'Dark Blue Windbreaker • Black Duffel Bag',
    gaitAnomaly: 'Quick Egress after Object Drop',
    models: ['AbandonedObject-AE', 'SAM-Segmenter'],
    image: '/assets/cctv_crowd_plaza.jpg',
    status: 'POLICE_PINGED',
    timestamp: '12:28:30 PM',
    confidence: '91.0%'
  }
];

export const SUSPICIOUS_PERSON_TARGETS = DETECTED_THREATS;

export const AUTOMATED_REPORTS = [
  {
    id: 'REP-2026-0908',
    title: 'CRITICAL THREAT REPORT: Armed Robbery & Vault Breach Alert',
    generatedTime: '2026-09-08 11:05:00 UTC',
    sector: 'Sector 2 (Financial District & Hub)',
    cameraId: 'CAM-104',
    threatLevel: 'CRITICAL',
    pedestrianCountAtIncident: 312,
    suspectId: 'THREAT-901',
    summary: 'AI Vision Engine detected armed masked suspects breaching Vault Perimeter with idling getaway sedan. MARL drone SkyGuard Alpha redirected to track threat.',
    recommendedDispatch: 'Police Unit #101 + PatrolBot Sentinel 1',
    status: 'AUTOMATICALLY_FILED'
  },
  {
    id: 'REP-2026-0907',
    title: 'VEHICLE COLLISION & CRASH THREAT REPORT',
    generatedTime: '2026-09-08 10:58:14 UTC',
    sector: 'Sector 1 (Central Plaza Intersect)',
    cameraId: 'CAM-101',
    threatLevel: 'CRITICAL',
    pedestrianCountAtIncident: 312,
    suspectId: 'THREAT-902',
    summary: 'High-impact t-bone collision detected between Blue Sedan and Silver SUV. Airbag deployment and radiator steam flagged; emergency green wave triggered.',
    recommendedDispatch: 'Dispatch Police Rapid Unit #102 + EMS Medic #03',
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
