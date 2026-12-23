// Pictures for the exercise "hello again" (0020-dom/0010-elements-are-objects.qmd):
// the annotated map and one before/after pair per round.
// Run from anywhere: node scripts/exercise-pictures/hello-again.mjs
import { pictures } from './tools.mjs';

const { open, annotate, state, pair, save, close } = await pictures({ demo: 'hello-again', part: '0020-dom' });

// The demo is the finished page and shows the date of the day in the format of
// the browser. The pictures always show the same date, and `rounds` says how
// many rounds are done: what comes later still has its placeholder text.
const show = (rounds, clicks = 0) => async (p) => {
  for (let i = 0; i < clicks; i++) await p.click('#clickMe');
  await p.evaluate((rounds) => {
    const write = (id, text) => { document.getElementById(id).textContent = text; };
    write('today', rounds < 2 ? 'Today' : 'Today is 15.9.2026.');
    if (rounds < 1) write('myName', 'Your name');
  }, rounds);
};

const map = await open(860, 232, async (p) => {
  await show(3, 3)(p);
  await p.addStyleTag({ content: 'body{max-width:23rem !important}#myName{margin:1.6rem 0}#today{margin:1.8rem 0}' });
});
await annotate(map, [
  { sel: '#myName', badge: 'A', label: '#myName', side: 'left', pad: 5 },
  { sel: '#myName', badge: '1', label: 'Greet by name', side: 'right', pad: 5, noBox: true },
  { sel: '#today', badge: 'B', label: '#today', side: 'left', pad: 5 },
  { sel: '#today', badge: '2', label: 'Show the date', side: 'right', pad: 5, noBox: true },
  { sel: '#clickMe', badge: 'C', label: '#clickMe', side: 'left' },
  { sel: '#clickMe', badge: '3', label: 'Count the clicks', side: 'right', noBox: true },
]);
await save(map, 'map');

const small = { height: 160, css: 'h1{font-size:1.4rem;margin:.2rem 0 .8rem}h2{font-size:1.15rem;margin:.8rem 0}#today{margin:.8rem 0}body{padding:0 .8rem !important;margin:.6rem 0 !important}' };

await pair('round1', await state(show(0), null, small), await state(show(1), null, small), 'Your code runs');
await pair('round2', await state(show(1), null, small), await state(show(2), null, small), 'Your code runs');
await pair('round3',
  await state(show(3, 2), { sel: '#clickMe', dx: 34, dy: 3 }, small),
  await state(show(3, 3), null, small), 'Click');

await close();
