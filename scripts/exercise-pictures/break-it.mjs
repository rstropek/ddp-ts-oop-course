// The picture for "break it on purpose" (0020-dom/0030-starter-project.qmd):
// which tool answers which break. The lines in the windows are real output,
// shortened. Row 1 leaves the explanation to the student.
// Run from anywhere: node scripts/exercise-pictures/break-it.mjs
import { BLUE, ORANGE, pictures } from './tools.mjs';

const { drawing, close } = await pictures({ demo: 'break-it', part: '0020-dom' });

const rows = [
  ['Delete the <code>&lt;script&gt;</code> line', [['Browser console', '[vite] connected.\n<i>Why is this not an error? You explain it.</i>']]],
  ['Rename <code>index.ts</code>', [['Terminal of <code>npm start</code>', 'Pre-transform error: Failed to load url\n/src/index.ts']]],
  ['Leave a variable unused', [
    ['<code>npx tsc --noEmit</code>', "error TS6133: 'clickCount' is declared\nbut its value is never read."],
    ['<code>npm run check</code>', 'Found 1 warning.'],
  ]],
  ['Write two messy lines', [['<code>npm run check</code>', '- console.log(greeting)\n+ console.log(greeting);']]],
];
const windows = (tools) => tools.map(([name, output]) => `<div class="tool"><b>${name}</b><pre>${output}</pre></div>`).join('');
const html = rows.map(([text, tools], i) => `<div class="row"><span class="n">${i + 1}</span><span class="break">${text}</span>
  <svg width="56" height="24" viewBox="0 0 56 24"><path d="M2 12H46M36 4L48 12L36 20" fill="none" stroke="${ORANGE}" stroke-width="3"/></svg>
  <div class="tools">${windows(tools)}</div></div>`).join('');

await drawing('tools', 780, 526, `<style>*{box-sizing:border-box}body{margin:0;padding:6px 8px;font:16px system-ui;color:#222}
  h2{margin:0;font-size:16px}.head,.row{display:grid;grid-template-columns:26px 224px 56px 1fr;gap:14px;align-items:center}
  .head{margin-bottom:8px}.head :first-child{grid-column:1/3;color:${ORANGE}}.head :last-child{grid-column:4;color:${BLUE}}
  .row{padding:10px 0;border-top:1px solid #ddd}.n{width:26px;height:26px;border-radius:50%;background:${ORANGE};color:#fff;font-weight:700;font-size:15px;text-align:center;line-height:26px}
  .break{font-weight:600}code,pre{font-family:monospace;font-size:15px}.tools{display:grid;gap:10px}
  .tool{border:2px solid ${BLUE};border-radius:6px;overflow:hidden}.tool b{display:block;background:${BLUE};color:#fff;padding:3px 10px;font-size:15px}
  pre{margin:0;padding:7px 10px;line-height:1.35}i{font:600 15px system-ui;color:${ORANGE}}</style>
  <div class="head"><h2>You break it</h2><h2>This tool answers</h2></div>${html}`);

await close();
