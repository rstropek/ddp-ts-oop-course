// Pictures for the bouncing balls exercise (0040-classes/0030-inheritance.qmd):
// the annotated map, the family of classes (classes), the three moments that
// `update` checks (moments), one before/after pair for rounds 1, 3, 4, 6, and 7,
// and the fragile ball after every landing (round5). No ball of the demo moves in
// them: `put` draws the balls where the picture needs them.
// Run from anywhere: node scripts/exercise-pictures/bouncing-balls.mjs
import { ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'bouncing-balls', part: '0040-classes' });

const STEEL = '#8d99ae', SUPER = '#2ecc71', FRAGILE = '#c4a77d', PAINT = '#9b5de5';
const gummy = (landings) => `hsl(${landings * 50} 80% 60%)`;

// Each ball: { x, y, r, fill, opacity, from, way }. `from` draws a dashed line from
// this y to the ball, `way` an arrow of this length ahead of it (below 0: up).
const put = (balls) => (p) => p.evaluate((balls) => {
  const stage = document.querySelector('#stage');
  const add = (name, attributes) => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', name);
    for (const k in attributes) if (attributes[k] !== undefined) e.setAttribute(k, attributes[k]);
    stage.append(e);
  };
  for (const { x, y, r, fill, opacity, from, way, id } of balls) {
    if (from !== undefined) add('path', { d: `M${x} ${from}V${y}`, stroke: '#555', 'stroke-width': 3, 'stroke-dasharray': '8 7' });
    add('circle', { id, cx: x, cy: y, r, fill, 'fill-opacity': opacity });
    if (way) {
      const s = Math.sign(way), a = y + s * (r + 8), b = a + way;
      add('path', { d: `M${x} ${a}V${b}M${x - 9} ${b - s * 11}L${x} ${b}L${x + 9} ${b - s * 11}`, fill: 'none', stroke: '#111', 'stroke-width': 4 });
    }
  }
}, balls);

const drops = (x) => [-38, 20, 40, -14].map((dx) => ({ x: x + dx, y: 392, r: 8, fill: PAINT }));

const map = await open(1100, 580, put([
  { id: 'b1', x: 70, y: 130, r: 16, fill: STEEL, from: 16, way: 40 },
  { id: 'b2', x: 160, y: 384, r: 16, fill: STEEL, way: -60 },
  { id: 'b3', x: 440, y: 215, r: 22, fill: gummy(1), way: -40 },
  { id: 'b4', x: 350, y: 60, r: 36, fill: SUPER },
  { id: 'b5', x: 520, y: 330, r: 26, fill: FRAGILE, opacity: 0.4 },
  { id: 'b7', x: 270, y: 290, r: 18, fill: PAINT, way: -40 }, ...drops(270),
]), 'h1{margin:0 0 1rem}');
await annotate(map, [
  { sel: '#stage', badge: 'A', label: '#stage', side: 'left', y: 130, noBox: true, pad: 0 },
  { sel: '#b1', badge: '1', label: 'Fall', side: 'left' },
  { sel: '#b7', badge: '7', label: 'Bonus: leave paint', side: 'left' },
  { sel: '#b2', badge: '2', label: 'Bounce', side: 'left' },
  { sel: '#controls', badge: 'B', label: '#controls', side: 'left', pad: 6 },
  { sel: '#b4', badge: '4', label: 'Grow and pop', side: 'right' },
  { sel: '#b3', badge: '3', label: 'Change the color', side: 'right' },
  { sel: '#b5', badge: '5', label: 'Fade', side: 'right' },
  { sel: '#clear', badge: '6', label: 'Clear the box', side: 'right', pad: 0 },
], { left: 190, right: 190 });
await save(map, 'map');

// The family: the base class, and what every kind fills in.
{
  const lines = (list) => list.map(([member, round]) => `<div class="m"><b>${round}</b><code>${member}</code></div>`).join('');
  const kind = (name, round, field, radius, color, bounciness, landing, landingRound = round) => `<div class="box kind"><div class="name">${name}</div>
    <div class="part">${field ? lines([[`private<br>${field}: number`, round]]) : '<span class="none">no field of its own</span>'}</div>
    <div class="part">${lines([[`radius ${radius}<br>color <i style="background:${color}"></i>`, round], [`bounciness<br>${bounciness}`, Math.max(round, 2)], [`onReachedBottom<br><em>${landing}</em>`, landingRound]])}</div></div>`;
  await drawing('classes', 800, 708, `<style>*{box-sizing:border-box}body{margin:0;padding:4px;font:15px system-ui;color:#222}
    .box{border:2px solid #222;background:#fff}.base{width:640px;margin:auto}.part{padding:7px 12px;border-top:2px solid #222}.name{padding:7px;text-align:center;font:600 17px monospace}
    .m{display:flex;gap:10px;padding:3px 0}.m code{font:15px/1.45 monospace}.m b{flex:none;width:22px;height:22px;border-radius:50%;background:${ORANGE};color:#fff;text-align:center;font:700 14px/22px system-ui}
    .kinds{display:flex;justify-content:space-between}.kind{width:190px}.kind .part{padding:7px 9px}.kind .part:nth-child(2){height:66px}.none{color:#666}em{font:15px system-ui}i{display:inline-block;width:16px;height:16px;border-radius:50%;vertical-align:-3px}svg{display:block}</style>
    <div class="box base"><div class="name">abstract class Ball</div>
    <div class="part">${lines([['protected y: number', 1], ['protected velocityY: number', 1], ['protected radius: number', 1], ['protected circle: SVGCircleElement', 1], ['private resting: boolean', 2]])}</div>
    <div class="part">${lines([['constructor(stage: SVGSVGElement, x: number,<br>&nbsp;&nbsp;radius: number, color: string)', 1], ['update(deltaSeconds: number): boolean', 1], ['abstract get bounciness(): number', 2], ['protected abstract onReachedBottom(): boolean', 3], ['remove(): void', 4]])}</div></div>
    <svg width="792" height="62"><path d="M95 62V38H697V62M296 62V38M496 62V38M396 38V18" fill="none" stroke="#222" stroke-width="2"/><path d="M396 1L386 18H406Z" fill="#fff" stroke="#222" stroke-width="2"/><text x="416" y="25" style="font:15px monospace">extends</text></svg>
    <div class="kinds">${kind('SteelBall', 1, '', 16, STEEL, 0.85, 'does nothing', 3)}${kind('GummyBall', 3, 'bounces', 22, gummy(0), 0.6, 'changes color')}${kind('SuperBall', 4, '', 14, SUPER, 0.9, 'grows')}${kind('FragileBall', 5, 'hits', 26, FRAGILE, 0.4, 'fades')}</div>`);
}

// Round 2: the three moments in the order of `update`. Gray is the speed before,
// orange the speed after the check.
{
  const W = 250, TOP = 52, BOTTOM = 232, R = 26;
  const text = (x, y, t, { color = '#222', anchor = 'middle', font = '15px system-ui' } = {}) => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" style="font:${font}">${t}</text>`;
  const arrow = (x, from, to, color) => { const s = Math.sign(to - from); return `<path d="M${x} ${from}V${to}M${x - 8} ${to - s * 10}L${x} ${to}L${x + 8} ${to - s * 10}" fill="none" stroke="${color}" stroke-width="4"/>`; };
  const code = { font: '15px monospace' };
  const panel = (i, title, y, body, ...lines) => `<g transform="translate(${i * (W + 15)} 0)">${text(W / 2, 24, title, { font: '700 17px system-ui' })}
    <rect x="2" y="${TOP}" width="${W - 4}" height="${BOTTOM - TOP}" fill="#f2f5f9" stroke="#4a4a6a" stroke-width="3" rx="5"/>
    <circle cx="${W / 2}" cy="${y}" r="${R}" fill="${STEEL}"/>${body}${lines.map((t, k) => text(W / 2, BOTTOM + 28 + k * 23, t, code)).join('')}</g>`;
  const dot = (y) => `<circle cx="${W / 2}" cy="${y}" r="3.5" fill="#111"/>`;
  const radius = (y, wall) => `${dot(y)}<path d="M${W / 2} ${y}V${wall}" stroke="#111" stroke-width="2" stroke-dasharray="4 3"/>`;
  const floor = BOTTOM - R - 1, ceiling = TOP + R + 1;
  await drawing('moments', 3 * W + 30, 296, `<style>body{margin:0}svg{display:block}</style><svg width="${3 * W + 30}" height="296">
    ${panel(0, 'Floor', floor, `${radius(floor, BOTTOM)}${arrow(70, 110, 220, '#777')}${arrow(180, 220, 130, ORANGE)}${text(70, 98, 'before', { color: '#555' })}${text(180, 118, 'after', { color: ORANGE })}`, 'y is', 'STAGE_HEIGHT - radius')}
    ${panel(1, 'Rest', floor, `${radius(floor, BOTTOM)}${text(W / 2, 150, 'after a landing,', { color: '#555' })}${text(W / 2, 170, 'the speed is below 30', { color: '#555' })}`, 'velocityY is 0', 'resting is true')}
    ${panel(2, 'Ceiling', ceiling, `${radius(ceiling, TOP)}${arrow(70, 174, 64, '#777')}${arrow(180, 64, 154, ORANGE)}${text(70, 194, 'before', { color: '#555' })}${text(180, 174, 'after', { color: ORANGE })}`, 'y is', 'radius')}</svg>`);
}

// The pairs. The page is smaller here, and the button of the bonus is hidden.
const css = 'h1{display:none}body{margin:.7rem auto !important;padding:0 !important}#stage{width:300px;height:200px}#controls{justify-content:center;gap:.4rem}button{font-size:14px;padding:.25rem .6rem}';
const look = (balls, target, bonus = false) => state(put(balls), target, { width: 330, height: 306, css: `${css}${bonus ? '' : '#addPaint{display:none}'}` });
const button = (id) => ({ sel: `#${id}`, dy: 3 });

await pair('round1', await look([], button('addSteel')), await look([{ x: 180, y: 250, r: 16, fill: STEEL, from: 16, way: 80 }]), 'Click<br>Steel ball');
await pair('round3', await look([{ x: 180, y: 290, r: 22, fill: gummy(0), from: 22, way: 50 }]), await look([{ x: 180, y: 290, r: 22, fill: gummy(1), way: -50 }]), 'First landing');
await pair('round4', await look([{ x: 420, y: 330, r: 14, fill: SUPER, from: 14, way: 36 }]), await look([{ x: 420, y: 150, r: 36, fill: SUPER, way: -50 }]), '11 landings');
const many = [{ x: 90, y: 378, r: 22, fill: gummy(6) }, { x: 190, y: 120, r: 16, fill: STEEL }, { x: 300, y: 230, r: 30, fill: SUPER }, { x: 420, y: 374, r: 26, fill: FRAGILE, opacity: 0.7 }, { x: 510, y: 180, r: 16, fill: STEEL }];
await pair('round6', await look(many, button('clear')), await look([]), 'Click Clear');
await pair('round7', await look([{ x: 300, y: 320, r: 18, fill: PAINT, from: 18, way: 40 }], null, true), await look([{ x: 300, y: 270, r: 18, fill: PAINT, way: -50 }, ...drops(300)], null, true), '4 landings');

// Round 5: the fragile ball right after every landing.
{
  const box = (title, opacity) => `<div><svg width="150" height="130" viewBox="0 0 150 130"><rect x="2" y="2" width="146" height="126" rx="5" fill="#f2f5f9" stroke="#4a4a6a" stroke-width="3"/>${opacity ? `<circle cx="75" cy="${opacity === 1 ? 45 : 100}" r="26" fill="${FRAGILE}" fill-opacity="${opacity}"/>` : ''}</svg>${title}</div>`;
  const arrow = `<svg width="30" height="24" viewBox="0 0 30 24"><path d="M2 12H26M17 4L26 12L17 20" fill="none" stroke="${ORANGE}" stroke-width="3"/></svg>`;
  await drawing('round5', 740, 166, `<style>body{margin:0;display:flex;justify-content:space-between;font:600 15px system-ui;text-align:center}div svg{display:block;margin-bottom:8px}body>svg{margin-top:53px}</style>
    ${[box('New', 1), box('First landing', 0.7), box('Second landing', 0.4), box('Third landing', 0)].join(arrow)}`);
}

await close();
