// The picture for "your course repository" (0020-dom/0090-git.qmd): the folder
// on the student's computer next to what GitHub shows of it.
// Run from anywhere: node scripts/exercise-pictures/course-repository.mjs
import { BLUE, ORANGE, pictures } from './tools.mjs';

const { drawing, close } = await pictures({ demo: 'course', part: '0020-dom' });

// [depth, name, note]; a row with a note stays off GitHub.
const rows = [
  [0, 'creative-coding-2/'],
  [1, '.git/', 'the only one in the whole tree'],
  [1, '.gitignore'],
  [1, 'coursework/'],
  [2, '2026-09-15-hello-again/'],
  [3, 'index.html'],
  [3, 'package.json'],
  [3, 'src/index.ts'],
  [3, '... more files'],
  [3, 'node_modules/', 'only after npm install'],
  [2, '2026-09-22-click-counter/'],
  [1, 'homework/'],
  [2, '2026-09-22-simple-calculator/'],
  [1, 'projects/', 'still empty'],
];
const line = ([depth, name, note], onGitHub) => {
  if (onGitHub && note) return '<div class="gone"></div>';
  return `<div class="${note ? 'local' : 'shared'}" style="padding-left:${depth * 24}px"><code>${name}</code>${note ? `<span>${note}</span>` : ''}</div>`;
};
const column = (title, onGitHub) => `<section class="${onGitHub ? 'hub' : 'disk'}"><h2>${title}</h2>${rows.map((row) => line(row, onGitHub)).join('')}</section>`;

await drawing('repository', 900, 462, `<style>*{box-sizing:border-box}body{margin:0;padding:4px;display:grid;grid-template-columns:480px 1fr;gap:70px;font:15px system-ui;color:#222;position:relative}
  section{border:2px solid #999;border-radius:8px;padding:0 14px 10px;height:454px}h2{font-size:16px;margin:10px 0 8px}.hub{border-color:${BLUE}}.hub h2{color:${BLUE}}
  section div{height:28px;display:flex;align-items:center;gap:12px;white-space:nowrap}code{font:15px monospace}.shared code{color:${BLUE}}
  .local code{color:${ORANGE};font-weight:600;border:2px dashed ${ORANGE};border-radius:5px;padding:0 6px;margin-left:-8px}.local span{color:${ORANGE};font-size:14px}
  .arrow{position:absolute;left:484px;top:196px;width:70px;text-align:center;font:600 14px monospace;color:${BLUE}}</style>
  ${column('On your computer', false)}${column('On GitHub', true)}
  <div class="arrow">push<svg width="60" height="24" viewBox="0 0 60 24"><path d="M2 12H50M40 4L52 12L40 20" fill="none" stroke="${BLUE}" stroke-width="3"/></svg></div>`);

await close();
