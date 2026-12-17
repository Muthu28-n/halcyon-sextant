import { LEVEL_CONFIGS } from './constants.js';
import { createEddies } from './eddies.js';
import { createNodesForLevel } from './sextant.js';
import { createShoals } from './shoals.js';

export function createGameState(level = 1, carryScore = 0, carryMaxCombo = 0) {
  const cfg = LEVEL_CONFIGS[level];
  return {
    status: 'playing', // 'playing' | 'level_clear' | 'victory' | 'gameover'
    showHelp: false,
    level,
    config: cfg,
    timeLeft: cfg.startTime,
    lanesCharted: 0,
    targetLanes: cfg.targetLanes,
    combo: 0,
    maxCombo: carryMaxCombo,
    score: carryScore,
    alignHoldTime: 0,
    selectedNodeIndex: 0,
    nodes: createNodesForLevel(level, cfg.nodeCount),
    shoals: createShoals(cfg.shoalCount, cfg.shoalSpeedMin, cfg.shoalSpeedMax),
    eddies: createEddies(cfg.eddyCount),
    particles: [],
    flashText: '',
    flashColor: '#5ef2c6',
    flashTimer: 0,
  };
}
