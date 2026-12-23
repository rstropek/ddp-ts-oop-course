// Pictures for the Connect Four exercise (0040-classes/0010-classes.qmd): the
// annotated map, the class as a box (class), one before/after pair for rounds
// 1, 3, 4, and 5, and the counting of one line with the four directions (line).
// Run from anywhere: node scripts/exercise-pictures/connect-four.mjs
import { ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'connect-four', part: '0040-classes' });

const COLUMNS = 7;
// The button of a cell. Columns count from 1 here, as they do in the text.
const cell = (row, column) => `#board .cell:nth-child(${row * COLUMNS + column})`;
const drop = async (p, ...columns) => {
  for (const column of columns) await p.click(cell(0, column));
};

// The map: Red has just won with a diagonal.
const map = await open(960, 660, async (p) => {
  await drop(p, 2, 3, 3, 4, 4, 5, 4, 5, 5, 7, 5);
}, 'h1{margin:0 0 2.2rem}');
await map.evaluate(() => {
  const middle = (row, column) => {
    const r = document.querySelectorAll('.cell')[row * 7 + column].getBoundingClientRect();
    return `${r.x + r.width / 2} ${r.y + r.height / 2}`;
  };
  document.body.insertAdjacentHTML('beforeend', `<svg style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"><path d="M${middle(5, 1)}L${middle(2, 4)}" stroke="#fff" stroke-width="4" stroke-dasharray="8 6"/></svg>`);
});
const top = (sel) => map.evaluate((s) => {
  const { y, height } = document.querySelector(s).getBoundingClientRect();
  return y + height / 2;
}, sel);
const statusY = await top('#status');
await annotate(map, [
  { sel: '#board', badge: 'A', label: '#board', side: 'top', dx: 200, noBox: true, pad: 0 },
  { sel: cell(1, 1), badge: '1', label: '42 cells', side: 'left', pad: 2 },
  { sel: cell(5, 2), badge: '3', label: 'Drop a disc', side: 'left', pad: 2 },
  { sel: '#status', badge: 'B', label: '#status', side: 'left' },
  { sel: '#restartButton', badge: 'C', label: '#restartButton', side: 'left' },
  { sel: '#board', badge: '7', label: 'End in a draw', side: 'right', y: await top(cell(0, 7)), noBox: true, pad: 0 },
  { sel: cell(2, 5), badge: '6', label: 'Four in a line win', side: 'right', pad: 2 },
  { sel: cell(5, 7), badge: '4', label: 'Take turns', side: 'right', pad: 2 },
  { sel: '#status', badge: '2', label: 'Say who starts', side: 'right', y: statusY, noBox: true },
  { sel: '#restartButton', badge: '5', label: 'Start a new game', side: 'right', noBox: true },
], { left: 190, right: 205 });
await save(map, 'map');

// The class as a box, in the look of class-box.svg.
{
  const count = 'row: number, column: number, rowStep: number, columnStep: number, player: Player';
  const fields = [['boardElement: HTMLDivElement', 1], ['statusElement: HTMLParagraphElement', 1], ['cells: HTMLButtonElement[][]', 1],
    ['board: Cell[][]', 2], ['currentPlayer: Player', 2], ['gameOver: boolean', 6], ['discCount: number', 7]];
  const methods = [['constructor()', 1], ['buildCells(): void', 1], ['start(): void', 2], ['cellAt(row: number, column: number): Cell', 3],
    ['freeRowIn(column: number): number', 3], ['paintCell(row: number, column: number, player: Player): void', 3], ['dropDisc(column: number): void', 3],
    ['switchPlayer(): void', 4], ['nameOf(player: Player): string', 4], [`countInDirection(${count.replace('rowStep', '<br>&nbsp;&nbsp;rowStep')}): number`, 6],
    [`countLine(${count.replace('rowStep', '<br>&nbsp;&nbsp;rowStep')}): number`, 6], ['isWin(row: number, column: number, player: Player): boolean', 6]];
  const lines = (list) => list.map(([member, round]) => `<div class="m"><b>${round}</b><code>${member}</code></div>`).join('');
  await drawing('class', 760, 664, `<style>*{box-sizing:border-box}body{margin:0;padding:6px 6px 6px 104px;font:15px system-ui;color:#222}
    .box{border:2px solid #222}.part{position:relative;padding:8px 14px;border-top:2px solid #222}.name{padding:8px;text-align:center;font:600 17px monospace;position:relative}
    .m{display:flex;gap:12px;padding:3px 0}.m code{font:15px/1.45 monospace}.m b{flex:none;width:22px;height:22px;border-radius:50%;background:${ORANGE};color:#fff;text-align:center;font:700 14px/22px system-ui}
    i{position:absolute;left:-98px;width:84px;text-align:right;font:15px system-ui;color:#555}</style>
    <div class="box"><div class="name"><i>class name</i>ConnectFourGame</div>
    <div class="part"><i>fields</i>${lines(fields)}</div><div class="part"><i>constructor<br>and methods</i>${lines(methods)}</div></div>`);
}

// Rounds 1, 3, 4, and 5. The page is drawn a little smaller. The demo is
// always the finished app, so `change` takes away what a round does not have yet.
const whole = async (setup, target, css = '') => {
  const s = await state(setup, target, { width: 340, height: 380, css: `h1{display:none}body{margin:.6rem !important;gap:.7rem}#status{margin:0}${css}` });
  return { ...s, width: s.width * 0.8, height: s.height * 0.8 };
};
const status = (p, text) => p.evaluate((t) => { document.querySelector('#status').textContent = t; }, text);
// Only Red plays in round 3.
const onlyRed = async (p, ...columns) => {
  await drop(p, ...columns);
  await p.evaluate(() => {
    for (const c of document.querySelectorAll('.cell.yellow')) c.classList.replace('yellow', 'red');
  });
  await status(p, 'Red starts.');
};
const bare = async (p) => {
  await p.evaluate(() => document.querySelector('#board').replaceChildren());
  await status(p, '');
};
await pair('round1', await whole(bare), await whole((p) => status(p, '')), '42 buttons<br>and CSS');
await pair('round3', await whole((p) => onlyRed(p, 3, 3, 5), { sel: cell(1, 3) }), await whole((p) => onlyRed(p, 3, 3, 5, 3)), 'Click in the<br>third column');
await pair('round4', await whole((p) => drop(p, 3, 3, 5), { sel: cell(1, 5) }), await whole((p) => drop(p, 3, 3, 5, 5)), 'Click in the<br>fifth column');
await pair('round5', await whole((p) => drop(p, 3, 3, 5, 5), { sel: '#restartButton', dy: 4 }), await whole(async () => {}), 'Click<br>New game');

// Round 6: one line, counted from the new disc in both directions, and the
// four directions as (rowStep, columnStep).
{
  const RED = '#e53935', YELLOW = '#fdd835', SIZE = 58;
  const text = (x, y, t, { color = '#222', anchor = 'middle', font = '15px system-ui' } = {}) => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" style="font:${font}">${t}</text>`;
  const arrow = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ORANGE}" stroke-width="3" marker-end="url(#tip)"/>`;
  const code = { color: ORANGE, font: '600 16px monospace' };
  const bold = '700 17px system-ui';
  const x = (column) => 40 + column * SIZE + SIZE / 2, y = 134;
  const colors = ['#fff', RED, RED, RED, RED, YELLOW, '#fff'];
  const NEW = 3;
  const left = `${text(40, 26, 'countLine for the direction (0, 1)', { anchor: 'start', font: bold })}
    <rect x="34" y="${y - 35}" width="${7 * SIZE + 12}" height="70" rx="8" fill="#0d47a1"/>
    ${colors.map((c, column) => `<circle cx="${x(column)}" cy="${y}" r="24" fill="${c}"/>`).join('')}
    <circle cx="${x(NEW)}" cy="${y}" r="24" fill="none" stroke="#111" stroke-width="4"/>
    ${text(x(NEW), 62, 'the new disc')}${text(x(NEW), 86, '1', { font: bold })}
    ${text(x(1.5), 86, '2', { color: ORANGE, font: bold })}${text(x(4), 86, '1', { color: ORANGE, font: bold })}
    ${arrow(x(NEW) - 24, 192, x(1) - 20, 192)}${arrow(x(NEW) + 24, 192, x(4) + 24, 192)}
    ${text(x(1.5), 218, '(0, -1)', code)}${text(x(4) + 6, 218, '(0, 1)', code)}
    ${text(x(NEW), 262, '1 + 2 + 1 = 4', { font: bold })}`;
  const cx = 640, cy = 142, far = 74;
  const ways = [[0, 1, 34, 5, 'start'], [1, 0, 0, 30, 'middle'], [1, 1, 12, 24, 'start'], [1, -1, -12, 24, 'end']];
  const right = `${text(cx, 26, 'The four directions (rowStep, columnStep)', { font: bold })}
    ${ways.map(([r, c]) => { const l = r && c ? 0.8 : 1; return `<line x1="${cx}" y1="${cy}" x2="${cx - c * far * l}" y2="${cy - r * far * l}" stroke="${ORANGE}" stroke-width="2" stroke-dasharray="5 5"/>${arrow(cx, cy, cx + c * far * l, cy + r * far * l)}`; }).join('')}
    <circle cx="${cx}" cy="${cy}" r="24" fill="${RED}" stroke="#111" stroke-width="4"/>
    ${ways.map(([r, c, dx, dy, anchor]) => { const l = r && c ? 0.8 : 1; return text(cx + c * far * l + (r ? dx : 12), cy + r * far * l + dy, `(${r}, ${c})`, { ...code, anchor }); }).join('')}`;
  await drawing('line', 860, 284, `<style>body{margin:0}svg{display:block}</style><svg width="860" height="284">
    <defs><marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${ORANGE}"/></marker></defs>${left}${right}</svg>`);
}

await close();
