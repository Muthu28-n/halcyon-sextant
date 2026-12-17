export const CANVAS_WIDTH = 960;
export const CANVAS_HEIGHT = 600;

export const COLORS = {
  waterDeep: '#072233',
  waterMid: '#0b344a',
  waterGlow: '#134f6b',
  coveRock: '#1b303d',
  coveRockEdge: '#2e5163',
  nodeBody: '#e8c476',
  nodeSelected: '#7ef2e8',
  mirrorLine: '#fff4c2',
  sightlineAligned: '#5ef2c6',
  sightlineBlocked: '#ff6b6b',
  sightlinePartial: '#ffd166',
  shoalFill: '#8c6b4f',
  shoalStroke: '#d9b38c',
  eddyCore: '#7b61ff',
  eddyRing: '#b8a6ff',
  textMain: '#f0fbf9',
  textMuted: '#9ec7c4',
};

export const ALIGN_TOLERANCE_RAD = 0.16; // ~9 degrees
export const HOLD_TO_CHART_SEC = 0.45;
export const BASE_TIME_BONUS_SEC = 3.0;
export const COMBO_TIME_BONUS_SEC = 0.75;

export const LEVEL_CONFIGS = {
  1: {
    name: 'Level 1: Sheltered Cove',
    subtitle: 'Align 2 horizon mirrors. Chart 5 safe sea lanes.',
    targetLanes: 5,
    startTime: 45,
    nodeCount: 2,
    shoalCount: 3,
    shoalSpeedMin: 45,
    shoalSpeedMax: 85,
    eddiesEnabled: false,
    repositionEnabled: false,
  },
  2: {
    name: 'Level 2: Moon-Tide Cove',
    subtitle: 'Align 3 mirrors, dodge eddies, and reposition nodes. Chart 8 lanes.',
    targetLanes: 8,
    startTime: 55,
    nodeCount: 3,
    shoalCount: 4,
    shoalSpeedMin: 65,
    shoalSpeedMax: 115,
    eddiesEnabled: true,
    repositionEnabled: true,
  },
};
