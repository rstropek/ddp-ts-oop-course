// Pictures for the smiley and domino exercise (0030-svg/0010-svg-by-hand.qmd):
// the annotated map and one before/after pair per round, with a grid and axis
// numbers where the round is about coordinates.
//
// This exercise has no demo, because the page is the solution. The script takes
// the index.html of the finished app, which stays outside the repo:
//   node scripts/exercise-pictures/smiley-domino.mjs <path to index.html>
import { ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'smiley-domino', part: '0030-svg', page: process.argv[2] });

// The two drawings by their order on the page. `body >` keeps the styles away
// from the mouse pointer, which is an svg too. `:hover` needs a real mouse, so the
// pictures color the eye themselves.
const FACE = 'body>svg:nth-of-type(1)', TILE = 'body>svg:nth-of-type(2)', BOTH = 'body>svg';
const BLUE_EYE = '.eye:nth-of-type(2){fill:royalblue}';

// A light grid over a drawing, in its own units: a line every 10, a stronger one
// with a number every 50. Then points with their coordinates, and arrows.
//   points  { x, y, text, dx, dy, anchor }
//   arrows  { from: [x, y], to: [x, y], text, dx, dy, both }
const grid = (sel, points = [], arrows = []) => (p) => p.evaluate(({ sel, points, arrows, ORANGE }) => {
  const svg = document.querySelector(sel), { width: W, height: H } = svg.viewBox.baseVal;
  const el = (n, a, t) => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', n);
    for (const k in a) e.setAttribute(k, a[k]);
    if (t) e.textContent = t;
    svg.append(e);
  };
  const font = { 'font-family': 'system-ui', 'font-size': 11 };
  const text = (x, y, anchor, t) => el('text', { x, y, 'text-anchor': anchor, fill: ORANGE, 'font-weight': 700, stroke: '#fff', 'stroke-width': 3.5, 'paint-order': 'stroke', 'stroke-linejoin': 'round', ...font }, t);
  const line = (x1, y1, x2, y2, strong) => el('line', { x1, y1, x2, y2, stroke: '#456', opacity: strong ? 0.5 : 0.2, 'stroke-width': strong ? 0.8 : 0.5 });
  for (let x = 0; x <= W; x += 10) line(x, 0, x, H, x % 50 === 0);
  for (let y = 0; y <= H; y += 10) line(0, y, W, y, y % 50 === 0);
  for (let x = 0; x <= W; x += 50) el('text', { x, y: -5, 'text-anchor': 'middle', fill: '#456', ...font }, `${x}`);
  for (let y = 50; y <= H; y += 50) el('text', { x: -5, y: y + 4, 'text-anchor': 'end', fill: '#456', ...font }, `${y}`);
  for (const { from: [x1, y1], to: [x2, y2], text: t, dx = 0, dy = 0, both } of arrows) {
    el('line', { x1, y1, x2, y2, stroke: ORANGE, 'stroke-width': 1.6 });
    const a = Math.atan2(y2 - y1, x2 - x1);
    const tip = (x, y, a) => el('path', { d: 'M-6 -4L0 0L-6 4', fill: 'none', stroke: ORANGE, 'stroke-width': 1.6, transform: `translate(${x} ${y}) rotate(${(a * 180) / Math.PI})` });
    tip(x2, y2, a);
    if (both) tip(x1, y1, a + Math.PI);
    text((x1 + x2) / 2 + dx, (y1 + y2) / 2 + dy, dx ? 'start' : 'middle', t);
  }
  for (const { x, y, text: t, dx = 0, dy = 0, anchor = 'middle' } of points) {
    el('circle', { cx: x, cy: y, r: 2.6, fill: ORANGE, stroke: '#fff', 'stroke-width': 1 });
    text(x + dx, y + dy, anchor, t);
  }
}, { sel, points, arrows, ORANGE });

const map = await open(860, 376, async () => {}, `body{width:max-content}${FACE}{width:290px}${TILE}{width:174px;margin-left:24px}${BLUE_EYE}`);
await annotate(map, [
  { sel: `${FACE} circle`, badge: '1', label: 'Draw the face', side: 'left', pad: 6, y: 96 },
  { sel: `${FACE} path`, badge: '2', label: 'Make it smile', side: 'left', pad: 8 },
  { sel: '.eye', badge: '3', label: 'Color an eye', side: 'left', pad: 4 },
  { sel: TILE, badge: '4', label: 'Draw the tile', side: 'right', pad: 2, y: 60 },
  { sel: `${TILE} g`, badge: '5', label: 'Place the dots', side: 'right', pad: 5, y: 225 },
], { left: 150, right: 160 });
await save(map, 'map');

const base = `body{margin:0 !important}${BOTH}{position:absolute;left:46px;top:34px;overflow:visible}`;
const face = { height: 316, css: `${base}${FACE}{width:270px}${TILE}{display:none}` };
await pair('round1',
  await state(grid(FACE), null, { ...face, css: `${face.css}${FACE}>:is(circle:nth-of-type(-n+3),path:first-of-type){display:none}` }),
  await state(grid(FACE, [
    { x: 100, y: 100, text: '100, 100', dy: 17 },
    { x: 70, y: 75, text: '70, 75', dy: -13 },
    { x: 130, y: 75, text: '130, 75', dy: -13 },
  ], [{ from: [100, 100], to: [190, 100], text: '90', dy: -6 }]), null, { ...face, css: `${face.css}${FACE}>path:nth-of-type(1){display:none}` }),
  'Three circles');
await pair('round2',
  await state(grid(FACE), null, { ...face, css: `${face.css}${FACE}>path:nth-of-type(1){display:none}` }),
  await state(grid(FACE, [
    { x: 55, y: 115, text: '55, 115', dy: -9 },
    { x: 145, y: 115, text: '145, 115', dy: -9 },
  ]), null, face), 'One path');

const plain = { height: 230, css: `body{margin:0 !important}${BOTH}{position:absolute;left:70px;top:15px}${FACE}{width:200px}${TILE}{display:none}` };
// The halo around the mouse pointer would tint the small eye, so it is hidden.
await pair('round3',
  await state(async () => {}, { sel: FACE, dx: 214, dy: 50 }, plain),
  await state(async () => {}, { sel: '.eye', dx: 13, dy: 4 }, { ...plain, css: `${plain.css}${BLUE_EYE}body>div circle{display:none}` }), 'Point at an eye');

const tile = { height: 376, css: `${base}${FACE}{display:none}${TILE}{left:80px;width:162px}` };
const NO_DOTS = `${TILE} g{display:none}`;
await pair('round4',
  await state(grid(TILE), null, { ...tile, css: `${tile.css}${TILE}>:is(rect,g,line:first-of-type,text:first-of-type){display:none}` }),
  await state(grid(TILE, [
    { x: 10, y: 10, text: '10, 10', dx: 6, dy: 20, anchor: 'start' },
    { x: 10, y: 105, text: '10, 105', dx: 6, dy: -8, anchor: 'start' },
    { x: 110, y: 105, text: '110, 105', dx: -6, dy: -8, anchor: 'end' },
    { x: 60, y: 222, text: '60, 222', dy: 17 },
  ], [
    { from: [14, 56], to: [106, 56], text: '100', dy: -5, both: true },
    { from: [122, 10], to: [122, 200], text: '190', dx: 6, dy: 4, both: true },
  ]), null, { ...tile, css: tile.css + NO_DOTS }), 'Tile, line, label');

// Round 5: the tile without and with its dots, and one corner of it enlarged.
const small = { width: 170, height: 300, css: `body{margin:0 !important}${BOTH}{position:absolute;left:10px;top:6px}${FACE}{display:none}${TILE}{width:150px}` };
const none = async () => {};
const [before, after] = [await state(none, null, { ...small, css: small.css + NO_DOTS }), await state(none, null, small)];
const img = (s) => `<img src="data:image/png;base64,${s.image}" width="${s.width}">`;
await drawing('round5', 800, 304, `<style>body{margin:0;display:flex;align-items:center;gap:14px;font:600 15px system-ui;color:${ORANGE}}
  img{border:1px solid #bbb;border-radius:8px}div{text-align:center;width:96px}div svg{display:block;margin:auto}.zoom{margin-left:auto}</style>
  ${img(before)}<div>Eight circles<svg width="80" height="24" viewBox="0 0 80 24"><path d="M2 12H70M60 4L72 12L60 20" fill="none" stroke="${ORANGE}" stroke-width="3"/></svg></div>${img(after)}
  <svg class="zoom" width="300" height="300" viewBox="0 0 300 300" font-size="16" font-weight="600">
    <rect x="1" y="1" width="298" height="298" rx="8" fill="#fff" stroke="#bbb"/>
    <path d="M299 40H112Q40 40 40 112V299" fill="none" stroke="#000" stroke-width="24"/>
    <circle cx="154" cy="154" r="42"/>
    <g fill="none" stroke="${ORANGE}" stroke-width="2.5"><path d="M52 154H112M60 148L53 154L60 160M104 148L111 154L104 160"/><path d="M154 52V112M148 60L154 53L160 60M148 104L154 111L160 104"/></g>
    <path d="M154 154H196M188 148L195 154L188 160" fill="none" stroke="#fff" stroke-width="2.5"/>
    <text x="176" y="146" fill="#fff" text-anchor="middle">7</text>
    <g fill="${ORANGE}"><text x="164" y="88">10 or more</text><text x="56" y="228">10 or more</text></g>
    <path d="M82 212V160" fill="none" stroke="${ORANGE}" stroke-width="1.5" stroke-dasharray="4 3"/>
  </svg>`);

await close();
