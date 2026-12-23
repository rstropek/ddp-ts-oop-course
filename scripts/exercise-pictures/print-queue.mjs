// Pictures for the print queue, option B of the exercise in
// 0070-data-structures/0050-choosing.qmd: the annotated map with one line of test
// output above the page, and one before/after pair for rounds 2 to 4. The picture that
// compares both options is made by browser-history.mjs.
// Run from anywhere: node scripts/exercise-pictures/print-queue.mjs
//
// The line in the map is recorded from a real run of `npm test` (Vitest 4.1.11).
import { pictures } from './tools.mjs';

const { open, annotate, state, pair, save, close } = await pictures({ demo: 'print-queue', part: '0070-data-structures' });

const type = async (p, name, pages) => {
  await p.fill('#documentName', name);
  await p.fill('#pages', pages);
};
const add = async (p, ...jobs) => {
  for (const [name, pages] of jobs) {
    await type(p, name, pages);
    await p.click('#jobForm button');
  }
};
const ESSAY = ['essay.txt', '3'], PHOTO = ['photo.png', '1'], TICKET = ['ticket.pdf', '2'];

const map = await open(1080, 600, async (p) => {
  await add(p, ESSAY, PHOTO, TICKET);
  await p.click('#printButton');
  await p.evaluate(() => {
    document.body.insertAdjacentHTML('afterbegin', `<div id="strip"><p>In the terminal: <code>npm test</code></p>
      <pre id="run">      <s>Tests</s>  <b>17 passed</b><s> (17)</s></pre><p>In the browser</p></div>`);
    window.scrollTo(0, 0);
  });
}, `#strip p{margin:0 0 .5rem;color:#555;font-size:.95rem}#strip pre{margin:0 0 1.4rem;padding:.45rem 0;background:#1b1d21;border-radius:5px;font:15px/20px monospace}
  #strip s{text-decoration:none;color:#a3a8b0}#strip b{color:#5fd068}h1{margin:0 0 3.4rem}.controls{margin:0 0 1.6rem}.printing-line{margin:0 0 1.6rem;width:max-content}h2{margin:0 0 .8rem}.message{margin:0 0 .9rem;width:max-content}#queue{margin:0;width:max-content}`);
await annotate(map, [
  { sel: '#run', badge: '1', label: 'Test with print jobs', side: 'right' },
  { sel: '#jobForm', badge: 'A', label: '#jobForm', side: 'left', pad: 6 },
  { sel: '#documentName', badge: 'B', label: '#documentName', side: 'top', dx: 20 },
  { sel: '#pages', badge: 'C', label: '#pages', side: 'top', dx: 20 },
  { sel: '#jobForm button', badge: '2', label: 'Add a job', side: 'right' },
  { sel: '#printButton', badge: 'D', label: '#printButton', side: 'left' },
  { sel: '#printButton', badge: '4', label: 'Print the next job', side: 'right', noBox: true },
  { sel: '#printing', badge: 'E', label: '#printing', side: 'right' },
  { sel: '#message', badge: 'F', label: '#message', side: 'left' },
  { sel: '#message', badge: '3', label: 'Count the jobs', side: 'right', noBox: true },
  { sel: '#queue', badge: 'G', label: '#queue', side: 'left' },
], { left: 165, right: 205 });
await save(map, 'map');

const BASE = 'h1{display:none}.controls{flex-wrap:nowrap !important}#documentName{min-width:0}#pages{width:3rem !important}body{margin:.8rem !important;padding:0 !important}.controls,.printing-line,.message{margin:0 0 .7rem}h2{margin:0 0 .4rem;font-size:1.2rem}#queue{margin:0}';
// `css` hides what a later round adds.
const view = (setup, target, css = '') => state(async (p) => {
  await setup(p);
  await p.addStyleTag({ content: BASE + css });
  await p.evaluate(() => window.scrollTo(0, 0));
}, target && { sel: target, dy: 5 }, { width: 420, height: 268, css: BASE + css });
const later = (text) => async (p) => {
  await p.evaluate((message) => {
    document.querySelector('#printButton').disabled = true;
    if (message === '') document.querySelector('#message').textContent = '';
  }, text);
};
const both = (...steps) => async (p) => {
  for (const step of steps) await step(p);
};

const noMessage = later(''), gray = later('keep');
await pair('round2', await view(both((p) => add(p, ESSAY), noMessage, (p) => type(p, ...PHOTO)), '#jobForm button'), await view(both((p) => add(p, ESSAY, PHOTO), noMessage)), 'Click<br>Add job');
await pair('round3', await view(both((p) => add(p, ESSAY), gray, (p) => type(p, ...PHOTO)), '#jobForm button'), await view(both((p) => add(p, ESSAY, PHOTO), gray)), 'Click<br>Add job');
await pair('round4', await view((p) => add(p, ESSAY, PHOTO), '#printButton'), await view(async (p) => { await add(p, ESSAY, PHOTO); await p.click('#printButton'); }), 'Click<br>Print next');
await close();
