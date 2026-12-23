// Pictures for the show-message exercise (0020-dom/0050-research.qmd): the
// starting page with its letters, and a harmless message being shown.
// Finding out what the page does with tags is the exercise, so there is no demo
// and no picture of that. Without a demo to photograph, both pictures render the
// markup from the chapter themselves.
// Run from anywhere: node scripts/exercise-pictures/show-message.mjs
import { BLUE, ORANGE, pictures } from './tools.mjs';

const { drawing, close } = await pictures({ demo: 'show-message', part: '0020-dom' });

const app = (typed, shown) => `<label>Your message</label>
<input type="text" value="${typed}">
<button type="button">Show</button>
<p>${shown}</p>`;

// Letters above the elements in the first line, and to the left of the paragraph.
await drawing('map', 620, 134, `<style>
  body{margin:0}.app{position:absolute;left:150px;top:58px;width:440px}
  input{margin-left:6px}button{margin-left:10px}
  p{margin:1.4rem 0 0;height:1.3rem}
  svg{position:absolute;inset:0;width:100%;height:100%}</style>
  <div class="app">${app('', '')}</div>
  <svg></svg>
  <script>window.BLUE = '${BLUE}';</script>`, () => {
  const svg = document.querySelector('svg');
  const box = (sel, pad) => {
    const r = document.querySelector(sel).getBoundingClientRect();
    return { x: r.x - pad, y: r.y - pad, w: r.width + 2 * pad, h: r.height + 2 * pad };
  };
  const mark = (b, letter, label, x, y, line, labelX, anchor) => {
    svg.innerHTML += `<g fill="${window.BLUE}">
      <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="5" fill="none" stroke="${window.BLUE}" stroke-width="2"/>
      <path d="${line}" stroke="${window.BLUE}" stroke-width="1.5"/>
      <rect x="${x - 12}" y="${y - 12}" width="24" height="24" rx="4"/>
      <text x="${x}" y="${y + 5}" text-anchor="middle" fill="#fff" font-family="system-ui" font-weight="700" font-size="15">${letter}</text>
      <text x="${labelX}" y="${y + 5}" text-anchor="${anchor}" font-family="monospace" font-size="15">${label}</text></g>`;
  };
  for (const [sel, letter, label] of [['input', 'A', '#messageInput'], ['button', 'B', '#showButton']]) {
    const b = box(sel, 3);
    const x = b.x + 22;
    mark(b, letter, label, x, 20, `M${x} 32V${b.y}`, x + 20, 'start');
  }
  const b = box('p', 3);
  const y = b.y + b.h / 2;
  mark(b, 'C', '#output', 110, y, `M122 ${y}H${b.x}`, 90, 'end');
});

const pointer = `<svg class="pointer" width="26" height="34" viewBox="-3 -3 20 26" overflow="visible"><circle r="9" fill="${ORANGE}" opacity=".3"/>
  <path d="M0 0 L0 17 L4 13 L7 20 L10 19 L7 12 L13 12 Z" fill="#111" stroke="#fff" stroke-width="1.6"/></svg>`;
await drawing('round1', 880, 104, `<style>
  *{box-sizing:border-box}body{margin:0;display:flex;align-items:center;justify-content:space-between}
  .app{position:relative;width:380px;height:100px;border:1px solid #bbb;border-radius:8px;padding:16px 14px}
  p{margin:1.1rem 0 0}.pointer{position:absolute;left:326px;top:28px}
  .action{width:110px;text-align:center;font:600 15px system-ui;color:${ORANGE}}.action svg{display:block;margin:auto}</style>
  <div class="app">${app('Hello from Ann', '')}${pointer}</div>
  <div class="action">Click<svg width="80" height="24" viewBox="0 0 80 24"><path d="M2 12H70M60 4L72 12L60 20" fill="none" stroke="${ORANGE}" stroke-width="3"/></svg></div>
  <div class="app">${app('Hello from Ann', 'Hello from Ann')}</div>`);

await close();
