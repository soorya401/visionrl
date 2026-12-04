// VisionRL — Dual-Mode Optical CCTV + 360° Kinematic Surveillance Renderer Engine
// Supports Real CCTV Optical Streams, Thermal IR Filter, MediaPipe Pose Skeletons,
// SAM Segmentation Masks, SlowFast Motion Vectors & 360° Radar Simulation

const imageCache = new Map();

function getCachedImage(src) {
  if (!src) return null;
  let entry = imageCache.get(src);
  if (!entry) {
    const img = new Image();
    entry = { img, loaded: false, error: false };
    img.onload = () => {
      entry.loaded = true;
    };
    img.onerror = () => {
      entry.error = true;
    };
    img.src = src;
    imageCache.set(src, entry);
  }
  return entry;
}

export function render360CameraFeed(canvas, camData, ptzState, options = {}) {
  if (!canvas || !camData) return;
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;

  const pan = ptzState?.pan ?? camData.ptzAngle?.pan ?? 0;
  const tilt = ptzState?.tilt ?? camData.ptzAngle?.tilt ?? 0;
  const zoom = ptzState?.zoom ?? camData.ptzAngle?.zoom ?? 1;

  const tick = options.tick || 0;
  const showSkeletons = options.showSkeletons !== false;
  const showBoxes = options.showBoxes !== false;
  const showHeatmap = Boolean(options.showHeatmap);
  const thermalMode = Boolean(options.thermalMode);
  const activeModel = options.activeModel || 'YOLOv8';
  const renderMode = options.renderMode || (camData.feedUrl || options.overrideImage ? 'optical' : 'radar');
  const imageSrc = options.overrideImage || camData.feedUrl;
  const detections = options.overrideDetections || camData.detections || [];

  ctx.save();
  ctx.fillStyle = '#050711';
  ctx.fillRect(0, 0, width, height);

  const imgEntry = renderMode === 'optical' ? getCachedImage(imageSrc) : null;
  const useOptical = renderMode === 'optical' && imgEntry && imgEntry.loaded && !imgEntry.error;

  if (useOptical) {
    renderOpticalFeed(ctx, imgEntry.img, width, height, pan, tilt, zoom, thermalMode, showHeatmap, tick);
    if (showBoxes) {
      renderOpticalDetections(ctx, detections, width, height, pan, tilt, zoom, activeModel, showSkeletons, tick);
    }
  } else {
    renderSyntheticRadarFeed(ctx, camData, detections, width, height, pan, tilt, zoom, showBoxes, showSkeletons, showHeatmap, activeModel, tick);
  }

  // Subtle CRT / Sensor Scanlines
  ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
  for (let sy = 0; sy < height; sy += 4) {
    ctx.fillRect(0, sy, width, 1);
  }

  // Center Tactical Crosshair
  ctx.strokeStyle = thermalMode ? 'rgba(251, 191, 36, 0.35)' : 'rgba(6, 182, 212, 0.28)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 14, height / 2);
  ctx.lineTo(width / 2 - 4, height / 2);
  ctx.moveTo(width / 2 + 4, height / 2);
  ctx.lineTo(width / 2 + 14, height / 2);
  ctx.moveTo(width / 2, height / 2 - 14);
  ctx.lineTo(width / 2, height / 2 - 4);
  ctx.moveTo(width / 2, height / 2 + 4);
  ctx.lineTo(width / 2, height / 2 + 14);
  ctx.stroke();

  // Top Telemetry Bar
  ctx.fillStyle = 'rgba(5, 8, 17, 0.84)';
  ctx.fillRect(0, 0, width, 24);
  ctx.strokeStyle = camData.anomalyDetected ? 'rgba(244, 63, 94, 0.55)' : 'rgba(6, 182, 212, 0.4)';
  ctx.lineWidth = 1;
  ctx.strokeRect(0, 0, width, 24);

  ctx.font = '10px "Orbitron", sans-serif';
  ctx.fillStyle = '#38bdf8';
  const headingStr = `PAN ${Math.round(((pan % 360) + 360) % 360)}° | TILT ${Math.round(tilt)}° | ${zoom.toFixed(1)}x`;
  ctx.fillText(headingStr, 10, 16);

  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = thermalMode ? '#fbbf24' : '#34d399';
  const modeTag = `${useOptical ? (thermalMode ? 'THERMAL-IR' : 'OPTICAL-4K') : '360° RADAR'} • ${activeModel}`;
  const textWidth = ctx.measureText(modeTag).width;
  ctx.fillText(modeTag, width - textWidth - 10, 16);

  // Bottom REC + FPS Telemetry Strip
  ctx.fillStyle = 'rgba(5, 8, 17, 0.72)';
  ctx.fillRect(0, height - 20, width, 20);
  const pulse = Math.sin(tick * 4) > 0;
  ctx.fillStyle = pulse ? '#f43f5e' : 'rgba(244, 63, 94, 0.35)';
  ctx.beginPath();
  ctx.arc(12, height - 10, 3.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = '9px "JetBrains Mono", monospace';
  ctx.fillStyle = '#cbd5e1';
  ctx.fillText(`REC LIVE • ${camData.id} • ${camData.fps || 60} FPS • DETECTIONS: ${detections.length}`, 22, height - 7);

  ctx.restore();
}

function getOpticalTransform(width, height, pan, tilt, zoom) {
  const effectiveZoom = Math.max(1, Math.min(3.5, 1 + (zoom - 1) * 0.25));
  const maxPanShift = ((effectiveZoom - 1) * width) / 2;
  const normalizedPan = Math.sin((pan * Math.PI) / 180);
  const offsetX = normalizedPan * Math.max(18, maxPanShift);
  const offsetY = Math.max(-35, Math.min(35, tilt * 1.1));
  return { effectiveZoom, offsetX, offsetY };
}

function mapBoxToViewport(x, y, w, h, width, height, effectiveZoom, offsetX, offsetY) {
  const cx = width / 2;
  const cy = height / 2;
  return {
    x: cx + (x - cx) * effectiveZoom + offsetX,
    y: cy + (y - cy) * effectiveZoom + offsetY,
    w: w * effectiveZoom,
    h: h * effectiveZoom
  };
}

function renderOpticalFeed(ctx, img, width, height, pan, tilt, zoom, thermalMode, showHeatmap, tick) {
  const { effectiveZoom, offsetX, offsetY } = getOpticalTransform(width, height, pan, tilt, zoom);
  const drawW = width * effectiveZoom;
  const drawH = height * effectiveZoom;
  const drawX = (width - drawW) / 2 + offsetX;
  const drawY = (height - drawH) / 2 + offsetY;

  ctx.save();
  if (thermalMode) {
    ctx.filter = 'contrast(1.45) saturate(2.1) hue-rotate(190deg) brightness(0.92)';
  } else {
    ctx.filter = 'contrast(1.06) brightness(0.95)';
  }
  ctx.drawImage(img, drawX, drawY, drawW, drawH);
  ctx.restore();

  if (thermalMode) {
    const thermGrad = ctx.createLinearGradient(0, 0, width, height);
    thermGrad.addColorStop(0, 'rgba(30, 27, 75, 0.28)');
    thermGrad.addColorStop(0.5, 'rgba(217, 70, 239, 0.14)');
    thermGrad.addColorStop(1, 'rgba(245, 158, 11, 0.22)');
    ctx.fillStyle = thermGrad;
    ctx.fillRect(0, 0, width, height);
  }

  if (showHeatmap) {
    const hx = width * (0.5 + Math.sin(tick * 0.6) * 0.12);
    const hy = height * 0.56;
    const heatGrad = ctx.createRadialGradient(hx, hy, 12, hx, hy, 145);
    heatGrad.addColorStop(0, 'rgba(244, 63, 94, 0.42)');
    heatGrad.addColorStop(0.5, 'rgba(245, 158, 11, 0.22)');
    heatGrad.addColorStop(1, 'rgba(6, 182, 212, 0)');
    ctx.fillStyle = heatGrad;
    ctx.fillRect(0, 0, width, height);
  }
}

function renderOpticalDetections(ctx, detections, width, height, pan, tilt, zoom, activeModel, showSkeletons, tick) {
  const { effectiveZoom, offsetX, offsetY } = getOpticalTransform(width, height, pan, tilt, zoom);

  detections.forEach((det, idx) => {
    let rawX, rawY, rawW, rawH;
    if (Array.isArray(det.box)) {
      // Normalized 0..1000 space (ACCIDENT_PHASES & REAL_WALKING_DETECTIONS)
      rawX = (det.box[0] / 1000) * width;
      rawY = (det.box[1] / 1000) * height;
      rawW = (det.box[2] / 1000) * width;
      rawH = (det.box[3] / 1000) * height;
    } else if (Array.isArray(det.bbox)) {
      // 640x360 space
      rawX = (det.bbox[0] / 640) * width;
      rawY = (det.bbox[1] / 360) * height;
      rawW = (det.bbox[2] / 640) * width;
      rawH = (det.bbox[3] / 360) * height;
    } else {
      return;
    }

    const { x, y, w, h } = mapBoxToViewport(rawX, rawY, rawW, rawH, width, height, effectiveZoom, offsetX, offsetY);

    let color = det.color || '#06b6d4';
    if (det.critical || det.type === 'Collision' || det.type === 'Suspicious Person') {
      color = '#f43f5e';
    } else if (det.warning) {
      color = '#f59e0b';
    } else if (det.strobe) {
      color = Math.sin(tick * 8) > 0 ? '#3b82f6' : '#f43f5e';
    }

    // SAM Segmentation mask tint
    if (activeModel === 'SAM-Segmentation') {
      ctx.fillStyle = hexToRgba(color, 0.22);
      ctx.fillRect(x, y, w, h);
    } else if (activeModel === 'AutoEncoder-AE' && (det.critical || det.warning)) {
      const pulseAlpha = 0.16 + Math.abs(Math.sin(tick * 4)) * 0.18;
      ctx.fillStyle = hexToRgba('#f43f5e', pulseAlpha);
      ctx.fillRect(x, y, w, h);
    }

    // Crisp bounding box + tactical corner brackets
    ctx.strokeStyle = hexToRgba(color, 0.45);
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, w, h);

    const corner = Math.min(12, w * 0.25, h * 0.25);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    // Top-left
    ctx.moveTo(x, y + corner); ctx.lineTo(x, y); ctx.lineTo(x + corner, y);
    // Top-right
    ctx.moveTo(x + w - corner, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + corner);
    // Bottom-left
    ctx.moveTo(x, y + h - corner); ctx.lineTo(x, y + h); ctx.lineTo(x + corner, y + h);
    // Bottom-right
    ctx.moveTo(x + w - corner, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h - corner);
    ctx.stroke();

    // SlowFast-3D Motion Vector Arrow
    if (activeModel === 'SlowFast-3D') {
      const vx = Math.cos(tick * 1.5 + idx) * 18;
      const vy = Math.sin(tick * 1.5 + idx) * 8;
      const cx = x + w / 2;
      const cy = y + h / 2;
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + vx, cy + vy);
      ctx.stroke();
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(cx + vx, cy + vy, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // MediaPipe Pose Skeleton overlay if present
    if (showSkeletons && det.pose) {
      drawPoseSkeleton(ctx, det.pose, width, height, effectiveZoom, offsetX, offsetY);
    }

    // Compact label pill
    const labelText = det.confidence
      ? `${det.label} [${Math.round(det.confidence * 100)}%]`
      : det.label;
    ctx.font = 'bold 9px "JetBrains Mono", monospace';
    const pillW = Math.min(width - x - 4, ctx.measureText(labelText).width + 10);
    const pillY = y - 16 < 26 ? y + 2 : y - 16;

    ctx.fillStyle = color;
    ctx.fillRect(x, pillY, Math.max(40, pillW), 15);
    ctx.fillStyle = '#030712';
    ctx.fillText(labelText, x + 5, pillY + 11, Math.max(32, pillW - 8));
  });
}

function drawPoseSkeleton(ctx, pose, width, height, effectiveZoom, offsetX, offsetY) {
  const pt = ([nx, ny]) => {
    const p = mapBoxToViewport((nx / 1000) * width, (ny / 1000) * height, 0, 0, width, height, effectiveZoom, offsetX, offsetY);
    return [p.x, p.y];
  };

  const head = pt(pose.head);
  const [lSh, rSh] = pose.shoulders.map(pt);
  const [lHip, rHip] = pose.hips.map(pt);
  const [lKnee, rKnee] = pose.knees.map(pt);
  const [lFoot, rFoot] = pose.feet.map(pt);

  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(head[0], head[1]);
  ctx.lineTo((lSh[0] + rSh[0]) / 2, (lSh[1] + rSh[1]) / 2);
  ctx.moveTo(lSh[0], lSh[1]); ctx.lineTo(rSh[0], rSh[1]);
  ctx.moveTo(lSh[0], lSh[1]); ctx.lineTo(lHip[0], lHip[1]);
  ctx.moveTo(rSh[0], rSh[1]); ctx.lineTo(rHip[0], rHip[1]);
  ctx.moveTo(lHip[0], lHip[1]); ctx.lineTo(rHip[0], rHip[1]);
  ctx.moveTo(lHip[0], lHip[1]); ctx.lineTo(lKnee[0], lKnee[1]); ctx.lineTo(lFoot[0], lFoot[1]);
  ctx.moveTo(rHip[0], rHip[1]); ctx.lineTo(rKnee[0], rKnee[1]); ctx.lineTo(rFoot[0], rFoot[1]);
  ctx.stroke();

  ctx.fillStyle = '#38bdf8';
  [head, lSh, rSh, lHip, rHip, lKnee, rKnee, lFoot, rFoot].forEach(([px, py]) => {
    ctx.beginPath();
    ctx.arc(px, py, 2.2, 0, Math.PI * 2);
    ctx.fill();
  });
}

function renderSyntheticRadarFeed(ctx, camData, detections, width, height, pan, tilt, zoom, showBoxes, showSkeletons, showHeatmap, activeModel, tick) {
  const horizonY = height * 0.45 + tilt * 2;
  const panOffset = (pan % 360) * (width / 120);

  // 1. Horizon & Sky Cyber Gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
  skyGrad.addColorStop(0, '#040714');
  skyGrad.addColorStop(1, '#0b132b');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, horizonY);

  // 2. Distant Cyber Buildings
  ctx.fillStyle = '#10172a';
  for (let i = -5; i < 15; i++) {
    const buildingX = (i * 90 - (panOffset % 90) + width) % (width + 180) - 90;
    const bHeight = 80 + Math.sin(i * 1.5) * 40;
    ctx.fillRect(buildingX, horizonY - bHeight, 70, bHeight);

    ctx.fillStyle = 'rgba(6, 182, 212, 0.25)';
    for (let wy = horizonY - bHeight + 10; wy < horizonY - 10; wy += 15) {
      for (let wx = buildingX + 8; wx < buildingX + 60; wx += 14) {
        if ((wx + wy + i) % 3 === 0) {
          ctx.fillRect(wx, wy, 6, 8);
        }
      }
    }
    ctx.fillStyle = '#10172a';
  }

  // 3. Ground Perspective
  const groundGrad = ctx.createLinearGradient(0, horizonY, 0, height);
  groundGrad.addColorStop(0, '#080d1e');
  groundGrad.addColorStop(1, '#02040a');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, horizonY, width, height - horizonY);

  ctx.strokeStyle = 'rgba(6, 182, 212, 0.2)';
  ctx.lineWidth = 1;
  for (let x = -width; x < width * 2; x += 60) {
    const startX = x - (panOffset % 60);
    ctx.beginPath();
    ctx.moveTo(startX, horizonY);
    ctx.lineTo((startX - width / 2) * zoom * 2.5 + width / 2, height);
    ctx.stroke();
  }

  // 4. Animated 3D Vehicles
  for (let v = 0; v < 4; v++) {
    const vProgress = (tick * 2 + v * 90) % 360;
    const vx = ((vProgress * 3 - panOffset) % width + width) % width;
    const vy = horizonY + 40 + v * 30;
    ctx.fillStyle = v % 2 === 0 ? 'rgba(6, 182, 212, 0.8)' : 'rgba(245, 158, 11, 0.8)';
    ctx.fillRect(vx, vy, 45 * Math.min(2.2, zoom), 20 * Math.min(2.2, zoom));
  }

  // 5. Animated Human Movement
  for (let p = 0; p < 8; p++) {
    const isSuspicious = p === 2 || p === 5;
    const isSprinting = p === 5;

    let px, py, walkPhase;
    if (isSprinting) {
      px = ((p * 110 + tick * 45 - panOffset) % width + width) % width;
      py = horizonY + 30 + (p % 3) * 35;
      walkPhase = tick * 18;
    } else if (isSuspicious) {
      px = ((p * 110 + Math.sin(tick * 2) * 25 - panOffset) % width + width) % width;
      py = horizonY + 35;
      walkPhase = tick * 6;
    } else {
      px = ((p * 110 + tick * 15 - panOffset) % width + width) % width;
      py = horizonY + 25 + (p % 3) * 35;
      walkPhase = tick * 10;
    }

    const scale = (0.7 + (py - horizonY) / (height - horizonY)) * Math.min(2, zoom);
    const color = isSuspicious ? '#f43f5e' : '#10b981';
    drawAnimatedHuman(ctx, px, py, scale, walkPhase, color, showSkeletons, isSuspicious);
  }

  // 6. 360 Radar Sweep Cone
  const sweepAngle = (tick * 2) % (Math.PI * 2);
  const sweepGrad = ctx.createRadialGradient(width / 2, height / 2, 10, width / 2, height / 2, 160);
  sweepGrad.addColorStop(0, 'rgba(6, 182, 212, 0.16)');
  sweepGrad.addColorStop(1, 'rgba(6, 182, 212, 0)');
  ctx.fillStyle = sweepGrad;
  ctx.beginPath();
  ctx.moveTo(width / 2, height / 2);
  ctx.arc(width / 2, height / 2, 160, sweepAngle, sweepAngle + 0.5);
  ctx.closePath();
  ctx.fill();

  if (showHeatmap) {
    const heatGrad = ctx.createRadialGradient(width * 0.52, height * 0.62, 10, width * 0.52, height * 0.62, 130);
    heatGrad.addColorStop(0, 'rgba(244, 63, 94, 0.35)');
    heatGrad.addColorStop(1, 'rgba(244, 63, 94, 0)');
    ctx.fillStyle = heatGrad;
    ctx.fillRect(0, 0, width, height);
  }

  // 7. AI Bounding Box Overlays
  if (showBoxes) {
    detections.forEach((det, idx) => {
      const bx = ((idx * 160 + 80 - panOffset) % width + width) % width;
      const by = horizonY + 30 + (idx % 2) * 50;
      const bw = 90 * Math.min(2, zoom);
      const bh = 70 * Math.min(2, zoom);

      let color = '#06b6d4';
      if (det.type === 'Suspicious Person' || det.critical) color = '#f43f5e';
      else if (det.warning) color = '#f59e0b';

      if (activeModel === 'SAM-Segmentation') {
        ctx.fillStyle = hexToRgba(color, 0.2);
        ctx.fillRect(bx, by, bw, bh);
      }

      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, bw, bh);

      ctx.fillStyle = color;
      const pillY = by - 18 < 26 ? by : by - 18;
      ctx.fillRect(bx, pillY, 135, 16);
      ctx.fillStyle = '#000';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText(det.label, bx + 4, pillY + 12, 128);
    });
  }
}

function hexToRgba(hex, alpha) {
  if (!hex || !hex.startsWith('#') || (hex.length !== 7 && hex.length !== 4)) {
    return `rgba(6, 182, 212, ${alpha})`;
  }
  let r, g, b;
  if (hex.length === 4) {
    r = parseInt(hex[1] + hex[1], 16);
    g = parseInt(hex[2] + hex[2], 16);
    b = parseInt(hex[3] + hex[3], 16);
  } else {
    r = parseInt(hex.slice(1, 3), 16);
    g = parseInt(hex.slice(3, 5), 16);
    b = parseInt(hex.slice(5, 7), 16);
  }
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Helper: Render Animated Human Figure with Walking/Running Gait Mechanics
function drawAnimatedHuman(ctx, x, y, scale, phase, color, showSkeleton, isSuspicious) {
  ctx.save();
  ctx.translate(x, y);

  const headRadius = 4 * scale;
  const bodyHeight = 18 * scale;
  const legLength = 16 * scale;
  const armLength = 12 * scale;

  const legAngle1 = Math.sin(phase) * 0.45;
  const legAngle2 = -legAngle1;
  const armAngle1 = -legAngle1 * 0.8;
  const armAngle2 = -armAngle1;

  ctx.strokeStyle = color;
  ctx.lineWidth = 2 * scale;
  ctx.fillStyle = color;

  ctx.beginPath();
  ctx.arc(0, -bodyHeight - headRadius, headRadius, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, -bodyHeight);
  ctx.lineTo(0, 0);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.sin(legAngle1) * legLength, Math.cos(legAngle1) * legLength);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.sin(legAngle2) * legLength, Math.cos(legAngle2) * legLength);
  ctx.stroke();

  const shoulderY = -bodyHeight * 0.8;
  ctx.beginPath();
  ctx.moveTo(0, shoulderY);
  ctx.lineTo(Math.sin(armAngle1) * armLength, shoulderY + Math.cos(armAngle1) * armLength);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, shoulderY);
  ctx.lineTo(Math.sin(armAngle2) * armLength, shoulderY + Math.cos(armAngle2) * armLength);
  ctx.stroke();

  if (showSkeleton) {
    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(-2 * scale, shoulderY - 2, 4 * scale, 4 * scale);
    ctx.fillRect(-2 * scale, -2, 4 * scale, 4 * scale);
    ctx.fillStyle = isSuspicious ? '#f43f5e' : '#34d399';
    ctx.beginPath();
    ctx.arc(Math.sin(legAngle1) * legLength, Math.cos(legAngle1) * legLength, 2 * scale, 0, Math.PI * 2);
    ctx.arc(Math.sin(legAngle2) * legLength, Math.cos(legAngle2) * legLength, 2 * scale, 0, Math.PI * 2);
    ctx.fill();
  }

  if (isSuspicious) {
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -bodyHeight - 12);
    ctx.lineTo(15, -bodyHeight - 12);
    ctx.lineTo(10, -bodyHeight - 16);
    ctx.moveTo(15, -bodyHeight - 12);
    ctx.lineTo(10, -bodyHeight - 8);
    ctx.stroke();
  }

  ctx.restore();
}
