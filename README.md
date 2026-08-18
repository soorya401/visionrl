# VisionRL — AI-Powered Smart City Surveillance & Autonomous Urban Intelligence Platform

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![MARL Architecture](https://img.shields.io/badge/Reinforcement%20Learning-MAPPO%20%7C%20QMIX%20%7C%20PPO-06B6D4)](#marl-architecture)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**VisionRL** is a next-generation AI-powered Smart City Surveillance Platform that combines Computer Vision, Deep Learning, Predictive Analytics, and Multi-Agent Reinforcement Learning (MARL) to create an autonomous urban monitoring and decision-making ecosystem.

Unlike static CCTV systems, VisionRL intelligently analyzes live camera streams, detects real-time anomalies (crowd violence, fire/smoke, abandoned objects, illegal parking), predicts spatial-temporal crime hotspots, coordinates surveillance resources dynamically, and provides autonomous emergency dispatch.

---

## 🌟 Key Features & AI Modules

1. **👁️ Live Command Center Matrix**: Multi-camera grid featuring real-time YOLOv8 & RT-DETR object detection overlays, ANPR license plate recognition, action recognition (SlowFast-3D), and PTZ manual override.
2. **🏙️ Smart City Digital Twin**: 60 FPS HTML5 Canvas interactive 2D/3D map grid rendering turning PTZ camera FOV cones, airborne police drone vectors, ground patrol robots, dynamic traffic flows, and risk heatmaps.
3. **🤖 Vision-Based MARL Agent Simulator**: Multi-Agent Reinforcement Learning engine (MAPPO, QMIX, PPO, SAC) optimizing coverage while minimizing camera movement energy and emergency response time.
4. **🧠 AI Neural Model Studio**: Retrain and fine-tune neural model weights (YOLOv8, RT-DETR, SAM, Spatial-GNN) with live loss ($\mathcal{L}_{\text{box}}$) and mAP@0.5 convergence graphs.
5. **⚡ Synthetic AI Threat Generator**: Benchmark AI safety and detection resilience against synthetic urban scenarios (*Vehicle Collisions*, *Unattended Packages*, *Crowd Altercations*).
6. **🛸 Drone Swarm Telemetry Hub**: Airborne fleet tracking with dual optical RGB / Thermal IR sensing modes and automatic recall protocols.
7. **🚦 Traffic Signal Optimizer**: Dynamic signal override establishing emergency green wave corridors for police, fire, and medical responders.
8. **🔮 Predictive Intelligence (GNN)**: 24-Hour spatial-temporal risk horizon forecasting for crime hotspots and traffic bottlenecks.
9. **🚨 Emergency Resource Allocation**: Automated nearest-unit finder and ETA pathfinding for Police, Fire, Ambulance, and Drone units.
10. **🔍 Explainable AI (XAI)**: Transparent SHAP feature attribution weights, risk formulas, and safety guardrail checks.
11. **💬 Operator AI Command Assistant**: Conversational LLM assistant processing natural language queries and automated dispatch execution.
12. **📊 Incident Intelligence**: Multi-modal evidence timeline, severity index scoring, and historical trend reporting.

---

## 🚀 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- `npm` or `yarn`

### Installation & Local Run

```bash
# Clone the repository
git clone https://github.com/soorya401/VisionRL.git

# Change directory
cd VisionRL

# Install dependencies
npm install

# Launch local development server
npm run dev
```

Open your browser and navigate to `http://localhost:5173/`.

### Building for Production

```bash
npm run build
```

---

## 🛠️ Technology Stack

- **Frontend**: React 19, Vite, HTML5 Canvas Engine
- **Styling**: Vanilla CSS (Cybernetic Dark Design System, Glassmorphism, Neon HUD Accents)
- **Icons**: Lucide React
- **Typography**: Google Fonts (Orbitron, Inter, JetBrains Mono)
- **Computer Vision & AI Frameworks**: YOLOv8, RT-DETR, SAM, MediaPipe, SlowFast-3D, MAPPO, QMIX, Temporal Transformers & Spatial Graph Neural Networks (GNN).

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
