// Pictures for the clock exercise (0030-svg/0040-animation.qmd): the annotated
// map, the angles on the face, and one before/after pair per round. The clock
// always shows 15:30:45, the test time of the exercise, so the pictures are the
// same on every run and show what "Try it" describes.
// Run from anywhere: node scripts/exercise-pictures/svg-clock.mjs
import { BLUE, ORANGE, pictures } from './tools.mjs';

const { open, state, pair, drawing, save, close } = await pictures({ demo: 'svg-clock', part: '0030-svg' });

const at = (seconds) => async (p) => {
  await p.clock.setFixedTime(new Date(2026, 0, 1, 15, 30, seconds));
  // The loop of the demo needs a frame to read the new time.
  await p.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
};

// The map: the clock at double size. Leader lines run at an angle, because a
// horizontal line would look like one more clock hand. All positions count from
// the middle of the face, in pixels.
const map = await open(880, 500, at(45), '#clock{width:400px;height:400px;margin-top:1.2rem}h1{margin:0}');
await map.evaluate(({ BLUE, ORANGE }) => {
  const face = document.querySelector('#clock').getBoundingClientRect();
  const X = face.x + face.width / 2, Y = face.y + face.height / 2;
  const line = (x, y, toX, toY, c) => `<path d="M${x} ${y}L${toX} ${toY}" stroke="${c}" stroke-width="1.5"/><circle cx="${toX}" cy="${toY}" r="3.5" fill="${c}"/>`;
  const badge = (x, y, text, label) => {
    const given = /[A-Z]/.test(text), c = given ? BLUE : ORANGE, left = x < 0;
    return `${given ? `<rect x="${x - 12}" y="${y - 12}" width="24" height="24" rx="4" fill="${c}"/>` : `<circle cx="${x}" cy="${y}" r="13" fill="${c}"/>`}
      <text x="${x}" y="${y + 5}" text-anchor="middle" fill="#fff" font-family="system-ui" font-weight="700" font-size="15">${text}</text>
      <text x="${left ? x - 20 : x + 20}" y="${y + 5}" text-anchor="${left ? 'end' : 'start'}" fill="${c}" font-size="15" font-family="${given ? 'monospace' : 'system-ui'}" font-weight="${given ? 400 : 600}">${label}</text>`;
  };
  const point = (angle, r) => [Math.sin((angle * Math.PI) / 180) * r, -Math.cos((angle * Math.PI) / 180) * r].join(' ');
  const marks = [
    ['A', '#secondHand', -272, 36, -112, 0],
    ['1', 'Show the seconds', -272, 84, -84, 0],
    ['B', '#minuteHand', -272, 160, -9, 104],
    ['C', '#hourHand', 272, -34, 58, 13],
    ['3', 'Minutes and hours', 272, 92, 76, 23],
    ['D', 'x 100, y 100', 272, -190, 2, -2],
  ];
  const svg = `<svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"><g transform="translate(${X} ${Y})" fill="none">
    <path d="M${point(276, 206)}A206 206 0 0 1 ${point(312, 206)}" stroke="${ORANGE}" stroke-width="4"/>
    <path d="M-11 -8L0 0L-11 8" transform="translate(${point(313, 206)}) rotate(-47)" stroke="${ORANGE}" stroke-width="4"/>
    ${line(-272, -118, ...point(300, 206).split(' '), ORANGE)}${line(-272, -70, ...point(287, 206).split(' '), ORANGE)}
    ${line(272, 92, -10, 124, ORANGE)}
    ${marks.map(([, , x, y, toX, toY], i) => line(x, y, toX, toY, /[A-Z]/.test(marks[i][0]) ? BLUE : ORANGE)).join('')}
    ${marks.map(([text, label, x, y]) => badge(x, y, text, label)).join('')}
    ${badge(-272, -118, '2', 'Keep it running')}${badge(-272, -70, '4', 'Bonus: glide')}</g></svg>`;
  document.body.insertAdjacentHTML('beforeend', svg);
}, { BLUE, ORANGE });
await save(map, 'map');

// The angles on the face, for all three formulas.
const spot = (angle, r) => [Math.sin((angle * Math.PI) / 180) * r, -Math.cos((angle * Math.PI) / 180) * r];
const steps = (n) => Array.from({ length: n }, (_, i) => (i * 360) / n);
const slice = (from, to, r, color) => `<path d="M0 0L${spot(from, r).join(' ')}A${r} ${r} 0 0 1 ${spot(to, r).join(' ')}Z" fill="${color}"/>`;
const small = steps(60).map((a) => `<path d="M${spot(a, 158).join(' ')}L${spot(a, a % 30 ? 166 : 176).join(' ')}" stroke="#4a4a4a" stroke-width="${a % 30 ? 1.5 : 5}"/>`).join('');
const degrees = steps(12).map((a) => {
  const [x, y] = spot(a, a % 90 ? 212 : a % 180 ? 222 : 210);
  return `<text x="${x}" y="${y + 6}" text-anchor="middle" font-size="${a % 90 ? 16 : 21}" font-weight="${a % 90 ? 400 : 700}">${a}°</text>`;
}).join('');
const hours = [[12, 0], [3, 90], [6, 180], [9, 270]].map(([n, a]) => {
  const [x, y] = spot(a, 136);
  return `<text x="${x}" y="${y + 6}" text-anchor="middle" font-size="17" fill="#777">${n}</text>`;
}).join('');
await drawing('angles', 730, 480, `<style>body{margin:0}svg{display:block;font-family:system-ui}</style>
<svg width="730" height="480" fill="#222"><g transform="translate(255 240)">
  <circle r="188" fill="#fdfdfd" stroke="#4a4a4a" stroke-width="5"/>
  ${slice(60, 90, 118, '#f6c9ae')}${slice(120, 126, 158, '#e58a5c')}
  ${small}${degrees}${hours}
  <path d="M${spot(-62, 92).join(' ')}A92 92 0 0 1 ${spot(-8, 92).join(' ')}" fill="none" stroke="${ORANGE}" stroke-width="3"/>
  <path d="M-10 -7L0 0L-10 7" transform="translate(${spot(-7, 92).join(' ')}) rotate(-7)" fill="none" stroke="${ORANGE}" stroke-width="3"/>
  <text x="-76" y="-20" text-anchor="middle" font-size="16" font-weight="600" fill="${ORANGE}">clockwise</text>
  <circle r="7"/>
</g>
<g transform="translate(255 240)" fill="none" stroke="${ORANGE}" stroke-width="1.5"><path d="M${spot(75, 90).join(' ')}L282 -66"/><path d="M${spot(123, 130).join(' ')}L282 76"/></g>
<g font-size="17"><text x="547" y="172" font-weight="700" fill="${ORANGE}">30° for one hour</text><text x="547" y="196">12 hours are 360°</text>
<text x="547" y="314" font-weight="700" fill="${ORANGE}">6° for one minute</text><text x="547" y="338">or one second:</text><text x="547" y="362">60 of them are 360°</text></g></svg>`);

// Before/after. A round shows only the hands that its app already turns: the
// others still point at 12.
const NOT_YET = (...ids) => `${ids.join(',')}{transform:none}`;
const H = '#hourHand', M = '#minuteHand', S = '#secondHand';
const look = 'h1{font-size:1.3rem;margin:0 0 .7rem}body{margin:.8rem 0 !important}';
const clock = (css = '') => state(at(45), null, { width: 300, height: 268, css: look + css });

await pair('round1', await clock(NOT_YET(H, M, S)), await clock(NOT_YET(H, M)), 'Read the time');
await pair('round3', await clock(NOT_YET(H, M)), await clock(), 'Minutes and hours');

// Motion: where the second hand has been from second 45 to second 50.
const ghost = (angle, opacity) => `<line x1="100" y1="100" x2="100" y2="26" stroke="tomato" stroke-width="2" stroke-linecap="round" opacity="${opacity}" transform="rotate(${angle} 100 100)"/>`;
const jumps = [45, 46, 47, 48, 49].map((s) => ghost(s * 6, 0.45)).join('');
const glide = Array.from({ length: 121 }, (_, i) => ghost(270 + i * 0.25, 0.09)).join('');
const later = (css, extra) => state(async (p) => {
  await at(50)(p);
  await p.evaluate((extra) => document.querySelector('#hourHand').insertAdjacentHTML('beforebegin', extra), extra);
}, null, { width: 300, height: 268, css: look + css });
await pair('round2', await clock(NOT_YET(H, M)), await later(NOT_YET(H, M), jumps), '5 seconds later');
await pair('round4', await later('', jumps), await later('', glide), 'Add the milliseconds');

await close();
