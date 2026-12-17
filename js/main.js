import { setupInput } from './input.js';
import { updateGame } from './logic.js';
import { renderGame } from './renderer.js';
import { createGameState } from './state.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const btnRestart = document.getElementById('btn-restart');
const btnHelp = document.getElementById('btn-help');
const btnLv1 = document.getElementById('btn-lv1');
const btnLv2 = document.getElementById('btn-lv2');

let state = createGameState(1);

function restartGame() {
  state = createGameState(1);
}

function nextLevel() {
  state = createGameState(2, state.score, state.maxCombo);
}

const applyContinuousInput = setupInput(
  canvas,
  () => state,
  restartGame,
  nextLevel
);

btnRestart.addEventListener('click', () => {
  restartGame();
  canvas.focus();
});

btnHelp.addEventListener('click', () => {
  state.showHelp = !state.showHelp;
});

btnLv1.addEventListener('click', () => {
  state = createGameState(1);
});

btnLv2.addEventListener('click', () => {
  state = createGameState(2);
});

let lastTime = performance.now();

function gameLoop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  applyContinuousInput(dt);
  updateGame(state, dt);
  renderGame(ctx, state, now / 1000);

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
