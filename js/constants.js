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

export const ALIGN_TOLERANCE_RAD = 0.28; // ~16 degrees (easy & forgiving)
export const HOLD_TO_CHART_SEC = 0.22;
export const BASE_TIME_BONUS_SEC = 5.0;
export const COMBO_TIME_BONUS_SEC = 1.5;

export const LEVEL_CONFIGS = {
  1: {
    name: 'Level 1: Sheltered Cove',
    subtitle: 'Align 2 horizon mirrors. Chart 3 safe sea lanes.',
    targetLanes: 3,
    startTime: 120,
    nodeCount: 2,
    shoalCount: 2,
    shoalSpeedMin: 25,
    shoalSpeedMax: 45,
    eddyCount: 0,
    repositionEnabled: false,
  },
  2: {
    name: 'Level 2: Driftwood Shallows',
    subtitle: '2 mirrors, gentle shoals. Chart 4 safe sea lanes.',
    targetLanes: 4,
    startTime: 120,
    nodeCount: 2,
    shoalCount: 3,
    shoalSpeedMin: 30,
    shoalSpeedMax: 55,
    eddyCount: 0,
    repositionEnabled: false,
  },
  3: {
    name: 'Level 3: Moon-Tide Cove',
    subtitle: '3 mirrors + 1 eddy. Drag nodes to dodge it! Chart 5 lanes.',
    targetLanes: 5,
    startTime: 120,
    nodeCount: 3,
    shoalCount: 3,
    shoalSpeedMin: 35,
    shoalSpeedMax: 60,
    eddyCount: 1,
    repositionEnabled: true,
  },
  4: {
    name: 'Level 4: Twin-Current Reef',
    subtitle: '3 mirrors, gentle shoals & 2 eddies. Chart 5 safe sea lanes.',
    targetLanes: 5,
    startTime: 120,
    nodeCount: 3,
    shoalCount: 3,
    shoalSpeedMin: 40,
    shoalSpeedMax: 65,
    eddyCount: 2,
    repositionEnabled: true,
  },
  5: {
    name: 'Level 5: Starlight Channel',
    subtitle: '4-node diamond sextant + 2 eddies. Chart 6 safe sea lanes.',
    targetLanes: 6,
    startTime: 120,
    nodeCount: 4,
    shoalCount: 4,
    shoalSpeedMin: 45,
    shoalSpeedMax: 70,
    eddyCount: 2,
    repositionEnabled: true,
  },
  6: {
    name: 'Level 6: Halcyon Maelstrom',
    subtitle: 'Final Stage: 4 nodes, 4 shoals, 2 eddies. Chart 7 lanes!',
    targetLanes: 7,
    startTime: 120,
    nodeCount: 4,
    shoalCount: 4,
    shoalSpeedMin: 50,
    shoalSpeedMax: 75,
    eddyCount: 2,
    repositionEnabled: true,
  },
};
