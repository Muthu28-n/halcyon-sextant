import { ALIGN_TOLERANCE_RAD, CANVAS_HEIGHT, CANVAS_WIDTH } from './constants.js';
import { angleDiff, clamp, normalizeAngle } from './math.js';

export function createNodesForLevel(level, nodeCount = 2) {
  if (nodeCount === 2) {
    return [
      {
        id: 0,
        label: '1',
        x: 220,
        y: CANVAS_HEIGHT / 2 + 20,
        angle: -0.45,
        radius: 22,
        handleDist: 46,
      },
      {
        id: 1,
        label: '2',
        x: CANVAS_WIDTH - 220,
        y: CANVAS_HEIGHT / 2 - 20,
        angle: Math.PI + 0.5,
        radius: 22,
        handleDist: 46,
      },
    ];
  }

  if (nodeCount === 4) {
    return [
      { id: 0, label: '1', x: CANVAS_WIDTH / 2, y: 155, angle: 0.5, radius: 22, handleDist: 46 },
      { id: 1, label: '2', x: CANVAS_WIDTH - 200, y: 325, angle: 2.3, radius: 22, handleDist: 46 },
      { id: 2, label: '3', x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT - 115, angle: -2.5, radius: 22, handleDist: 46 },
      { id: 3, label: '4', x: 200, y: 325, angle: -0.7, radius: 22, handleDist: 46 },
    ];
  }

  return [
    {
      id: 0,
      label: '1',
      x: 210,
      y: 210,
      angle: 0.4,
      radius: 22,
      handleDist: 46,
    },
    {
      id: 1,
      label: '2',
      x: CANVAS_WIDTH - 210,
      y: 230,
      angle: 2.2,
      radius: 22,
      handleDist: 46,
    },
    {
      id: 2,
      label: '3',
      x: CANVAS_WIDTH / 2,
      y: CANVAS_HEIGHT - 135,
      angle: -2.1,
      radius: 22,
      handleDist: 46,
    },
  ];
}

export function getTargetAngle(fromNode, toNode) {
  return Math.atan2(toNode.y - fromNode.y, toNode.x - fromNode.x);
}

export function isNodeAligned(node, targetNode) {
  const target = getTargetAngle(node, targetNode);
  return angleDiff(node.angle, target) <= ALIGN_TOLERANCE_RAD;
}

export function getNodePairs(nodes) {
  const pairs = [];
  for (let i = 0; i < nodes.length; i++) {
    const next = (i + 1) % nodes.length;
    pairs.push([nodes[i], nodes[next]]);
  }
  return pairs;
}

export function rotateNode(node, deltaAngle) {
  node.angle = normalizeAngle(node.angle + deltaAngle);
}

export function moveNode(node, dx, dy) {
  const marginX = 95;
  const marginTop = 105;
  const marginBottom = 75;
  node.x = clamp(node.x + dx, marginX, CANVAS_WIDTH - marginX);
  node.y = clamp(node.y + dy, marginTop, CANVAS_HEIGHT - marginBottom);
}
