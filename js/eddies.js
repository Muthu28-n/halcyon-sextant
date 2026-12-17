import { CANVAS_HEIGHT, CANVAS_WIDTH } from './constants.js';
import { distance, segmentIntersectsCircle } from './math.js';

export function createEddies(eddyCount = 0) {
  if (!eddyCount) return [];
  const presets = [
    {
      x: 340,
      y: 250,
      vx: 38,
      vy: 26,
      radius: 42,
      spin: 0,
      pullStrength: 0.9,
    },
    {
      x: CANVAS_WIDTH - 340,
      y: 350,
      vx: -34,
      vy: -30,
      radius: 46,
      spin: Math.PI,
      pullStrength: 1.05,
    },
    {
      x: CANVAS_WIDTH / 2,
      y: 200,
      vx: 44,
      vy: -32,
      radius: 40,
      spin: 1.2,
      pullStrength: 1.15,
    },
  ];
  return presets.slice(0, eddyCount);
}

export function updateEddies(eddies, nodes, dt) {
  const minX = 110;
  const maxX = CANVAS_WIDTH - 110;
  const minY = 110;
  const maxY = CANVAS_HEIGHT - 90;

  for (const e of eddies) {
    e.x += e.vx * dt;
    e.y += e.vy * dt;
    e.spin += dt * 3.2;

    if (e.x - e.radius < minX) {
      e.x = minX + e.radius;
      e.vx = Math.abs(e.vx);
    } else if (e.x + e.radius > maxX) {
      e.x = maxX - e.radius;
      e.vx = -Math.abs(e.vx);
    }

    if (e.y - e.radius < minY) {
      e.y = minY + e.radius;
      e.vy = Math.abs(e.vy);
    } else if (e.y + e.radius > maxY) {
      e.y = maxY - e.radius;
      e.vy = -Math.abs(e.vy);
    }

    // Twist nearby node mirrors, forcing the player to reposition
    for (const node of nodes) {
      const d = distance(e.x, e.y, node.x, node.y);
      if (d < e.radius + node.radius + 18) {
        node.angle += e.pullStrength * dt;
      }
    }
  }
}

export function isSegmentBlockedByEddies(x1, y1, x2, y2, eddies) {
  for (const e of eddies) {
    if (segmentIntersectsCircle(x1, y1, x2, y2, e.x, e.y, e.radius * 0.85)) {
      return true;
    }
  }
  return false;
}
