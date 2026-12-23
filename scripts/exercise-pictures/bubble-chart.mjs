// Pictures for the bubble chart exercise (0030-svg/0030-charts.qmd): the annotated
// map, one before/after pair per round, and the values next to the SVG pixels.
// Run from anywhere: node scripts/exercise-pictures/bubble-chart.mjs
import { BLUE, ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'bubble-chart', part: '0030-svg' });

const COLORS = { blue: '#3178c6', orange: '#e07a1f', green: '#2e8b57' };
const fill = async (p, x, y, size, color) => {
  await p.fill('#bubbleX', String(x));
  await p.fill('#bubbleY', String(y));
  await p.fill('#bubbleSize', String(size));
  await p.fill('#bubbleColor', COLORS[color]);
};
const add = async (p, ...bubbles) => {
  for (const b of bubbles) {
    await fill(p, ...b);
    await p.click('#addBubble');
  }
};

// ---- The map ---------------------------------------------------------------
// The form stands in two rows of three, so that every part has room for a badge.
const map = await open(980, 804, async (p) => {
  await add(p, [30, 65, 45, 'green'], [48, 50, 30, 'orange'], [90, 80, 40, 'blue']);
  await fill(p, 150, 50, 20, 'blue');
  await p.click('#addBubble');
  await p.addStyleTag({ content: `body{max-width:600px;margin:1.2rem 180px !important}h1{margin:0 0 1.4rem}.error{margin:1.6rem 0 1.4rem}#chart{width:420px;height:420px}
    #bubbleForm{padding-top:2.9rem;display:grid;grid-template-columns:195px 195px 1fr;gap:4rem 0;justify-items:start}#bubbleX,#bubbleY{width:100px;box-sizing:border-box}
    #bubbleForm input,#clearBubbles,#sizeValue{outline:2px solid ${BLUE};outline-offset:2px;border-radius:3px}#sizeValue{margin-left:4px}
    #addBubble{outline:2px dashed ${ORANGE};outline-offset:2px}` });
});
const middle = (sel) => map.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return r.y + r.height / 2; }, sel);
const above = { side: 'top', noBox: true, pad: 4 };
await annotate(map, [
  { sel: '#bubbleForm', badge: 'A', label: '#bubbleForm', side: 'left', pad: 9, y: await middle('#bubbleX') },
  { sel: '#bubbleColor', badge: 'B', label: '#bubbleColor', ...above, dx: 46 },
  { sel: '#bubbleX', badge: 'C', label: '#bubbleX', ...above, dx: 95 },
  { sel: '#bubbleY', badge: 'D', label: '#bubbleY', ...above, dx: 95 },
  { sel: '#sizeValue', badge: 'E', label: '#sizeValue', side: 'left', noBox: true, pad: 4, y: (await middle('#sizeValue')) - 11 },
  { sel: '#bubbleSize', badge: 'F', label: '#bubbleSize', side: 'left', noBox: true, pad: 4, y: (await middle('#bubbleSize')) + 4 },
  { sel: '#clearBubbles', badge: 'G', label: '#clearBubbles', ...above, dx: 14 },
  { sel: '#bubbleError', badge: 'H', label: '#bubbleError', side: 'left', pad: 4 },
  { sel: '.axis rect', badge: 'I', label: '#bubbleLayer', side: 'left', pad: 0, noBox: true },
  { sel: '#bubbleLayer circle:nth-child(2)', badge: '1', label: 'Draw the array', side: 'right', pad: 3 },
  { sel: '#addBubble', badge: '2', label: 'Add a bubble', ...above, dx: 14 },
  { sel: '#bubbleError', badge: '3', label: 'Refuse bad values', side: 'right', noBox: true, pad: 4 },
  { sel: '#clearBubbles', badge: '4', label: 'Clear the chart', side: 'right', noBox: true, pad: 4 },
  { sel: '#sizeValue', badge: '5', label: 'Show the size', ...above, dx: 14 },
  { sel: '#bubbleLayer circle:nth-child(3)', badge: '6', label: 'Bonus: stay inside', side: 'right', pad: 3 },
], { left: 146, right: 168 });
await save(map, 'map');

// ---- One pair per round ----------------------------------------------------
const small = `body{padding:0 .8rem !important;margin:.6rem 0 !important}h1{font-size:1.3rem;margin:.2rem 0 .6rem}#bubbleForm{gap:.6rem}
  #bubbleSize{width:104px}#bubbleForm button{padding:.4rem .6rem}.error{margin:.5rem 0;font-size:.88rem}#chart{width:260px;height:260px;display:block;margin:auto}`;
const onlyChart = { css: 'body{margin:12px !important;padding:0 !important}h1,form,.error{display:none !important}#chart{width:314px;height:314px}', height: 340 };
// The app at round 1 has bubbles that round 6 refuses, so the picture draws them.
const three = (p) => p.evaluate(() => {
  document.querySelector('#bubbleLayer').innerHTML = `<circle cx="50" cy="450" r="20" fill="royalblue"/><circle cx="450" cy="50" r="30" fill="darkorange"/><circle cx="250" cy="250" r="40" fill="seagreen"/>`;
});
await pair('round1', await state(undefined, null, onlyChart), await state(three, null, onlyChart), 'Draw the array');

const whole = { css: small, height: 474 };
const ADD = { sel: '#addBubble', dy: 8 };
const FIRST = [50, 50, 20, 'blue'], SECOND = [20, 80, 20, 'orange'];
const typed = async (p) => { await add(p, FIRST); await fill(p, ...SECOND); };
const two = (p) => add(p, FIRST, SECOND);
await pair('round2', await state(typed, ADD, whole), await state(two, null, whole), 'Click Add bubble');
const wrong = async (p) => { await two(p); await fill(p, 150, 80, 20, 'orange'); };
await pair('round3',
  await state(wrong, ADD, whole),
  await state(async (p) => { await wrong(p); await p.click('#addBubble'); }, null, whole), 'Click Add bubble');
await pair('round4', await state(two, { sel: '#clearBubbles', dy: 8 }, whole), await state(async (p) => { await two(p); await p.click('#clearBubbles'); }, null, whole), 'Click Clear');
const form = { css: `${small}.error,#chart{display:none !important}`, height: 190 };
const atTop = (size) => async (p) => { await fill(p, 20, 80, size, 'orange'); await p.evaluate(() => scrollTo(0, 0)); };
await pair('round5',
  await state(atTop(20), { sel: '#bubbleSize', dx: 38, dy: 2 }, form),
  await state(atTop(42), { sel: '#bubbleSize', dx: 84, dy: 2 }, form), 'Drag the slider');
const edge = async (p) => { await two(p); await fill(p, 100, 50, 50, 'green'); };
await pair('round6', await state(edge, ADD, whole), await state(async (p) => { await edge(p); await p.click('#addBubble'); }, null, whole), 'Click Add bubble');

// ---- Values and pixels -----------------------------------------------------
const GREEN = '#1b6e3c', GRAY = '#444';
await drawing('scales', 800, 470, `<style>body{margin:0}text{font:600 17px system-ui}.n{font:700 17px monospace}</style>
<svg width="800" height="470" viewBox="0 0 800 470">
  <defs><marker id="g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${GREEN}"/></marker>
  <marker id="p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${GRAY}"/></marker></defs>
  <g transform="translate(270 30)">
    <rect width="320" height="320" fill="#fff" stroke="#333" stroke-width="1.5"/>
    <path d="M64 80V320M0 80H64" stroke="${BLUE}" stroke-width="1.5" stroke-dasharray="5 4" fill="none"/>
    <circle cx="64" cy="80" r="16" fill="${COLORS.blue}" opacity=".7"/><circle cx="64" cy="80" r="2.5" fill="#111"/>
    <text x="90" y="77" fill="#222">x 20, y 75</text>
    <g fill="${GREEN}" class="v">
      <text class="n" x="0" y="348" text-anchor="middle">0</text><text class="n" x="64" y="348" text-anchor="middle">20</text><text class="n" x="320" y="348" text-anchor="middle">100</text>
      <text class="n" x="-14" y="326" text-anchor="end">0</text><text class="n" x="-14" y="86" text-anchor="end">75</text><text class="n" x="-14" y="6" text-anchor="end">100</text>
    </g>
    <g fill="${GRAY}">
      <text class="n" x="0" y="396" text-anchor="middle">50</text><text class="n" x="64" y="396" text-anchor="middle">130</text><text class="n" x="320" y="396" text-anchor="middle">450</text>
      <text class="n" x="-104" y="326" text-anchor="end">450</text><text class="n" x="-104" y="86" text-anchor="end">150</text><text class="n" x="-104" y="6" text-anchor="end">50</text>
    </g>
    <path d="M100 342H290" stroke="${GREEN}" stroke-width="2" marker-end="url(#g)"/>
    <path d="M100 390H290" stroke="${GRAY}" stroke-width="2" marker-end="url(#p)"/>
    <path d="M-28 300V104" stroke="${GREEN}" stroke-width="2" marker-end="url(#g)"/>
    <path d="M-119 104V300" stroke="${GRAY}" stroke-width="2" marker-end="url(#p)"/>
    <text x="350" y="348" fill="${GREEN}">x value</text><text x="350" y="396" fill="${GRAY}">x in SVG pixels</text>
    <text x="-46" y="205" fill="${GREEN}" text-anchor="middle" transform="rotate(-90 -46 205)">y value</text>
    <text x="-137" y="205" fill="${GRAY}" text-anchor="middle" transform="rotate(-90 -137 205)">y in SVG pixels</text>
  </g>
</svg>`);

await close();
