// Pictures for the bar chart exercise (0030-svg/0030-charts.qmd): the annotated
// map, the layout with its named constants and one slot, and one before/after
// pair for rounds 1 to 4. Round 5 is one sentence, which the map shows.
// Run from anywhere: node scripts/exercise-pictures/bar-chart.mjs
import { BLUE, ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'bar-chart', part: '0030-svg' });

const map = await open(1010, 545, undefined, 'body{width:644px;padding:0 !important}h1{margin:0 0 1rem}#legend{margin-top:1.2rem;width:fit-content}');
const chartTop = await map.evaluate(() => document.querySelector('#chart').getBoundingClientRect().y);
await annotate(map, [
  { sel: '#chart', badge: 'A', label: '#chart', side: 'left', y: chartTop + 375 },
  { sel: '#legend', badge: 'B', label: '#legend', side: 'left' },
  { sel: '.axis line', badge: '1', label: 'Axes', side: 'left', noBox: true, pad: 0, y: chartTop + 68 },
  { sel: '.threshold', badge: '3', label: 'Threshold line', side: 'right', noBox: true },
  { sel: '.bar:nth-last-of-type(1)', badge: '2', label: 'Bars', side: 'right', pad: 1, y: chartTop + 250 },
  { sel: '#chart > text:nth-last-of-type(1)', badge: '4', label: 'Months, values', side: 'right', noBox: true },
  { sel: '#legend', badge: '5', label: 'Sentence', side: 'right', noBox: true },
], { left: 130, right: 155 });
await save(map, 'map');

// The empty frame with the constants as distances (blue, because the text prints
// them) and one bar in its slot (orange, because the student's code builds it).
const W = 905, H = 420;
const arrow = (x1, y1, x2, y2, c = BLUE) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.6" marker-start="url(#${c === BLUE ? 'b' : 'o'})" marker-end="url(#${c === BLUE ? 'b' : 'o'})"/>`;
const text = (x, y, t, c = BLUE, anchor = 'start') => `<text x="${x}" y="${y}" fill="${c}" text-anchor="${anchor}">${t}</text>`;
const marker = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="${c}"/></marker>`;
await drawing('layout', W, H, `<style>body{margin:0}text{font:600 15px monospace}.s{font:15px system-ui}</style>
<svg width="${W}" height="${H}" viewBox="-118 -10 ${W} ${H}"><defs>${marker('b', BLUE)}${marker('o', ORANGE)}</defs>
<rect width="640" height="400" fill="#fff" stroke="#999"/>
<rect x="60" y="30" width="540" height="300" fill="#eef4fb"/>
<path d="M60 30V330H600" fill="none" stroke="#333" stroke-width="2"/>
<g stroke="${BLUE}" stroke-dasharray="3 4"><path d="M-14 30H60M-14 330H60M600 330H654M60 330V362M600 330V362"/></g>
${text(-20, 35, 'MAX_VALUE', BLUE, 'end')}${text(-20, 335, 'MIN_VALUE', BLUE, 'end')}
${text(660, 326, 'BASELINE')}<text class="s" x="660" y="346" fill="${BLUE}">y = 330</text>
${arrow(300, 0, 300, 30)}${text(310, 20, 'MARGIN_TOP = 30')}
${arrow(0, 354, 60, 354)}${text(4, 379, 'MARGIN_LEFT = 60')}
${arrow(60, 354, 600, 354)}${text(330, 379, 'CHART_WIDTH = 540', BLUE, 'middle')}
${arrow(570, 30, 570, 330)}${text(560, 186, 'CHART_HEIGHT = 300', BLUE, 'end')}
<rect x="150" y="30" width="45" height="300" fill="${ORANGE}" opacity=".12"/>
<path d="M150 30V330M195 30V330" stroke="${ORANGE}" stroke-dasharray="5 4"/>
<rect x="157.5" y="154" width="30" height="176" fill="seagreen"/>
<path d="M172.5 44V330" stroke="${ORANGE}" stroke-width="2"/>
<g fill="none" stroke="${ORANGE}" stroke-width="1.5"><path d="M172.5 62H222M187.5 270H222"/></g>
${arrow(150, 112, 195, 112, ORANGE)}<path d="M195 112H222" stroke="${ORANGE}" stroke-width="1.5"/>
<g fill="${ORANGE}"><text class="s" x="228" y="67">middle of the slot</text>
<text class="s" x="228" y="117">one slot, 540 / 12 = 45 wide</text><text x="228" y="275">BAR_WIDTH = 30</text></g>
</svg>`);

// The chart at half its size, so its letters and lines are thicker here.
const size = { width: 346, height: 226 };
const base = `h1,#legend{display:none}body{margin:12px !important;padding:0 !important}#chart{width:320px;height:200px;border-color:#ccc}
  .label{font-size:21px}.axis{stroke-width:2}.threshold{stroke-width:4}#chart > .label{transform:translateY(5px)}`;
const noAxes = '.axis{display:none}';
const noBars = '.bar{display:none}', noLine = '.threshold{display:none}', noMonths = '#chart > .label{display:none}';
const look = (hidden, target, setup) => state(setup, target, { ...size, css: base + hidden.join('') });
await pair('round1', await look([noAxes, noBars, noLine, noMonths]), await look([noBars, noLine, noMonths]), 'Draw the axes');
await pair('round2', await look([noBars, noLine, noMonths]), await look([noLine, noMonths]), 'Draw the bars');
await pair('round3', await look([noLine, noMonths]), await look([noMonths]), 'Draw the line');

// Round 4 looks closer. The browser draws the small box with the value itself and
// no screenshot catches it, so this picture draws it.
const closer = '.label{font-size:12px}.axis{stroke-width:1}.threshold{stroke-width:2}#chart > .label{transform:none}';
const zoom = async (p) => p.evaluate(() => document.querySelector('#chart').setAttribute('viewBox', '422 219 218 136'));
const november = { sel: '.bar:nth-of-type(11)', dy: 40 };
await pair('round4', await look([closer, noMonths], november, zoom), await look([closer], november, async (p) => {
  await zoom(p);
  await p.evaluate(() => {
    const box = document.createElement('div');
    box.textContent = 'Nov: 55 kWh';
    box.style = 'position:absolute;left:150px;top:148px;padding:3px 8px;font:14px system-ui;background:#fff;border:1px solid #555;border-radius:3px';
    document.body.append(box);
  });
}), 'Label the bars');

await close();
