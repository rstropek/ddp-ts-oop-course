// Pictures for "the salon under test" (0080-e2e/0020-testing-apps.qmd): the map
// with the result of every round, the failed test next to the picture that
// Playwright saved, and the two jobs on GitHub before and after the broken push.
// Run from anywhere: node scripts/exercise-pictures/salon-tests.mjs
//
// The lines of the terminal are recorded from real runs of `npm run test:e2e`
// (Playwright 1.62.1, in a terminal 100 characters wide). The red run leaves out
// the first three tests, the call log, and the lines of the test file, and it
// covers the folder of the saved picture, because the folder is the answer to
// research question 2. The jobs are a drawing, not a screenshot of GitHub. After a
// new major version of Playwright, record the runs again.
import { fileURLToPath } from 'node:url';
import { pictures } from './tools.mjs';

const { open, annotate, drawing, save, close } = await pictures({
  demo: 'salon-tests',
  part: '0080-e2e',
  page: fileURLToPath(new URL('../../demos/hairdresser/index.html', import.meta.url)),
});

const STYLE = `<style>*{box-sizing:border-box}body{margin:0;font:15px system-ui;color:#222}
  .term{background:#1b1d21;color:#e8e8e8;border-radius:8px;font:15px/24px monospace;white-space:pre;padding:10px 12px}
  .term i{font-style:normal;color:#a3a8b0}.term .g{color:#5fd068}.term .r{color:#ff7b72}
  .ok,.bad{font-weight:700}.ok{color:#1a7f37}.bad{color:#cf222e}h2{font:15px system-ui;color:#555;margin:0 0 10px}</style>`;

// The frames of the first marks stand on the dark terminal, so they get the lighter
// colors that `terminal` in tools.mjs uses too.
const brighten = (page, count) => page.evaluate((n) => {
  for (const frame of [...document.querySelectorAll('body > svg:last-of-type rect[fill="none"]')].slice(0, n)) {
    frame.setAttribute('stroke', frame.getAttribute('stroke') === '#1f5fa8' ? '#6fb1ff' : '#ff9d5c');
  }
}, count);

// The map: every result in the place where the student sees it.
const line = (id, number, place, name, time) =>
  `<div id="${id}">  <i class=g>✓</i>  <i>${number}</i> e2e/salon.e2e.ts:${place} › ${name}<i> (${time})</i></div>`;
const map = await open(1118, 452, (p) => p.setContent(`${STYLE}<style>body{padding:12px 236px 0 12px}
    .term{margin-bottom:26px;padding:12px 0}.term>div{height:32px;line-height:32px}h2{margin:0 0 12px}
    .chip{width:max-content;border:1px solid #bbb;border-radius:6px;padding:8px 14px;margin-bottom:26px;font:15px monospace}
    .jobs{display:flex;gap:60px}.jobs .chip{margin:0}</style>
  <h2>In the terminal: <code>npm run test:e2e</code></h2>
  <div class="term"><div id="yours">${line('t1', 1, '3:1', 'serves the customers in the order they arrived', '450ms')}${line('t2', 2, '23:1', 'adds a human when you press Enter in the form', '145ms')}</div>
${line('t3', 3, '33:1', 'starts with an empty line and a dead Serve next button', '137ms')}
${line('t4', 4, '41:1', 'refuses a human without a name', '184ms')}</div>
  <h2>In your project, after a test fails</h2>
  <div class="chip" id="png">test-failed-1.png</div>
  <h2>On GitHub, after a push</h2>
  <div class="chip" id="green" style="margin-bottom:16px"><span class="ok">✓</span> hairdresser</div>
  <div class="chip" id="red"><span class="bad">✘</span> hairdresser</div>`));
await map.addStyleTag({ content: '#yours{height:64px !important}.term{white-space:normal}.term div div,.term>div:not(#yours){white-space:pre;height:32px}' });
await annotate(map, [
  { sel: '#yours', badge: 'A', label: 'your two tests', side: 'right', pad: -3 },
  { sel: '#t3', badge: '1', label: 'The fresh page', side: 'right', pad: -3 },
  { sel: '#t4', badge: '2', label: 'Refuse an empty name', side: 'right', pad: -3 },
  { sel: '#png', badge: '3', label: 'Save a picture', side: 'right' },
  { sel: '#green', badge: '4', label: 'A job for the salon', side: 'right' },
  { sel: '#red', badge: '5', label: 'A red run', side: 'right' },
], { right: 206 });
await brighten(map, 3);
await save(map, 'map');

// Round 3: the red test and the saved picture. The page is the demo without the
// bonus of 7.4, at the moment when the test gave up.
const shot = await open(660, 470, async (p) => {
  await p.click('#humanForm button');
  await p.evaluate(() => {
    document.querySelector('#message').textContent = 'Please type something.';
    document.querySelector('#served')?.remove();
  });
}, 'h1{margin-top:0}');
const png = (await shot.screenshot()).toString('base64');
const failure = await open(960, 692, (p) => p.setContent(`${STYLE}<style>body{padding:0 180px 0 0}h2{margin:22px 0 8px}
    .cover{display:inline-block;width:112px;height:17px;background:#6b7078;border-radius:3px;vertical-align:-3px}
    .shot{position:relative;width:560px;border:1px solid #bbb;border-radius:8px;overflow:hidden}.shot img{display:block;width:560px}</style>
  <div class="term"><i class=r>  ✘</i>  <i>4</i> <i class=r>e2e/salon.e2e.ts:41:1 › refuses a human without a name</i><i> (5.2s)</i>

    Error: expect(<i class=r>locator</i>).toBeVisible() failed

<span id="locator">    Locator: getByText('Please enter a first name and a last name.')      </span>
    Error: element(s) not found

    <i>attachment #1: screenshot (image/png) ────────────────────────────────────</i>
<span id="path">    <span class="cover"></span>/salon.e2e.ts-refuses-a-human-without-a-name/test-failed-1.png </span></div>
  <h2 id="title">The file <code>test-failed-1.png</code></h2>
  <div class="shot"><img src="data:image/png;base64,${png}"><div id="shown" style="position:absolute"></div></div>`));
const box = await shot.evaluate(() => {
  const r = document.querySelector('#message').getBoundingClientRect();
  return { top: r.top, left: r.left, height: r.height };
});
await failure.evaluate(({ top, left, height }) => {
  const scale = 560 / 660;
  document.querySelector('#shown').style = `position:absolute;top:${top * scale}px;left:${left * scale}px;height:${height * scale}px;width:190px`;
}, box);
await annotate(failure, [
  { sel: '#locator', badge: 'B', label: 'expected text', side: 'right', pad: 0 },
  { sel: '#path', badge: 'C', label: 'saved picture', side: 'right', pad: 0 },
  { sel: '#shown', badge: 'D', label: 'shown text', side: 'right' },
], { right: 150 });
await brighten(failure, 2);
await save(failure, 'failure');

// Round 5: the jobs of two pushes, as a drawing.
const step = (ok, command) => `<li><span class="${ok ? 'ok' : 'bad'}">${ok ? '✓' : '✘'}</span> <code>${command}</code></li>`;
const job = (name, ok) => `<section class="${ok ? '' : 'broken'}"><h3><span class="${ok ? 'ok' : 'bad'}">${ok ? '✓' : '✘'}</span> ${name}</h3><ul>
  ${step(true, 'npm ci')}${step(true, 'npm run verify')}${step(true, 'npx playwright install ...')}${step(ok, 'npm run test:e2e')}</ul></section>`;
await drawing('github', 790, 392, `${STYLE}<style>body{padding:4px;display:grid;grid-template-columns:1fr 100px 1fr;align-items:center}
    h2{font-weight:600;color:#222;margin:0 0 10px}h3{font:600 16px system-ui;margin:0 0 6px}section{border:2px solid #bbb;border-radius:8px;padding:12px 16px;margin-bottom:12px;height:162px}
    .broken{border-color:#cf222e}ul{list-style:none;margin:0;padding:0 0 0 18px;line-height:27px}code{font-size:15px}
    .arrow{text-align:center;font-weight:600;color:#c2410c}.arrow svg{display:block;margin:4px auto}</style>
  <div><h2>The push in round 4</h2>${job('bracelet-tests', true)}${job('hairdresser', true)}</div>
  <div class="arrow">push the<br>mistake<svg width="80" height="24" viewBox="0 0 80 24"><path d="M2 12H70M60 4L72 12L60 20" fill="none" stroke="#c2410c" stroke-width="3"/></svg></div>
  <div><h2>The first push in round 5</h2>${job('bracelet-tests', true)}${job('hairdresser', false)}</div>`);

await close();
