// Pictures for the aquarium exercise (0040-classes/0050-class-diagrams.qmd): the
// annotated map and one before/after pair for rounds 1 to 6. The animation stands
// still in all of them: `scene` puts every fish where the picture needs it and
// draws its way.
// Run from anywhere: node scripts/exercise-pictures/aquarium.mjs
import { pictures } from './tools.mjs';

const { open, annotate, state, pair, save, close } = await pictures({ demo: 'aquarium', part: '0040-classes' });

const CLOWN = 1, TANG = 2, YELLOW = 3, BANDED = 5, GREEN = 6;

// Every fish: { picture, x, y, left, scale }, `left` when it swims to the left.
// Every way is an SVG path; `ahead` draws an arrow head at its end.
const scene = (fishes, ways = [], scale = 1) => async (p) => {
  await p.evaluate(() => { window.requestAnimationFrame = () => 0; });
  await p.waitForTimeout(100);
  for (const [i, fish] of fishes.entries()) {
    await p.evaluate((picture) => { Math.random = () => (picture - 0.5) / 6; }, fish.picture);
    await p.click('#addHorizontal');
    await p.waitForFunction((n) => document.querySelectorAll('.fish')[n]?.style.width, i);
    await p.evaluate(({ i, fish, scale }) => {
      const { style } = document.querySelectorAll('.fish')[i];
      style.width = `${parseFloat(style.width) * scale}px`;
      style.height = `${parseFloat(style.height) * scale}px`;
      style.left = `${fish.x}px`;
      style.top = `${fish.y}px`;
      style.transform = fish.left ? 'scaleX(-1)' : '';
      style.zIndex = 2;
    }, { i, fish, scale });
  }
  await p.evaluate((ways) => {
    const lines = ways.map(({ d, ahead }) => ['#00182b', '#fff'].map((color, i) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${i ? 2.5 : 5.5}" ${i ? 'stroke-dasharray="7 6"' : 'opacity=".45"'} ${i && ahead ? 'marker-end="url(#head)"' : ''}/>`).join('')).join('');
    document.querySelector('#aquarium').insertAdjacentHTML('beforeend', `<svg style="position:absolute;inset:0;width:100%;height:100%;z-index:1">
      <defs><marker id="head" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#fff"/></marker></defs>${lines}</svg>`);
  }, ways);
};

// A sine wave as a path, from x1 to x2 around the height y.
const wave = (x1, x2, y, height, length) => {
  const points = [];
  const step = x1 < x2 ? 4 : -4;
  for (let x = x1; step * (x2 - x) >= 0; x += step) points.push(`${x} ${(y - height * Math.sin(((x - x1) / length) * 2 * Math.PI)).toFixed(1)}`);
  return `M${points.join('L')}`;
};

// White paper around the aquarium, and a calm photo behind the fish and the lines
// (it also makes the PNG files much smaller).
const LOOK = `body{background:#fff !important;color:#111 !important}
  #aquarium::before{content:'';position:absolute;inset:-4px;background:inherit;filter:blur(1.6px) brightness(.72)}`;

const map = await open(1100, 580, async (p) => {
  await scene([
    { picture: CLOWN, x: 40, y: 34 },
    { picture: TANG, x: 508, y: 130, left: true },
    { picture: YELLOW, x: 60, y: 240 },
    { picture: GREEN, x: 380, y: 274 },
  ], [
    { d: 'M158 64H290', ahead: true },
    { d: 'M430 112H590Q612 112 612 134', ahead: false },
    { d: 'M500 164H430', ahead: true },
    { d: 'M20 180L108 268M150 310L214 374L274 314', ahead: true },
    { d: wave(312, 376, 306, 26, 150), ahead: false },
    { d: wave(492, 600, 306, 26, 150), ahead: true },
  ])(p);
  await p.evaluate(() => {
    const target = (id, css) => {
      const e = document.createElement('div');
      e.id = id;
      e.style = `position:absolute;${css}`;
      document.querySelector('#aquarium').append(e);
    };
    target('way', 'left:160px;top:50px;width:144px;height:28px');
    // The place for the button of round 7. index.html does not have it.
    document.querySelector('#controls').insertAdjacentHTML('beforeend', '<span id="own">Add your fish</span>');
  });
}, `${LOOK}body{gap:0 !important}h1{margin:0 0 3.4rem !important}#controls{gap:22px !important;margin-bottom:22px;flex-wrap:nowrap !important}
  #aquarium{width:620px !important;height:390px !important;flex:none}#own{padding:6px 12px;font-size:15px;color:#c2410c}`);
await annotate(map, [
  { sel: '#addHorizontal', badge: 'A', label: '#addHorizontal', side: 'top', dx: 14, noBox: true, pad: 0 },
  { sel: '#addCrissCross', badge: 'B', label: '#addCrissCross', side: 'top', dx: 14, noBox: true, pad: 0 },
  { sel: '#addSinus', badge: 'C', label: '#addSinus', side: 'top', dx: 14, noBox: true, pad: 0 },
  { sel: '#aquarium', badge: 'D', label: '#aquarium', side: 'left', y: 372, noBox: true, pad: 5 },
  { sel: '.fish:nth-of-type(1)', badge: '1', label: 'Show a fish', side: 'left' },
  { sel: '#way', badge: '2', label: 'Let it swim', side: 'right', pad: 0 },
  { sel: '.fish:nth-of-type(2)', badge: '3', label: 'Turn at the wall', side: 'right' },
  { sel: '#addHorizontal', badge: '4', label: 'Add fish with a button', side: 'left' },
  { sel: '.fish:nth-of-type(3)', badge: '5', label: 'Turn at all four walls', side: 'left' },
  { sel: '.fish:nth-of-type(4)', badge: '6', label: 'Swim in waves', side: 'right' },
  { sel: '#own', badge: '7', label: 'Your own kind', side: 'right' },
], { left: 205, right: 195 });
await save(map, 'map');

// One half of a pair: a small aquarium with small fish.
const small = (fishes, ways, { buttons = false, target } = {}) => state(scene(fishes, ways, 0.72), target, {
  width: 384, height: buttons ? 278 : 234,
  css: `${LOOK}h1{display:none}body{margin:0 !important;padding:12px 0 0 !important;gap:12px !important}
    #controls{gap:6px !important;flex-wrap:nowrap !important}${buttons ? '' : '#controls{display:none}'}button{font-size:12.5px !important;padding:7px 5px !important;background:#0b6fa4 !important}
    #aquarium{width:360px !important;height:210px !important;flex:none;box-shadow:none !important}`,
});

const home = { picture: CLOWN, x: 14, y: 84 };
const leaving = [[{ picture: CLOWN, x: 316, y: 84 }], [{ d: 'M54 106H316' }]];
await pair('round1', await small([], []), await small([home], []), 'Create<br>one fish');
await pair('round2', await small([home], []), await small(...leaving), 'Wait a few<br>seconds');
await pair('round3', await small(...leaving), await small([{ picture: CLOWN, x: 150, y: 84, left: true }], [{ d: 'M54 92H338Q352 92 352 106Q352 118 338 118H226' }, { d: 'M148 106H100', ahead: true }]), 'Turn at<br>the wall');

const two = [{ picture: CLOWN, x: 30, y: 24 }, { picture: BANDED, x: 240, y: 118, left: true }];
await pair('round4', await small(two.slice(0, 1), [], { buttons: true, target: { sel: '#addHorizontal', dx: 98, dy: 9 } }), await small(two, [], { buttons: true }), 'Click Add<br>horizontal fish');
await pair('round5', await small(two.slice(0, 1), [], { buttons: true, target: { sel: '#addCrissCross', dx: 104, dy: 9 } }),
  await small([...two.slice(0, 1), { picture: YELLOW, x: 236, y: 60 }], [{ d: 'M90 90L172 172L246 98' }, { d: 'M302 56L336 22', ahead: true }], { buttons: true }), 'Click Add<br>criss-cross fish');
await pair('round6', await small(two.slice(0, 1), [], { buttons: true, target: { sel: '#addSinus', dx: 74, dy: 9 } }),
  await small([...two.slice(0, 1), { picture: GREEN, x: 196, y: 116 }], [{ d: wave(20, 194, 140, 26, 110) }, { d: wave(276, 338, 140, 26, 110), ahead: true }], { buttons: true }), 'Click Add<br>sinus fish');

await close();
