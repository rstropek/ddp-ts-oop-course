// Pictures for "CI for the bracelet project" (0050-testing/0030-verify-and-ci.qmd): the
// commits on GitHub at the end, and the log of the red run. Both are simplified
// drawings of GitHub's pages.
// Run from anywhere: node scripts/exercise-pictures/ci.mjs
//
// LOG is recorded from a real run of `npm run verify` in a fresh clone, with the
// variables CI and GITHUB_ACTIONS set to true (Vitest 4.1.11). Left out: the header, the
// names of the green tests, the source lines, and the times. Two long lines are broken.
import { BLUE, ORANGE, pictures } from './tools.mjs';

const { drawing, close } = await pictures({ demo: 'ci', part: '0050-testing' });

const GREEN = '#1a7f37';
const RED = '#cf222e';
const YELLOW = '#d29922';
const mark = (kind) => ({
  check: `<svg width="18" height="18" viewBox="0 0 18 18"><path d="M3 9.5L7.5 14L15 5" fill="none" stroke="${GREEN}" stroke-width="2.6"/></svg>`,
  cross: `<svg width="18" height="18" viewBox="0 0 18 18"><path d="M4 4L14 14M14 4L4 14" fill="none" stroke="${RED}" stroke-width="2.6"/></svg>`,
  dot: `<svg width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="5" fill="${YELLOW}"/></svg>`,
})[kind];
const badge = (text) => `<b class="${/[A-Z]/.test(text) ? 'given' : 'todo'}">${text}</b>`;
const STYLE = `<style>*{box-sizing:border-box}body{margin:0;padding:4px;font:16px system-ui;color:#1f2328}svg{flex:none}
  b{flex:none;display:inline-block;width:25px;height:25px;color:#fff;text-align:center;font:700 15px/25px system-ui}
  b.todo{background:${ORANGE};border-radius:50%}b.given{background:${BLUE};border-radius:4px}
  .label{display:flex;align-items:center;gap:8px;font-weight:600;white-space:nowrap}`;

const commits = [
  ['Verify the travel tests too', 'check', 5, 'Bonus: check a second project'],
  ['Test removing two items', 'check', 4, 'Let your buddy add a test'],
  ['Repair the test', 'check', 3, 'Find the cause and fix the test'],
  ['Break a test on purpose', 'cross', 2, 'Get a red cross'],
  ['Run verify on GitHub', 'check', 1, 'Get a green check mark'],
];
const row = ([message, kind, step, label]) => `<div class="row"><div class="commit"><span>${message}</span>${mark(kind)}</div>
  <div class="label" style="color:${ORANGE}"><i></i>${badge(step)}${label}</div></div>`;

await drawing('commits', 740, 318, `${STYLE}
  h2{font-size:16px;margin:4px 0 8px 2px;font-weight:600}.row{display:flex;align-items:center}
  .commit{width:380px;height:46px;border:1px solid #d1d9e0;border-bottom-width:0;padding:0 14px;display:flex;align-items:center;justify-content:space-between;font-weight:600}
  .row:nth-of-type(1) .commit{border-radius:8px 8px 0 0}.row:nth-of-type(5) .commit{border-radius:0 0 8px 8px;border-bottom-width:1px}
  .row i{width:42px;height:2px;background:${ORANGE};margin-right:-8px}
  .key{display:flex;gap:26px;margin:18px 0 0 2px;font-size:15px}.key span{display:flex;align-items:center;gap:6px}</style>
  <h2>Commits, the newest first</h2>${commits.map(row).join('')}
  <section class="key"><span>${mark('dot')}still running</span><span>${mark('check')}every command succeeded</span><span>${mark('cross')}a command failed</span></section>`);

const LOG = [
  ['&gt; tsc --noEmit &amp;&amp; biome check . &amp;&amp; vitest run'],
  [''],
  ['Checked 18 files in 7ms. No fixes applied.'],
  [''],
  [' <i class=r>❯</i> src/bracelet.test.ts (8 tests | <i class=r>1 failed</i>) <i class=g>9ms</i>'],
  ['     <i class=r>× holds two items after a letter and a spacer</i> <i class=g>5ms</i>'],
  [''],
  ['<i class=fail> FAIL </i> src/bracelet.test.ts &gt; Bracelet'],
  ['&gt; holds two items after a letter and a spacer', 'C', 'which test'],
  ["<i class=r>AssertionError: expected [ LetterCube{ letter: 'A' }, …(1) ]</i>"],
  ['<i class=r>to have a length of 3 but got 2</i>'],
  [''],
  [' Test Files  <i class=r>1 failed</i> (1)'],
  ['      Tests  <i class=r>1 failed</i> | <i class=g>7 passed</i> (8)', 'D', 'how many'],
];
const steps = [
  ['check', 'Set up job'],
  ['check', 'Run actions/checkout@v7'],
  ['check', 'Run actions/setup-node@v7'],
  ['check', 'Run npm ci'],
  ['cross', 'Run npm run verify', 'B', 'the failed step'],
];
const line = (kind, content, letter, label) => `<div class="line"><div class="${kind}">${content}</div>${letter ? `<div class="label" style="color:${BLUE}"><u></u>${badge(letter)}${label}</div>` : ''}</div>`;

await drawing('log', 780, 580, `${STYLE}
  .line{display:flex;align-items:center}.job,.step,.log{width:600px;flex:none;display:flex;align-items:center;gap:10px;padding:0 14px;border:0 solid #d1d9e0;border-width:0 1px}
  .job{height:44px;font-weight:700;font-size:18px;border-width:1px;border-radius:8px 8px 0 0}.step{height:32px}
  .log{height:25px;background:#1b1d21;color:#e8e8e8;font:14px/25px monospace;white-space:pre;display:block;border-color:#1b1d21}
  .end{height:10px;width:600px;background:#1b1d21;border-radius:0 0 8px 8px}
  .log i{font-style:normal}.r{color:#ff7b72}.g{color:#5fd068}.fail{background:#c93c37;color:#fff}
  u{width:28px;height:2px;background:${BLUE};margin-right:-8px}</style>
  ${line('job', `${mark('cross')}bracelet-tests`, 'A', 'the job')}
  ${steps.map(([kind, name, letter, label]) => line('step', `${mark(kind)}${name}`, letter, label)).join('')}
  ${LOG.map(([text, letter, label]) => line('log', text || ' ', letter, label)).join('')}<div class="end"></div>`);

await close();
