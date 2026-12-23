// Pictures for the browser history, option A of the exercise in
// 0070-data-structures/0050-choosing.qmd: both finished apps with their structures
// (choice, for the start of the exercise), the annotated map with the class below the
// page, and one before/after pair per round with the two stacks next to the page.
// Run from anywhere: node scripts/exercise-pictures/browser-history.mjs
import { BLUE, ORANGE, pictures } from './tools.mjs';

const part = '0070-data-structures';
const { open, annotate, state, drawing, save, close } = await pictures({ demo: 'browser-history', part });
const printer = await pictures({ demo: 'print-queue', part });

const NEWS = 'news.example', SPORTS = 'sports.example', WEATHER = 'weather.example', MAPS = 'maps.example';

// Page names to visit, and 'back' and 'forward', clicked in the demo.
const play = async (p, ...steps) => {
  for (const step of steps) {
    if (step === 'back' || step === 'forward') await p.click(`#${step}Button`);
    else {
      await p.fill('#address', step);
      await p.click('#addressForm button');
    }
  }
};

// The map: the page, and below it the class with the rounds of every member.
const map = await open(1130, 606, async (p) => {
  await play(p, NEWS, SPORTS, WEATHER, 'back');
  await p.evaluate(() => {
    const member = (id, text) => `<code id="${id}">${text}</code>`;
    document.body.insertAdjacentHTML('beforeend', `<div id="box"><b>BrowserHistory</b>
      <div>${member('fields', '- backStack: Stack&lt;string&gt;<br>- forwardStack: Stack&lt;string&gt;<br>- currentPage: string | null')}</div>
      <div><div id="first">${member('getters', '+ current: string | null<br>+ canGoBack: boolean<br>+ canGoForward: boolean')}
      ${member('visit', '+ visit(page: string): void')}</div>${member('back', '+ back(): void')}${member('forward', '+ forward(): void')}</div></div>`);
  });
}, `body{max-width:30rem !important}h1{margin:0 0 3.4rem}#address{margin-left:.4rem}.controls{margin:0 0 1.4rem}#forwardButton{margin-left:1rem}.current-line{margin:0 0 1.6rem;width:max-content}
  #box{border:2px solid #222;font:15px/26px monospace}#box b{display:block;text-align:center;padding:4px}#box>div{border-top:2px solid #222;padding:7px 12px}#first{width:max-content;margin-bottom:8px}#back{margin-bottom:6px}#box code{display:block;width:max-content;font:inherit}`);
await annotate(map, [
  { sel: '#addressForm', badge: 'A', label: '#addressForm', side: 'left', pad: 6 },
  { sel: '#address', badge: 'B', label: '#address', side: 'top', dx: 24 },
  { sel: '#backButton', badge: 'C', label: '#backButton', side: 'left' },
  { sel: '#forwardButton', badge: 'D', label: '#forwardButton', side: 'right' },
  { sel: '#currentPage', badge: 'E', label: '#currentPage', side: 'right' },
  { sel: '#fields', badge: 'F', label: 'given in the text', side: 'right' },
  { sel: '#first', badge: '1', label: 'Visit a page', side: 'right' },
  { sel: '#visit', badge: '4', label: 'Forget the forward pages', side: 'left', noBox: true },
  { sel: '#back', badge: '2', label: 'Go back', side: 'right', noBox: true },
  { sel: '#forward', badge: '3', label: 'Go forward', side: 'right', noBox: true },
], { left: 225, right: 200 });
await save(map, 'map');

const STYLE = `<style>*{box-sizing:border-box}body{margin:0;display:flex;align-items:center;justify-content:space-between;font:15px system-ui;color:#222}
  .moment{border:1px solid #bbb;border-radius:8px;overflow:hidden}.moment img{display:block}
  .memory{display:flex;gap:7px;padding:9px 7px 12px;background:#f2f2f2;border-top:1px solid #bbb}.memory>div{flex:1}
  h4{margin:0 0 5px;font:600 13px monospace;text-align:center}.stack{height:66px;display:flex;flex-direction:column;justify-content:flex-end;gap:4px;border:2px solid #222;border-top:0;padding:3px}
  .single{padding-top:38px}code{display:block;padding:3px 0;text-align:center;white-space:nowrap;border-radius:4px;background:${BLUE};color:#fff;font:12px/19px monospace}
  code.mark{background:${ORANGE}}em{color:#666;font-size:14px;text-align:center;padding-bottom:4px}
  .action{width:112px;text-align:center;color:${ORANGE};font:600 14px system-ui}.action svg{display:block;margin:4px auto}</style>`;
const ARROW = `<svg width="80" height="24" viewBox="0 0 80 24"><path d="M2 12H70M60 4L72 12L60 20" fill="none" stroke="${ORANGE}" stroke-width="3"/></svg>`;

// The two stacks with the current page between them. The top of a stack is its
// newest page. `mark` lists the pages that the next click moves or has just moved.
const memory = ({ back, current, forward, mark = [] }) => {
  const page = (name) => `<code class="${mark.includes(name) ? 'mark' : ''}">${name}</code>`;
  const stack = (name, pages) => `<div><h4>${name}</h4><div class="stack">${pages.map(page).join('') || '<em>empty</em>'}</div></div>`;
  return `<div class="memory">${stack('backStack', back)}<div><h4>currentPage</h4><div class="single">${page(current)}</div></div>${stack('forwardStack', forward)}</div>`;
};
const WIDTH = 398;
const PAGE = { width: WIDTH, height: 142, css: 'h1{display:none}body{margin:.8rem !important;padding:0 !important}.controls{margin:0 0 .7rem}.current-line{margin:0}' };
// `off` lists buttons that stay gray, because a later round enables them.
const moment = async ({ steps, type, target, off = [], ...stacks }) => {
  const page = await state(async (p) => {
    await play(p, ...steps);
    if (type) await p.fill('#address', type);
    await p.evaluate((ids) => {
      for (const id of ids) document.querySelector(id).disabled = true;
    }, off);
  }, target && { sel: target, dy: 5 }, PAGE);
  return `<div class="moment"><img style="width:${WIDTH}px" src="data:image/png;base64,${page.image}">${memory(stacks)}</div>`;
};
const step = async (name, before, action, after) => drawing(name, 2 * WIDTH + 124, 264, `${STYLE}${await moment(before)}<div class="action">${action}${ARROW}</div>${await moment(after)}`);

const BOTH = ['#backButton', '#forwardButton'], FORWARD = ['#forwardButton'];
await step('round1',
  { steps: [NEWS], type: SPORTS, target: '#addressForm button', off: BOTH, back: [], current: NEWS, forward: [], mark: [NEWS] }, 'Click Go',
  { steps: [NEWS, SPORTS], off: BOTH, back: [NEWS], current: SPORTS, forward: [], mark: [NEWS] });
await step('round2',
  { steps: [NEWS, SPORTS, WEATHER], target: '#backButton', off: FORWARD, back: [SPORTS, NEWS], current: WEATHER, forward: [], mark: [SPORTS, WEATHER] }, 'Click Back',
  { steps: [NEWS, SPORTS, WEATHER, 'back'], off: FORWARD, back: [NEWS], current: SPORTS, forward: [WEATHER], mark: [SPORTS, WEATHER] });
await step('round3',
  { steps: [NEWS, SPORTS, WEATHER, 'back'], target: '#forwardButton', back: [NEWS], current: SPORTS, forward: [WEATHER], mark: [SPORTS, WEATHER] }, 'Click Forward',
  { steps: [NEWS, SPORTS, WEATHER, 'back', 'forward'], back: [SPORTS, NEWS], current: WEATHER, forward: [], mark: [SPORTS, WEATHER] });
await step('round4',
  { steps: [NEWS, SPORTS, WEATHER, 'back'], type: MAPS, target: '#addressForm button', back: [NEWS], current: SPORTS, forward: [WEATHER], mark: [WEATHER] }, 'Click Go',
  { steps: [NEWS, SPORTS, WEATHER, 'back', MAPS], back: [SPORTS, NEWS], current: MAPS, forward: [] });

// The choice: both finished apps, and below each app the structure it needs.
{
  const size = { width: 430, height: 336, css: 'h1{margin:0 0 .8rem;font-size:1.6rem}body{margin:.9rem !important;padding:0 !important}' };
  const history = await state((p) => play(p, NEWS, SPORTS, WEATHER, 'back'), null, size);
  const queue = await printer.state(async (p) => {
    for (const [name, pages] of [['essay.txt', '3'], ['photo.png', '1'], ['ticket.pdf', '2']]) {
      await p.fill('#documentName', name);
      await p.fill('#pages', pages);
      await p.click('#jobForm button');
    }
    await p.click('#printButton');
  }, null, { ...size, css: `${size.css}.controls{flex-wrap:nowrap}#documentName{min-width:0}#pages{width:3rem}.controls,.printing-line,.message{margin:.6rem 0}h2{margin:.8rem 0 .3rem;font-size:1.2rem}#queue{margin:.3rem 0}` });
  const image = (s) => `<img style="width:${s.width}px" src="data:image/png;base64,${s.image}">`;
  const job = (name) => `<code>${name}</code>`;
  await drawing('choice', 900, 482, `${STYLE}<style>body{align-items:flex-start}h3{margin:0 0 8px;font:600 17px system-ui}.memory{height:112px}
      .queue{display:flex;align-items:center;justify-content:space-between;color:${ORANGE};font:600 13px system-ui}.queue>div{flex:none}
      .chain{display:flex;gap:4px;border:2px solid #222;border-width:2px 0;padding:4px}.chain code{width:104px}</style>
    <div><h3>Option A: the browser history needs two stacks</h3><div class="moment">${image(history)}${memory({ back: [NEWS], current: SPORTS, forward: [WEATHER] })}</div></div>
    <div><h3>Option B: the print queue needs one queue</h3><div class="moment">${image(queue)}<div class="memory queue">
      <div>Print next ←</div><div class="chain">${job('photo.png')}${job('ticket.pdf')}</div><div>← Add job</div></div></div></div>`);
}
await printer.close();
await close();
