// Shared tools for the pictures of the exercises in rounds. One script per
// exercise sits next to this file and starts with
//
//   const { open, annotate, state, pair, drawing, terminal, save, close } =
//     await pictures({ demo: 'todo-list', part: '0020-dom' });
//
// All pictures land in <part>/images/<demo>-<name>.png. An exercise without a
// demo, because the demo would show the solution, passes the built page itself:
// pictures({ demo: 'smiley-domino', part: '0030-svg', page: '<path>/index.html' }).
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const BLUE = '#1f5fa8'; // given: already in the files the student copies
export const ORANGE = '#c2410c'; // todo: built by the student's code
const CURSOR = 'M0 0 L0 17 L4 13 L7 20 L10 19 L7 12 L13 12 Z';

export async function pictures({ demo, part, page: file }) {
  const workspace = process.env.EXERCISE_TEST_WORKSPACE ?? `${homedir()}/.cache/creative-coding-2-exercise-tests`;
  const { chromium } = createRequire(`${workspace}/tooling/node_modules/`)('playwright-core');
  const url = file ? pathToFileURL(resolve(file)).href : new URL(`../../demos/${demo}/index.html`, import.meta.url).href;
  const out = fileURLToPath(new URL(`../../${part}/images/${demo}-`, import.meta.url));
  const browser = await chromium.launch({ channel: 'chrome' });

  const save = (page, name) => page.screenshot({ path: `${out}${name}.png` });
  const close = () => browser.close();

  // The demo in a window of its own. `setup(page)` clicks it into the state the
  // picture needs; `css` is extra styling for the picture only.
  async function open(width, height, setup = async () => {}, css = '') {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
    await page.goto(url);
    await page.addStyleTag({ content: `body{margin:1.2rem auto !important}${css}` });
    await setup(page);
    await page.mouse.move(0, 0);
    await page.evaluate(() => document.activeElement?.blur());
    return page;
  }

  // Draws badges onto a page. Each mark:
  //   sel     what to mark
  //   badge   'A' (given, blue square) or '1' (todo, orange circle)
  //   label   text next to the badge
  //   side    'left', 'right', or 'top'
  //   dx      for 'top': distance of the line from the left edge (default 26)
  //   pad     space between the element and its frame (default 3)
  //   y       height of the line, when two lines would meet
  //   noBox   no frame, for an element that already has one
  // `left` and `right` are the distances of the badge columns from the edges.
  async function annotate(page, marks, { left = 150, right = 185 } = {}) {
    await page.evaluate(({ marks, left, right, BLUE, ORANGE }) => {
      const NS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('style', 'position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none');
      const el = (n, a, t) => {
        const e = document.createElementNS(NS, n);
        for (const k in a) e.setAttribute(k, a[k]);
        if (t) e.textContent = t;
        svg.append(e);
      };
      const badge = (x, y, given, c, text) => {
        if (given) el('rect', { x: x - 12, y: y - 12, width: 24, height: 24, rx: 4, fill: c });
        else el('circle', { cx: x, cy: y, r: 13, fill: c });
        el('text', { x, y: y + 5, 'text-anchor': 'middle', fill: '#fff', 'font-family': 'system-ui', 'font-weight': 700, 'font-size': 15 }, text);
      };
      const W = document.documentElement.clientWidth;
      for (const m of marks) {
        const target = document.querySelector(m.sel);
        if (!target) throw new Error(`annotate: nothing matches ${m.sel}`);
        const r = target.getBoundingClientRect(), p = m.pad ?? 3;
        const given = /[A-Z]/.test(m.badge), c = given ? BLUE : ORANGE;
        const text = (x, y, anchor) => el('text', { x, y, 'text-anchor': anchor, fill: c, 'font-family': given ? 'monospace' : 'system-ui', 'font-weight': given ? 400 : 600, 'font-size': 15 }, m.label);
        if (!m.noBox) el('rect', { x: r.x - p, y: r.y - p, width: r.width + 2 * p, height: r.height + 2 * p, rx: 5, fill: 'none', stroke: c, 'stroke-width': 2, ...(given ? {} : { 'stroke-dasharray': '6 4' }) });
        if (m.side === 'top') {
          const x = r.x + (m.dx ?? 26), y = r.y - 36;
          el('line', { x1: x, y1: r.y - p, x2: x, y2: y, stroke: c, 'stroke-width': 1.5 });
          badge(x, y, given, c, m.badge);
          text(x + 20, y + 5, 'start');
          continue;
        }
        const onLeft = m.side === 'left';
        const x = onLeft ? left : W - right, y = m.y ?? r.y + r.height / 2;
        el('line', { x1: onLeft ? r.x - p : r.right + p, y1: y, x2: x, y2: y, stroke: c, 'stroke-width': 1.5 });
        badge(x, y, given, c, m.badge);
        text(onLeft ? x - 20 : x + 20, y + 5, onLeft ? 'end' : 'start');
      }
      document.body.append(svg);
    }, { marks, left, right, BLUE, ORANGE });
  }

  // One half of a before/after pair. `target` puts a mouse pointer on an
  // element: { sel, dx, dy } with dx from its left edge, dy from its middle.
  async function state(setup, target, { width = 340, height = 214, css = '' } = {}) {
    const page = await open(width, height, setup);
    await page.addStyleTag({ content: css });
    if (target) await page.evaluate(({ target, CURSOR, ORANGE }) => {
      const r = document.querySelector(target.sel).getBoundingClientRect();
      const d = document.createElement('div');
      d.style = `position:absolute;left:${r.x + (target.dx ?? r.width / 2)}px;top:${r.y + r.height / 2 + (target.dy ?? 0)}px;line-height:0`;
      d.innerHTML = `<svg width="26" height="34" viewBox="-3 -3 20 26" overflow="visible"><circle r="9" fill="${ORANGE}" opacity=".3"/><path d="${CURSOR}" fill="#111" stroke="#fff" stroke-width="1.6"/></svg>`;
      document.body.append(d);
    }, { target, CURSOR, ORANGE });
    return { image: (await page.screenshot()).toString('base64'), width, height };
  }

  // Two states side by side with an arrow that names the action between them.
  async function pair(name, before, after, action) {
    const src = (s) => `<img style="width:${s.width}px" src="data:image/png;base64,${s.image}">`;
    await drawing(name, before.width + after.width + 120, Math.max(before.height, after.height) + 4, `<style>
      body{margin:0;display:flex;align-items:center;justify-content:space-between;font:600 15px system-ui;color:${ORANGE}}
      img{border:1px solid #bbb;border-radius:8px;display:block}div{text-align:center;width:110px}div svg{display:block;margin:auto}</style>
      ${src(before)}<div>${action}<svg width="80" height="24" viewBox="0 0 80 24"><path d="M2 12H70M60 4L72 12L60 20" fill="none" stroke="${ORANGE}" stroke-width="3"/></svg></div>${src(after)}`);
  }

  // A picture from HTML of its own, for what no screenshot can show. `finish`
  // runs in the page, for lines that depend on where the elements ended up.
  async function drawing(name, width, height, html, finish) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
    await page.setContent(html);
    if (finish) await page.evaluate(finish);
    await save(page, name);
  }

  // A terminal with marks, for recorded output (never from memory). Record it in a
  // real terminal: without one, Vitest leaves out the list of green tests. `text` is
  // HTML with the colors as <i> classes: g green, r red, y yellow, b blue, c cyan,
  // d gray, dim, bold, fail (white on red). Each mark: { from, to, left, right, badge,
  // label }, `from` and `to` as line numbers counted from 0, `left` and `right` as the
  // edges of its frame.
  async function terminal(name, width, terminalWidth, text, marks) {
    const LINE = 24; // height of a line
    const PAD = 10; // space above the first line
    const lines = text.split('\n');
    const height = lines.length * LINE + 2 * PAD;
    const drawn = marks.map(({ from, to = from, left, right, badge, label }) => {
      const given = /[A-Z]/.test(badge);
      const color = given ? BLUE : ORANGE;
      const top = PAD + from * LINE;
      const boxHeight = (to - from + 1) * LINE;
      const middle = top + boxHeight / 2;
      return `<div class="frame" style="top:${top + 1}px;height:${boxHeight - 2}px;left:${left}px;width:${right - left}px;border:2px ${given ? 'solid #6fb1ff' : 'dashed #ff9d5c'}"></div>
        <div class="line" style="top:${middle - 1}px;left:${right}px;width:${terminalWidth - right}px;background:${given ? '#6fb1ff' : '#ff9d5c'}"></div>
        <div class="line" style="top:${middle - 1}px;left:${terminalWidth}px;width:26px;background:${color}"></div>
        <div class="mark" style="top:${middle - 11}px;left:${terminalWidth + 22}px;color:${color}"><b style="background:${color};border-radius:${given ? 4 : 11}px">${badge}</b>${label}</div>`;
    });
    return drawing(name, width, height, `<style>*{box-sizing:border-box}body{margin:0;position:relative}
      pre{margin:0;width:${terminalWidth}px;height:${height}px;padding:${PAD}px 12px;background:#1b1d21;color:#e8e8e8;border-radius:8px;font:15px/${LINE}px monospace}
      i{font-style:normal}.g{color:#5fd068}.r{color:#ff7b72}.y{color:#e5c05c}.b{color:#7ab4ff}.c{color:#56c8d8}.d{color:#a3a8b0}.dim{opacity:.8}.bold{font-weight:700}
      .fail{background:#c93c37;color:#fff}.frame,.line,.mark{position:absolute}.frame{border-radius:5px}.line{height:2px}
      .mark{display:flex;align-items:center;gap:8px;font:600 15px system-ui;white-space:nowrap}
      .mark b{width:22px;height:22px;color:#fff;text-align:center;font:700 14px/22px system-ui}</style>
      <pre>${text}</pre>${drawn.join('')}`);
  }

  return { open, annotate, state, pair, drawing, terminal, save, close };
}
