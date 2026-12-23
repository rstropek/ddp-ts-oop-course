// Pictures for the travel costs (0040-classes/0040-polymorphism.qmd, exercise B):
// the annotated map, the family of classes (classes), and one before/after pair for
// rounds 1 and 3.
// Run from anywhere: node scripts/exercise-pictures/travel-costs.mjs
import { ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'travel-costs', part: '0040-classes' });

const add = async (p, button, distance) => {
  await p.fill('#distanceInput', distance);
  await p.click(`#${button}Button`);
};

const map = await open(960, 622, async (p) => {
  await add(p, 'car', '10');
  await add(p, 'carTwo', '10');
  await add(p, 'motorcycle', '10');
  await add(p, 'bicycle', '0.75');
  await add(p, 'walk', '3');
}, 'body{max-width:30rem !important}h1{margin:0 0 3.4rem}#buttons{margin:0;padding-top:3rem}#travelList{display:flow-root}#travelList li{width:fit-content;margin:.75rem 0}#total{width:max-content;padding-top:3.3rem}#totalReimbursement{padding:0 2px}');
const item = (n) => `#travelList li:nth-child(${n})`;
await annotate(map, [
  { sel: '#distanceInput', badge: 'A', label: '#distanceInput', side: 'top' },
  { sel: '#carButton', badge: 'B', label: 'six buttons', side: 'top', noBox: true, pad: 0 },
  { sel: '#travelList', badge: 'C', label: '#travelList', side: 'left', pad: 4 },
  { sel: '#totalReimbursement', badge: 'D', label: '#totalReimbursement', side: 'top', dx: 24 },
  { sel: '#distanceInput', badge: '4', label: 'Bad distances', side: 'right', noBox: true },
  { sel: item(1), badge: '1', label: 'Pay for a car trip', side: 'right' },
  { sel: item(3), badge: '2', label: 'Motorcycles', side: 'right' },
  { sel: item(4), badge: '3', label: 'Free short trips', side: 'right' },
], { left: 200, right: 175 });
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
const own = (round) => [['get description(): string', round], ['reimbursement(): number', round]];
await family([
  { name: 'Travel', file: 'travel.ts', area: '1 / 1 / 2 / 3', round: 1, members: [['protected readonly distance: number', 1], ['abstract get description(): string', 1], ['abstract reimbursement(): number', 1], ['summary(): string', 1]] },
  { name: 'Car', file: 'car.ts', area: '2 / 1 / 4 / 2', base: 'Travel', round: 1, members: [['private readonly\n  passengers: number', 1], ...own(1)] },
  { name: 'Motorcycle', file: 'motorcycle.ts', area: '2 / 2', base: 'Travel', round: 2, members: own(2) },
  { name: 'Walk', file: 'walk.ts', area: '2 / 3', base: 'Travel', round: 3, members: own(3) },
  { name: 'Bicycle', file: 'bicycle.ts', area: '3 / 2', base: 'Motorcycle', round: 3, members: own(3) },
], 490);

const small = (setup, target, height) => state(setup, target, { width: 350, height, css: 'h1{display:none}body{margin:.6rem !important}label{width:8rem !important}button{padding:.4rem .5rem !important;font-size:.9rem !important}#buttons{gap:.35rem !important}' });
await pair('round1', await small(async () => {}, { sel: '#carButton', dy: 6 }, 312), await small((p) => add(p, 'car', '10'), undefined, 312), 'Click<br>Car');
await pair('round3', await small(async (p) => {
  await add(p, 'bicycle', '10');
  await p.fill('#distanceInput', '0.75');
}, { sel: '#bicycleButton', dx: 40, dy: 6 }, 345), await small(async (p) => {
  await add(p, 'bicycle', '10');
  await add(p, 'bicycle', '0.75');
}, undefined, 345), 'Click<br>Bicycle');

await close();
