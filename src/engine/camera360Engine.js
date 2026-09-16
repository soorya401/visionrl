// VisionRL — 360-Degree Continuous Rotating Surveillance Camera Renderer Engine
// Includes Animated Human Movement, Gait Kinematics & MediaPipe Pose Skeletons

export function render360CameraFeed(canvas, camData, ptzState, options = {}) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;

  const pan = ptzState?.pan ?? camData.ptzAngle?.pan ?? 0;
  const tilt = ptzState?.tilt ?? camData.ptzAngle?.tilt ?? 0;
  const zoom = ptzState?.zoom ?? camData.ptzAngle?.zoom ?? 1;

  const tick = options.tick || 0;
  const showSkeletons = options.showSkeletons !== false;

  // Clear Canvas
  ctx.fillStyle = '#050711';
  ctx.fillRect(0, 0, width, height);

  // Calculate 360 Horizon Offset from Pan Angle
  const horizonY = height * 0.45 + tilt * 2;
  const panOffset = (pan % 360) * (width / 120);

  // 1. Draw Horizon & Sky Cyber Gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
  skyGrad.addColorStop(0, '#040714');
  skyGrad.addColorStop(1, '#0b132b');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, horizonY);

  // 2. Draw Distant Cyber Buildings
  ctx.fillStyle = '#10172a';
  for (let i = -5; i < 15; i++) {
    const buildingX = (i * 90 - (panOffset % 90) + width) % (width + 180) - 90;
    const bHeight = 80 + Math.sin(i * 1.5) * 40;
    ctx.fillRect(buildingX, horizonY - bHeight, 70, bHeight);

    // Windows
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

  // Grid Lines
  ctx.strokeStyle = 'rgba(6, 182, 212, 0.2)';
  ctx.lineWidth = 1;
  for (let x = -width; x < width * 2; x += 60) {
    const startX = x - (panOffset % 60);
    ctx.beginPath();
    ctx.moveTo(startX, horizonY);
    ctx.lineTo((startX - width / 2) * zoom * 2.5 + width / 2, height);
    ctx.stroke();
  }

  // 4. Draw Animated 3D Vehicles
  for (let v = 0; v < 4; v++) {
    const vProgress = (tick * 2 + v * 90) % 360;
    const vx = ((vProgress * 3 - panOffset) % width + width) % width;
    const vy = horizonY + 40 + v * 30;

    ctx.fillStyle = v % 2 === 0 ? 'rgba(6, 182, 212, 0.8)' : 'rgba(245, 158, 11, 0.8)';
    ctx.fillRect(vx, vy, 45 * zoom, 20 * zoom);
  }

  // 5. REALISTIC ANIMATED HUMAN MOVEMENT (Walking, Pacing, Sprinting)
  for (let p = 0; p < 8; p++) {
    const isSuspicious = p === 2 || p === 5;
    const isSprinting = p === 5;

    // Movement Physics
    let px, py, walkPhase;

    if (isSprinting) {
      // Sprinting Rapidly
      px = ((p * 110 + tick * 45 - panOffset) % width + width) % width;
      py = horizonY + 30 + (p % 3) * 35;
      walkPhase = tick * 18;
    } else if (isSuspicious) {
      // Pacing Back & Forth (Loitering)
      px = ((p * 110 + Math.sin(tick * 2) * 25 - panOffset) % width + width) % width;
      py = horizonY + 35;
      walkPhase = tick * 6;
    } else {
      // Regular Pedestrian Walking
      px = ((p * 110 + tick * 15 - panOffset) % width + width) % width;
      py = horizonY + 25 + (p % 3) * 35;
      walkPhase = tick * 10;
    }

    const scale = (0.7 + (py - horizonY) / (height - horizonY)) * zoom;
    const color = isSuspicious ? '#f43f5e' : '#10b981';

    // Draw Realistic Animated Human Figure / Skeleton
    drawAnimatedHuman(ctx, px, py, scale, walkPhase, color, showSkeletons, isSuspicious);
  }

  // 6. Draw 360 Radar Sweep Cone
  const sweepAngle = (tick * 2) % (Math.PI * 2);
  const sweepGrad = ctx.createRadialGradient(width / 2, height / 2, 10, width / 2, height / 2, 160);
  sweepGrad.addColorStop(0, 'rgba(6, 182, 212, 0.15)');
  sweepGrad.addColorStop(1, 'rgba(6, 182, 212, 0)');
  ctx.fillStyle = sweepGrad;
  ctx.beginPath();
  ctx.moveTo(width / 2, height / 2);
  ctx.arc(width / 2, height / 2, 160, sweepAngle, sweepAngle + 0.5);
  ctx.closePath();
  ctx.fill();

  // 7. Draw AI Bounding Box Overlays
  if (options.showBoxes !== false) {
    camData.detections.forEach((det, idx) => {
      const bx = ((idx * 160 + 80 - panOffset) % width + width) % width;
      const by = horizonY + 30 + (idx % 2) * 50;
      const bw = 90 * zoom;
      const bh = 70 * zoom;

      let color = '#06b6d4';
      if (det.type === 'Suspicious Person' || det.critical) color = '#f43f5e';
      else if (det.warning) color = '#f59e0b';

      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, bw, bh);

      // Label Tag
      ctx.fillStyle = color;
      ctx.fillRect(bx, by - 18 < 0 ? by : by - 18, 120, 18);
      ctx.fillStyle = '#000';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText(`${det.label}`, bx + 4, (by - 18 < 0 ? by : by - 18) + 13);
    });
  }

  // 8. Top 360 Compass Bar
  ctx.fillStyle = 'rgba(7, 9, 19, 0.85)';
  ctx.fillRect(0, 0, width, 24);
  ctx.strokeStyle = 'rgba(6, 182, 212, 0.4)';
  ctx.lineWidth = 1;
  ctx.strokeRect(0, 0, width, 24);

  ctx.font = '10px "Orbitron", sans-serif';
  ctx.fillStyle = '#38bdf8';
  const headingStr = `360° PAN: ${Math.round(pan % 360)}° | TILT: ${Math.round(tilt)}° | ZOOM: ${zoom.toFixed(1)}x`;
  ctx.fillText(headingStr, 12, 16);

  ctx.fillStyle = '#10b981';
  ctx.fillText(`HUMAN MOTION POSE TRACKING: ACTIVE`, width - 260, 16);
}

// Helper: Render Animated Human Figure with Walking/Running Gait Mechanics
function drawAnimatedHuman(ctx, x, y, scale, phase, color, showSkeleton, isSuspicious) {
  ctx.save();
  ctx.translate(x, y);

  const headRadius = 4 * scale;
  const bodyHeight = 18 * scale;
  const legLength = 16 * scale;
  const armLength = 12 * scale;

  // Leg swing angles based on sinusoidal gait phase
  const legAngle1 = Math.sin(phase) * 0.45;
  const legAngle2 = -legAngle1;

  // Arm swing angles (opposite to legs)
  const armAngle1 = -legAngle1 * 0.8;
  const armAngle2 = -armAngle1;

  ctx.strokeStyle = color;
  ctx.lineWidth = 2 * scale;
  ctx.fillStyle = color;

  // 1. Head
  ctx.beginPath();
  ctx.arc(0, -bodyHeight - headRadius, headRadius, 0, Math.PI * 2);
  ctx.fill();

  // 2. Torso Spine
  ctx.beginPath();
  ctx.moveTo(0, -bodyHeight);
  ctx.lineTo(0, 0);
  ctx.stroke();

  // 3. Left & Right Legs (Walking Animation)
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.sin(legAngle1) * legLength, Math.cos(legAngle1) * legLength);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.sin(legAngle2) * legLength, Math.cos(legAngle2) * legLength);
  ctx.stroke();

  // 4. Left & Right Arms (Swinging Animation)
  const shoulderY = -bodyHeight * 0.8;
  ctx.beginPath();
  ctx.moveTo(0, shoulderY);
  ctx.lineTo(Math.sin(armAngle1) * armLength, shoulderY + Math.cos(armAngle1) * armLength);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, shoulderY);
  ctx.lineTo(Math.sin(armAngle2) * armLength, shoulderY + Math.cos(armAngle2) * armLength);
  ctx.stroke();

  // 5. MediaPipe Pose Keypoints (Glowing Dots on Joints)
  if (showSkeleton) {
    ctx.fillStyle = '#06b6d4';
    // Shoulders
    ctx.fillRect(-2 * scale, shoulderY - 2, 4 * scale, 4 * scale);
    // Hips
    ctx.fillRect(-2 * scale, -2, 4 * scale, 4 * scale);
    // Knees/Feet
    ctx.fillStyle = isSuspicious ? '#f43f5e' : '#34d399';
    ctx.beginPath();
    ctx.arc(Math.sin(legAngle1) * legLength, Math.cos(legAngle1) * legLength, 2 * scale, 0, Math.PI * 2);
    ctx.arc(Math.sin(legAngle2) * legLength, Math.cos(legAngle2) * legLength, 2 * scale, 0, Math.PI * 2);
    ctx.fill();
  }

  // Velocity Vector Arrow for suspicious subjects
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
