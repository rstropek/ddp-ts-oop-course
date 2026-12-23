// Pictures for the beehive exercise (0030-svg/0050-beehive.qmd): the annotated
// map, one before/after pair for rounds 1 to 5, and two drawings with the
// distances of one hexagon (cell) and of the whole grid (grid).
// Run from anywhere: node scripts/exercise-pictures/beehive.mjs
import { BLUE, ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'beehive', part: '0030-svg' });

const click = async (p, ...buttons) => {
  for (const button of buttons) await p.click(`#${button}`);
};

// The bee ends in the left column, so that its marks reach it without crossing
// the hive.
const map = await open(960, 610, async (p) => {
  await click(p, 'right', 'right', 'right', 'right', 'down', 'down', 'drop', 'left', 'left', 'down', 'drop', 'up', 'left', 'left', 'left');
}, 'h1{margin:0 0 3rem}#status{margin:.8rem 0 1rem}');
const middle = (sel) => map.evaluate((s) => {
  const { y, height } = document.querySelector(s).getBoundingClientRect();
  return y + height / 2;
}, sel);
const beeY = await middle('#bee');
const potY = await middle('#pots use');
const padY = await middle('#pad');
await annotate(map, [
  { sel: '#hive', badge: 'A', label: '#hive', side: 'top', dx: 200, noBox: true, pad: 0 },
  { sel: '#cells use', badge: '1', label: 'One hexagon', side: 'left', pad: -1 },
  { sel: '#bee', badge: 'B', label: '#bee', side: 'left', y: beeY - 16, noBox: true, pad: -4 },
  { sel: '#bee', badge: '3', label: 'The bee in its cell', side: 'left', y: beeY + 16, noBox: true, pad: -4 },
  { sel: '#status', badge: 'C', label: '#status', side: 'left' },
  { sel: '#pad', badge: 'D', label: '#pad', side: 'left', pad: 6 },
  { sel: '#cells use:nth-child(5)', badge: '2', label: '25 cells', side: 'right', noBox: true, pad: 0 },
  { sel: '#pots use', badge: '5', label: 'Leave honey', side: 'right', y: potY - 16, noBox: true, pad: -4 },
  { sel: '#pots use', badge: '7', label: 'Only one pot per cell', side: 'right', y: potY + 16, noBox: true, pad: -4 },
  { sel: '#right', badge: '4', label: 'Click to move', side: 'right', y: padY, pad: 2 },
  { sel: '#pad', badge: '6', label: 'Move with the arrow keys', side: 'right', y: padY + 56, noBox: true, pad: 6 },
], { left: 190, right: 235 });
await save(map, 'map');

// The states before the bee has a home: the page draws it at 0, 0.
const without = (cells) => (p) => p.evaluate((count) => {
  for (const use of [...document.querySelectorAll('#cells use')].slice(count)) use.remove();
  const bee = document.querySelector('#bee');
  bee.setAttribute('x', '0');
  bee.setAttribute('y', '0');
}, cells);
const hive = { width: 340, height: 300, css: 'h1,#pad{display:none}body{margin:.8rem auto !important}#status{margin:.2rem 0}' };
await pair('round1', await state(without(0), null, hive), await state(without(1), null, hive), 'One hexagon');
await pair('round2', await state(without(1), null, hive), await state(without(25), null, hive), 'Two loops');
await pair('round3', await state(without(25), null, hive), await state(undefined, null, hive), 'Draw the bee');

// Rounds 4 and 5 need the pad, so the page is drawn a little smaller.
const whole = async (setup, target) => {
  const s = await state(setup, target, { width: 340, height: 480, css: 'h1{display:none}body{margin:.8rem auto !important}#status{margin:.2rem 0 .5rem}' });
  return { ...s, width: s.width * 0.8, height: s.height * 0.8 };
};
const lower = ['right', 'right', 'down', 'down', 'down'];
// The way of the bee: a line from the middle of cell (2, 3) to the middle of
// cell (2, 2), shortened at both ends.
const trail = async (p) => {
  await click(p, ...lower, 'up');
  await p.evaluate((color) => {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.innerHTML = `<path d="M155.9 165L141 139.500M139.500 149L141 139.500L149.500 143.600" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"/><circle cx="155.900" cy="165" r="4" fill="${color}"/>`;
    document.querySelector('#hive').append(g);
  }, ORANGE);
};
await pair('round4', await whole((p) => click(p, ...lower), { sel: '#up', dx: 30, dy: 4 }), await whole(trail), 'Click ↑');
await pair('round5', await whole((p) => click(p, ...lower, 'up'), { sel: '#drop', dx: 32, dy: 8 }), await whole((p) => click(p, ...lower, 'up', 'drop', 'down')), 'Click 🍯,<br>then ↓');

// Shared parts of the two drawings: a hexagon by its center, a measured
// distance, and text.
const DEG = Math.PI / 180;
const points = (x, y, r) => [0, 1, 2, 3, 4, 5].map((i) => [x + r * Math.cos((i * 60 - 90) * DEG), y + r * Math.sin((i * 60 - 90) * DEG)]);
const hexagon = (x, y, r) => `<polygon points="${points(x, y, r).join(' ')}" fill="#f7d774" stroke="#8a6d1a" stroke-width="3"/>`;
const text = (x, y, t, color = '#222', anchor = 'middle', font = '600 16px monospace') => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" style="font:${font}">${t}</text>`;
const dot = (x, y, color = '#222') => `<circle cx="${x}" cy="${y}" r="5" fill="${color}"/>`;
const distance = (x1, y1, x2, y2, color = BLUE) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.5" marker-start="url(#${color.slice(1)})" marker-end="url(#${color.slice(1)})"/>`;
const guide = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#777" stroke-width="1.5" stroke-dasharray="4 5"/>`;
const markers = [BLUE, ORANGE].map((c) => `<marker id="${c.slice(1)}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="${c}"/></marker>`).join('');
const svg = (width, height, body) => `<style>body{margin:0}svg{display:block}</style><svg width="${width}" height="${height}"><defs>${markers}</defs>${body}</svg>`;
const PLAIN = '15px system-ui';

{
  const r = 135, w = Math.sqrt(3) * r, left = 270, top = 50, x = left + w / 2, y = top + r;
  const corner = points(x, y, r);
  const [, second] = corner;
  const angles = ['-90 degrees', '-30 degrees', '30 degrees', '90 degrees', '150 degrees', '210 degrees'];
  const at = [[0, -14, 'middle'], [14, 0, 'start'], [14, 12, 'start'], [0, 26, 'middle'], [-14, 12, 'end'], [-14, 0, 'end']];
  const arc = (a) => [x + 62 * Math.cos(a * DEG), y + 62 * Math.sin(a * DEG)];
  await drawing('cell', 780, 370, svg(780, 370, `${hexagon(x, y, r)}
    <rect x="${left}" y="${top}" width="${w}" height="${2 * r}" fill="none" stroke="#777" stroke-width="1.5" stroke-dasharray="4 5"/>
    ${distance(left, y, x - 6, y)}${text(left + w / 4, y + 24, 'STEP_X / 2', BLUE)}
    ${distance(x, top, x, y - 6)}${text(x - 10, y - 74, 'RADIUS', BLUE, 'end')}
    ${distance(x + 5, y - 3, ...second)}${text(x + 48, y - 4, 'RADIUS', BLUE, 'start')}
    <path d="M${arc(-84).join(' ')}A62 62 0 0 1 ${arc(-36).join(' ')}" fill="none" stroke="${ORANGE}" stroke-width="2.5" marker-end="url(#${ORANGE.slice(1)})"/>
    ${text(x + 38, y - 66, '60°', ORANGE, 'start', '600 15px system-ui')}
    ${dot(x, y)}${text(x + 10, y + 24, 'center', '#222', 'start', PLAIN)}
    ${corner.map(([cx, cy], i) => dot(cx, cy, ORANGE) + text(cx + at[i][0], cy + at[i][1], angles[i], ORANGE, at[i][2], '600 15px system-ui')).join('')}
    ${dot(left, top)}${text(left - 14, top + 5, '(0, 0) of the symbol', '#222', 'end', PLAIN)}`));
}

{
  const r = 84, w = Math.sqrt(3) * r, step = 1.5 * r, left = 190, top = 40;
  const box = (col, row) => [left + col * w + (row * w) / 2, top + row * step];
  const center = (col, row) => [box(col, row)[0] + w / 2, box(col, row)[1] + r];
  const [bx, by] = box(1, 1), [cx, cy] = center(1, 1), [ax, ay] = center(0, 0);
  const cell = (col, row) => hexagon(...center(col, row), r) + text(center(col, row)[0], center(col, row)[1] + (row ? 48 : -36), `col ${col}, row ${row}`, '#222', 'middle', PLAIN);
  const under = by + 2 * r + 26, right = bx + w + 40;
  await drawing('grid', 780, 420, svg(780, 420, `${cell(0, 0)}${cell(1, 0)}${cell(0, 1)}${cell(1, 1)}
    <rect x="${bx}" y="${by}" width="${w}" height="${2 * r}" fill="none" stroke="${ORANGE}" stroke-width="2" stroke-dasharray="6 4"/>
    ${distance(ax, ay, center(1, 0)[0], ay)}${`<g paint-order="stroke" stroke="#f7d774" stroke-width="8">${text(ax + w / 2, ay + 24, 'STEP_X', BLUE)}</g>`}
    ${guide(left - 50, ay, ax, ay)}${guide(left - 50, cy, center(0, 1)[0], cy)}
    ${distance(left - 40, ay, left - 40, cy)}${text(left - 54, (ay + cy) / 2 + 5, 'STEP_Y', BLUE, 'end')}
    ${guide(left, top, left, under + 46)}${guide(...box(0, 1), box(0, 1)[0], under + 8)}${guide(bx, by + 2 * r, bx, under + 46)}
    ${distance(left, under, box(0, 1)[0], under)}${text(box(0, 1)[0] + 12, under + 5, 'rowOffset(1)', BLUE, 'start')}
    ${distance(left, under + 38, bx, under + 38, ORANGE)}${text(bx + 12, under + 43, 'cellLeft(1, 1)', ORANGE, 'start')}
    ${guide(left, top, right + 8, top)}${guide(bx + w, by, right + 8, by)}
    ${distance(right, top, right, by, ORANGE)}${text(right + 12, (top + by) / 2 + 5, 'cellTop(1)', ORANGE, 'start')}
    ${dot(left, top)}${text(left - 12, top - 8, '(0, 0) of the hive', '#222', 'end', PLAIN)}
    ${dot(ax, ay)}${dot(...center(1, 0))}${dot(...center(0, 1))}${dot(cx, cy)}${dot(bx, by, ORANGE)}`));
}

await close();
