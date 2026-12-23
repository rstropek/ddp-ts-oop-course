// Pictures for the bouncing ball exercise (0030-svg/0040-animation.qmd): the
// annotated map and one before/after pair per round. The app stands still in all
// of them: `at` puts the ball where the picture needs it and draws its way.
// Run from anywhere: node scripts/exercise-pictures/bouncing-ball.mjs
import { pictures } from './tools.mjs';

const { open, annotate, state, pair, save, close } = await pictures({ demo: 'bouncing-ball', part: '0030-svg' });

// Puts the ball at the last point of `way`, draws a dashed line along all points,
// and an arrow of length `ahead` in the direction in which the ball flies on.
// `moving` sets the button text, `opacity` freezes the pulse, `ghosts` are earlier
// positions of the ball as [x, y, opacity].
const at = (way, { ahead = 0, moving = true, opacity = 1, ghosts = [] } = {}) => (p) => p.evaluate(({ way, ahead, moving, opacity, ghosts }) => {
  const ball = document.querySelector('#ball');
  const add = (name, attributes) => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', name);
    for (const k in attributes) e.setAttribute(k, attributes[k]);
    document.querySelector('#stage').insertBefore(e, ball);
  };
  const [x, y] = way.at(-1);
  if (way.length > 1) {
    add('polyline', { points: way.join(' '), fill: 'none', stroke: '#555', 'stroke-width': 2.5, 'stroke-dasharray': '7 6' });
    add('circle', { cx: way[0][0], cy: way[0][1], r: 4, fill: '#555' });
  }
  for (const [cx, cy, o] of ghosts) {
    add('circle', { cx, cy, r: 20, fill: 'white' });
    add('circle', { cx, cy, r: 20, fill: 'tomato', opacity: o });
  }
  // The dashed line must not shine through a pale ball.
  add('circle', { cx: x, cy: y, r: 20, fill: 'white' });
  if (ahead) {
    const [px, py] = way.at(-2), length = Math.hypot(x - px, y - py);
    const ux = (x - px) / length, uy = (y - py) / length, ex = x + ux * (20 + ahead), ey = y + uy * (20 + ahead);
    add('path', {
      d: `M${x + ux * 24} ${y + uy * 24}L${ex} ${ey}M${ex - 12 * ux - 8 * uy} ${ey - 12 * uy + 8 * ux}L${ex} ${ey}L${ex - 12 * ux + 8 * uy} ${ey - 12 * uy - 8 * ux}`,
      fill: 'none', stroke: '#111', 'stroke-width': 3.5,
    });
  }
  ball.setAttribute('cx', x);
  ball.setAttribute('cy', y);
  ball.setAttribute('opacity', opacity);
  document.querySelector('#toggleButton').textContent = moving ? 'Stop' : 'Start';
}, { way, ahead, moving, opacity, ghosts });

const start = [60, 60], bottom = [280, 280], right = [380, 180];

const map = await open(1000, 500, async (p) => {
  await at([start, bottom, right, [310, 110]], { ahead: 34, opacity: 0.7 })(p);
  // Two frames without a look of their own, as targets for the marks.
  await p.evaluate(() => {
    const target = (id, x, y, size) => {
      const e = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      for (const [k, v] of Object.entries({ id, x, y, width: size, height: size, fill: 'none' })) e.setAttribute(k, v);
      document.querySelector('#stage').append(e);
    };
    target('flight', 140, 140, 50);
    target('wall', 350, 155, 50);
  });
}, 'body{max-width:404px !important;padding:0 !important}h1{margin:0 0 1rem}');
await annotate(map, [
  { sel: '#stage', badge: 'A', label: '#stage', side: 'left', y: 100, noBox: true, pad: 0 },
  { sel: '#ball', badge: 'B', label: '#ball', side: 'left' },
  { sel: '#toggleButton', badge: 'C', label: '#toggleButton', side: 'left' },
  { sel: '#flight', badge: '1', label: 'Let it fly', side: 'left', pad: 0 },
  { sel: '#wall', badge: '2', label: 'Bounce', side: 'right', pad: 0 },
  { sel: '#toggleButton', badge: '3', label: 'Stop and go on', side: 'right', noBox: true },
  { sel: '#ball', badge: '4', label: 'Pulse', side: 'right', noBox: true },
  { sel: '#speedRange', badge: '5', label: 'Bonus: the speed', side: 'right' },
], { left: 200, right: 200 });
await save(map, 'map');

const css = 'body{padding:0 !important;margin:.8rem 0 0 1.1rem !important}h1{font-size:1.3rem;margin:0 0 .6rem}p{margin:.7rem 0}#stage{width:260px;height:195px}';
const small = { width: 304, height: 306, css: `${css}p:has(#speedRange){display:none}` };
const withSlider = { width: 304, height: 346, css };
const button = { sel: '#toggleButton', dy: 4 };

const bounced = [start, bottom, right, [290, 90]];
// Until round 3 the button only starts the ball, so it says Start all the time.
const leaving = at([start, [290, 290]], { moving: false });
await pair('round1', await state(at([start], { moving: false }), button, small), await state(leaving, null, small), 'Click Start');
await pair('round2', await state(leaving, null, small), await state(at(bounced, { ahead: 40, moving: false }), null, small), 'Turn around at the walls');
await pair('round3', await state(at(bounced, { ahead: 40 }), button, small), await state(at([[290, 90]], { moving: false }), null, small), 'Click Stop');
await pair('round4', await state(at([start, [250, 250]]), null, small),
  await state(at([start, [250, 250]], { ghosts: [[60, 60, 1], [107.5, 107.5, 0.7], [155, 155, 0.4], [202.5, 202.5, 0.7]] }), null, small), 'Add the pulse');

const speed = (value, distance) => state(async (p) => {
  await p.fill('#speedRange', String(value));
  await at([start, [60 + distance, 60 + distance]])(p);
}, { sel: '#speedRange', dx: value === 150 ? 34 : 118, dy: 4 }, withSlider);
await pair('round5', await speed(150, 45), await speed(600, 180), 'Drag the slider');

await close();
