// Pictures for the weather dashboard exercise (0020-dom/0100-layout.qmd): the
// annotated map and one before/after pair for rounds 1, 2, 3, and 5. Round 4 is
// a movement under the mouse, so the text describes it.
// Run from anywhere: node scripts/exercise-pictures/weather-dashboard.mjs
import { pictures } from './tools.mjs';

const { open, annotate, state, pair, save, close } = await pictures({ demo: 'weather-dashboard', part: '0020-dom' });

const card = (n) => `.card:nth-child(${n})`;

const map = await open(1130, 550, undefined, 'body{width:656px;padding:0 !important}h1{margin:0 0 1rem}#cards{row-gap:3rem}.card h2,.card p{margin:.6rem 0}');
const box = (sel) => map.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { top: r.y, bottom: r.bottom }; }, sel);
const first = await box(card(1)), last = await box(card(6));
await annotate(map, [
  { sel: '#nextConditionButton', badge: 'D', label: '#nextConditionButton', side: 'left' },
  { sel: '#cards', badge: 'A', label: '#cards', side: 'left', pad: 10, y: (first.bottom + last.top) / 2 },
  { sel: card(1), badge: 'B', label: '.card.sunny', side: 'left', pad: 2, y: first.top + 30 },
  { sel: `${card(1)} .condition`, badge: 'C', label: '.condition', side: 'left' },
  { sel: '#nextConditionButton', badge: '5', label: 'Bonus: next weather', side: 'right', noBox: true },
  { sel: card(3), badge: '2', label: 'A card look', side: 'right', pad: 2, y: first.top + 30 },
  { sel: card(3), badge: '3', label: 'Weather colors', side: 'right', noBox: true, pad: 2, y: first.bottom - 30 },
  { sel: '#cards', badge: '1', label: 'A row that wraps', side: 'right', noBox: true, pad: 10, y: (first.bottom + last.top) / 2 },
  { sel: card(6), badge: '4', label: 'Lift under the mouse', side: 'right', pad: 2 },
], { left: 205, right: 205 });
await save(map, 'map');

// The cards are smaller here than the text asks for, so that three of them fit
// into one half of a pair.
const small = `body{padding:0 1rem !important;margin:.8rem 0 !important}h1{font-size:1.2rem;margin:0 0 .6rem}#nextConditionButton{font-size:.85rem;padding:.35rem .8rem;margin-bottom:.9rem}
  .card h2{font-size:.95rem;margin:.3rem 0}.card p{margin:.3rem 0;font-size:.9rem}#cards{gap:.7rem}.card{width:4.95rem;padding:.45rem;border-radius:9px}`;
const plain = '.card{background:none;color:inherit}';
const bare = `${plain}.card{display:block;width:auto;padding:0;border-radius:0;box-shadow:none}`;
const size = { height: 316 };
const look = (css, setup, target) => state(setup, target, { ...size, css: small + css });
await pair('round1', await look(`${bare}#cards{display:block}`), await look(bare), 'Make a row');
await pair('round2', await look(bare), await look(plain), 'Style the cards');
await pair('round3', await look(plain), await look(''), 'Add four color rules');
await pair('round5', await look('', undefined, { sel: '#nextConditionButton', dy: 4 }),
  await look('', (p) => p.click('#nextConditionButton')), 'Click Next condition');

await close();
