// Pictures for the calculator with exceptions (0040-classes/0060-exceptions.qmd,
// exercise A): the way of an error from the class to the page (map) and one
// before/after pair for rounds 2, 3, and 4.
// Run from anywhere: node scripts/exercise-pictures/calculator-errors.mjs
import { ORANGE, pictures } from './tools.mjs';

const { state, pair, drawing, close } = await pictures({ demo: 'calculator-errors', part: '0040-classes' });

// The way of an error. Left the click listener from its first to its last line,
// right the method. The red lines start at a `throw` and end at a branch of `catch`.
const row = (round, text, id = '') => `<div class="row" id="${id}"><b>${round}</b><span>${text}</span></div>`;
await drawing('map', 860, 424, `<style>*{box-sizing:border-box}body{margin:0;padding:6px;position:relative;color:#222;font:15px/21px system-ui}
  .side{position:absolute;top:6px;border:2px solid #222}#listener{left:6px;width:416px}#method{right:6px;width:314px;top:144px}
  .title{padding:7px 11px;border-bottom:2px solid #222;font-weight:600}.title code{font-size:14px;color:#555;font-weight:400;margin-left:8px}
  code{font-family:monospace}.block{margin:8px;padding:2px 9px 6px;border:1.5px solid #999;border-radius:6px}.block>code{font:600 15px/24px monospace}
  .row{display:flex;gap:10px;padding:5px 0}.title+.row,.last{margin:4px 19px}#method .row{margin:0 10px;padding:7px 0}
  b{flex:none;width:22px;height:22px;border-radius:50%;background:${ORANGE};color:#fff;text-align:center;font:700 14px/22px system-ui}
  svg{position:absolute;inset:0;width:100%;height:100%}</style>
  <div class="side" id="listener"><div class="title">The click listener<code>index.ts</code></div>
    ${row(5, 'Disable the button')}
    <div class="block"><code>try</code>${row(3, 'Check for an empty field')}${row(1, 'Call <code>calculate</code> and show the result', 'call')}</div>
    <div class="block"><code>catch</code>${row(2, 'A <code>ValidationError</code>: the page shows<br>the message of the error', 'own')}${row(4, 'Any other <code>Error</code>: the page shows a neutral<br>sentence, the console shows the error', 'other')}</div>
    <div class="block"><code>finally</code>${row(5, 'Enable the button')}</div></div>
  <div class="side" id="method"><div class="title" id="top"><code style="margin:0;font:600 16px monospace;color:#222">calculate</code><code>calculator.ts</code></div>
    ${row(3, 'Not a number:<br>throw a <code>ValidationError</code>', 'text')}${row(2, 'Division by zero:<br>throw a <code>ValidationError</code>', 'zero')}
    ${row(1, 'Calculate, return the result')}${row(4, 'Unknown operator:<br>throw an <code>Error</code>', 'unknown')}</div>`, () => {
  const box = (id) => document.getElementById(id).getBoundingClientRect();
  const middle = (id) => box(id).y + box(id).height / 2;
  const left = box('listener').right, right = box('method').x;
  const red = 'fill="none" stroke="#b22222" stroke-width="2.5"';
  document.body.insertAdjacentHTML('beforeend', `<svg><defs>
    <marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="context-stroke"/></marker></defs>
    <path d="M${box('call').right - 32} ${middle('call')}H${right - 1}" stroke="#222" stroke-width="2" marker-start="url(#tip)" marker-end="url(#tip)"/>
    <path d="M${right} ${middle('text')}H${left + 40}V${middle('own')}M${right} ${middle('zero')}H${left + 40}V${middle('own')}H${box('own').right - 12}" ${red} marker-end="url(#tip)"/>
    <path d="M${right} ${middle('unknown')}H${left + 80}V${middle('other')}H${box('other').right - 12}" ${red} marker-end="url(#tip)"/></svg>`);
});

const type = async (p, left, operator, right) => {
  await p.fill('#leftNumber', left);
  await p.selectOption('#operator', operator);
  await p.fill('#rightNumber', right);
};
const calculate = async (p, ...input) => {
  await type(p, ...input);
  await p.click('#calculateButton');
};
const CSS = 'h1{font-size:1.4rem;margin:.2rem 0 .8rem}body{padding:0 .8rem !important;margin:.6rem 0 !important}p{margin-block:.8rem}#result{margin-block:1.1rem 0;min-height:0}#error{margin-top:0}label{width:7.6rem}input{width:10rem;box-sizing:border-box}';
const small = { height: 266, css: `${CSS}#demoConsole{display:none}` };
const withConsole = { height: 350, css: `${CSS}#demoConsole{margin-top:.8rem;min-height:4.6rem}` };
const CLICK = { sel: '#calculateButton', dx: 67, dy: 0 };
// `first` is on the page already, `second` is typed in, and the click on Calculate
// happens between the two pictures. `shown` replaces the first result.
const round = async (number, first, second, size, shown) => pair(`round${number}`,
  await state(async (p) => {
    await calculate(p, ...first);
    if (shown) await p.evaluate((text) => { document.querySelector('#result').textContent = text; }, shown);
    await type(p, ...second);
  }, CLICK, size),
  await state((p) => calculate(p, ...second), null, size), 'Click<br>Calculate');

await round(2, ['10', '/', '4'], ['10', '/', '0'], small, '10 / 0 = Infinity');
await round(3, ['3.5', '+', '2'], ['', '+', '2'], small);
await round(4, ['3.5', '+', '2'], ['3.5', '^', '2'], withConsole);

await close();
