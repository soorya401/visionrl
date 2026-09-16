// VisionRL — Computer Vision Bounding Box & Pedestrian HUD Overlay Engine

export function drawVisionOverlays(ctx, width, height, detections = [], options = {}) {
  const { 
    showBoundingBoxes = true, 
    showLabels = true, 
    showHeatmap = false, 
    activeModel = 'YOLOv8',
    pedestrianCount = 312,
    suspiciousCount = 2
  } = options;

  if (showHeatmap) {
    // Draw synthetic heat map overlay
    const gradient = ctx.createRadialGradient(width * 0.45, height * 0.5, 20, width * 0.45, height * 0.5, width * 0.35);
    gradient.addColorStop(0, 'rgba(244, 63, 94, 0.45)');
    gradient.addColorStop(0.5, 'rgba(245, 158, 11, 0.25)');
    gradient.addColorStop(1, 'rgba(6, 182, 212, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  }

  // Draw Top Pedestrian Counter & Suspicious Target HUD Bar
  ctx.fillStyle = 'rgba(7, 9, 19, 0.85)';
  ctx.fillRect(10, 10, 360, 32);
  ctx.strokeStyle = suspiciousCount > 0 ? 'rgba(244, 63, 94, 0.8)' : 'rgba(6, 182, 212, 0.6)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(10, 10, 360, 32);

  ctx.font = '11px "JetBrains Mono", monospace';
  ctx.fillStyle = '#38bdf8';
  ctx.fillText(`PEDESTRIAN COUNT: ${pedestrianCount}`, 20, 30);

  if (suspiciousCount > 0) {
    ctx.fillStyle = '#f43f5e';
    ctx.fillText(`⚠️ SUSPICIOUS TARGETS: ${suspiciousCount}`, 200, 30);
  }

  if (!showBoundingBoxes) return;

  detections.forEach(det => {
    const [x, y, w, h] = det.bbox || [100, 100, 150, 100];
    
    // Choose neon color based on detection type/severity
    let color = '#06b6d4'; // cyan default
    if (det.type === 'Suspicious Person') color = '#f43f5e'; // rose red
    else if (det.critical) color = '#f43f5e'; 
    else if (det.alert) color = '#f43f5e';
    else if (det.warning) color = '#f59e0b'; // amber
    else if (det.type === 'ANPR') color = '#10b981'; // emerald green

    // Draw Bounding Box Corner Brackets
    ctx.strokeStyle = color;
    ctx.lineWidth = det.type === 'Suspicious Person' ? 2.5 : 2;
    const cornerSize = 14;

    // Outer rectangle fill
    ctx.fillStyle = color === '#f43f5e' ? 'rgba(244, 63, 94, 0.16)' : 'rgba(6, 182, 212, 0.08)';
    ctx.fillRect(x, y, w, h);

    // Top-Left Corner
    ctx.beginPath();
    ctx.moveTo(x, y + cornerSize);
    ctx.lineTo(x, y);
    ctx.lineTo(x + cornerSize, y);
    ctx.stroke();

    // Top-Right Corner
    ctx.beginPath();
    ctx.moveTo(x + w - cornerSize, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, y + cornerSize);
    ctx.stroke();

    // Bottom-Left Corner
    ctx.beginPath();
    ctx.moveTo(x, y + h - cornerSize);
    ctx.lineTo(x, y + h);
    ctx.lineTo(x + cornerSize, y + h);
    ctx.stroke();

    // Bottom-Right Corner
    ctx.beginPath();
    ctx.moveTo(x + w - cornerSize, y + h);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x + w, y + h - cornerSize);
    ctx.stroke();

    // If Suspicious Person: draw target reticle crosshairs!
    if (det.type === 'Suspicious Person') {
      const centerX = x + w / 2;
      const centerY = y + h / 2;
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 16, 0, Math.PI * 2);
      ctx.moveTo(centerX - 24, centerY);
      ctx.lineTo(centerX + 24, centerY);
      ctx.moveTo(centerX, centerY - 24);
      ctx.lineTo(centerX, centerY + 24);
      ctx.stroke();
    }

    if (showLabels) {
      // Draw HUD Tag Label
      const labelText = `${det.label} [${(det.confidence * 100).toFixed(0)}%]`;
      ctx.font = '11px "JetBrains Mono", monospace';
      const textWidth = ctx.measureText(labelText).width;

      ctx.fillStyle = color;
      ctx.fillRect(x, y - 22 < 0 ? y : y - 22, textWidth + 12, 22);

      ctx.fillStyle = '#000000';
      ctx.fontWeight = 'bold';
      ctx.fillText(labelText, x + 6, (y - 22 < 0 ? y : y - 22) + 15);
    }
  });

  // Draw Camera Telemetry Overlay Header
  ctx.font = '10px "Orbitron", sans-serif';
  ctx.fillStyle = 'rgba(6, 182, 212, 0.9)';
  ctx.fillText(`MODEL: ${activeModel} | REALTIME COUNTER ACTIVE | 60 FPS`, 12, height - 14);
}
