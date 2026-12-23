// Pictures for the counter with undo (0060-generics/0020-undo.qmd): the annotated
// map, and one picture per round. Rounds 1, 2, 3, and 5 show the variables of the
// app (value, undoStack, redoStack) next to the page.
// Run from anywhere: node scripts/exercise-pictures/undo-counter.mjs
import { ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'undo-counter', part: '0060-generics' });

// Steps such as '+3', '-2', 'undo', and 'redo', clicked in the demo.
const play = async (p, ...steps) => {
  for (const step of steps) {
    if (step === 'undo' || step === 'redo') await p.click(`#${step}Button`);
    else {
      await p.fill('#delta', step.slice(1));
      await p.click(step.startsWith('+') ? '#addButton' : '#subtractButton');
    }
  }
};

const map = await open(980, 540, (p) => play(p, '+3', '+3', '-2', '+1', 'undo', '+2.5'),
  `body{max-width:26rem !important}h1{margin-bottom:1rem}.value-line{width:max-content}.controls{margin:0 0 1.5rem}.value-line{margin-bottom:3.6rem}.controls + .controls{margin-top:4rem}
   #addButton{margin-left:.6rem}#subtractButton{margin-left:2.6rem}#undoButton{margin-right:5.2rem}#message{width:max-content}#history{width:15rem;margin:0}`);
await annotate(map, [
  { sel: '#value', badge: 'A', label: '#value', side: 'right', pad: 4 },
  { sel: '#delta', badge: 'B', label: '#delta', side: 'top', dx: 12 },
  { sel: '#addButton', badge: 'C', label: '#addButton', side: 'top', dx: 12 },
  { sel: '#subtractButton', badge: 'D', label: '#subtractButton', side: 'top', dx: 40 },
  { sel: '#undoButton', badge: 'E', label: '#undoButton', side: 'left' },
  { sel: '#message', badge: 'F', label: '#message', side: 'left' },
  { sel: '#history', badge: 'G', label: '#history', side: 'left' },
  { sel: '#subtractButton', badge: '2', label: 'Add and subtract', side: 'right', noBox: true },
  { sel: '#undoButton', badge: '3', label: 'Undo', side: 'top', dx: 32, noBox: true },
  { sel: '#redoButton', badge: '5', label: 'Bonus: redo', side: 'right' },
  { sel: '#message', badge: '4', label: 'Refuse wrong numbers', side: 'right', noBox: true },
  { sel: '#history', badge: '1', label: 'Show the state', side: 'right', noBox: true },
], { left: 170, right: 215 });
await save(map, 'map');

const PAGE = { width: 330, height: 306, css: `h1{display:none}body{margin:.5rem !important;padding:0 .4rem !important}.value-line{margin:.5rem 0}.controls{margin:.7rem 0}
  .controls label{font-size:.9rem}#delta{width:3.4rem}.controls button{padding:.35rem .7rem}#message{display:none}h2{margin:.9rem 0 .3rem;font-size:1.2rem}#history{margin:0}` };
const NO_REDO = `${PAGE.css}#redoButton{display:none}`;

// One moment of the app: its variables on the left, the page on the right. `undo`
// and `redo` are the two stacks from the oldest to the newest command. `type` is
// what the user has typed for the next click. `mark` is 'undo' or 'redo', the stack
// whose newest command has just arrived or leaves next.
const moment = async ({ steps, type, target, value, undo, redo, mark }) => {
  const page = await state(async (p) => {
    await play(p, ...steps);
    if (type) await p.fill('#delta', type);
  }, target, { ...PAGE, css: redo ? PAGE.css : NO_REDO });
  const stack = (name, commands) => `<h4>${name}</h4><div class="stack">${commands.map((c, i) => `<code class="${mark === name.slice(0, 4) && i === commands.length - 1 ? 'mark' : ''}">${c}</code>`).join('') || '<em>empty</em>'}</div>`;
  return `<div class="moment"><div class="memory"><h4>value</h4><b>${value}</b>${stack('undoStack', undo)}${redo ? stack('redoStack', redo) : ''}</div>
    <img style="width:248px" src="data:image/png;base64,${page.image}"></div>`;
};
const STYLE = `<style>*{box-sizing:border-box}body{margin:0;display:flex;align-items:center;justify-content:space-between;font:15px system-ui;color:#222}
  .moment{display:flex;border:1px solid #bbb;border-radius:8px;overflow:hidden;height:232px}.memory{width:162px;padding:9px 8px;background:#f2f2f2;border-right:1px solid #bbb}
  h4{margin:0 0 3px;font:600 14px monospace}.memory b{display:block;width:44px;margin-bottom:12px;padding:2px 0;border:1.500px solid #222;background:#fff;text-align:center;font:600 16px monospace}
  .stack{display:flex;flex-direction:column;gap:4px;margin-bottom:10px}code{padding:3px 5px;white-space:nowrap;border-radius:4px;background:#1f5fa8;color:#fff;font:12.500px monospace}code.mark{background:${ORANGE}}em{color:#666;font-size:14px}
  .action{width:104px;text-align:center;color:${ORANGE};font:600 14px system-ui}.action code{display:block;margin:4px 0;padding:0;background:none;color:${ORANGE};font:600 13px monospace}</style>`;
const step = async (name, before, action, after) => drawing(name, 930, 234, `${STYLE}${await moment(before)}<div class="action">${action}
  <svg width="80" height="24" viewBox="0 0 80 24"><path d="M2 12H70M60 4L72 12L60 20" fill="none" stroke="${ORANGE}" stroke-width="3"/></svg></div>${await moment(after)}`);

const ADD = 'AddCommand(3)', SUBTRACT = 'SubtractCommand(2)';
const three = { steps: ['+3', '+3', '-2'], value: 4, undo: [ADD, ADD, SUBTRACT] };
const undone = { steps: ['+3', '+3', '-2', 'undo'], value: 6, undo: [ADD, ADD] };

await step('round2',
  { steps: ['+3', '+3'], type: '2', value: 6, undo: [ADD, ADD], target: { sel: '#subtractButton', dy: 5 } },
  'Click Subtract', { ...three, mark: 'undo' });
await step('round3',
  { ...three, mark: 'undo', target: { sel: '#undoButton', dy: 5 } }, 'Click Undo', undone);
await step('round5',
  { ...undone, redo: [SUBTRACT], mark: 'redo', target: { sel: '#redoButton', dy: 5 } }, 'Click Redo', { ...three, steps: [...undone.steps, 'redo'], redo: [], mark: 'undo' });

// Round 1: render turns the variables into the page.
{
  const one = await moment({ steps: ['+3'], value: 3, undo: [ADD] });
  const [memory, image] = [one.slice(one.indexOf('<div class="memory">'), one.indexOf('<img')), one.slice(one.indexOf('<img'), one.lastIndexOf('</div>'))];
  await drawing('round1', 620, 262, `${STYLE}<style>body{align-items:flex-end}p{margin:0 0 6px;font:600 15px system-ui;color:#1f5fa8}.memory{border:0}.action{padding-bottom:90px}</style>
    <div><p>The state</p><div class="moment">${memory}</div></div>
    <div class="action"><code>render()</code><svg width="80" height="24" viewBox="0 0 80 24"><path d="M2 12H70M60 4L72 12L60 20" fill="none" stroke="${ORANGE}" stroke-width="3"/></svg></div>
    <div><p>The page</p><div class="moment">${image}</div></div>`);
}

// Round 4: a wrong number changes only the message.
const wrong = { width: 370, height: 318, css: `${NO_REDO}#message{display:block;margin:.4rem 0;font-size:.95rem}` };
await pair('round4',
  await state(async (p) => { await play(p, '+3', '+3', '-2'); await p.fill('#delta', '2.5'); }, { sel: '#addButton', dy: 5 }, wrong),
  await state((p) => play(p, '+3', '+3', '-2', '+2.5'), null, wrong), 'Click Add');

await close();
