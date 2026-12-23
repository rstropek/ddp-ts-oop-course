// The picture for "take it back" (0020-dom/0070-coding-buddy.qmd): the to-do
// list before and after a click on "Clear done". The demo has no such button,
// so the picture adds one that does nothing and clicks the x buttons instead.
// Run from anywhere: node scripts/exercise-pictures/clear-done.mjs
import { pictures } from './tools.mjs';

const list = await pictures({ demo: 'todo-list', part: '0020-dom' });
// Only for the file name: images/clear-done.png.
const clear = await pictures({ demo: 'clear', part: '0020-dom' });

const CSS = '#openCount,label{display:none}h1{font-size:1.4rem;margin:.2rem 0 .8rem}body{padding:0 .8rem !important;margin:.6rem 0 !important}#todos{margin-block:.7rem}#todos li{margin-block:.3rem}';
const fourItems = async (p) => {
  for (const text of ['Buy milk', 'Walk the dog', 'Call Grandma', 'Learn createElement']) {
    await p.fill('#todoText', text);
    await p.click('#addTodo');
  }
  for (const position of [2, 3]) await p.click(`#todos li:nth-child(${position})`, { position: { x: 10, y: 10 } });
  await p.evaluate(() => {
    const button = document.createElement('button');
    button.id = 'clearDone';
    button.textContent = 'Clear done';
    document.querySelector('#todos').after(button);
  });
};
const openOnly = async (p) => {
  await fourItems(p);
  for (const _ of [2, 3]) await p.click('#todos li:nth-child(2) button');
};

const size = { height: 288, css: CSS };
await clear.pair('done', await list.state(fourItems, { sel: '#clearDone', dx: 58, dy: 5 }, size), await list.state(openOnly, null, size), 'Click<br>Clear done');

await list.close();
await clear.close();
