// Pictures for the shapes calculator (0040-classes/0040-polymorphism.qmd, exercise
// A): the annotated map, the family of classes (classes), and one before/after pair
// for rounds 1, 2, and 3.
// Run from anywhere: node scripts/exercise-pictures/shapes-calculator.mjs
import { ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'shapes-calculator', part: '0040-classes' });

// Clicks a button after it has fixed the "random" sizes for this click.
const add = async (p, shape, ...sizes) => {
  await p.evaluate((list) => {
    Math.random = () => (list.shift() - 0.5) / 100;
  }, sizes);
  await p.click(`#add${shape}Button`);
};

const map = await open(960, 470, async (p) => {
  await add(p, 'Rectangle', 30, 20);
  await add(p, 'Line', 60);
  await add(p, 'Square', 7);
  await add(p, 'Ellipse', 40, 25);
  await add(p, 'Circle', 10);
}, 'body{max-width:27rem !important}h1{margin:0 0 3.2rem}#shapesList{display:flow-root}#shapesList li{width:fit-content;margin:.75rem 0}#total{padding-top:3.3rem}#totalArea{padding:0 2px}');
const item = (n) => `#shapesList li:nth-child(${n})`;
await annotate(map, [
  { sel: '#buttons', badge: 'A', label: 'five buttons', side: 'top', pad: 5 },
  { sel: '#shapesList', badge: 'B', label: '#shapesList', side: 'left', pad: 4 },
  { sel: '#totalArea', badge: 'C', label: '#totalArea', side: 'top' },
  { sel: item(1), badge: '1', label: 'List a rectangle', side: 'right' },
  { sel: item(2), badge: '3', label: 'Add lines', side: 'right' },
  { sel: item(3), badge: '4', label: 'Add squares', side: 'right' },
  { sel: item(5), badge: '5', label: 'Ellipses, circles', side: 'right' },
  { sel: '#totalArea', badge: '2', label: 'Show the areas', side: 'right', noBox: true },
], { left: 170, right: 180 });
await save(map, 'map');

// The family of classes. Each box: place in the grid, class name, file, members as
// [text, round]. The number at the class name is the round that creates the class.
// An arrow runs from every class to the one it extends.
const family = (boxes, height) => {
  const badge = (round) => `<b>${round}</b>`;
  const html = boxes.map(({ name, file, area, base = '', round, members }) => `<div class="box" id="${name}" data-base="${base}" style="grid-area:${area}">
    <div class="name">${badge(round)}<span>${name}<small>${file}</small></span></div>
    <div class="members">${members.map(([text, r]) => `<div class="m">${badge(r)}<code>${text}</code></div>`).join('')}</div></div>`).join('');
  return drawing('classes', 860, height, `<style>*{box-sizing:border-box}body{margin:0;padding:6px;position:relative;color:#222;font:15px system-ui}
    .grid{display:grid;grid-template-columns:repeat(3,272px);gap:46px 16px;align-items:start}.box{border:2px solid #222;background:#fff}
    .name{display:flex;align-items:center;gap:9px;padding:7px 9px;border-bottom:2px solid #222;font:600 17px monospace}.name small{margin-left:9px;font:14px monospace;color:#555}
    .members{padding:6px 9px}.m{display:flex;gap:9px;padding:3px 0}code{font:14px/22px monospace;white-space:pre}
    b{flex:none;width:22px;height:22px;border-radius:50%;background:${ORANGE};color:#fff;text-align:center;font:700 14px/22px system-ui}
    svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}</style><div class="grid">${html}</div>`, () => {
    const lines = [...document.querySelectorAll('.box[data-base]:not([data-base=""])')].map((box) => {
      const from = box.getBoundingClientRect(), to = document.getElementById(box.dataset.base).getBoundingClientRect();
      const x = from.x + from.width / 2, up = from.y - 24, end = Math.min(Math.max(x, to.x + 40), to.right - 40);
      return `<path d="M${x} ${from.y}V${up}H${end}V${to.bottom + 2}" fill="none" stroke="#222" stroke-width="2" marker-end="url(#tip)"/>`;
    });
    document.body.insertAdjacentHTML('beforeend', `<svg><defs><marker id="tip" viewBox="-1 -1 12 12" refX="10" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#fff" stroke="#222" stroke-width="1.2"/></marker></defs>${lines.join('')}</svg>`);
  });
};
const description = 'get description(): string';
await family([
  { name: 'Shape', file: 'shape.ts', area: '1 / 1 / 2 / 3', round: 1, members: [['abstract get description(): string', 1], ['area(): number', 2]] },
  { name: 'Rectangle', file: 'rectangle.ts', area: '2 / 1', base: 'Shape', round: 1, members: [['private width: number', 1], ['private height: number', 1], [description, 1], ['area(): number', 2]] },
  { name: 'Ellipse', file: 'ellipse.ts', area: '2 / 2', base: 'Shape', round: 5, members: [['private radiusX: number', 5], ['private radiusY: number', 5], [description, 5], ['area(): number', 5]] },
  { name: 'Line', file: 'line.ts', area: '2 / 3', base: 'Shape', round: 3, members: [['private length: number', 3], [description, 3]] },
  { name: 'Square', file: 'square.ts', area: '3 / 1', base: 'Rectangle', round: 4, members: [['private side: number', 4], [description, 4]] },
  { name: 'Circle', file: 'circle.ts', area: '3 / 2', base: 'Ellipse', round: 5, members: [['private radius: number', 5], [description, 5]] },
], 500);

// The demo is always the finished app, so rounds 1 and 2 take away the areas.
const small = (setup, target, height = 190) => state(setup, target, { width: 372, height, css: 'h1{display:none}body{margin:.6rem !important;padding:0 .3rem !important}button{padding:.4rem .5rem !important;font-size:.9rem !important}#buttons{gap:.35rem !important}' });
const noAreas = (p) => p.evaluate(() => {
  for (const li of document.querySelectorAll('#shapesList li')) li.textContent = li.textContent.replace(/: area.*/, '');
  document.querySelector('#totalArea').textContent = '0.00';
});
const rectangles = async (p) => {
  await add(p, 'Rectangle', 30, 20);
  await add(p, 'Rectangle', 12, 5);
};
await pair('round1', await small(async () => {}, { sel: '#addRectangleButton', dx: 24, dy: 6 }), await small(async (p) => {
  await add(p, 'Rectangle', 30, 20);
  await noAreas(p);
}), 'Click<br>Rectangle');
await pair('round2', await small(async (p) => {
  await rectangles(p);
  await noAreas(p);
}), await small(rectangles), 'The areas<br>appear');
await pair('round3', await small(rectangles, { sel: '#addLineButton', dx: 24, dy: 6 }, 215), await small(async (p) => {
  await rectangles(p);
  await add(p, 'Line', 60);
}, undefined, 215), 'Click<br>Line');

await close();
