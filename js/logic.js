import {
  BASE_TIME_BONUS_SEC,
  COMBO_TIME_BONUS_SEC,
  HOLD_TO_CHART_SEC,
  MAX_LEVEL,
} from './constants.js';
import { isSegmentBlockedByEddies, updateEddies } from './eddies.js';
import { updateParticles, spawnChartParticles } from './particles.js';
import { getNodePairs, isNodeAligned, rotateNode } from './sextant.js';
import { isSegmentBlockedByShoals, updateShoals } from './shoals.js';
import { playCleanPassSound } from './sound.js';

export function evaluateSightlines(state) {
  const pairs = getNodePairs(state.nodes);
  let allAligned = true;
  let anyBlocked = false;

  const pairStates = pairs.map(([a, b]) => {
    const aligned = isNodeAligned(a, b);
    const blockedByShoal = isSegmentBlockedByShoals(a.x, a.y, b.x, b.y, state.shoals);
    const blockedByEddy = isSegmentBlockedByEddies(a.x, a.y, b.x, b.y, state.eddies);
    const blocked = blockedByShoal || blockedByEddy;

    if (!aligned) allAligned = false;
    if (blocked) anyBlocked = true;

    return { a, b, aligned, blocked };
  });

  return {
    pairStates,
    allAligned,
    anyBlocked,
    cleanPassReady: allAligned && !anyBlocked,
  };
}

export function chartCleanPass(state) {
  state.lanesCharted += 1;
  state.combo += 1;
  if (state.combo > state.maxCombo) {
    state.maxCombo = state.combo;
  }

  const timeBonus = BASE_TIME_BONUS_SEC + (state.combo - 1) * COMBO_TIME_BONUS_SEC;
  state.timeLeft += timeBonus;
  state.score += 100 * state.combo;
  state.alignHoldTime = 0;

  state.flashText = `Clean Pass! +${timeBonus.toFixed(1)}s (Combo x${state.combo})`;
  state.flashColor = '#5ef2c6';
  state.flashTimer = 1.6;
  playCleanPassSound(state.combo);

  for (const node of state.nodes) {
    spawnChartParticles(state.particles, node.x, node.y, '#5ef2c6', 12);
  }

  if (state.lanesCharted >= state.targetLanes) {
    state.status = state.level < MAX_LEVEL ? 'level_clear' : 'victory';
    return;
  }

  // Shift mirrors slightly so the next lane requires fresh alignment
  const shiftIndex = state.lanesCharted % state.nodes.length;
  rotateNode(state.nodes[shiftIndex], (Math.random() > 0.5 ? 1 : -1) * (0.45 + Math.random() * 0.35));
}

export function updateGame(state, dt) {
  updateParticles(state.particles, dt);

  if (state.flashTimer > 0) {
    state.flashTimer = Math.max(0, state.flashTimer - dt);
  }

  if (state.status !== 'playing' || state.showHelp) {
    return;
  }

  state.timeLeft -= dt;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    state.status = 'gameover';
    return;
  }

  updateShoals(state.shoals, dt);
  if (state.config.eddyCount > 0) {
    updateEddies(state.eddies, state.nodes, dt);
  }

  const evalResult = evaluateSightlines(state);
  if (evalResult.cleanPassReady) {
    state.alignHoldTime += dt;
    if (state.alignHoldTime >= HOLD_TO_CHART_SEC) {
      chartCleanPass(state);
    }
  } else {
    if (state.alignHoldTime > 0 && evalResult.anyBlocked) {
      // Shoal or eddy interrupted a partial alignment
      state.combo = 0;
    }
    state.alignHoldTime = Math.max(0, state.alignHoldTime - dt * 1.5);
  }
}
