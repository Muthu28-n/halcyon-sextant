export const CANVAS_WIDTH = 960;
export const CANVAS_HEIGHT = 600;
export const MAX_LEVEL = 6;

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
    shoalSpeedMin: 40,
    shoalSpeedMax: 75,
    eddyCount: 0,
    repositionEnabled: false,
  },
  2: {
    name: 'Level 2: Driftwood Shallows',
    subtitle: '2 mirrors, busier shoals. Chart 6 safe sea lanes.',
    targetLanes: 6,
    startTime: 45,
    nodeCount: 2,
    shoalCount: 4,
    shoalSpeedMin: 55,
    shoalSpeedMax: 95,
    eddyCount: 0,
    repositionEnabled: false,
  },
  3: {
    name: 'Level 3: Moon-Tide Cove',
    subtitle: '3 mirrors + purple eddies. Drag nodes to dodge eddies! Chart 7 lanes.',
    targetLanes: 7,
    startTime: 55,
    nodeCount: 3,
    shoalCount: 4,
    shoalSpeedMin: 60,
    shoalSpeedMax: 105,
    eddyCount: 2,
    repositionEnabled: true,
  },
  4: {
    name: 'Level 4: Twin-Current Reef',
    subtitle: '3 mirrors, faster shoals & 2 eddies. Chart 8 safe sea lanes.',
    targetLanes: 8,
    startTime: 55,
    nodeCount: 3,
    shoalCount: 5,
    shoalSpeedMin: 75,
    shoalSpeedMax: 120,
    eddyCount: 2,
    repositionEnabled: true,
  },
  5: {
    name: 'Level 5: Starlight Channel',
    subtitle: '4-node diamond sextant + 3 eddies. Chart 9 safe sea lanes.',
    targetLanes: 9,
    startTime: 60,
    nodeCount: 4,
    shoalCount: 5,
    shoalSpeedMin: 75,
    shoalSpeedMax: 125,
    eddyCount: 3,
    repositionEnabled: true,
  },
  6: {
    name: 'Level 6: Halcyon Maelstrom',
    subtitle: 'Final Stage: 4 nodes, 6 fast shoals, 3 eddies. Chart 10 lanes!',
    targetLanes: 10,
    startTime: 65,
    nodeCount: 4,
    shoalCount: 6,
    shoalSpeedMin: 85,
    shoalSpeedMax: 135,
    eddyCount: 3,
    repositionEnabled: true,
  },
};
