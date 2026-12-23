// Pictures for the train builder exercise (0070-data-structures/0030-stacks.qmd):
// the annotated map, the classes with the round of every member (classes), the
// stack next to the train on the page (round 2), and one before/after pair for
// rounds 3 to 6.
// Run from anywhere: node scripts/exercise-pictures/train-builder.mjs
import { BLUE, ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'train-builder', part: '0070-data-structures' });

const KINDS = ['locomotive', 'passenger', 'cargo', 'dining', 'caboose'];
const button = (kind) => `#partButtons button:nth-child(${KINDS.indexOf(kind) + 1})`;
const add = async (p, ...kinds) => {
  for (const kind of kinds) await p.click(button(kind));
};

const map = await open(1200, 520, (p) => add(p, 'locomotive', 'passenger', 'cargo', 'cargo', 'caboose', 'dining'), 'h1{margin:0 0 1.2rem}.train{padding-top:3.2rem}#message{margin:1.3rem 0}h2{margin:1.6rem 0 1rem}');
await annotate(map, [
  { sel: '#train', badge: 'A', label: '#train', side: 'left', pad: 4 },
  { sel: '#message', badge: 'B', label: '#message', side: 'left' },
  { sel: '#partButtons', badge: 'C', label: '#partButtons', side: 'left', pad: 5 },
  { sel: '#removeButton', badge: 'D', label: '#removeButton', side: 'left' },
  { sel: '#train', badge: '1', label: 'A tested stack', side: 'right', y: 140, noBox: true, pad: 4 },
  { sel: '#train', badge: '2', label: 'Draw the train', side: 'right', y: 190, noBox: true, pad: 4 },
  { sel: '#train .part:nth-child(4)', badge: '6', label: 'Warn about the cargo', side: 'top', dx: 30 },
  { sel: '#message', badge: '5', label: 'Refuse a wrong part', side: 'right', noBox: true },
  { sel: '#partButtons', badge: '3', label: 'Add a part', side: 'right', noBox: true, pad: 5 },
  { sel: '#removeButton', badge: '4', label: 'Remove the last part', side: 'right', noBox: true },
], { left: 185, right: 190 });
await save(map, 'map');

// The classes, in the look of class-box.svg. Every member shows its rounds.
{
  const marks = (rounds) => (rounds === 'E' ? '<b class="given">E</b>' : [...rounds].map((r) => `<b>${r}</b>`).join(''));
  const members = (list) => list.map(([member, rounds]) => `<div class="m"><span class="r">${marks(rounds)}</span><code>${member}</code></div>`).join('');
  const box = (id, name, x, y, w, ...groups) => `<div class="box" id="${id}" style="left:${x}px;top:${y}px;width:${w}px"><div class="name">${name}</div>${groups.map((g) => `<div class="part">${members(g)}</div>`).join('')}</div>`;
  const children = [['Locomotive', '2'], ['PassengerWagon', '3'], ['CargoWagon', '36'], ['DiningWagon', '3'], ['Caboose', '3']];
  await drawing('classes', 880, 586, `<style>*{box-sizing:border-box}body{margin:0;font:15px system-ui;color:#222}svg{position:absolute;inset:0}
    .box{position:absolute;border:2px solid #222;background:#fff}.part{padding:6px 10px;border-top:2px solid #222}.name{padding:6px;text-align:center;font:600 16px monospace}
    .m{display:flex;gap:8px;padding:3px 0}.m code{font:14.500px/22px monospace;white-space:nowrap}.r{display:flex;gap:3px;flex:none}
    b{width:22px;height:22px;border-radius:50%;background:${ORANGE};color:#fff;text-align:center;font:700 14px/22px system-ui}b.given{border-radius:4px;background:${BLUE}}
    .child{position:absolute;top:530px;width:168px;height:42px;border:2px solid #222;display:flex;align-items:center;justify-content:center;gap:8px;font:600 14.500px monospace}
    .note{position:absolute;font:15px system-ui;color:#555}.fn{display:flex;gap:8px;align-items:center;color:#222}.fn code{font:14.500px monospace}</style>
    <svg width="880" height="586"><defs><marker id="open" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto"><path d="M1 1L11 6L1 11" fill="none" stroke="#222" stroke-width="1.6"/></marker></defs>
      <path d="M436 112H556" stroke="#222" stroke-width="2" marker-end="url(#open)"/>
      <path d="M440 444V490M86 530V490H794V530M263 490V530M440 490V530M617 490V530" fill="none" stroke="#222" stroke-width="2"/>
      <path d="M440 428L431 445H449Z" fill="#fff" stroke="#222" stroke-width="2"/></svg>
    <div class="note" style="left:478px;top:88px">has</div>
    ${box('train', 'Train', 2, 2, 434, [['- parts: Stack&lt;TrainPart&gt;', '2'], ['- hasWarned: boolean', '6']], [['+ add(part: TrainPart): string | null', '256'], ['+ isEmpty(): boolean', '2'], ['+ toArray(): TrainPart[]', '2'], ['+ removeLast(): void', '4']])}
    ${box('stack', 'Stack&lt;T&gt;', 558, 2, 320, [['- head: Node&lt;T&gt; | null', '1']], [['+ push(item: T): void', '1'], ['+ pop(): T | null', '1'], ['+ peek(): T | null', '1'], ['+ isEmpty(): boolean', '1'], ['+ toArray(): T[]', '1']])}
    ${box('part', 'TrainPart (abstract)', 270, 266, 340, [['+ kind: PartKind', 'E'], ['+ detail: string', 'E'], ['+ restriction: PartRestriction', 'E'], ['+ cargoWeightTons: number', 'E']])}
    <div class="note" style="left:632px;top:330px">a function that builds<br>one of the five parts:<div class="fn"><b>3</b><code>createPart</code></div></div>
    ${children.map(([name, round], i) => `<div class="child" style="left:${2 + i * 177}px"><span class="r">${marks(round)}</span>${name}</div>`).join('')}`);
}

// Round 2: the same three parts in the stack and on the page.
{
  const mono = '600 14px monospace', plain = '15px system-ui';
  const text = (x, y, t, { color = '#222', anchor = 'middle', font = plain } = {}) => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" style="font:${font}">${t}</text>`;
  const arrow = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#222" stroke-width="2" marker-end="url(#a)"/>`;
  const side = (y, t) => text(0, y, t, { color: BLUE, anchor: 'start', font: '600 15px system-ui' });
  const W = 164, xs = [120, 328, 536], ny = 62, py = 206;
  const nodes = [['caboose', '2 crew'], ['passenger', '48 seats'], ['locomotive', '2400 kW']];
  const page = [['Locomotive', '2400 kW', '#2b2b2b'], ['Passenger', '48 seats', '#1e5aa8'], ['Caboose', '2 crew', '#a52a2a']];
  await drawing('stack', 880, 300, `<style>body{margin:0}svg{display:block}</style><svg width="880" height="300">
    <defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#222"/></marker></defs>
    ${side(ny + 31, 'In the stack')}${text(202, 18, 'head', { font: mono })}${arrow(202, 26, 202, ny - 2)}${text(228, 18, 'the part that peek() returns', { anchor: 'start', color: '#555' })}
    ${xs.map((x, i) => `<line x1="${x + W / 2}" y1="${ny + 52}" x2="${xs[2 - i] + W / 2}" y2="${py - 4}" stroke="${ORANGE}" stroke-width="2" stroke-dasharray="5 4"/>`).join('')}
    ${xs.map((x, i) => `<rect x="${x}" y="${ny}" width="${W}" height="50" fill="#fff" stroke="#222" stroke-width="2"/><line x1="${x + 110}" y1="${ny}" x2="${x + 110}" y2="${ny + 50}" stroke="#222" stroke-width="2"/>
      ${text(x + 10, ny + 21, nodes[i][0], { anchor: 'start', font: mono })}${text(x + 10, ny + 40, nodes[i][1], { anchor: 'start', font: mono })}${text(x + 137, ny + 30, i < 2 ? 'next' : 'null', { font: mono })}`).join('')}
    ${arrow(284, ny + 25, 326, ny + 25)}${arrow(492, ny + 25, 534, ny + 25)}
    ${side(py + 36, 'On the page')}
    ${xs.map((x, i) => `<rect x="${x + 21}" y="${py}" width="122" height="62" rx="5" fill="${page[i][2]}" stroke="#333" stroke-width="2"/>${text(x + W / 2, py + 27, page[i][0], { color: '#fff', font: '700 16px system-ui' })}${text(x + W / 2, py + 48, page[i][1], { color: '#fff', font: '13px system-ui' })}`).join('')}
    <rect x="718" y="${py + 1}" width="158" height="60" rx="5" fill="none" stroke="${ORANGE}" stroke-width="2" stroke-dasharray="6 4"/>${text(797, py + 27, 'the only place', { color: ORANGE, font: '600 15px system-ui' })}${text(797, py + 47, 'for a new part', { color: ORANGE, font: '600 15px system-ui' })}
    <path d="M112 ${py + 78}H880" stroke="#555" stroke-width="4"/></svg>`);
}

// Smaller boxes and buttons, so that three parts fit into one half of a pair.
const BASE = `h1,h2{display:none}body{margin:.6rem auto !important;padding:0 .8rem !important}.train{min-height:4rem;padding:.4rem 0;gap:.35rem}
  .part{width:4.7rem;height:3rem;padding:.3rem .1rem;font-size:.82rem}.message{margin:.7rem 0;min-height:1.5rem}.controls{margin:.7rem 0 0;gap:.4rem}.controls button{padding:.4rem .6rem}`;
// Clicks scroll the page, so every state starts at the top again.
const view = (setup, kind) => state(async (p) => {
  await setup(p);
  await p.addStyleTag({ content: BASE });
  await p.evaluate(() => window.scrollTo(0, 0));
}, kind && { sel: kind.startsWith('#') ? kind : button(kind), dy: 4 }, { width: 380, height: 316, css: BASE });
// Remove last stays gray until round 4.
const gray = (...kinds) => async (p) => {
  await add(p, ...kinds);
  await p.evaluate(() => { document.querySelector('#removeButton').disabled = true; });
};
const noMessage = async (p) => {
  await p.evaluate(() => { document.querySelector('#message').textContent = ''; });
};
const parts = (...kinds) => (p) => add(p, ...kinds);
const remove = (p) => p.click('#removeButton');

await pair('round3', await view(gray('locomotive'), 'cargo'), await view(gray('locomotive', 'cargo')), 'Click<br>Cargo wagon');
await pair('round4', await view(parts('locomotive', 'passenger', 'caboose'), '#removeButton'),
  await view(async (p) => { await add(p, 'locomotive', 'passenger', 'caboose'); await remove(p); await noMessage(p); }), 'Click<br>Remove last');
await pair('round5', await view(parts('locomotive', 'passenger', 'caboose'), 'dining'), await view(parts('locomotive', 'passenger', 'caboose', 'dining')), 'Click<br>Dining wagon');
await pair('round6', await view(parts('locomotive', 'cargo'), 'cargo'), await view(parts('locomotive', 'cargo', 'cargo')), 'Click<br>Cargo wagon');
await close();
