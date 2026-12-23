// Pictures for the bracelet exercise (0040-classes/0080-bracelet.qmd): the
// annotated map, the classes with the round of every member (classes), and one
// before/after pair per round.
// Run from anywhere: node scripts/exercise-pictures/bracelet.mjs
import { ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'bracelet', part: '0040-classes' });

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ♥★';
// The button of a letter, or of a color by its name.
const button = (name) => (name.length === 1 ? `#letterGrid button:nth-child(${LETTERS.indexOf(name) + 1})` : `#colorRow button[aria-label="${name}"]`);
const add = async (p, ...names) => {
  for (const name of names) await p.click(button(name));
};

const map = await open(940, 700, (p) => add(p, 'A', 'rose', 'B', 'mint', 'C', 'D'),
  'html{background:#fff}body{padding:1.2rem 1.2rem 1.4rem !important;border-radius:10px;gap:1.3rem}h1{margin:0}#preview{min-height:9rem}');
await annotate(map, [
  { sel: '#bracelet', badge: 'A', label: '#bracelet', side: 'left', pad: 0 },
  { sel: '#message', badge: 'B', label: '#message', side: 'left' },
  { sel: '#letterGrid', badge: 'C', label: '#letterGrid', side: 'left' },
  { sel: '#colorRow', badge: 'D', label: '#colorRow', side: 'left' },
  { sel: '#undoButton', badge: 'E', label: '#undoButton', side: 'left' },
  { sel: '#bracelet .cube', badge: '1', label: 'Cubes', side: 'top', dx: 22 },
  { sel: '#bracelet .bead:nth-child(4)', badge: '5', label: 'Warn once', side: 'top', dx: 13 },
  { sel: '#message', badge: '4', label: 'Refuse an item', side: 'right', noBox: true },
  { sel: button('G'), badge: '2', label: 'Letter buttons', side: 'right', pad: 2 },
  { sel: button('peach'), badge: '3', label: 'Add beads', side: 'right', pad: 2 },
  { sel: '#undoButton', badge: '6', label: 'Remove last', side: 'right', noBox: true },
], { left: 160, right: 170 });
await save(map, 'map');

// The classes, in the notation of bracelet-classes.svg.
{
  const badge = (round) => `<b>${round}</b>`;
  const member = ([text, round]) => `<div class="m">${round ? badge(round) : ''}<code>${text}</code></div>`;
  const box = (id, left, top, width, name, file, round, fields, methods) => `<div class="box" id="${id}" style="left:${left}px;top:${top}px;width:${width}px">
    <i${id === 'cube' || id === 'bead' ? ' style="top:100%;margin-top:4px"' : ''}>${file}</i><div class="name">${round ? badge(round) : ''}${name}</div>${[fields, methods].filter((list) => list.length).map((list) => `<div class="part">${list.map(member).join('')}</div>`).join('')}</div>`;
  await drawing('classes', 860, 748, `<style>*{box-sizing:border-box}body{margin:0;position:relative;font:15px system-ui;color:#222}
    .box{position:absolute;border:2px solid #222;background:#fff}.part{padding:7px 12px;border-top:2px solid #222}
    .name{padding:7px;display:flex;justify-content:center;align-items:center;gap:10px;font:600 17px monospace}
    .m{display:flex;gap:10px;padding:3px 0}code{font:15px/22px monospace;white-space:nowrap}b{flex:none;width:22px;height:22px;border-radius:50%;background:${ORANGE};color:#fff;text-align:center;font:700 14px/22px system-ui}
    i{position:absolute;left:0;top:-25px;font:15px monospace;color:#555}svg{position:absolute;inset:0}</style>
    ${box('bracelet', 2, 28, 520, 'Bracelet', 'src/bracelet.ts', 0,
      [['- items: BraceletItem[]', 1], ['- container: HTMLElement', 1], ['- warnedAboutColors: boolean', 5]],
      [['+ constructor(container: HTMLElement)', 1], ['+ addLetter(letter: string): void', 1], ['- render(): void', 1], ['+ addSpacer(color: string): string | undefined', 3],
        ['- isLetterDue(): boolean', 4], ['- hasOtherColor(color: string): boolean', 5], ['+ removeLast(): void', 6]])}
    ${box('error', 640, 150, 216, 'RuleError', 'src/rule-error.ts', 4, [], [['+ name: string', 0], ['+ message: string', 0]])}
    ${box('item', 112, 440, 300, 'BraceletItem (abstract)', '', 1, [], [['+ render(): HTMLElement', 0]])}
    ${box('cube', 2, 600, 300, 'LetterCube', 'src/letter-cube.ts', 1, [['- letter: string', 0]], [['+ render(): HTMLElement', 0]])}
    ${box('bead', 400, 600, 300, 'SpacerBead', 'src/spacer-bead.ts', 3, [['+ readonly color: string', 0]], [['+ render(): HTMLElement', 0]])}
    <i style="left:426px;top:452px">src/bracelet-item.ts</i>`, () => {
    const at = (id) => { const r = document.querySelector(`#${id}`).getBoundingClientRect(); return { x: r.x + r.width / 2, top: r.top, bottom: r.bottom, left: r.left, right: r.right }; };
    const [bracelet, item, cube, bead, error] = ['bracelet', 'item', 'cube', 'bead', 'error'].map(at);
    const label = (x, y, text) => `<text x="${x}" y="${y}" style="font:15px system-ui" fill="#222">${text}</text>`;
    const y = (error.top + error.bottom) / 2, middle = item.bottom + 32;
    document.body.insertAdjacentHTML('beforeend', `<svg width="860" height="748" fill="none" stroke="#222" stroke-width="2">
      <path d="M${item.x} ${bracelet.bottom}V${item.top - 3}M${item.x - 6} ${item.top - 11}L${item.x} ${item.top - 1}L${item.x + 6} ${item.top - 11}"/>
      <path d="M${bracelet.right} ${y}H${error.left - 3}M${error.left - 11} ${y - 6}L${error.left - 1} ${y}L${error.left - 11} ${y + 6}"/>
      <path d="M${item.x} ${item.bottom + 13}V${middle}M${cube.x} ${cube.top}V${middle}H${bead.x}V${bead.top}"/>
      <path d="M${item.x} ${item.bottom + 1}l8 13h-16z" fill="#fff"/><g stroke="none">${label(item.x + 12, item.top - 14, 'has many')}${label(bracelet.right + 28, y - 9, 'throws')}${label(item.x + 14, middle - 6, 'extends')}</g></svg>`);
  });
}

// The rounds. Every picture shows only the parts of the page that matter in its
// round, and it is drawn a little smaller. The demo is always the finished app,
// so a second letter in a row (round 2) is a copy of the first cube.
const view = async (show, height, setup, target) => {
  const hide = ['message', 'letterGrid', 'colorRow', 'undoButton'].filter((id) => !show.includes(id)).map((id) => `#${id}`).join(',') || 'nothing';
  const top = async (p) => {
    await setup(p);
    await p.evaluate(() => window.scrollTo(0, 0));
  };
  const s = await state(top, target, { width: 370, height, css: `h1,${hide}{display:none}body{margin:.7rem !important;padding:0 !important;max-width:none;gap:.7rem}#preview{min-height:5.2rem;padding:.6rem}` });
  return { ...s, width: Math.round(s.width * 0.85), height: Math.round(s.height * 0.85) };
};
const cubes = (...letters) => async (p) => {
  await add(p, 'A');
  await p.evaluate((all) => {
    const box = document.querySelector('#bracelet');
    const first = box.firstElementChild;
    box.replaceChildren(...all.map((letter) => { const cube = first.cloneNode(); cube.textContent = letter; return cube; }));
  }, letters);
};
const items = (...names) => (p) => add(p, ...names);
const nothing = async () => {};

await pair('round1', await view([], 126, nothing), await view([], 126, cubes('A', 'B')), 'Two calls of<br>addLetter');
const letters = ['letterGrid'];
await pair('round2', await view(letters, 332, cubes('H'), { sel: button('I'), dx: 26, dy: 7 }), await view(letters, 332, cubes('H', 'I')), 'Click I');
const colors = ['colorRow'];
await pair('round3', await view(colors, 194, items('A'), { sel: button('rose'), dx: 20, dy: 7 }), await view(colors, 194, items('A', 'rose')), 'Click the<br>first color');
const refuse = ['message', 'letterGrid'];
await pair('round4', await view(refuse, 364, items('A'), { sel: button('B'), dx: 26, dy: 7 }), await view(refuse, 364, items('A', 'B')), 'Click B');
const warn = ['message', 'colorRow'];
await pair('round5', await view(warn, 230, items('A', 'rose', 'B'), { sel: button('mint'), dx: 20, dy: 7 }), await view(warn, 230, items('A', 'rose', 'B', 'mint')), 'Click the<br>third color');
const undo = ['undoButton'];
await pair('round6', await view(undo, 184, items('A', 'rose', 'B'), { sel: '#undoButton', dx: 60, dy: 4 }), await view(undo, 184, async (p) => { await add(p, 'A', 'rose', 'B'); await p.click('#undoButton'); }), 'Click<br>Remove last');

await close();
