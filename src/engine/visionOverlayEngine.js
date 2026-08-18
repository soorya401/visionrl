// VisionRL — Computer Vision Bounding Box Overlay Engine

export function drawVisionOverlays(ctx, width, height, detections = [], options = {}) {
  const { showBoundingBoxes = true, showLabels = true, showHeatmap = false, activeModel = 'YOLOv8' } = options;

  if (showHeatmap) {
    // Draw synthetic heat map overlay
    const gradient = ctx.createRadialGradient(width * 0.45, height * 0.5, 20, width * 0.45, height * 0.5, width * 0.35);
    gradient.addColorStop(0, 'rgba(244, 63, 94, 0.45)');
    gradient.addColorStop(0.5, 'rgba(245, 158, 11, 0.25)');
    gradient.addColorStop(1, 'rgba(6, 182, 212, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  }

  if (!showBoundingBoxes) return;

  detections.forEach(det => {
    const [x, y, w, h] = det.bbox || [100, 100, 150, 100];
    
    // Choose neon color based on detection type/severity
    let color = '#06b6d4'; // cyan default
    if (det.critical) color = '#f43f5e'; // rose red
    else if (det.alert) color = '#f43f5e';
    else if (det.warning) color = '#f59e0b'; // amber
    else if (det.type === 'ANPR') color = '#10b981'; // emerald green

    // Draw Bounding Box Corner Brackets
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    const cornerSize = 14;

    // Outer rectangle (transparent fill)
    ctx.fillStyle = color === '#f43f5e' ? 'rgba(244, 63, 94, 0.12)' : 'rgba(6, 182, 212, 0.08)';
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

    if (showLabels) {
      // Draw HUD Tag Label
      const labelText = `${det.label} [${(det.confidence * 100).toFixed(0)}%]`;
      ctx.font = '11px "JetBrains Mono", monospace';
      const textWidth = ctx.measureText(labelText).width;

      ctx.fillStyle = color;
      ctx.fillRect(x, y - 20 < 0 ? y : y - 20, textWidth + 12, 20);

      ctx.fillStyle = '#000000';
      ctx.fontWeight = 'bold';
      ctx.fillText(labelText, x + 6, (y - 20 < 0 ? y : y - 20) + 14);
    }
  });

  // Draw Camera Telemetry Overlay Header
  ctx.font = '10px "Orbitron", sans-serif';
  ctx.fillStyle = 'rgba(6, 182, 212, 0.9)';
  ctx.fillText(`MODEL: ${activeModel} | FPS: 60 | LATENCY: 12ms`, 12, height - 14);
}
