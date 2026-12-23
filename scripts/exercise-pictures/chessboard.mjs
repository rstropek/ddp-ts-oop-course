// Pictures for the chessboard exercise (0020-dom/0100-layout.qmd): the annotated
// map and one before/after pair per round.
// Run from anywhere: node scripts/exercise-pictures/chessboard.mjs
import { pictures } from './tools.mjs';

const { open, annotate, state, pair, save, close } = await pictures({ demo: 'chessboard', part: '0020-dom' });

const cell = (row, column) => `#board .cell:nth-child(${(row - 1) * 8 + column})`;
const select = (row, column) => (p) => p.click(cell(row, column));

const CELL = 48;
const map = await open(980, 510, select(5, 7), `#board{width:${8 * CELL}px}h1{margin:0 0 3.6rem}`);
const top = await map.evaluate((sel) => document.querySelector(sel).getBoundingClientRect().y, cell(1, 1));
const row = (n) => top + (n - 0.5) * CELL;
await annotate(map, [
  { sel: '#board', badge: 'A', label: '#board', side: 'left', y: row(1), noBox: true, pad: 0 },
  { sel: cell(3, 1), badge: 'B', label: '.cell.light', side: 'left', pad: -2 },
  { sel: cell(4, 1), badge: 'C', label: '.cell.dark', side: 'left', pad: -2 },
  { sel: cell(1, 8), badge: '1', label: 'Two colors', side: 'right', pad: -3 },
  { sel: '#board', badge: '2', label: 'Eight columns', side: 'top', dx: 130, noBox: true, pad: 0 },
  { sel: '#board', badge: '3', label: 'Squares and a frame', side: 'right', y: row(3), noBox: true, pad: 0 },
  { sel: cell(5, 7), badge: '4', label: 'Select a square', side: 'right', y: row(5) - 18, noBox: true, pad: 0 },
  { sel: cell(5, 7), badge: '5', label: 'Clear it again', side: 'right', y: row(5) + 18, noBox: true, pad: 0 },
], { left: 190, right: 205 });
await save(map, 'map');

// Rounds 1 to 3 show the whole browser window, drawn at 40 percent, so that the
// cells have their real proportions.
const whole = async (css, height) => {
  const s = await state(undefined, null, { width: 850, height, css: `body{padding:0 8px !important}h1{font-size:2.6rem;margin:0 0 1rem}${css}` });
  return { ...s, width: s.width * 0.4, height: s.height * 0.4 };
};
const NO_SIZE = '#board{width:auto;max-width:none;border:0}.cell{aspect-ratio:auto;';
const empty = `#board{display:block}${NO_SIZE}height:0}`;
const stripes = `#board{display:block}${NO_SIZE}height:3rem}`;
const wide = `${NO_SIZE}height:3rem}`;
await pair('round1', await whole(empty, 540), await whole(stripes, 540), 'Color the cells');
await pair('round2', await whole(stripes, 540), await whole(wide, 540), 'Make eight columns');
await pair('round3', await whole(wide, 610), await whole('', 610), 'Set size and frame');

const board = { css: 'h1{margin:0 0 .8rem}#board{width:240px}', height: 316 };
await pair('round4', await state(select(3, 3), { sel: cell(6, 5) }, board), await state(select(6, 5), null, board), 'Click a square');
await pair('round5', await state(select(6, 5), { sel: cell(6, 5) }, board), await state(undefined, null, board), 'Click it again');

await close();
