// Pictures for the shapes calculator with exceptions (0040-classes/0060-exceptions.qmd,
// exercise B): the annotated map, one before/after pair for rounds 1 and 2, and the
// two kinds of errors next to each other (round3).
// Run from anywhere: node scripts/exercise-pictures/shapes-errors.mjs
import { ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'shapes-errors', part: '0040-classes' });

const type = (p, side) => p.fill('#sideLength', side);
const square = async (p, side) => {
  await type(p, side);
  await p.click('#addSquareButton');
};

const map = await open(960, 440, async (p) => {
  await square(p, '12');
  await square(p, '-3');
}, 'body{max-width:29rem !important}h1{margin:0 0 1.2rem}p{margin-block:1.3rem}p:has(#sideLength){margin-bottom:3.4rem}#buttons{gap:.4rem !important}button{padding:.5rem .6rem !important}#shapesList li{width:fit-content}#error{width:fit-content}');
const errorY = await map.evaluate(() => {
  const { y, height } = document.querySelector('#error').getBoundingClientRect();
  return y + height / 2;
});
await annotate(map, [
  { sel: '#sideLength', badge: 'A', label: '#sideLength', side: 'right' },
  { sel: '#error', badge: 'B', label: '#error', side: 'left' },
  { sel: '#shapesList li', badge: '1', label: 'A square of any size', side: 'right' },
  { sel: '#error', badge: '2', label: 'Refuse bad sizes', side: 'right', y: errorY, noBox: true },
  { sel: '#breakButton', badge: '3', label: 'Break the app', side: 'right', y: await map.evaluate(() => { const r = document.querySelector('#breakButton').getBoundingClientRect(); return r.y + r.height / 2 + 9; }) },
  { sel: '#addLineButton', badge: '4', label: 'Bonus: bad random sizes', side: 'top', dx: 24 },
], { left: 165, right: 205 });
await save(map, 'map');

const CSS = 'h1{display:none}body{margin:.6rem !important;padding:0 .3rem !important}p{margin-block:.6rem !important}button{padding:.35rem .42rem !important;font-size:.78rem !important;white-space:nowrap}#error{font-size:.93rem}#buttons{gap:.25rem !important;flex-wrap:nowrap !important}#shapesList{margin-block:.6rem}';
const small = (setup, target, extra = '') => state(setup, target, { width: 372, height: 214, css: CSS + extra });
const SQUARE = { sel: '#addSquareButton', dx: 34, dy: -1 };
const noBreak = '#breakButton{display:none}'; // the button arrives in round 3
await pair('round1', await small((p) => type(p, '12'), SQUARE, noBreak), await small((p) => square(p, '12'), null, noBreak), 'Click<br>Square');
await pair('round2', await small(async (p) => {
  await square(p, '12');
  await type(p, '-3');
}, SQUARE, noBreak), await small(async (p) => {
  await square(p, '12');
  await square(p, '-3');
}, null, noBreak), 'Click<br>Square');

// Round 3: the two kinds of errors, each with the page and the console after the click.
// What `name` and `stack` hold is a research question, so the picture names both and
// shows neither.
const img = (s) => `<img style="width:${s.width}px" src="data:image/png;base64,${s.image}">`;
const own = await small(async (p) => {
  await square(p, '12');
  await square(p, '-3');
}, SQUARE);
const other = await small(async (p) => {
  await square(p, '12');
  await type(p, '-3');
  await p.click('#breakButton');
}, { sel: '#breakButton', dx: 40, dy: -1 });
const column = (title, page, console) => `<div class="column"><h2>${title}</h2>${img(page)}<div class="console"><small>Console</small>${console}</div></div>`;
await drawing('round3', 790, 352, `<style>*{box-sizing:border-box}body{margin:0;display:flex;justify-content:space-between;font:15px/22px system-ui;color:#222}
  .column{width:374px}h2{margin:0 0 6px;font:600 15px/22px system-ui;color:${ORANGE}}img{display:block;border:1px solid #bbb;border-radius:8px 8px 0 0;width:374px !important}
  .console{height:104px;padding:6px 12px;background:#eceef1;border:1px solid #bbb;border-top:0;border-radius:0 0 8px 8px}small{display:block;font-size:14px;color:#444}
  .red{margin-top:3px;padding:3px 8px;background:#fbe3e1;color:#8f1d14;font:14px/21px monospace}i{padding:0 5px;border:1px dashed #8f1d14;border-radius:4px;font:italic 14px/20px system-ui}</style>
  ${column('A bad side length', own, '')}
  ${column('A mistake in the code', other, '<div class="red"><i>name</i> Element #thisIdDoesNotExist not found<br><i>stack</i></div>')}`);

await close();
