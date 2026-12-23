// Pictures for the events exercise (0020-dom/0020-events.qmd): the annotated
// map, one before/after pair per round, and the walk through the color array.
// Run from anywhere: node scripts/exercise-pictures/events.mjs
import { ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'events', part: '0020-dom' });

const click = async (p, sel, times) => {
  for (let i = 0; i < times; i++) await p.click(sel);
};

const map = await open(860, 300, async (p) => {
  await click(p, '#counterButton', 3);
  await click(p, '#colorBox', 3);
  await p.click('h1');
  await p.keyboard.press('a');
  await p.addStyleTag({ content: 'body{max-width:23rem !important} #counterButton{margin-bottom:5rem} #keyEcho{margin-top:3.4rem}' });
});
// Rounds 2, 3, and 4 all work on the box: two lines start at its frame, and the
// mark of round 4 points at the text inside.
const boxMiddle = await map.evaluate(() => {
  const box = document.querySelector('#colorBox');
  const text = document.createElement('span');
  text.append(...box.childNodes);
  box.append(text);
  const { y, height } = box.getBoundingClientRect();
  return y + height / 2;
});
await annotate(map, [
  { sel: '#counterButton', badge: 'A', label: '#counterButton', side: 'left' },
  { sel: '#counterButton', badge: '1', label: 'Count the clicks', side: 'right', noBox: true },
  { sel: '#colorBox', badge: 'B', label: '#colorBox', side: 'left', pad: 14 },
  { sel: '#colorBox span', badge: '4', label: 'Swap the text', side: 'top', pad: 2 },
  { sel: '#colorBox', badge: '2', label: 'Paint the box', side: 'right', pad: 14, noBox: true, y: boxMiddle - 15 },
  { sel: '#colorBox', badge: '3', label: 'Start over', side: 'right', pad: 14, noBox: true, y: boxMiddle + 15 },
  { sel: '#keyEcho', badge: 'C', label: '#keyEcho', side: 'left', pad: 5 },
  { sel: '#keyEcho', badge: '5', label: 'Show the key', side: 'right', pad: 5, noBox: true },
], { left: 158 });
await save(map, 'map');

const small = { height: 172, css: 'h1{font-size:1.4rem;margin:.2rem 0 .8rem}body{padding:0 .8rem !important;margin:.6rem 0 !important}#colorBox{margin-top:1.5rem}' };
const start = async () => {};
const painted = (times) => (p) => click(p, '#colorBox', times);
// The real page swaps the text back when the mouse goes away, and `open` moves
// it away, so this state keeps `mouseleave` from arriving.
const pointerOnBox = async (p) => {
  await painted(1)(p);
  await p.mouse.move(0, 0);
  await p.evaluate(() => window.addEventListener('mouseleave', (e) => e.stopImmediatePropagation(), true));
  await p.hover('#colorBox');
};
const pressed = (p) => p.keyboard.press('a');

await pair('round1',
  await state((p) => click(p, '#counterButton', 2), { sel: '#counterButton', dx: 34, dy: 3 }, small),
  await state((p) => click(p, '#counterButton', 3), null, small), 'Click');
await pair('round2',
  await state(start, { sel: '#colorBox', dx: 190 }, small),
  await state(painted(1), null, small), 'Click the box');
await pair('round3',
  await state(painted(4), { sel: '#colorBox', dx: 190 }, small),
  await state(painted(5), null, small), 'Click once more');
await pair('round4',
  await state(painted(1), { sel: '#colorBox', dx: 190, dy: -48 }, small),
  await state(pointerOnBox, { sel: '#colorBox', dx: 190 }, small), 'Move onto it');
await pair('round5',
  await state(start, null, small),
  await state(pressed, null, small), 'Press a');

const colors = ['tomato', 'gold', 'palegreen', 'skyblue'];
await drawing('colors', 860, 164, `<style>*{box-sizing:border-box}body{margin:0;font:15px system-ui;color:#222}
.c{position:absolute;top:44px;width:112px;height:44px;border:1px solid #888;border-radius:6px;display:grid;place-items:center}
.c.none{border:2px dashed #888;color:#555}.i{position:absolute;top:14px;width:112px;text-align:center;font:600 15px monospace}
.l{position:absolute;left:0;font:15px monospace;color:#555}
.n{position:absolute;color:${ORANGE};font-weight:600}svg{position:absolute;inset:0;width:100%;height:100%}</style>
${[...colors, 'undefined'].map((c, i) => `<div class="i" style="left:${108 + i * 132}px">${i}</div>
<div class="c${colors[i] ? '' : ' none'}" style="left:${108 + i * 132}px;background:${colors[i] ?? 'none'}">${c}</div>`).join('')}
<div class="l" style="top:14px">colorIndex</div><div class="l" style="top:57px">colors</div>
<div class="n" style="left:768px;top:45px;width:86px;line-height:1.3">no color here</div>
<div class="n" style="left:234px;top:136px">After the last color, back to 0</div>
<svg fill="none" stroke="${ORANGE}" stroke-width="2.5"><path d="M560 92V122H164V96M157 104L164 95L171 104"/></svg>`);

await close();
