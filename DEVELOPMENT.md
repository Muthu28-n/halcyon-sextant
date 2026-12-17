# Development Notes — Halcyon Sextant

## Architecture
- `index.html` & `style.css`: Single-screen 960x600 HTML5 Canvas shell.
- `js/constants.js`: Colors, tolerances, timer bonuses, and Level 1/2 configs.
- `js/math.js`: Angle normalization and segment-circle intersection for shoals/eddies.
- `js/sextant.js`: Sextant node creation, mirror alignment, and repositioning.
- `js/shoals.js`: Moving shoals with cove boundary bouncing.
- `js/eddies.js`: Receding moon-tide eddies for Level 2.
- `js/logic.js`: Sightline evaluation, clean pass combos, and timer extension.
- `js/renderer.js`: Tidepool canvas rendering, HUD, and win/lose/help overlays.
- `js/input.js`: Mouse drag (aim & move) + keyboard controls.
- `js/sound.js`: Web Audio API feedback for clean passes.
- `js/main.js`: `requestAnimationFrame` loop and UI button wiring.

- Modularized state & rendering pass #5.

- Modularized state & rendering pass #11.
