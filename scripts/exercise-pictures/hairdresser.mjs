// Pictures for the salon waiting line (0070-data-structures/0040-queues.qmd): the
// annotated map with two lines of test output above the page, the test run after
// round 1, and one before/after pair for rounds 3 to 6.
// Run from anywhere: node scripts/exercise-pictures/hairdresser.mjs
//
// RUN and the two lines in the map are recorded from real runs of `npm test` (Vitest
// 4.1.11, in a terminal 76 characters wide), without the header, the reports of the
// three failed tests, and the two lines with times. The classes are explained at
// `terminal` in tools.mjs. After a new major version of Vitest, record them again.
import { pictures } from './tools.mjs';

const { open, annotate, state, pair, terminal, save, close } = await pictures({ demo: 'hairdresser', part: '0070-data-structures' });

const typeHuman = async (p, first, last, longHair) => {
  await p.fill('#humanFirstName', first);
  await p.fill('#humanLastName', last);
  await p.setChecked('#humanLongHair', longHair);
};
const typeDog = async (p, name, breed) => {
  await p.fill('#dogName', name);
  await p.fill('#dogBreed', breed);
};
const mia = async (p) => {
  await typeHuman(p, 'Mia', 'Berger', true);
  await p.click('#humanForm button');
};
const rex = async (p) => {
  await typeDog(p, 'Rex', 'Beagle');
  await p.click('#dogForm button');
};
const three = async (p) => {
  await mia(p);
  await rex(p);
  await typeHuman(p, 'Tom', 'Novak', false);
  await p.click('#humanForm button');
};
const serve = (setup) => async (p) => {
  await setup(p);
  await p.click('#serveButton');
};

// The map: rounds 1 and 2 are only visible in the terminal, so their last line of
// output stands above the page.
const map = await open(1130, 856, async (p) => {
  await three(p);
  await p.evaluate(() => {
    const strip = document.createElement('div');
    strip.id = 'strip';
    strip.innerHTML = `<p>In the terminal: <code>npm test</code></p>
      <pre id="run1">      <s>Tests</s>  <b class="r">3 failed</b><s> | </s><b>13 passed</b><s> (16)</s></pre>
      <pre id="run2">      <s>Tests</s>  <b>16 passed</b><s> (16)</s></pre>
      <p>In the browser</p>`;
    document.body.prepend(strip);
    window.scrollTo(0, 0);
  });
}, `#strip p{margin:0 0 .5rem;color:#555;font-size:.95rem}#strip pre{margin:0 0 .9rem;padding:.45rem 0;background:#1b1d21;border-radius:5px;font:15px/20px monospace}
  #strip pre+p{margin-top:1.6rem}#strip s{text-decoration:none;color:#a3a8b0}#strip b{color:#5fd068}#strip .r{color:#ff7b72}h1{margin:0 0 1rem}`);
await annotate(map, [
  { sel: '#run1', badge: '1', label: 'Write the queue', side: 'right' },
  { sel: '#run2', badge: '2', label: 'Write three tests', side: 'right' },
  { sel: '#humanForm', badge: 'A', label: '#humanForm', side: 'left', pad: 7 },
  { sel: '#dogForm', badge: 'B', label: '#dogForm', side: 'right', pad: 7 },
  { sel: '#humanForm button', badge: '3', label: 'Add a human', side: 'left' },
  { sel: '#dogForm button', badge: '4', label: 'Add a dog', side: 'right' },
  { sel: '#serveButton', badge: '5', label: 'Serve next', side: 'right' },
  { sel: '#line', badge: 'C', label: '#line', side: 'left' },
  { sel: '#served', badge: '6', label: 'Bonus: served today', side: 'right' },
], { left: 150, right: 185 });
await save(map, 'map');

const RUN = ` <i class=r>❯</i> src/waiting-line.test.ts <i class=dim>(16 tests | </i><i class=r>3 failed</i><i class=dim>)</i><i class=g> 9</i><i class="g dim">ms</i>
   <i class=r>❯</i> WaitingLine <i class=dim>(16)</i>
     <i class=g>✓</i> a fresh line <i class=dim>(4)</i>
       <i class=g>✓</i> is empty<i class=g> 1</i><i class="g dim">ms</i>
       <i class=g>✓</i> has length 0<i class=g> 0</i><i class="g dim">ms</i>
       <i class=g>✓</i> has nobody in it<i class=g> 1</i><i class="g dim">ms</i>
       <i class=g>✓</i> gives back null on dequeue<i class=g> 0</i><i class="g dim">ms</i>
     <i class=r>❯</i> enqueue <i class=dim>(4)</i>
       <i class=r>× puts the first item at the front and at the back of the line</i><i class=g> 2</i><i class="g dim">ms</i>
       <i class=r>× makes the line non-empty</i><i class=g> 0</i><i class="g dim">ms</i>
       <i class=r>× keeps the first item at the front while the newest joins the back</i><i class=g> 0</i><i class="g dim">ms</i>
       <i class=g>✓</i> grows the length with every item<i class=g> 0</i><i class="g dim">ms</i>
     <i class=g>✓</i> dequeue <i class=dim>(5)</i>
       <i class=g>✓</i> hands out the items in the order they joined<i class=g> 0</i><i class="g dim">ms</i>
       <i class=g>✓</i> shrinks the length with every item it hands out<i class=g> 0</i><i class="g dim">ms</i>
       <i class=g>✓</i> moves the next item to the front<i class=g> 0</i><i class="g dim">ms</i>
       <i class=g>✓</i> gives back null once the line is empty<i class=g> 0</i><i class="g dim">ms</i>
       <i class=g>✓</i> leaves an empty line behind after the last item<i class=g> 0</i><i class="g dim">ms</i>
     <i class=g>✓</i> a line that was emptied <i class=dim>(2)</i>
       <i class=g>✓</i> takes new items again<i class=g> 0</i><i class="g dim">ms</i>
       <i class=g>✓</i> takes an item that joins between two dequeues<i class=g> 0</i><i class="g dim">ms</i>
     <i class=g>✓</i> any type of item <i class=dim>(1)</i>
       <i class=g>✓</i> works with numbers<i class=g> 0</i><i class="g dim">ms</i>

<i class=dim> Test Files </i> <i class="r bold">1 failed</i><i class=d> (1)</i>
<i class=dim>      Tests </i> <i class="r bold">3 failed</i><i class=dim> | </i><i class="g bold">13 passed</i><i class=d> (16)</i>`;

await terminal('round1', 920, 744, RUN, [
  { from: 8, to: 10, left: 58, right: 726, badge: '2', label: 'you, in round 2' },
  { from: 25, left: 58, right: 726, badge: 'D', label: 'how many' },
]);

// Clicks scroll the page, so every state starts at the top again.
const view = (setup, target, size) => state(async (p) => {
  await setup(p);
  await p.addStyleTag({ content: size.css });
  await p.evaluate(() => window.scrollTo(0, 0));
}, target, size);
const base = 'h1,#message{display:none}body{margin:.9rem auto !important;padding:0 .9rem !important}h2{margin:.9rem 0 .6rem;font-size:1.15rem}.forms h2{margin-top:0}#line p{margin:.6rem 0}.count{margin:.7rem 0 0}';
const only = (form) => ({ width: 470, css: `${base}#served,.forms section:not(:has(${form})){display:none}` });
const human = { ...only('#humanForm'), height: 448 };
const dog = { ...only('#dogForm'), height: 448 };
const line = { width: 470, height: 206, css: `${base}.forms,#served{display:none}` };
const served = { width: 470, height: 238, css: `${base}.forms{display:none}` };
const pointer = (sel) => ({ sel, dy: 4 });

await pair('round3', await view((p) => typeHuman(p, 'Mia', 'Berger', true), pointer('#humanForm button'), human), await view(mia, null, human), 'Click<br>Add human');
await pair('round4', await view(async (p) => { await mia(p); await typeDog(p, 'Rex', 'Beagle'); }, pointer('#dogForm button'), dog),
  await view(async (p) => { await mia(p); await rex(p); }, null, dog), 'Click<br>Add dog');
await pair('round5', await view(three, pointer('#serveButton'), line), await view(serve(three), null, line), 'Click<br>Serve next');
await pair('round6', await view(three, pointer('#serveButton'), served), await view(serve(three), null, served), 'Click<br>Serve next');

await close();
