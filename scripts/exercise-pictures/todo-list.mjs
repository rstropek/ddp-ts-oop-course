// Pictures for the to-do list exercise (0020-dom/0060-creating-elements.qmd):
// the annotated map, one before/after pair per round, and the inside of an item.
// Run from anywhere: node scripts/exercise-pictures/todo-list.mjs
import { ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'todo-list', part: '0020-dom' });

const add = async (p, ...texts) => {
  for (const text of texts) {
    await p.fill('#todoText', text);
    await p.click('#addTodo');
  }
};

const map = await open(860, 368, async (p) => {
  await add(p, 'Buy milk', 'Walk the dog', 'Call Grandma', 'Learn createElement');
  await p.click('#todos li:nth-child(2)');
  await p.addStyleTag({ content: 'body{max-width:25rem !important} #todos li{margin-block:.35rem} h1{margin-bottom:3.4rem} #todoText{margin-left:.4rem} #addTodo{margin-left:.5rem}' });
});
await annotate(map, [
  { sel: '#todoText', badge: 'A', label: '#todoText', side: 'top' },
  { sel: '#addTodo', badge: 'B', label: '#addTodo', side: 'right' },
  { sel: '#todos', badge: 'C', label: '#todos', side: 'left', pad: 7 },
  { sel: '#openCount', badge: 'D', label: '#openCount', side: 'left' },
  { sel: '#todos li:nth-child(1)', badge: '1', label: 'Add an item', side: 'right', pad: 0 },
  { sel: '#todos li:nth-child(2)', badge: '2', label: 'Cross it out', side: 'right', pad: 0 },
  { sel: '#todos li:nth-child(3) button', badge: '3', label: 'Delete it', side: 'right', pad: 2 },
  { sel: '#openCount', badge: '4', label: 'Bonus: count', side: 'right', noBox: true },
]);
await save(map, 'map');

const small = { css: '#openCount,label{display:none}h1{font-size:1.4rem;margin:.2rem 0 .8rem}body{padding:0 .8rem !important;margin:.6rem 0 !important}#todos li{margin-block:.45rem}' };
// Rounds 1 and 2 have no x button yet, so their pictures hide it.
const noX = { css: `${small.css}#todos li button{display:none}` };
const two = (p) => add(p, 'Buy milk', 'Walk the dog');
const three = (p) => add(p, 'Buy milk', 'Walk the dog', 'Call Grandma');
const crossedOut = async (p) => {
  await three(p);
  await p.click('#todos li:nth-child(2)', { position: { x: 10, y: 10 } });
};

await pair('round1',
  await state(async (p) => { await two(p); await p.fill('#todoText', 'Call Grandma'); }, { sel: '#addTodo' }, noX),
  await state(three, null, noX), 'Click Add');
await pair('round2',
  await state(three, { sel: '#todos li:nth-child(2)', dx: 70 }, noX),
  await state(crossedOut, null, noX), 'Click the item');
await pair('round3',
  await state(crossedOut, { sel: '#todos li:nth-child(2) button', dy: 5 }, small),
  await state(async (p) => { await crossedOut(p); await p.click('#todos li:nth-child(2) button'); }, null, small), 'Click its x');

await drawing('item', 760, 178, `<style>*{box-sizing:border-box}body{margin:0;padding:14px 4px;font:16px system-ui;color:#222}
.li{position:relative;width:470px;height:100px;border:2px dashed ${ORANGE};border-radius:8px;padding:34px 18px 0;display:flex;gap:14px;align-items:flex-start;margin-top:8px}
.tag{position:absolute;top:6px;left:12px;font:600 15px monospace;color:${ORANGE}}.t{padding:9px 14px 9px 0}
.b{border:2px dashed ${ORANGE};border-radius:6px;padding:7px 16px}.b code{font:600 15px monospace;color:${ORANGE};margin-right:10px}
.n{position:absolute;left:530px;font-size:15px;width:226px;line-height:1.3}.n b{color:${ORANGE}}svg{position:absolute;inset:0;width:100%;height:100%}</style>
<div class="li"><span class="tag">li</span><span class="t">Buy milk</span><span class="b"><code>button</code>x</span></div>
<div class="n" style="top:28px"><b>Click on the item</b><br>switches <code>done</code> on and off</div>
<div class="n" style="top:98px"><b>Click on the button</b><br>removes the whole <code>li</code></div>
<svg fill="none" stroke="${ORANGE}" stroke-width="2"><path d="M474 46H522"/><path id="toButton"/></svg>`, () => {
  const b = document.querySelector('.b').getBoundingClientRect();
  document.querySelector('#toButton').setAttribute('d', `M${b.right} ${b.y + b.height / 2}H500V116H522`);
});

await close();
