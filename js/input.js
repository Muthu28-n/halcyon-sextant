import { CANVAS_HEIGHT, CANVAS_WIDTH } from './constants.js';
import { chartCleanPass, evaluateSightlines } from './logic.js';
import { distance } from './math.js';
import { moveNode, rotateNode } from './sextant.js';

export function setupInput(canvas, getState, onRestart, onNextLevel) {
  const keys = new Set();
  let dragMode = null; // 'aim' | 'move' | null
  let dragNodeIndex = -1;

  function toCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_WIDTH / rect.width;
    const scaleY = CANVAS_HEIGHT / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  canvas.addEventListener('mousedown', (e) => {
    const state = getState();
    if (state.showHelp) {
      state.showHelp = false;
      return;
    }
    if (state.status === 'level_clear') {
      onNextLevel();
      return;
    }
    if (state.status === 'victory' || state.status === 'gameover') {
      onRestart();
      return;
    }

    const pos = toCanvasCoords(e);

    // Check mirror handles first
    for (let i = 0; i < state.nodes.length; i++) {
      const n = state.nodes[i];
      const hx = n.x + Math.cos(n.angle) * n.handleDist;
      const hy = n.y + Math.sin(n.angle) * n.handleDist;
      if (distance(pos.x, pos.y, hx, hy) <= 18) {
        state.selectedNodeIndex = i;
        dragMode = 'aim';
        dragNodeIndex = i;
        return;
      }
    }

    // Check node centers
    for (let i = 0; i < state.nodes.length; i++) {
      const n = state.nodes[i];
      if (distance(pos.x, pos.y, n.x, n.y) <= n.radius + 10) {
        state.selectedNodeIndex = i;
        dragNodeIndex = i;
        dragMode = state.config.repositionEnabled ? 'move' : 'aim';
        return;
      }
    }
  });

  window.addEventListener('mousemove', (e) => {
    if (!dragMode || dragNodeIndex < 0) return;
    const state = getState();
    if (state.status !== 'playing' || state.showHelp) return;

    const node = state.nodes[dragNodeIndex];
    const pos = toCanvasCoords(e);

    if (dragMode === 'aim') {
      node.angle = Math.atan2(pos.y - node.y, pos.x - node.x);
    } else if (dragMode === 'move') {
      moveNode(node, pos.x - node.x, pos.y - node.y);
    }
  });

  window.addEventListener('mouseup', () => {
    dragMode = null;
    dragNodeIndex = -1;
  });

  window.addEventListener('keydown', (e) => {
    const state = getState();
    const key = e.key.toLowerCase();

    if (key === 'r') {
      onRestart();
      return;
    }

    if (key === 'h' || key === 'escape') {
      state.showHelp = !state.showHelp;
      return;
    }

    if (state.showHelp) return;

    if (key === ' ') {
      e.preventDefault();
      if (state.status === 'level_clear') {
        onNextLevel();
        return;
      }
      if (state.status === 'playing') {
        const evalResult = evaluateSightlines(state);
        if (evalResult.cleanPassReady) {
          chartCleanPass(state);
        }
      }
      return;
    }

    if (key === 'tab') {
      e.preventDefault();
      state.selectedNodeIndex = (state.selectedNodeIndex + 1) % state.nodes.length;
      return;
    }

    if (key === '1' || key === '2' || key === '3') {
      const idx = parseInt(key, 10) - 1;
      if (idx < state.nodes.length) {
        state.selectedNodeIndex = idx;
      }
      return;
    }

    keys.add(key);
  });

  window.addEventListener('keyup', (e) => {
    keys.delete(e.key.toLowerCase());
  });

  return function applyContinuousInput(dt) {
    const state = getState();
    if (state.status !== 'playing' || state.showHelp) return;

    const node = state.nodes[state.selectedNodeIndex];
    if (!node) return;

    const rotSpeed = 2.4;
    if (keys.has('a') || keys.has('arrowleft')) {
      rotateNode(node, -rotSpeed * dt);
    }
    if (keys.has('d') || keys.has('arrowright')) {
      rotateNode(node, rotSpeed * dt);
    }

    if (state.config.repositionEnabled) {
      const moveSpeed = 190;
      let dx = 0;
      let dy = 0;
      if (keys.has('w') || keys.has('arrowup')) dy -= moveSpeed * dt;
      if (keys.has('s') || keys.has('arrowdown')) dy += moveSpeed * dt;
      if (keys.has('q')) dx -= moveSpeed * dt;
      if (keys.has('e')) dx += moveSpeed * dt;
      if (dx !== 0 || dy !== 0) {
        moveNode(node, dx, dy);
      }
    }
  };
}
