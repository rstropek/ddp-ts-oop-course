// Pictures for the random shapes exercise (0060-generics/0010-generics.qmd): the
// annotated map, the way from the presets to the shape (path), the swap of a pair
// (round 1), and one before/after pair for rounds 3 and 4.
// Run from anywhere: node scripts/exercise-pictures/random-shapes.mjs
import { ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'random-shapes', part: '0060-generics' });

// The presets of the exercise, in their order.
const PRESETS = [['circle', '#e63946'], ['rect', '#457b9d'], ['circle', '#f4a261'], ['rect', '#2a9d8f']];

// The real buttons draw the shapes, with a Math.random that hands out these numbers:
// x, y, and then the radius, or the width and the height.
const RANGES = { circle: [[60, 540], [60, 340], [10, 50]], rect: [[60, 540], [60, 340], [20, 100], [20, 80]] };
const click = async (p, button, kind, numbers, first = []) => {
  const queue = [...first, ...numbers.map((n, i) => { const [min, max] = RANGES[kind][i]; return (n - min + 0.5) / (max - min + 1); })];
  await p.evaluate((q) => { Math.random = () => q.shift(); }, queue);
  await p.click(button);
};
const surprise = async (p, ...list) => {
  for (const [preset, ...numbers] of list) await click(p, '#surpriseButton', PRESETS[preset][0], numbers, [(preset + 0.5) / PRESETS.length]);
};
const add = async (p, kind, color, ...numbers) => {
  await p.selectOption('#shapeKind', kind);
  await p.fill('#shapeColor', color);
  await click(p, '#addShape', kind, numbers);
};
const RED = [0, 170, 130, 42];
const BLUE_RECT = [1, 370, 90, 96, 70];
const SAND = [2, 330, 250, 38];
const GREEN_RECT = [3, 80, 260, 90, 62];

const map = await open(1020, 600, async (p) => {
  await surprise(p, [0, 440, 85, 42], [1, 200, 90, 96, 70], [2, 250, 280, 38], [3, 400, 230, 96, 74]);
  await p.addStyleTag({ content: `body{max-width:35rem !important}h1{margin-bottom:1.4rem}.toolbar{gap:.6rem;margin-bottom:1.6rem;padding:6px}
    #shapeColor{height:33px}#surpriseButton{margin-left:auto}#canvas{width:558px;height:372px}` });
});
await annotate(map, [
  { sel: '.toolbar', badge: 'A', label: 'toolbar', side: 'left', pad: 0 },
  { sel: '#surpriseButton', badge: 'B', label: '#surpriseButton', side: 'right' },
  { sel: '#canvas', badge: 'C', label: '#canvas', side: 'left', pad: 5 },
  { sel: '.shape:nth-child(1)', badge: '3', label: 'The first surprise', side: 'right' },
  { sel: '.shape:nth-child(4)', badge: '4', label: 'A random surprise', side: 'right' },
], { left: 150, right: 188 });
await save(map, 'map');

const FONT = '<style>body{margin:0}svg{display:block}text{font:15px system-ui;fill:#222}.m{font:600 15px monospace}.o{font:600 15px system-ui;fill:#c2410c}.b{font:700 14px system-ui;fill:#fff}</style>';
const ARROW = `<defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${ORANGE}"/></marker></defs>`;
const text = (x, y, t, cls = '', anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}">${t}</text>`;
const badge = (x, y, n) => `<circle cx="${x}" cy="${y}" r="12" fill="${ORANGE}"/>${text(x, y + 5, n, 'b')}`;
const arrow = (x1, x2, y) => `<path d="M${x1} ${y}H${x2}" stroke="${ORANGE}" stroke-width="2.5" marker-end="url(#a)"/>`;
// A Pair as a box with two cells.
const cells = (x, y, first, second, { color, strong, w1 = 90, w2 = 124 } = {}) => `
  <rect x="${x}" y="${y}" width="${w1 + w2}" height="34" rx="5" fill="#fff" stroke="${strong ? ORANGE : '#222'}" stroke-width="${strong ? 3 : 1.5}"/>
  <path d="M${x + w1} ${y}V${y + 34}" stroke="#222" stroke-width="1.5"/>${text(x + w1 / 2, y + 22, first, 'm')}
  ${color ? `<rect x="${x + w1 + 9}" y="${y + 9}" width="16" height="16" rx="3" fill="${color}"/>` : ''}${text(x + w1 + (w2 + (color ? 20 : 0)) / 2, y + 22, second, 'm')}`;

// The way of one click: presets, one pair, one shape.
await drawing('path', 880, 232, `${FONT}<svg width="880" height="232">${ARROW}
  ${badge(14, 16, 4)}${text(34, 21, 'presets', 'm', 'start')}
  <rect x="2" y="38" width="238" height="188" rx="8" fill="#f2f2f2"/>
  ${PRESETS.map(([kind, color], i) => cells(14, 50 + i * 43, `'${kind}'`, `'${color}'`, { color, strong: i === 2 })).join('')}
  ${badge(263, 119, 2)}${text(281, 124, 'pickRandom', 'm', 'start')}${arrow(244, 386, 153)}
  ${badge(406, 119, 1)}${text(424, 124, 'one Pair', 'm', 'start')}
  ${cells(394, 136, "'circle'", "'#f4a261'", { color: '#f4a261', strong: true })}
  ${text(439, 190, 'first')}${text(546, 190, 'second')}
  ${badge(631, 119, 3)}${text(649, 124, 'addShape', 'm', 'start')}${arrow(612, 736, 153)}
  <rect x="744" y="88" width="130" height="130" rx="6" fill="#fafafa" stroke="#bbb"/><circle cx="809" cy="153" r="38" fill="#f4a261"/>
  ${text(809, 78, 'the canvas')}</svg>`);

// Round 1: swap returns a second pair, and the first one stays.
await drawing('swap', 640, 92, `${FONT}<svg width="640" height="92">${ARROW}
  ${text(107, 18, 'the original pair')}${cells(2, 30, "'circle'", '3')}${text(47, 84, 'first')}${text(154, 84, 'second')}
  ${text(319, 34, 'swap()', 'm')}${arrow(226, 412, 47)}
  ${text(531, 18, 'a new pair')}${cells(422, 30, '3', "'circle'")}${text(467, 84, 'first')}${text(574, 84, 'second')}</svg>`);

const small = { width: 390, height: 390, css: `h1{font-size:1.3rem;margin:.2rem 0 .6rem}body{padding:0 .8rem !important;margin:.6rem 0 !important}
  .toolbar{gap:.35rem;margin-bottom:.7rem;flex-wrap:nowrap;font-size:.85rem}.toolbar button{padding:.35rem .35rem}#shapeKind{width:5.5rem}#shapeColor{width:2.1rem}#shapeStatus{margin:.4rem 0 0}#canvas{width:362px;height:241px}` };
const toolbarShape = (p) => add(p, 'rect', '#9b5de5', 380, 200, 90, 66);

await pair('round3',
  await state(toolbarShape, { sel: '#surpriseButton', dx: 58, dy: 8 }, small),
  await state(async (p) => { await toolbarShape(p); await surprise(p, RED); }, null, small), 'Click<br>Surprise me');
await pair('round4',
  await state((p) => surprise(p, RED), { sel: '#surpriseButton', dx: 58, dy: 8 }, small),
  await state((p) => surprise(p, RED, BLUE_RECT, GREEN_RECT, SAND), null, small), 'Click<br>three times');

await close();
