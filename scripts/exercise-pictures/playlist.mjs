// Pictures for the playlist exercise (0070-data-structures/0010-linked-list.qmd):
// the annotated map, the chain in the class next to the chain on the page
// (round 1), and one before/after pair for rounds 2 to 5.
// Run from anywhere: node scripts/exercise-pictures/playlist.mjs
import { BLUE, ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'playlist', part: '0070-data-structures' });

const fill = async (p, title, artist, after = 'the beginning') => {
  await p.fill('#songTitle', title);
  await p.fill('#songArtist', artist);
  await p.selectOption('#afterTitle', { label: after });
};
const add = async (p, ...song) => {
  await fill(p, ...song);
  await p.click('#addSong');
};
const two = async (p) => {
  await add(p, 'Levitating', 'Dua Lipa');
  await add(p, 'Believer', 'Imagine Dragons');
};
const three = async (p) => {
  await two(p);
  await add(p, 'Yellow', 'Coldplay');
};
const button = (row, text) => `#songs li:nth-child(${row}) button:${text === 'Delete' ? 'last' : 'first'}-of-type`;

const map = await open(1130, 606, async (p) => {
  await three(p);
  await add(p, 'Yellow', 'Coldplay', 'Believer');
}, 'h1{margin:0 0 1rem}.chain{margin-bottom:1.6rem}#songForm{margin-top:1.3rem;padding-top:1rem}#message{margin-top:1.4rem}#songs{margin-top:1.6rem}');
await annotate(map, [
  { sel: '#chain', badge: 'A', label: '#chain', side: 'left' },
  { sel: '#songForm', badge: 'B', label: '#songForm', side: 'left', pad: 9 },
  { sel: '#message', badge: 'C', label: '#message', side: 'left' },
  { sel: '#songs', badge: 'D', label: '#songs', side: 'left', pad: 7 },
  { sel: '#chain', badge: '1', label: 'Draw the chain', side: 'right', noBox: true },
  { sel: '#addSong', badge: '2', label: 'Add a song', side: 'right' },
  { sel: '#afterTitle', badge: '3', label: 'Insert after', side: 'top', dx: 103 },
  { sel: '#songs li:nth-child(2)', badge: '4', label: 'List and delete', side: 'right', pad: 1 },
  { sel: button(1, 'To top'), badge: '5', label: 'Bonus: move to the top', side: 'top', dx: 20 },
], { left: 150, right: 195 });
await save(map, 'map');

// Round 1: the nodes of the class above the boxes of the page.
{
  const mono = '600 14px monospace', plain = '15px system-ui';
  const text = (x, y, t, { color = '#222', anchor = 'middle', font = plain } = {}) => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" style="font:${font}">${t}</text>`;
  const arrow = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#222" stroke-width="2" marker-end="url(#a)"/>`;
  const link = (x, y1, y2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${ORANGE}" stroke-width="2" stroke-dasharray="5 4"/>`;
  const box = (x, y, w, h, fill, stroke = 'none', r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const node = (x, y, w, title, artist, next) => `${box(x, y, w, 50, '#fff', '#222')}<line x1="${x + w - 54}" y1="${y}" x2="${x + w - 54}" y2="${y + 50}" stroke="#222" stroke-width="2"/>
    ${text(x + 10, y + 21, title, { anchor: 'start', font: mono })}${text(x + 10, y + 40, artist, { anchor: 'start', font: mono })}${text(x + w - 27, y + 30, next, { font: mono })}`;
  const span = (x, y, w, t, end) => `${box(x, y, w, 32, end ? '#8a8a8a' : '#2a6ebb', 'none', 4)}${text(x + w / 2, y + 21, t, { color: '#fff', font: end ? 'italic 14.500px system-ui' : '14.500px system-ui' })}`;
  const side = (y, t) => text(0, y, t, { color: BLUE, anchor: 'start', font: '600 15px system-ui' });
  const cls = (x, y, t) => text(x, y, t, { color: ORANGE, font: mono });
  // x and width of the three songs, the same for the node and for its box
  const songs = [[112, 164, 'Yellow', 'Coldplay'], [314, 208, 'Believer', 'Imagine Dragons'], [560, 176, 'Levitating', 'Dua Lipa']];
  const ny = 126, py = 236;
  await drawing('chain', 880, 320, `<style>body{margin:0}svg{display:block}</style><svg width="880" height="320">
    <defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#222"/></marker></defs>
    ${side(34, 'New playlist')}${text(138, 34, 'head', { font: mono })}${arrow(162, 29, 206, 29)}${text(234, 34, 'null', { font: mono })}
    <line x1="260" y1="29" x2="316" y2="29" stroke="${ORANGE}" stroke-width="2" stroke-dasharray="5 4"/>
    ${box(320, 6, 440, 46, '#f2f2f2', 'none', 6)}${span(332, 13, 52, 'null', true)}
    <line x1="0" y1="68" x2="880" y2="68" stroke="#ccc"/>
    ${side(ny + 21, 'In the class')}${text(130, ny - 34, 'head', { font: mono })}${arrow(130, ny - 28, 130, ny - 2)}
    ${songs.map(([x, w, title, artist], i) => node(x, ny, w, title, artist, i < 2 ? 'next' : 'null')).join('')}
    ${arrow(276, ny + 25, 312, ny + 25)}${arrow(522, ny + 25, 558, ny + 25)}
    ${side(py + 21, 'On the page')}${box(102, py - 10, 778, 52, '#f2f2f2', 'none', 6)}
    ${songs.map(([x, w, title, artist]) => link(x + (w - 54) / 2, ny + 52, py - 2) + span(x, py, w, `${title} - ${artist}`) + cls(x + w / 2, py + 64, 'node')).join('')}
    ${[295, 541, 766].map((x) => text(x, py + 22, '→', { color: '#555', font: '18px system-ui' }) + cls(x, py + 64, 'arrow')).join('')}
    <path d="M709 ${ny + 52}V${ny + 80}H834V${py - 2}" fill="none" stroke="${ORANGE}" stroke-width="2" stroke-dasharray="5 4"/>
    ${span(808, py, 52, 'null', true)}${cls(834, py + 64, 'node end')}</svg>`);
}

// Clicks scroll the page, so every state starts at the top again.
const view = (setup, target, size) => state(async (p) => {
  await setup(p);
  await p.addStyleTag({ content: size.css });
  await p.evaluate(() => window.scrollTo(0, 0));
}, target, size);
const base = 'h1{display:none}body{margin:.8rem auto !important;padding:0 .9rem !important}h2{margin-top:.6rem}#message{margin:.7rem 0 0}#songForm{flex-wrap:wrap}#songForm input{width:6.4rem}';
const noTop = '#songs li button:first-of-type{display:none}#songs li button + button{margin-left:auto}';
// The songs come in round 4, so rounds 2 and 3 end above them.
const form = { width: 420, height: 328, css: `${base}#songs,h2:last-of-type{display:none}` };
// Round 2 has no code for the dropdown yet, so the dropdown is empty.
const emptyDropdown = (setup) => async (p) => {
  await setup(p);
  await p.evaluate(() => document.querySelector('#afterTitle').replaceChildren());
};
const list = { width: 420, height: 328, css: `${base}#songForm,#message,h2:nth-of-type(2){display:none}` };

await pair('round2',
  await view(emptyDropdown(async (p) => { await two(p); await fill(p, 'Yellow', 'Coldplay'); }), { sel: '#addSong', dy: 4 }, form),
  await view(emptyDropdown(three), null, form), 'Click<br>Add song');
await pair('round3',
  await view(async (p) => { await three(p); await fill(p, 'Bad Guy', 'Billie Eilish', 'Believer'); }, { sel: '#addSong', dy: 4 }, form),
  await view(async (p) => { await three(p); await add(p, 'Bad Guy', 'Billie Eilish', 'Believer'); }, null, form), 'Click<br>Add song');
await pair('round4',
  await view(three, { sel: button(2, 'Delete'), dy: 4 }, { ...list, css: list.css + noTop }),
  await view(async (p) => { await three(p); await p.click(button(2, 'Delete')); }, null, { ...list, css: list.css + noTop }), 'Click its<br>Delete');
await pair('round5',
  await view(three, { sel: button(3, 'To top'), dy: 4 }, list),
  await view(async (p) => { await three(p); await p.click(button(3, 'To top')); }, null, list), 'Click its<br>To top');

await close();
