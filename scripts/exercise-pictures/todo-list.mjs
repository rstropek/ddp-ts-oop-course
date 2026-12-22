// Pictures for the to-do list exercise (0020-dom/0060-creating-elements.qmd):
// the annotated map, one before/after pair per round, and the inside of an item.
// Run from anywhere: node scripts/exercise-pictures/todo-list.mjs
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

const workspace = process.env.EXERCISE_TEST_WORKSPACE ?? `${homedir()}/.cache/creative-coding-2-exercise-tests`;
const { chromium } = createRequire(`${workspace}/tooling/node_modules/`)('playwright-core');
const DEMO = new URL('../../demos/todo-list/index.html', import.meta.url).href;
const OUT = fileURLToPath(new URL('../../0020-dom/images/todo-list-', import.meta.url));
const browser = await chromium.launch({ channel: 'chrome' });
const BLUE = '#1f5fa8', ORANGE = '#c2410c';

async function open(width, height, setup) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  await page.goto(DEMO);
  await page.addStyleTag({ content: 'body{margin:1.2rem auto !important}' });
  const add = async (t) => { await page.fill('#todoText', t); await page.click('#addTodo'); };
  await setup(page, add);
  await page.mouse.move(0, 0);
  await page.evaluate(() => document.activeElement?.blur());
  return page;
}

// Marks: a selector, a badge, a label, and the side the badge sits on.
async function annotate(page, marks) {
  await page.evaluate(({ marks, BLUE, ORANGE }) => {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('style', 'position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none');
    const el = (n, a, t) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (t) e.textContent = t; svg.append(e); return e; };
    const W = document.documentElement.clientWidth;
    for (const m of marks) {
      const r = document.querySelector(m.sel).getBoundingClientRect(), p = m.pad ?? 3;
      const given = /[A-Z]/.test(m.badge), c = given ? BLUE : ORANGE;
      if (!m.noBox) el('rect', { x: r.x - p, y: r.y - p, width: r.width + 2 * p, height: r.height + 2 * p, rx: 5, fill: 'none', stroke: c, 'stroke-width': 2, ...(given ? {} : { 'stroke-dasharray': '6 4' }) });
      if (m.side === 'top') {
        const cx = r.x + 26, ty = r.y - 36;
        el('line', { x1: cx, y1: r.y - p, x2: cx, y2: ty, stroke: c, 'stroke-width': 1.5 });
        el('rect', { x: cx - 12, y: ty - 12, width: 24, height: 24, rx: 4, fill: c });
        el('text', { x: cx, y: ty + 5, 'text-anchor': 'middle', fill: '#fff', 'font-family': 'system-ui', 'font-weight': 700, 'font-size': 15 }, m.badge);
        el('text', { x: cx + 20, y: ty + 5, fill: c, 'font-family': 'monospace', 'font-size': 15 }, m.label);
        continue;
      }
      const y = m.y ?? r.y + r.height / 2, bx = m.side === 'left' ? 150 : W - 185;
      const edge = m.side === 'left' ? r.x - p : r.right + p;
      el('line', { x1: edge, y1: y, x2: bx, y2: y, stroke: c, 'stroke-width': 1.5 });
      if (given) el('rect', { x: bx - 12, y: y - 12, width: 24, height: 24, rx: 4, fill: c }); else el('circle', { cx: bx, cy: y, r: 13, fill: c });
      el('text', { x: bx, y: y + 5, 'text-anchor': 'middle', fill: '#fff', 'font-family': 'system-ui', 'font-weight': 700, 'font-size': 15 }, m.badge);
      el('text', { x: m.side === 'left' ? bx - 20 : bx + 20, y: y + 5, 'text-anchor': m.side === 'left' ? 'end' : 'start', fill: c, 'font-family': given ? 'monospace' : 'system-ui', 'font-weight': given ? 400 : 600, 'font-size': 15 }, m.label);
    }
    document.body.append(svg);
  }, { marks, BLUE, ORANGE });
}

const box = (await open(860, 368, async (p, add) => {
  for (const t of ['Buy milk', 'Walk the dog', 'Call Grandma', 'Learn createElement']) await add(t);
  await p.click('#todos li:nth-child(2)');
  await p.addStyleTag({ content: 'body{max-width:25rem !important} #todos li{margin-block:.35rem} h1{margin-bottom:3.4rem} #addTodo{margin-left:.5rem}' });
}));
await annotate(box, [
  { sel: '#todoText', badge: 'A', label: '#todoText', side: 'top' },
  { sel: '#addTodo', badge: 'B', label: '#addTodo', side: 'right' },
  { sel: '#todos', badge: 'C', label: '#todos', side: 'left', pad: 7 },
  { sel: '#openCount', badge: 'D', label: '#openCount', side: 'left' },
  { sel: '#todos li:nth-child(1)', badge: '1', label: 'Add an item', side: 'right', pad: 0 },
  { sel: '#todos li:nth-child(2)', badge: '2', label: 'Cross it out', side: 'right', pad: 0 },
  { sel: '#todos li:nth-child(3) button', badge: '3', label: 'Delete it', side: 'right', pad: 2 },
  { sel: '#openCount', badge: '4', label: 'Bonus: count', side: 'right', noBox: true },
]);
await box.screenshot({ path: `${OUT}map.png` });

const CURSOR = 'M0 0 L0 17 L4 13 L7 20 L10 19 L7 12 L13 12 Z';
async function state(name, setup, target) {
  const page = await open(340, 214, setup);
  await page.addStyleTag({ content: '#openCount,label{display:none}h1{font-size:1.4rem;margin:.2rem 0 .8rem}body{padding:0 .8rem !important;margin:.6rem 0 !important}' });
  if (target) await page.evaluate(({ target, CURSOR }) => {
    const r = document.querySelector(target.sel).getBoundingClientRect();
    const d = document.createElement('div');
    d.style = `position:absolute;left:${r.x + (target.dx ?? r.width / 2)}px;top:${r.y + r.height / 2 + (target.dy ?? 0)}px;line-height:0`;
    d.innerHTML = `<svg width="26" height="34" viewBox="-3 -3 20 26" overflow="visible"><circle r="9" fill="#c2410c" opacity=".3"/><path d="${CURSOR}" fill="#111" stroke="#fff" stroke-width="1.6"/></svg>`;
    document.body.append(d);
  }, { target, CURSOR });
  return (await page.screenshot()).toString('base64');
}
async function pair(file, before, after, action) {
  const page = await browser.newPage({ viewport: { width: 800, height: 218 }, deviceScaleFactor: 2 });
  await page.setContent(`<style>body{margin:0;display:flex;align-items:center;justify-content:space-between;font:600 15px system-ui;color:#c2410c}
  img{width:340px;border:1px solid #bbb;border-radius:8px;display:block}div{text-align:center;width:110px}</style>
  <img src="data:image/png;base64,${before}"><div>${action}<svg width="80" height="24" viewBox="0 0 80 24"><path d="M2 12H70M60 4L72 12L60 20" fill="none" stroke="#c2410c" stroke-width="3"/></svg></div><img src="data:image/png;base64,${after}">`);
  await page.screenshot({ path: `${OUT}${file}.png` });
}
const A = async (p, add) => { await add('Buy milk'); await add('Walk the dog'); };
// Rounds 1 and 2 have no x button yet, so the pictures hide it.
const noX = (f) => async (p, add) => { await f(p, add); await p.addStyleTag({ content: '#todos li button{display:none}' }); };
await pair('round1',
  await state('a', noX(async (p, add) => { await A(p, add); await p.fill('#todoText', 'Call Grandma'); }), { sel: '#addTodo' }),
  await state('b', noX(async (p, add) => { await A(p, add); await add('Call Grandma'); })), 'Click Add');
const three = async (p, add) => { await A(p, add); await add('Call Grandma'); };
const done = async (p, add) => { await three(p, add); await p.click('#todos li:nth-child(2)', { position: { x: 10, y: 10 } }); };
await pair('round2', await state('a', noX(three), { sel: '#todos li:nth-child(2)', dx: 70 }), await state('b', noX(done)), 'Click the item');
await pair('round3', await state('a', done, { sel: '#todos li:nth-child(2) button', dy: 5 }),
  await state('b', async (p, add) => { await done(p, add); await p.click('#todos li:nth-child(2) button'); }), 'Click its x');

// X-ray of one item
const x = await browser.newPage({ viewport: { width: 760, height: 178 }, deviceScaleFactor: 2 });
await x.setContent(`<style>*{box-sizing:border-box}body{margin:0;padding:14px 4px;font:16px system-ui;color:#222}
.li{position:relative;width:470px;height:100px;border:2px dashed #c2410c;border-radius:8px;padding:34px 18px 0;display:flex;gap:14px;align-items:flex-start;margin-top:8px}
.tag{position:absolute;top:6px;left:12px;font:600 15px monospace;color:#c2410c}.t{border:1px solid #999;border-radius:5px;padding:9px 14px;background:#f6f6f6}
.b{border:2px dashed #c2410c;border-radius:6px;padding:7px 16px}.b code{font:600 15px monospace;color:#c2410c;margin-right:10px}
.n{position:absolute;left:530px;font-size:15px;width:226px;line-height:1.3}.n b{color:#c2410c}svg{position:absolute;inset:0;width:100%;height:100%}</style>
<div class="li"><span class="tag">li</span><span class="t">Buy milk</span><span class="b"><code>button</code>x</span></div>
<div class="n" style="top:28px"><b>Click on the item</b><br>switches <code>done</code> on and off</div>
<div class="n" style="top:98px"><b>Click on the button</b><br>removes the whole <code>li</code></div>
<svg><path d="M474 46H522" stroke="#c2410c" stroke-width="2"/><path d="M273 76V86H500V116H522" stroke="none" fill="none"/></svg>`);
await x.evaluate(() => { const b = document.querySelector('.b').getBoundingClientRect(); const p = document.querySelectorAll('path')[1]; p.setAttribute('d', `M${b.right} ${b.y + b.height / 2}H500V116H522`); p.setAttribute('stroke', '#c2410c'); p.setAttribute('stroke-width', 2); });
await x.screenshot({ path: `${OUT}item.png` });
await browser.close();
