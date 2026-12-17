import { CANVAS_HEIGHT, CANVAS_WIDTH, COLORS, HOLD_TO_CHART_SEC } from './constants.js';
import { evaluateSightlines } from './logic.js';
import { getTargetAngle } from './sextant.js';

export function renderGame(ctx, state, timeSec) {
  drawTidepoolBackground(ctx, timeSec);
  drawShoals(ctx, state.shoals);
  drawEddies(ctx, state.eddies);

  const evalResult = evaluateSightlines(state);
  drawSightlines(ctx, evalResult.pairStates, state.alignHoldTime);
  drawNodes(ctx, state.nodes, state.selectedNodeIndex, state.config.repositionEnabled);
  drawParticles(ctx, state.particles);
  drawHUD(ctx, state);

  if (state.showHelp) {
    drawHelpOverlay(ctx);
  } else if (state.status === 'level_clear') {
    drawOverlay(
      ctx,
      'Level 1 Complete!',
      `Great job! You charted all ${state.targetLanes} safe sea lanes.`,
      'Press SPACE or Click to start Level 2: Moon-Tide Cove',
      '#5ef2c6'
    );
  } else if (state.status === 'victory') {
    drawOverlay(
      ctx,
      'Harbor Master! You Win!',
      `Score: ${state.score}  |  Best Combo: x${state.maxCombo}`,
      'Press R or Click to play again',
      '#5ef2c6'
    );
  } else if (state.status === 'gameover') {
    drawOverlay(
      ctx,
      "Time's Up!",
      `Lanes Charted: ${state.lanesCharted}/${state.targetLanes}  |  Score: ${state.score}`,
      'Press R or Click to try again',
      '#ff6b6b'
    );
  }
}

function drawTidepoolBackground(ctx, timeSec) {
  const grad = ctx.createRadialGradient(
    CANVAS_WIDTH / 2,
    CANVAS_HEIGHT / 2,
    60,
    CANVAS_WIDTH / 2,
    CANVAS_HEIGHT / 2,
    560
  );
  grad.addColorStop(0, COLORS.waterGlow);
  grad.addColorStop(0.55, COLORS.waterMid);
  grad.addColorStop(1, COLORS.waterDeep);

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Subtle animated tidepool ripples
  ctx.save();
  ctx.strokeStyle = 'rgba(126, 242, 232, 0.06)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i++) {
    const r = 130 + i * 95 + Math.sin(timeSec * 0.8 + i) * 10;
    ctx.beginPath();
    ctx.ellipse(CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 10, r * 1.35, r * 0.78, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Sheltered cove rock border
  ctx.save();
  ctx.strokeStyle = COLORS.coveRockEdge;
  ctx.lineWidth = 16;
  ctx.strokeRect(8, 8, CANVAS_WIDTH - 16, CANVAS_HEIGHT - 16);

  // Subtle compass rose watermark in center
  ctx.translate(CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 10);
  ctx.strokeStyle = 'rgba(126, 242, 232, 0.08)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-45, 0); ctx.lineTo(45, 0);
  ctx.moveTo(0, -45); ctx.lineTo(0, 45);
  ctx.stroke();
  ctx.restore();
}

function drawShoals(ctx, shoals) {
  for (const s of shoals) {
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.fillStyle = COLORS.shoalFill;
    ctx.strokeStyle = COLORS.shoalStroke;
    ctx.lineWidth = 2.5;

    ctx.beginPath();
    ctx.arc(0, 0, s.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Inner sandbar ring
    ctx.strokeStyle = 'rgba(255, 235, 200, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, s.radius * 0.6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

function drawEddies(ctx, eddies) {
  for (const e of eddies) {
    ctx.save();
    ctx.translate(e.x, e.y);
    ctx.rotate(e.spin);

    const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, e.radius);
    grad.addColorStop(0, 'rgba(123, 97, 255, 0.55)');
    grad.addColorStop(1, 'rgba(123, 97, 255, 0.05)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = COLORS.eddyRing;
    ctx.lineWidth = 2;
    for (let arm = 0; arm < 3; arm++) {
      const start = (arm * Math.PI * 2) / 3;
      ctx.beginPath();
      ctx.arc(0, 0, e.radius * 0.72, start, start + 1.4);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawSightlines(ctx, pairStates, alignHoldTime) {
  for (const { a, b, aligned, blocked } of pairStates) {
    ctx.save();
    if (blocked) {
      ctx.strokeStyle = COLORS.sightlineBlocked;
      ctx.setLineDash([8, 8]);
      ctx.lineWidth = 3;
    } else if (aligned) {
      ctx.strokeStyle = COLORS.sightlineAligned;
      ctx.lineWidth = 4 + (alignHoldTime / HOLD_TO_CHART_SEC) * 3;
      ctx.shadowColor = COLORS.sightlineAligned;
      ctx.shadowBlur = 12;
    } else {
      ctx.strokeStyle = 'rgba(255, 209, 102, 0.22)';
      ctx.setLineDash([5, 7]);
      ctx.lineWidth = 2;
    }

    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    ctx.restore();
  }
}

function drawNodes(ctx, nodes, selectedIndex, repositionEnabled) {
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    const nextNode = nodes[(i + 1) % nodes.length];
    const isSelected = i === selectedIndex;

    ctx.save();
    ctx.translate(node.x, node.y);

    // Subtle target direction tick
    const targetAngle = getTargetAngle(node, nextNode);
    ctx.strokeStyle = 'rgba(126, 242, 232, 0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(targetAngle) * (node.radius + 4), Math.sin(targetAngle) * (node.radius + 4));
    ctx.lineTo(Math.cos(targetAngle) * (node.radius + 13), Math.sin(targetAngle) * (node.radius + 13));
    ctx.stroke();

    // Selection ring
    if (isSelected) {
      ctx.strokeStyle = COLORS.nodeSelected;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, node.radius + 7, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Sextant body
    ctx.fillStyle = COLORS.nodeBody;
    ctx.strokeStyle = '#6b4e16';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, node.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Mirror aim beam & handle
    const hx = Math.cos(node.angle) * node.handleDist;
    const hy = Math.sin(node.angle) * node.handleDist;
    ctx.strokeStyle = COLORS.mirrorLine;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(hx, hy);
    ctx.stroke();

    ctx.fillStyle = isSelected ? COLORS.nodeSelected : '#ffffff';
    ctx.beginPath();
    ctx.arc(hx, hy, 7, 0, Math.PI * 2);
    ctx.fill();

    // Node number
    ctx.fillStyle = '#1b242b';
    ctx.font = 'bold 14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(node.label, 0, 1);

    if (repositionEnabled && isSelected) {
      ctx.fillStyle = 'rgba(126, 242, 232, 0.85)';
      ctx.font = '11px system-ui, sans-serif';
      ctx.fillText('DRAG', 0, node.radius + 20);
    }

    ctx.restore();
  }
}

function drawParticles(ctx, particles) {
  for (const p of particles) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawHUD(ctx, state) {
  ctx.save();
  ctx.fillStyle = 'rgba(6, 24, 36, 0.78)';
  ctx.fillRect(16, 16, CANVAS_WIDTH - 32, 58);
  ctx.strokeStyle = 'rgba(114, 214, 209, 0.25)';
  ctx.lineWidth = 1;
  ctx.strokeRect(16, 16, CANVAS_WIDTH - 32, 58);

  // Level name
  ctx.fillStyle = COLORS.textMain;
  ctx.font = 'bold 16px system-ui, sans-serif';
  ctx.fillText(state.config.name, 30, 39);

  ctx.fillStyle = COLORS.textMuted;
  ctx.font = '12.5px system-ui, sans-serif';
  ctx.fillText(state.config.subtitle, 30, 59);

  // Right-side stats
  const timerColor = state.timeLeft <= 10 ? '#ff6b6b' : '#5ef2c6';
  ctx.textAlign = 'right';
  ctx.fillStyle = timerColor;
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.fillText(`${state.timeLeft.toFixed(1)}s`, CANVAS_WIDTH - 30, 42);

  ctx.fillStyle = COLORS.textMain;
  ctx.font = 'bold 14px system-ui, sans-serif';
  ctx.fillText(
    `Lanes: ${state.lanesCharted}/${state.targetLanes}   |   Combo: x${state.combo}   |   Score: ${state.score}`,
    CANVAS_WIDTH - 30,
    62
  );

  // Flash feedback
  if (state.flashTimer > 0 && state.flashText) {
    ctx.textAlign = 'center';
    ctx.globalAlpha = Math.min(1, state.flashTimer);
    ctx.fillStyle = state.flashColor;
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText(state.flashText, CANVAS_WIDTH / 2, 102);
  }

  ctx.restore();
}

function drawOverlay(ctx, title, subtitle, actionText, accentColor) {
  ctx.save();
  ctx.fillStyle = 'rgba(4, 16, 24, 0.82)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  ctx.fillStyle = accentColor;
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 36);

  ctx.fillStyle = COLORS.textMain;
  ctx.font = '18px system-ui, sans-serif';
  ctx.fillText(subtitle, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 8);

  ctx.fillStyle = COLORS.textMuted;
  ctx.font = '15px system-ui, sans-serif';
  ctx.fillText(actionText, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 52);
  ctx.restore();
}

function drawHelpOverlay(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(4, 16, 24, 0.9)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#5ef2c6';
  ctx.font = 'bold 28px system-ui, sans-serif';
  ctx.fillText('How to Play: Halcyon Sextant', CANVAS_WIDTH / 2, 120);

  const lines = [
    '1. Rotate each node\'s horizon mirror to point at the next node.',
    '2. Keep the glowing sea lane clear of moving shoals (brown rocks).',
    '3. Hold alignment briefly (or press SPACE) for a Clean Pass!',
    '4. Each Clean Pass builds your Combo and adds extra seconds.',
    '5. In Level 2, drag nodes away from purple Moon-Tide Eddies.',
  ];

  ctx.fillStyle = COLORS.textMain;
  ctx.font = '17px system-ui, sans-serif';
  lines.forEach((line, idx) => {
    ctx.fillText(line, CANVAS_WIDTH / 2, 195 + idx * 44);
  });

  ctx.fillStyle = COLORS.textMuted;
  ctx.font = '15px system-ui, sans-serif';
  ctx.fillText('Click anywhere or press H / ESC to return to the game', CANVAS_WIDTH / 2, 460);
  ctx.restore();
}
