// The picture for "get a project ready to hand in" (0030-svg/0060-toolchain-assets.qmd):
// the project folder at the end, and which step creates or changes which file.
// Run from anywhere: node scripts/exercise-pictures/hand-in.mjs
import { BLUE, ORANGE, pictures } from './tools.mjs';

const { drawing, close } = await pictures({ demo: 'hand-in', part: '0030-svg' });

// [depth, name, new or not, then pairs of step number and note]
const github = [
  [0, 'bubble-chart/', false],
  [1, 'assets/', false],
  [2, 'badge.svg', true, [1, 'the picture']],
  [1, 'src/', false],
  [2, 'index.ts', false, [1, 'imports the picture']],
  [1, 'index.html', false, [1, 'has an &lt;img&gt; for it']],
  [1, 'package.json', false, [2, 'has the script verify'], [6, 'has the script clean']],
  [1, 'README.md', true, [4, 'explains the project'], [6, 'explains clean']],
  [1, 'AGENTS.md', true, [5, 'your three rules']],
  [1, '... more files', false],
];
const local = [
  [1, 'dist/', true, [3, 'the finished build']],
  [1, 'node_modules/', false],
];
const badge = (step) => `<b>${step}</b>`;
const row = ([depth, name, isNew, first, second]) => `<div class="row"><code class="${isNew ? 'new' : ''}" style="margin-left:${depth * 24}px">${name}</code>${[first, second]
  .map((mark) => (mark ? `<span>${badge(mark[0])}${mark[1]}</span>` : '<span></span>'))
  .join('')}</div>`;

await drawing('project', 720, 478, `<style>*{box-sizing:border-box}body{margin:0;padding:4px;font:16px system-ui;color:#222}
  section{border:2px solid ${BLUE};border-radius:8px;padding:0 16px 8px}section+section{border:2px dashed #888;margin-top:12px}
  h2{font-size:16px;margin:10px 0 6px;display:flex;align-items:center;gap:8px}
  .row{height:29px;display:grid;grid-template-columns:220px 235px 1fr;align-items:center;white-space:nowrap}
  code{font:16px monospace;color:${BLUE}}code.new{color:${ORANGE};font-weight:700}
  span{display:flex;align-items:center;gap:8px;color:${ORANGE}}
  b{display:inline-block;width:25px;height:25px;border-radius:50%;background:${ORANGE};color:#fff;text-align:center;font:700 15px/25px system-ui}</style>
  <section><h2>Goes to GitHub ${badge(7)}</h2>${github.map(row).join('')}</section>
  <section><h2>Stays on your computer, because .gitignore lists it</h2>${local.map(row).join('')}</section>`);

await close();
