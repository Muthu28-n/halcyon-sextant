import { CANVAS_HEIGHT, CANVAS_WIDTH } from './constants.js';
import { segmentIntersectsCircle } from './math.js';

export function createShoals(count, speedMin, speedMax) {
  const shoals = [];
  for (let i = 0; i < count; i++) {
    const speed = speedMin + Math.random() * (speedMax - speedMin);
    const dir = Math.random() * Math.PI * 2;
    shoals.push({
      x: 260 + Math.random() * (CANVAS_WIDTH - 520),
      y: 140 + Math.random() * (CANVAS_HEIGHT - 260),
      vx: Math.cos(dir) * speed,
      vy: Math.sin(dir) * speed,
      radius: 26 + Math.random() * 14,
      wobblePhase: Math.random() * Math.PI * 2,
    });
  }
  return shoals;
}

export function updateShoals(shoals, dt) {
  const minX = 140;
  const maxX = CANVAS_WIDTH - 140;
  const minY = 115;
  const maxY = CANVAS_HEIGHT - 95;

  for (const s of shoals) {
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.wobblePhase += dt * 2.2;

    if (s.x - s.radius < minX) {
      s.x = minX + s.radius;
      s.vx = Math.abs(s.vx);
    } else if (s.x + s.radius > maxX) {
      s.x = maxX - s.radius;
      s.vx = -Math.abs(s.vx);
    }

    if (s.y - s.radius < minY) {
      s.y = minY + s.radius;
      s.vy = Math.abs(s.vy);
    } else if (s.y + s.radius > maxY) {
      s.y = maxY - s.radius;
      s.vy = -Math.abs(s.vy);
    }
  }
}

export function isSegmentBlockedByShoals(x1, y1, x2, y2, shoals) {
  for (const s of shoals) {
    if (segmentIntersectsCircle(x1, y1, x2, y2, s.x, s.y, s.radius + 4)) {
      return true;
    }
  }
  return false;
}
