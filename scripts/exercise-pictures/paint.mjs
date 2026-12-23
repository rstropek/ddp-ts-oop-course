// Pictures for the Paint exercise (0040-classes/0070-callbacks-maps.qmd): the
// annotated map, the files and who calls whom (files), the members with their
// rounds (members), the two shapes of round 3 (shapes), and one before/after
// pair for rounds 1, 4, 5, 7, and 8.
// Run from anywhere: node scripts/exercise-pictures/paint.mjs
import { BLUE, ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'paint', part: '0040-classes' });

const tool = (p, label) => p.click(`#toolButtons button:text-is("${label}")`);
// Drags in the units of the viewBox, so the size of the drawing does not matter.
const drag = async (p, from, to) => {
  const box = await p.evaluate(() => {
    const r = document.querySelector('#canvas').getBoundingClientRect();
    return { x: r.x, y: r.y, k: r.width / 600 };
  });
  const at = ([x, y]) => [box.x + x * box.k, box.y + y * box.k];
  await p.mouse.move(...at(from));
  await p.mouse.down();
  await p.mouse.move(...at(to), { steps: 4 });
  await p.mouse.up();
};
const circle = async (p, from, to) => {
  await tool(p, 'Circle');
  await drag(p, from, to);
};
const rect = async (p, from, to) => {
  await tool(p, 'Rectangle');
  await drag(p, from, to);
};
const pick = async (p, x, y) => {
  await tool(p, 'Pointer');
  await drag(p, [x, y], [x, y]);
};
// Moving the real mouse would end a drag, so a preview is a finished shape that
// gets its class back.
const preview = (p) => p.evaluate(() => document.querySelector('#canvas').lastElementChild.classList.add('preview'));
const status = (p, text) => p.evaluate((t) => {
  document.querySelector('#statusLine').textContent = t;
}, text);

// The page in its real layout, also in a narrow window, with a smaller drawing.
const layout = (canvas, toolbar, more = '') => `.app{flex-direction:row !important}.toolbar,.tool-buttons{flex-flow:column !important}
  .toolbar{width:${toolbar}px !important;flex:none}#canvas{width:${canvas}px;height:auto}${more}`;

// The map: two finished shapes, one of them selected, and a third one in progress.
const map = await open(1040, 470, async (p) => {
  await circle(p, [130, 120], [190, 160]);
  await rect(p, [330, 60], [520, 170]);
  await pick(p, 430, 120);
  await circle(p, [330, 290], [390, 340]);
  await preview(p);
  await status(p, '2 shapes on the canvas, 2 of 3 tools tried');
}, layout(420, 150, 'body{padding:0 !important;width:586px}h1{margin:0 0 3rem}.toolbar,.tool-buttons{gap:1rem !important}#deleteButton{padding-block:.95rem}#statusLine{padding-block:.9rem;width:fit-content}'));
const edges = (sel) => map.evaluate((s) => {
  const { top, bottom } = document.querySelector(s).getBoundingClientRect();
  return { top, bottom };
}, sel);
const del = await edges('#deleteButton');
const line = await edges('#statusLine');
const area = await edges('#canvas');
await annotate(map, [
  { sel: '#toolButtons', badge: 'A', label: '#toolButtons', side: 'top', dx: 14, pad: 7 },
  { sel: '#toolButtons button:nth-child(1)', badge: '1', label: 'Show the tools', side: 'left', noBox: true },
  { sel: '#toolButtons button:nth-child(2)', badge: '2', label: 'Announce the tool', side: 'left', noBox: true },
  { sel: '#deleteButton', badge: 'B', label: '#deleteButton', side: 'left', y: del.top + 9 },
  { sel: '#deleteButton', badge: '8', label: 'Delete a shape', side: 'left', y: del.bottom - 7, noBox: true },
  { sel: '#canvas', badge: 'C', label: '#canvas', side: 'top', dx: 210 },
  { sel: '#canvas rect', badge: '7', label: 'Select a shape', side: 'right', y: area.top + 60 },
  { sel: '#canvas circle', badge: '3', label: 'Two kinds of shapes', side: 'right', y: area.top + 126 },
  { sel: '#canvas', badge: '4', label: 'Draw by dragging', side: 'right', y: area.top + 162, noBox: true },
  { sel: '#canvas circle.preview', badge: '5', label: 'Show a preview', side: 'right' },
  { sel: '#statusLine', badge: 'D', label: '#statusLine', side: 'left' },
  { sel: '#statusLine', badge: '6', label: 'Count the shapes', side: 'right', y: line.top + 11, noBox: true },
  { sel: '#statusLine', badge: '9', label: 'Count the tools', side: 'right', y: line.bottom - 9, noBox: true },
], { left: 180, right: 200 });
await save(map, 'map');

// Who lives in which file, who creates whom, and who calls back.
{
  const box = (x, y, w, h, file, name, job, round) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fff" stroke="#222" stroke-width="2"/>
    <text x="${x + 14}" y="${y + 22}" class="file">${file}</text><text x="${x + 14}" y="${y + 44}" class="name">${name}</text>
    ${job.map((t, i) => `<text x="${x + 14}" y="${y + 65 + i * 19}">${t}</text>`).join('')}${round ? badge(x + w - 18, y + 19, round) : ''}`;
  const badge = (x, y, n) => `<circle cx="${x}" cy="${y}" r="12" fill="${ORANGE}"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="n">${n}</text>`;
  const arrow = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#222" stroke-width="2" marker-end="url(#tip)"/>`;
  const back = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ORANGE}" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#backTip)"/>`;
  const extend = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#222" stroke-width="2" marker-end="url(#hollow)"/>`;
  const text = (x, y, t, cls = '') => `<text x="${x}" y="${y}" class="${cls}">${t}</text>`;
  await drawing('files', 800, 600, `<style>body{margin:0}svg{display:block}text{font:15px system-ui;fill:#222}.file{font:14px monospace;fill:#555}.name{font:700 17px monospace}
    .n{font:700 14px system-ui;fill:#fff}.back{font-weight:600;fill:${ORANGE}}</style><svg width="800" height="600"><defs>
    <marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#222"/></marker>
    <marker id="backTip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${ORANGE}"/></marker>
    <marker id="hollow" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1L11 6L1 11Z" fill="#fff" stroke="#222" stroke-width="1.2"/></marker></defs>
    ${box(6, 6, 788, 74, 'src/index.ts', '', [])}${text(20, 56, 'looks up the elements, creates two objects, and gives a function to each of them')}
    ${box(6, 200, 300, 78, 'src/tool-selection.ts', 'ToolSelection', ['owns the tool buttons'], 1)}
    ${box(370, 200, 424, 78, 'src/shape-manager.ts', 'ShapeManager', ['reacts to the mouse and owns the shapes'], 4)}
    ${arrow(40, 82, 40, 197)}${text(50, 146, 'creates')}
    ${back(140, 198, 140, 84)}${badge(164, 124, 2)}${text(182, 129, 'calls back:', 'back')}${text(154, 152, 'the tool has changed', 'back')}
    ${arrow(404, 82, 404, 197)}${text(414, 146, 'creates')}
    ${back(504, 198, 504, 84)}${badge(528, 124, 6)}${text(546, 129, 'calls back:', 'back')}${text(518, 152, 'the shapes have changed', 'back')}
    ${box(470, 356, 224, 60, 'src/shape.ts', 'Shape (abstract)', [], 3)}
    ${arrow(582, 280, 582, 353)}${text(592, 322, 'has many')}
    ${box(370, 512, 200, 60, 'src/circle.ts', 'Circle', [], 3)}${box(594, 512, 200, 60, 'src/rect.ts', 'Rect', [], 3)}
    ${arrow(394, 280, 394, 509)}${text(404, 322, 'creates')}${arrow(770, 280, 770, 509)}${text(760, 322, 'creates', 'end')}
    ${extend(510, 511, 540, 419)}${extend(654, 511, 624, 419)}<text x="582" y="470" text-anchor="middle">extends</text>
    ${box(6, 356, 300, 98, 'src/point.ts', 'Point', ['a type for a position on the canvas,', 'used by the four files on the right'], 3)}
    <style>.end{text-anchor:end}</style></svg>`);
}

// The members of the three big classes and the round that adds each of them.
{
  const box = (name, fields, methods, note = '') => {
    const lines = (list) => list.map(([member, ...rounds]) => `<div class="m"><span>${rounds.map((r) => `<b>${r}</b>`).join('')}</span><code>${member.replaceAll('<', '&lt;').replaceAll('|n', '<br>&nbsp;&nbsp;')}</code></div>`).join('');
    return `<div class="box"><div class="name">${name}</div>${fields.length ? `<div class="part">${lines(fields)}</div>` : ''}<div class="part">${lines(methods)}${note}</div></div>`;
  };
  await drawing('members', 900, 664, `<style>*{box-sizing:border-box}body{margin:0;padding:4px;display:grid;grid-template-columns:432px 1fr;gap:14px;align-items:start;font:15px system-ui;color:#222}
    .box{border:2px solid #222;margin-bottom:14px}.part{padding:7px 10px;border-top:2px solid #222}.name{padding:6px;text-align:center;font:700 16px monospace}
    .m{display:flex;gap:9px;padding:3px 0}.m code{font:14px/1.45 monospace}.m span{flex:none;width:21px}.m b{display:block;width:21px;height:21px;border-radius:50%;background:${ORANGE};color:#fff;text-align:center;font:700 13px/21px system-ui}
    p{margin:6px 0 2px;color:#444}</style>
    <div>${box('ToolSelection', [['-buttons: Map<ToolType, HTMLButtonElement>', 1], ['-currentToolValue: ToolType', 2], ['-toolChangeCallback:|nToolChangeCallback | undefined', 2]],
    [['+constructor(container: HTMLElement)', 1], ['-selectTool(tool: ToolType): void', 1], ['+onToolChange(|ncallback: ToolChangeCallback): void', 2]])}
    ${box('Shape (abstract)', [['#element: SVGElement', 3]],
    [['+constructor(canvas: SVGSVGElement,|ntagName: string)', 3], ['+resize(start: Point, end: Point): void|n(abstract)', 3], ['+isTooSmall: boolean (abstract getter)', 5], ['+preview: boolean (setter)', 5], ['+remove(): void', 5],
      ['+containsPoint(point: Point): boolean|n(abstract)', 7], ['+select(): void', 7], ['+deselect(): void', 7]])}</div>
    <div>${box('ShapeManager', [['-canvas: SVGSVGElement', 4], ['-currentTool: ToolType', 4], ['-drawing: DrawingState | undefined', 4], ['-shapes: Set<Shape>', 6], ['-selected: Shape | undefined', 6], ['-shapesChangedCallback:|nShapesChangedCallback | undefined', 6]],
    [['+constructor(canvas: SVGSVGElement)', 4], ['+setTool(tool: ToolType): void', 4], ['-positionOf(event: PointerEvent): Point', 4], ['-press(event: PointerEvent): void', 4], ['-move(event: PointerEvent): void', 4], ['-release(): void', 4],
      ['-reportChange(): void', 6], ['+onShapesChanged(|ncallback: ShapesChangedCallback): void', 6], ['-selectAt(point: Point): void', 7], ['+deleteSelected(): void', 8]])}
    ${box('Circle and Rect (extend Shape)', [], [['+constructor(canvas: SVGSVGElement)', 3]], '<p>and their own version of each abstract member of Shape</p>')}</div>`);
}

// Round 3: the two shapes that the temporary lines in index.ts create.
{
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#222"/>`;
  const text = (x, y, t, anchor = 'start', fill = '#222') => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${fill}">${t}</text>`;
  const measure = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ORANGE}" stroke-width="2.5" marker-start="url(#tip)" marker-end="url(#tip)"/>`;
  await drawing('shapes', 640, 420, `<style>body{margin:0}svg{display:block}text{font:600 15px system-ui}</style><svg width="640" height="420" viewBox="-20 -10 640 420">
    <defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="${ORANGE}"/></marker></defs>
    <rect width="600" height="400" fill="#fafafa" stroke="#ccc"/>
    <circle cx="150" cy="200" r="100" fill="#6aa9ff" stroke="${BLUE}" stroke-width="2"/>
    ${measure(150, 200, 210, 280)}${dot(150, 200)}${dot(210, 280)}${text(150, 184, 'start (150, 200)', 'middle')}${text(222, 298, 'end (210, 280)')}${text(172, 250, 'radius', 'end')}
    <rect x="350" y="150" width="150" height="150" fill="#ffb0a8" stroke="#d64541" stroke-width="2"/>
    ${dot(500, 300)}${dot(350, 150)}${text(500, 326, 'start (500, 300)', 'middle')}${text(350, 134, 'end (350, 150)', 'middle')}
    ${measure(352, 226, 498, 226)}${text(425, 216, 'width', 'middle')}${measure(470, 152, 470, 298)}${text(462, 270, 'height', 'end')}
    ${text(150, 40, 'Circle', 'middle')}${text(425, 40, 'Rect', 'middle')}</svg>`);
}

// The pairs. The demo is always the finished app, so the status line loses what
// a round does not have yet.
const css = layout(224, 128, 'body{padding:0 !important;width:368px}h1{display:none}#statusLine{margin:.6rem 0 0;font-weight:600}#canvas>*{stroke-width:4px !important}#canvas>.selected{stroke-width:9px !important}');
const step = (setup, target, height = 200) => state(async (p) => {
  await p.addStyleTag({ content: css }); // first, so that the whole drawing is in the window for the mouse
  await setup(p);
}, target, { width: 396, height, css });
const shapes = (p, n) => status(p, n === undefined ? '' : `${n} shapes on the canvas`);

await pair('round1', await step(async (p) => {
  await p.evaluate(() => document.querySelector('#toolButtons').replaceChildren());
  await shapes(p);
}), await step((p) => shapes(p)), 'Class<br>ToolSelection');

const done = async (p) => {
  await circle(p, [150, 150], [230, 210]);
  await shapes(p);
};
await pair('round4', await step(async (p) => {
  await tool(p, 'Circle');
  await shapes(p);
}, { sel: '#canvas', dx: 150 * 224 / 600, dy: -50 * 224 / 600 }), await step(done, { sel: '#canvas', dx: 230 * 224 / 600, dy: 10 * 224 / 600 }), 'Press and<br>drag');

await pair('round5', await step(async (p) => {
  await done(p);
  await preview(p);
}, { sel: '#canvas', dx: 230 * 224 / 600, dy: 10 * 224 / 600 }), await step(done), 'Release');

const two = async (p) => {
  await circle(p, [170, 170], [250, 230]);
  await rect(p, [220, 180], [480, 330]);
  await tool(p, 'Pointer');
  await shapes(p, 2);
};
const selected = async (p) => {
  await two(p);
  await pick(p, 240, 200);
  await shapes(p, 2);
};
await pair('round7', await step(two, { sel: '#canvas', dx: 240 * 224 / 600, dy: 0 }, 236), await step(selected, undefined, 236), 'Click where<br>they overlap');
await pair('round8', await step(selected, { sel: '#deleteButton', dx: 117, dy: 0 }, 236), await step(async (p) => {
  await circle(p, [170, 170], [250, 230]);
  await tool(p, 'Pointer');
  await shapes(p, 1);
}, undefined, 236), 'Click Delete<br>selected');

await close();
