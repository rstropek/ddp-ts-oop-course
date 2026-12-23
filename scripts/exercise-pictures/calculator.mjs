// Pictures for the calculator exercise (0020-dom/0040-types-for-elements.qmd):
// the annotated map and one before/after pair per round.
// Run from anywhere: node scripts/exercise-pictures/calculator.mjs
import { pictures } from './tools.mjs';

const { open, annotate, state, pair, save, close } = await pictures({ demo: 'calculator', part: '0020-dom' });

const type = async (p, left, operator, right) => {
  await p.fill('#leftNumber', left);
  await p.selectOption('#operator', operator);
  await p.fill('#rightNumber', right);
};
const calculate = async (p, ...input) => {
  await type(p, ...input);
  await p.click('#calculateButton');
};

// The labels stand to the left of the fields, so here the letters go to the
// right and the numbers to the left. The error line is empty while a result is
// on the page, and the picture gives it a height so that its frame shows up.
const map = await open(900, 412, async (p) => {
  await calculate(p, '3.5', '+', '2');
  await p.addStyleTag({ content: 'p{margin-block:1.9rem}#result{margin-block:2.2rem 1.5rem}#error{height:2.2rem;margin:0}' });
});
const row = await map.evaluate(() => {
  const p = document.querySelector('#operator').parentElement;
  p.id = 'operatorRow';
  p.style.width = '15rem';
  const { y, height } = p.getBoundingClientRect();
  return y + height / 2;
});
const error = await map.evaluate(() => {
  const { y, height } = document.querySelector('#error').getBoundingClientRect();
  return y + height / 2;
});
await annotate(map, [
  { sel: '#leftNumber', badge: 'A', label: '#leftNumber', side: 'right' },
  { sel: '#operator', badge: 'B', label: '#operator', side: 'right' },
  { sel: '#rightNumber', badge: 'C', label: '#rightNumber', side: 'right' },
  { sel: '#calculateButton', badge: 'D', label: '#calculateButton', side: 'right' },
  { sel: '#result', badge: 'E', label: '#result', side: 'right', pad: 6 },
  { sel: '#error', badge: 'F', label: '#error', side: 'right', pad: 6 },
  { sel: '#operatorRow', badge: '2', label: 'All four operations', side: 'left', pad: 13, y: row - 15 },
  { sel: '#operatorRow', badge: '5', label: 'Bonus: the remainder', side: 'left', pad: 13, y: row + 15, noBox: true },
  { sel: '#result', badge: '1', label: 'Add two numbers', side: 'left', pad: 6, noBox: true },
  { sel: '#error', badge: '3', label: 'Refuse bad input', side: 'left', pad: 6, y: error - 15, noBox: true },
  { sel: '#error', badge: '4', label: 'Refuse a division by 0', side: 'left', pad: 6, y: error + 15, noBox: true },
], { left: 200, right: 170 });
await save(map, 'map');

const small = {
  height: 246,
  css: 'h1{font-size:1.4rem;margin:.2rem 0 .8rem}body{padding:0 .8rem !important;margin:.6rem 0 !important}p{margin-block:.8rem}#result{margin-block:1.1rem 0}#error{margin-top:0}label{width:7.6rem}input{width:10rem;box-sizing:border-box}',
};
const CLICK = { sel: '#calculateButton', dx: 67, dy: 0 };
// The first calculation is on the page already, the second one is typed in, and
// the click on Calculate happens between the two pictures.
const round = async (number, first, second) => pair(`round${number}`,
  await state(async (p) => { if (first) await calculate(p, ...first); await type(p, ...second); }, CLICK, small),
  await state((p) => calculate(p, ...second), null, small), 'Click<br>Calculate');

await round(1, null, ['3.5', '+', '2']);
await round(2, ['3.5', '+', '2'], ['3.5', '*', '2']);
await round(3, ['3.5', '*', '2'], ['12abc', '*', '2']);
await round(4, ['10', '/', '4'], ['10', '/', '0']);
await round(5, ['17', '/', '5'], ['17', '%', '5']);

await close();
