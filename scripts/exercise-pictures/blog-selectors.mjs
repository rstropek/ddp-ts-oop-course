// Pictures for the class blog exercise (0020-dom/0080-selectors.qmd): one
// article with the six style tasks, the row of buttons, and one before/after
// pair per button.
// Run from anywhere: node scripts/exercise-pictures/blog-selectors.mjs
import { pictures } from './tools.mjs';

const { open, annotate, state, pair, save, close } = await pictures({ demo: 'blog-selectors', part: '0020-dom' });

// Part A: the first article alone, with room above the tags and the sources for
// the marks that point down at them.
const article = await open(1000, 462, async () => {}, `header,#controls,article~article,footer{display:none}
  body{max-width:31rem !important}article{border:0 !important;margin:0 !important}.tags{margin-top:4.6rem}.meta{margin-top:4.2rem !important}.tags li{margin-right:.9rem !important}
  .post p{padding:.1rem .3rem;margin-inline:-.3rem}`);
await annotate(article, [
  { sel: 'article h2', badge: '1', label: 'Post titles', side: 'right', pad: 2 },
  { sel: '.post p:nth-child(1)', badge: '3', label: 'First paragraph', side: 'right', pad: 0 },
  { sel: '.post p:nth-child(2)', badge: '2', label: 'Highlighted', side: 'right', pad: 0 },
  { sel: '.tags li:nth-child(1)', badge: '4', label: 'Odd tags', side: 'left' },
  { sel: '.tags li:nth-child(3)', badge: '4', label: 'Odd tags', side: 'right' },
  { sel: '.tags li:nth-child(2)', badge: '6', label: 'Tag under the mouse', side: 'top', dx: 20 },
  { sel: '.meta a', badge: '5', label: 'Link to another website', side: 'top' },
], { left: 200, right: 190 });
await article.hover('.tags li:nth-child(2)');
await article.evaluate(() => {
  const r = document.querySelector('.tags li:nth-child(2)').getBoundingClientRect();
  document.body.insertAdjacentHTML('beforeend', `<svg style="position:absolute;left:${r.right - 9}px;top:${r.bottom - 9}px" width="26" height="34" viewBox="-3 -3 20 26">
    <path d="M0 0 L0 17 L4 13 L7 20 L10 19 L7 12 L13 12 Z" fill="#111" stroke="#fff" stroke-width="1.6"/></svg>`);
});
await save(article, 'article');

// Part B: letters above the buttons, numbers below them. An invisible anchor
// under each button carries its number.
const BUTTONS = [['countButton', 'A', '7', 'Count'], ['toggleButton', 'B', '8', 'Toggle'], ['shoutButton', 'C', '9', 'Upper case'], ['tagsButton', 'D', '10', 'Write the tags']];
const BELOW = 32; // from the bottom of a button to the middle of its number
const map = await open(980, 236, async (p) => {
  await p.click('#countButton');
  await p.addStyleTag({ content: `header,article,footer{display:none}body{max-width:49rem !important;margin:0 0 0 9.5rem !important}
    #controls{display:flex;flex-wrap:wrap;gap:0;padding-top:4.6rem}#controls button{margin-right:auto}#controls p{flex-basis:100%;margin:5.2rem 0 0}` });
  await p.evaluate(({ BUTTONS, BELOW }) => {
    for (const [id] of BUTTONS) {
      const r = document.querySelector(`#${id}`).getBoundingClientRect();
      const anchor = document.createElement('div');
      anchor.id = `${id}Below`;
      anchor.style = `position:absolute;width:1px;height:1px;left:${r.x}px;top:${r.bottom + BELOW + 36}px`;
      document.body.append(anchor);
    }
  }, { BUTTONS, BELOW });
});
await annotate(map, [
  ...BUTTONS.flatMap(([id, letter, number, label]) => [
    { sel: `#${id}`, badge: letter, label: `#${id}`, side: 'top', dx: 14 },
    { sel: `#${id}Below`, badge: number, label, side: 'top', dx: 14, noBox: true, pad: BELOW + 33 },
  ]),
  { sel: '#status', badge: 'E', label: '#status', side: 'left', pad: 5 },
], { left: 112 });
await save(map, 'buttons');

const css = `body{padding:0 .8rem !important;margin:.6rem 0 !important;font-size:15px;line-height:1.4 !important}h1{font-size:1.3rem;margin:.2rem 0}header p{margin:.3rem 0 .8rem}
  #controls button{margin:0 .3rem .4rem 0}#status{margin:.4rem 0}article{margin-top:.8rem !important}h2{font-size:1.1rem;margin:.3rem 0}.post p{margin:.5rem 0}`;
const start = async () => {};
const click = (...ids) => async (p) => {
  for (const id of ids) await p.click(`#${id}`);
};
// The other rounds show only the first post title, so no line is cut in half.
const top = { css: `${css}.post,.tags,.meta,article~article,footer{display:none}`, height: 256 }, long = { css, height: 490 };
await pair('round7', await state(start, { sel: '#countButton', dx: 84, dy: 4 }, top), await state(click('countButton'), null, top), 'Click Count highlights');
await pair('round8',
  await state(click('countButton'), { sel: '#toggleButton', dy: 4 }, long),
  await state(click('countButton', 'toggleButton'), null, long), 'Click Toggle highlights');
await pair('round9', await state(start, { sel: '#shoutButton', dy: 4 }, top), await state(click('shoutButton'), null, top), 'Click Shout');
await pair('round10', await state(start, { sel: '#tagsButton', dx: 56, dy: -4 }, top), await state(click('tagsButton'), null, top), 'Click List tags');

await close();
