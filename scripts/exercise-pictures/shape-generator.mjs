// Pictures for the shape generator exercise (0030-svg/0020-svg-dom.qmd): the
// annotated map, one before/after pair per round, and two drawings that show
// where a shape lands and what its position means.
// Run from anywhere: node scripts/exercise-pictures/shape-generator.mjs
import { ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'shape-generator', part: '0030-svg' });

// A shape for the picture: [color, x, y, radius] or [color, x, y, width, height].
// The real Add button draws it, with a Math.random that hands out these numbers.
const RANGES = { circle: [[60, 540], [60, 340], [10, 50]], rect: [[60, 540], [60, 340], [20, 100], [20, 80]] };
const add = async (p, ...shapes) => {
  for (const [color, ...numbers] of shapes) {
    const kind = numbers.length === 3 ? 'circle' : 'rect';
    await p.selectOption('#shapeKind', kind);
    await p.fill('#shapeColor', color);
    await p.evaluate((queue) => { Math.random = () => queue.shift(); },
      numbers.map((n, i) => { const [min, max] = RANGES[kind][i]; return (n - min + 0.5) / (max - min + 1); }));
    await p.click('#addShape');
  }
};
const choose = async (p, kind, color) => {
  await p.selectOption('#shapeKind', kind);
  await p.fill('#shapeColor', color);
};
const BLUE_CIRCLE = ['#4f8cff', 130, 130, 45];
const RED_CIRCLE = ['#e4572e', 300, 230, 34];
const GREEN_CIRCLE = ['#2a9d8f', 440, 120, 48];
const YELLOW_RECT = ['#f2b134', 420, 230, 100, 75];

const map = await open(980, 640, async (p) => {
  await add(p, ['#4f8cff', 440, 75, 44], ['#f2b134', 330, 150, 100, 66], ['#e4572e', 260, 270, 36]);
  await p.addStyleTag({ content: `body{max-width:34rem !important} h1{margin-bottom:3.6rem} .toolbar{gap:0;margin-bottom:1.6rem}
    #shapeColor{height:33px} .field+.field{margin-left:1rem} #addShape{margin-left:134px} #clearAll{margin-left:auto}
    #canvas{width:542px;height:361px} #shapeStatus{margin-top:1.3rem;width:max-content}` });
  // An empty place on the canvas that the mark of the bonus round can point at.
  await p.evaluate(() => document.querySelector('#canvas').insertAdjacentHTML('beforeend', '<rect id="empty" x="330" y="330" width="70" height="46" fill="none"/>'));
});
await annotate(map, [
  { sel: '#shapeKind', badge: 'A', label: '#shapeKind', side: 'left' },
  { sel: '#shapeColor', badge: 'B', label: '#shapeColor', side: 'top', dx: 50 },
  { sel: '#addShape', badge: 'C', label: '#addShape', side: 'top', dx: 14 },
  { sel: '#clearAll', badge: 'D', label: '#clearAll', side: 'top', dx: 14 },
  { sel: '#canvas', badge: 'E', label: '#canvas', side: 'left', pad: 5 },
  { sel: '#shapeStatus', badge: 'F', label: '#shapeStatus', side: 'left', pad: 5 },
  { sel: '.shape:nth-child(1)', badge: '1', label: 'Add a circle', side: 'right' },
  { sel: '.shape:nth-child(2)', badge: '2', label: 'Add a rectangle', side: 'right' },
  { sel: '.shape:nth-child(3)', badge: '3', label: 'Remove one', side: 'right' },
  { sel: '#clearAll', badge: '4', label: 'Remove all', side: 'right', noBox: true },
  { sel: '#shapeStatus', badge: '5', label: 'Count them', side: 'right', pad: 5, noBox: true },
  { sel: '#empty', badge: '6', label: 'Bonus: add by click', side: 'right' },
], { left: 160, right: 188 });
await save(map, 'map');

const small = { width: 384, height: 392, css: `h1{font-size:1.3rem;margin:.2rem 0 .6rem}body{padding:0 .8rem !important;margin:.6rem 0 !important}
  .toolbar{gap:.55rem;margin-bottom:.7rem}.toolbar button{padding:.35rem .55rem}#shapeStatus{margin:.4rem 0 0}#canvas{width:356px;height:237px}` };
// The status line stays empty until round 5, so the pictures before it hide it.
const noStatus = { ...small, height: 360, css: `${small.css}#shapeStatus{display:none}` };
const shapes = (...list) => (p) => add(p, ...list);
const removed = (n, ...list) => async (p) => {
  await add(p, ...list);
  await p.dispatchEvent(`.shape:nth-child(${n})`, 'click');
};

await pair('round1',
  await state(async (p) => { await add(p, BLUE_CIRCLE, RED_CIRCLE); await choose(p, 'circle', GREEN_CIRCLE[0]); }, { sel: '#addShape' }, noStatus),
  await state(shapes(BLUE_CIRCLE, RED_CIRCLE, GREEN_CIRCLE), null, noStatus), 'Click Add');
await pair('round2',
  await state(async (p) => { await add(p, BLUE_CIRCLE, RED_CIRCLE, GREEN_CIRCLE); await choose(p, 'rect', YELLOW_RECT[0]); }, { sel: '#addShape' }, noStatus),
  await state(shapes(BLUE_CIRCLE, RED_CIRCLE, GREEN_CIRCLE, YELLOW_RECT), null, noStatus), 'Click Add');
const all = [BLUE_CIRCLE, RED_CIRCLE, GREEN_CIRCLE, YELLOW_RECT];
await pair('round3',
  await state(shapes(...all), { sel: '.shape:nth-child(2)' }, noStatus),
  await state(removed(2, ...all), null, noStatus), 'Click a shape');
await pair('round5',
  await state(shapes(...all), { sel: '.shape:nth-child(2)' }, small),
  await state(removed(2, ...all), null, small), 'Click a shape');
// The click of the bonus round lands at 230, 320 in the drawing.
const three = [BLUE_CIRCLE, GREEN_CIRCLE, YELLOW_RECT];
const spot = { sel: '#canvas', dx: 230 * 356 / 600 - 3, dy: (320 - 200) * 356 / 600 - 4 };
await pair('round6',
  await state(async (p) => { await add(p, ...three); await choose(p, 'circle', '#9b5de5'); }, spot, small),
  await state(async (p) => {
    await add(p, ...three);
    await choose(p, 'circle', '#9b5de5');
    await p.evaluate(() => {
      Math.random = () => 0.5;
      const canvas = document.querySelector('#canvas');
      const box = canvas.getBoundingClientRect();
      const scale = box.width / 600; // the demo shrinks the canvas to fit its frame
      canvas.dispatchEvent(new MouseEvent('click', { clientX: box.left + 230 * scale, clientY: box.top + 320 * scale }));
    });
  }, spot, small), 'Click');

const label = 'font:600 15px system-ui';
const arrow = `<defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${ORANGE}"/></marker></defs>`;

// Where round 1 may put a circle: the canvas in viewBox units, drawn 1:1.
await drawing('position', 860, 470, `<style>body{margin:0}text{${label};fill:#222}.o{fill:${ORANGE}}</style>
<svg width="860" height="470" viewBox="-74 -34 860 470">${arrow}
  <rect width="600" height="400" fill="#fafafa" stroke="#888"/>
  <rect x="60" y="60" width="480" height="280" fill="${ORANGE}" fill-opacity=".09" stroke="${ORANGE}" stroke-width="2" stroke-dasharray="7 5"/>
  <circle cx="60" cy="60" r="50" fill="#4f8cff" fill-opacity=".6"/><circle cx="540" cy="340" r="50" fill="#4f8cff" fill-opacity=".6"/><circle cx="330" cy="150" r="10" fill="#4f8cff" fill-opacity=".6"/>
  <g fill="#111"><circle cx="60" cy="60" r="4"/><circle cx="540" cy="340" r="4"/><circle cx="330" cy="150" r="3"/></g>
  <g stroke="#888" stroke-dasharray="3 4"><path d="M60 0V60M540 0V60M0 60H60M0 340H60"/></g>
  <text x="0" y="-12" text-anchor="middle">0</text><text x="60" y="-12" text-anchor="middle" class="o">x = 60</text><text x="540" y="-12" text-anchor="middle" class="o">x = 540</text><text x="600" y="-12" text-anchor="middle">600</text>
  <text x="-8" y="65" text-anchor="end" class="o">y = 60</text><text x="-8" y="345" text-anchor="end" class="o">y = 340</text><text x="-8" y="405" text-anchor="end">400</text>
  <text x="300" y="250" text-anchor="middle" class="o">The center lands in this area</text>
  <text x="352" y="155">smallest circle, r = 10</text>
  <path d="M540 340L586 340" stroke="${ORANGE}" stroke-width="2" marker-end="url(#a)"/>
  <text x="622" y="345">largest circle, r = 50</text>
</svg>`);

// What x and y mean for each kind of shape.
await drawing('corner', 890, 250, `<style>body{margin:0}text{${label};fill:#222}.o{fill:${ORANGE}}</style>
<svg width="890" height="250" viewBox="0 0 890 250">${arrow}
  <circle cx="190" cy="125" r="80" fill="#4f8cff" fill-opacity=".45"/><rect x="510" y="70" width="200" height="130" fill="#f2b134" fill-opacity=".6"/>
  <g stroke="${ORANGE}" stroke-width="2"><path d="M190 125H267" marker-end="url(#a)"/><path d="M512 222H708" marker-start="url(#a)" marker-end="url(#a)"/><path d="M732 72V198" marker-start="url(#a)" marker-end="url(#a)"/></g>
  <circle cx="190" cy="125" r="6" fill="#111"/><circle cx="510" cy="70" r="6" fill="#111"/>
  <text x="190" y="108" text-anchor="middle">x, y</text><text x="228" y="146" text-anchor="middle" class="o">r</text>
  <text x="500" y="60" text-anchor="end">x, y</text><text x="610" y="244" text-anchor="middle" class="o">width: 20 to 100</text><text x="744" y="140" class="o">height: 20 to 80</text>
  <text x="190" y="26" text-anchor="middle">Circle: x, y is the center</text><text x="610" y="26" text-anchor="middle">Rectangle: x, y is the upper left corner</text>
</svg>`);

await close();
