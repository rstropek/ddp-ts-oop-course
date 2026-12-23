// The picture for "split the bracelet" (0050-testing/0010-why-test.qmd): which
// file draws before and after the exercise, and the round of every change.
// Run from anywhere: node scripts/exercise-pictures/bracelet-split.mjs
import { ORANGE, pictures } from './tools.mjs';

const { drawing, close } = await pictures({ demo: 'bracelet-split', part: '0050-testing' });

const badge = (round) => (round ? `<b>${round}</b>` : '');
// Each line: [text, uses the page or not, round of its change].
const file = (name, round, lines) => `<div class="file"><h3>${name}${badge(round)}</h3>${lines
  .map(([text, page, changed]) => `<div class="m"><code class="${page ? 'page' : ''}">${text}</code>${badge(changed)}</div>`).join('')}</div>`;
const kept = [['addLetter, addSpacer, removeLast'], ['the two rules and the warning']];
const before = `<h2>Before: bracelet</h2>
  <section><h4>The classes use the page</h4>
    ${file('bracelet.ts', 0, [['private items'], ['private container', true], ...kept, ['private render()', true]])}
    ${file('bracelet-item.ts', 0, [['abstract class BraceletItem']])}
    ${file('letter-cube.ts', 0, [['private letter'], ['render()', true]])}
    ${file('spacer-bead.ts', 0, [['readonly color'], ['render()', true]])}</section>
  ${file('index.ts', 0, [['buttons and message', true]])}`;
const after = `<h2>After: bracelet-tests ${badge(1)}</h2>
  <section class="free"><h4>The classes never use the page</h4>
    ${file('bracelet.ts', 0, [['private itemList', false, 2], ['get items()', false, 2], ...kept])}
    ${file('bracelet-item.ts', 0, [['type BraceletItem', false, 2]])}
    ${file('letter-cube.ts', 0, [['readonly letter', false, 2]])}
    ${file('spacer-bead.ts', 0, [['readonly color']])}</section>
  ${file('index.ts', 0, [['buttons and message', true], ['render()', true, 3]])}
  ${file('bracelet.test.ts', 4, [['two tests']])}`;

await drawing('files', 780, 662, `<style>*{box-sizing:border-box}body{margin:0;padding:4px;display:grid;grid-template-columns:1fr 1fr;gap:0 28px;align-content:start;font:15px system-ui;color:#222}
  h2{font-size:17px;margin:0 0 10px;height:24px;display:flex;align-items:center;gap:10px}h3{font:600 15px/22px monospace;margin:0 0 2px;display:flex;gap:10px}h4{font-size:15px;margin:0 0 8px}
  section{border:2px solid #888;border-radius:8px;padding:9px 10px 1px;margin-bottom:9px}section.free{border:2px dashed #2e7d32}h4{color:#555}.free h4{color:#2e7d32}
  .file{border:2px solid #222;border-radius:4px;background:#fff;padding:5px 10px 6px;margin-bottom:8px}.col>.file{margin:0 12px 8px}
  .m{display:flex;align-items:center;gap:10px;height:25px}code{font:15px/21px monospace;white-space:nowrap}.page{background:#fde68a;padding:0 6px;margin-left:-6px;border-radius:3px}
  b{flex:none;width:22px;height:22px;border-radius:50%;background:${ORANGE};color:#fff;text-align:center;font:700 14px/22px system-ui}
  footer{grid-column:1/3;margin-top:8px;display:flex;align-items:center;gap:10px}</style>
  <div class="col">${before}</div><div class="col">${after}</div>
  <footer><code class="page" style="margin:0">yellow</code>uses the page, so it does not run in Vitest</footer>`);

await close();
