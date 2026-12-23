// Pictures for the stopwatch exercise (0040-classes/0020-encapsulation.qmd): the
// annotated map, the class as a box (class), one before/after pair for rounds 1,
// 2, 4, and 6, and the times of two runs on the browser's clock (runs).
// Run from anywhere: node scripts/exercise-pictures/stopwatch.mjs
import { BLUE, ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'stopwatch', part: '0040-classes' });

// Stops the animation loop and shows a time of our choice. `gray` lists the
// buttons that are disabled; rounds 1 to 5 have none.
const at = (time, gray = []) => async (p) => {
  await p.evaluate(() => { window.requestAnimationFrame = () => 0; });
  await p.waitForTimeout(100);
  await p.evaluate(({ time, gray }) => {
    document.querySelector('#display').textContent = time;
    for (const button of document.querySelectorAll('button')) button.disabled = gray.includes(button.id);
  }, { time, gray });
};

// The map: the watch is running. The buttons stand further apart than in the app.
const map = await open(960, 306, at('01:07.3', ['startButton']), `body{width:470px !important}h1{margin:0}
  #display{margin:1.6rem auto 4.6rem;width:max-content}h1{text-align:center}p:has(button){display:flex;justify-content:space-between;margin:0}button{font-size:16px}`);
await annotate(map, [
  { sel: '#display', badge: 'A', label: '#display', side: 'left' },
  { sel: '#display', badge: '1', label: 'Show a time', side: 'right', y: 104, noBox: true },
  { sel: '#display', badge: '5', label: 'Try to cheat', side: 'right', y: 136, noBox: true },
  { sel: '#startButton', badge: 'B', label: '#startButton', side: 'top' },
  { sel: '#stopButton', badge: 'C', label: '#stopButton', side: 'top' },
  { sel: '#resetButton', badge: 'D', label: '#resetButton', side: 'top' },
  { sel: '#startButton', badge: '6', label: 'Bonus: gray buttons', side: 'left', noBox: true },
], { left: 192, right: 190 });
// The round numbers of the buttons, each below its button.
await map.evaluate(({ marks, ORANGE }) => {
  const parts = marks.map(([sel, badge, label]) => {
    const r = document.querySelector(sel).getBoundingClientRect(), x = r.x + 26, y = r.bottom + 36;
    return `<line x1="${x}" y1="${r.bottom + 3}" x2="${x}" y2="${y}" stroke="${ORANGE}" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="13" fill="${ORANGE}"/>
      <text x="${x}" y="${y + 5}" text-anchor="middle" fill="#fff" style="font:700 15px system-ui">${badge}</text><text x="${x + 20}" y="${y + 5}" fill="${ORANGE}" style="font:600 15px system-ui">${label}</text>`;
  });
  document.body.insertAdjacentHTML('beforeend', `<svg style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">${parts.join('')}</svg>`);
}, { marks: [['#startButton', '2', 'Start'], ['#stopButton', '3', 'Stop, continue'], ['#resetButton', '4', 'Reset']], ORANGE });
await save(map, 'map');

// The class as a box, in the look of class-box.svg.
{
  const fields = [['private accumulated: number', 1], ['private running: boolean', 2], ['private startTime: number', 2]];
  const methods = [['get elapsed(): number', 1], ['start(): void', 2], ['stop(): void', 3], ['reset(): void', 4], ['get isRunning(): boolean', 6]];
  const lines = (list) => list.map(([member, round]) => `<div class="m"><b>${round}</b><code>${member}</code></div>`).join('');
  await drawing('class', 520, 308, `<style>*{box-sizing:border-box}body{margin:0;padding:6px 6px 6px 104px;font:15px system-ui;color:#222}
    .box{border:2px solid #222}.part{position:relative;padding:8px 14px;border-top:2px solid #222}.name{padding:8px;text-align:center;font:600 17px monospace;position:relative}
    .m{display:flex;gap:12px;padding:3px 0}.m code{font:15px/1.45 monospace}.m b{flex:none;width:22px;height:22px;border-radius:50%;background:${ORANGE};color:#fff;text-align:center;font:700 14px/22px system-ui}
    i{position:absolute;left:-98px;width:84px;text-align:right;font:15px system-ui;color:#555}</style>
    <div class="box"><div class="name"><i>class name</i>Stopwatch</div>
    <div class="part"><i>fields</i>${lines(fields)}</div><div class="part"><i>getters<br>and methods</i>${lines(methods)}</div></div>`);
}

const size = { width: 300, height: 196, css: 'h1{margin:0}#display{margin:.8rem 0}' };
const start = { sel: '#startButton', dy: 4 };
await pair('round1', await state(at('00:00.0'), null, size), await state(at('01:07.3'), null, size), 'accumulated<br>is 67300');
await pair('round2', await state(at('00:00.0'), start, size), await state(at('00:02.4'), null, size), 'Click Start,<br>then wait');
await pair('round4', await state(at('00:05.0'), { sel: '#resetButton', dy: 4 }, size), await state(at('00:00.0'), null, size), 'Click Reset');
await pair('round6', await state(at('00:00.0', ['stopButton']), start, size), await state(at('00:02.4', ['startButton']), null, size), 'Click Start,<br>then wait');

// Round 3: two runs with a break between them. Milliseconds on the clock.
{
  const text = (x, y, t, { color = '#222', anchor = 'middle', font = '15px system-ui' } = {}) => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" style="font:${font}">${t}</text>`;
  const x = (reading) => 60 + (reading - 2000) * 0.056;
  const code = '600 15px monospace', bold = '600 15px system-ui';
  const events = [[2000, 'Start'], [5000, 'Stop'], [9000, 'Start'], [11000, 'now']];
  await drawing('runs', 640, 268, `<style>body{margin:0}svg{display:block}</style><svg width="640" height="268">
    <rect x="${x(2000)}" y="62" width="${x(5000) - x(2000)}" height="44" fill="${ORANGE}"/><rect x="${x(9000)}" y="62" width="${x(11000) - x(9000)}" height="44" fill="${ORANGE}"/>
    <rect x="${x(5000)}" y="62" width="${x(9000) - x(5000)}" height="44" fill="#e4e4e4"/>
    ${text(x(3500), 89, '3000 ms', { color: '#fff', font: bold })}${text(x(7000), 89, 'the watch stands still')}${text(x(10000), 89, '2000 ms', { color: '#fff', font: bold })}
    ${events.map(([r, name]) => `<line x1="${x(r)}" y1="48" x2="${x(r)}" y2="122" stroke="#222" stroke-width="2"/>${text(x(r), 38, name, { font: bold })}${text(x(r), 142, r)}`).join('')}
    ${text(x(7000), 142, 'clock readings', { color: '#555' })}
    ${text(x(3500), 178, 'accumulated = 3000', { color: BLUE, font: code })}${text(x(9000), 178, 'startTime = 9000', { color: BLUE, font: code })}
    <rect x="60" y="204" width="${x(11000) - 60}" height="46" rx="6" fill="none" stroke="${BLUE}" stroke-width="2"/>
    ${text((60 + x(11000)) / 2, 233, 'elapsed = 3000 + (11000 - 9000) = 5000', { color: BLUE, font: '600 16px monospace' })}</svg>`);
}

await close();
