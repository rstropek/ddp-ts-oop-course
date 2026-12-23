// Pictures for the bank account exercise (0040-classes/0020-encapsulation.qmd): the
// annotated map, who reaches the balance before and after (access), the class as a
// box (class), and one before/after pair for rounds 1, 2, and 3.
// Run from anywhere: node scripts/exercise-pictures/bank-account.mjs
import { BLUE, ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'bank-account', part: '0040-classes' });

const click = (amount, ...buttons) => async (p) => {
  await p.fill('#amount', String(amount));
  for (const button of buttons) await p.click(`#${button}Button`);
};

// The map: the account has just refused to pay out 500.
const map = await open(1000, 350, click(500, 'withdraw'), `h1{margin:0 0 1.2rem}p:has(button){margin:1.4rem 0 4.2rem}#withdrawButton{margin-left:90px}
  #balanceLine,#message{width:max-content;max-width:100%}`);
const { y, height } = await map.evaluate(() => { const r = document.querySelector('#balanceLine').getBoundingClientRect(); return { y: r.y, height: r.height }; });
await annotate(map, [
  { sel: '#balanceLine', badge: 'A', label: '#balanceLine', side: 'left' },
  { sel: '#balanceLine', badge: '1', label: 'Hide the balance', side: 'right', y: y + 4, noBox: true },
  { sel: '#balanceLine', badge: '4', label: 'Try to cheat', side: 'right', y: y + height, noBox: true },
  { sel: '#amount', badge: 'B', label: '#amount', side: 'right' },
  { sel: '#depositButton', badge: 'C', label: '#depositButton', side: 'left' },
  { sel: '#withdrawButton', badge: 'D', label: '#withdrawButton', side: 'right' },
  { sel: '#message', badge: 'E', label: '#message', side: 'left' },
], { left: 210, right: 215 });
// The round numbers of the two buttons, each below its button.
await map.evaluate(({ marks, ORANGE }) => {
  const parts = marks.map(([sel, badge, label]) => {
    const r = document.querySelector(sel).getBoundingClientRect(), x = r.x + 26, y = r.bottom + 32;
    return `<line x1="${x}" y1="${r.bottom + 3}" x2="${x}" y2="${y}" stroke="${ORANGE}" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="13" fill="${ORANGE}"/>
      <text x="${x}" y="${y + 5}" text-anchor="middle" fill="#fff" style="font:700 15px system-ui">${badge}</text><text x="${x + 20}" y="${y + 5}" fill="${ORANGE}" style="font:600 15px system-ui">${label}</text>`;
  });
  document.body.insertAdjacentHTML('beforeend', `<svg style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">${parts.join('')}</svg>`);
}, { marks: [['#depositButton', '2', 'Deposit'], ['#withdrawButton', '3', 'Withdraw']], ORANGE });
await save(map, 'map');

// The class as a box, in the look of class-box.svg.
{
  const fields = [['readonly owner: string', 1], ['private balanceValue: number', 1]];
  const methods = [['constructor(readonly owner: string,<br>&nbsp;&nbsp;startBalance: number)', 1], ['get balance(): number', 1], ['deposit(amount: number): boolean', 2], ['withdraw(amount: number): boolean', 3]];
  const lines = (list) => list.map(([member, round]) => `<div class="m"><b>${round}</b><code>${member}</code></div>`).join('');
  await drawing('class', 520, 276, `<style>*{box-sizing:border-box}body{margin:0;padding:6px 6px 6px 104px;font:15px system-ui;color:#222}
    .box{border:2px solid #222}.part{position:relative;padding:8px 14px;border-top:2px solid #222}.name{padding:8px;text-align:center;font:600 17px monospace;position:relative}
    .m{display:flex;gap:12px;padding:3px 0}.m code{font:15px/1.45 monospace}.m b{flex:none;width:22px;height:22px;border-radius:50%;background:${ORANGE};color:#fff;text-align:center;font:700 14px/22px system-ui}
    i{position:absolute;left:-98px;width:84px;text-align:right;font:15px system-ui;color:#555}</style>
    <div class="box"><div class="name"><i>class name</i>BankAccount</div>
    <div class="part"><i>fields</i>${lines(fields)}</div><div class="part"><i>constructor,<br>getter, and<br>methods</i>${lines(methods)}</div></div>`);
}

// Who reaches the balance: the object literal against the class.
{
  const RED = '#b22222';
  const text = (x, y, t, { color = '#222', anchor = 'start', font = '15px system-ui' } = {}) => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" style="font:${font}">${t}</text>`;
  const mono = '15px monospace', bold = '600 16px system-ui';
  const arrow = (x1, y, x2, color) => `<path d="M${x1} ${y}H${x2 - 2}M${x2 - 10} ${y - 7}L${x2} ${y}L${x2 - 10} ${y + 7}" fill="none" stroke="${color}" stroke-width="2.5"/>`;
  await drawing('access', 640, 372, `<style>body{margin:0}svg{display:block}</style><svg width="640" height="372">
    ${text(8, 24, 'Now: the object literal', { font: bold })}
    ${text(8, 76, 'account.balance -= 500;', { font: mono })}${arrow(262, 71, 400, ORANGE)}
    <rect x="340" y="42" width="290" height="58" rx="6" fill="none" stroke="#222" stroke-width="2" stroke-dasharray="7 6"/>${text(410, 76, 'balance: -380', { font: mono })}${text(618, 62, 'account', { anchor: 'end', color: '#555' })}
    <line x1="0" y1="124" x2="640" y2="124" stroke="#ccc"/>
    ${text(8, 156, 'After round 4: the class', { font: bold })}
    <rect x="340" y="176" width="290" height="186" rx="6" fill="#f4f4f4" stroke="#222" stroke-width="3"/>
    ${text(618, 198, 'account', { anchor: 'end', color: '#555' })}${text(360, 212, 'get balance()', { font: mono })}${text(360, 246, 'deposit(...)', { font: mono })}${text(360, 280, 'withdraw(...)', { font: mono })}
    <rect x="356" y="308" width="258" height="36" rx="4" fill="#fff" stroke="#999"/>${text(368, 331, 'balanceValue: 100', { font: mono })}${text(602, 331, 'private', { anchor: 'end', color: '#555' })}
    ${text(8, 212, 'account.balance', { font: mono })}${arrow(262, 207, 354, BLUE)}
    ${text(8, 246, 'account.deposit(10)', { font: mono })}${arrow(262, 241, 354, BLUE)}
    ${text(8, 280, 'account.withdraw(500)', { font: mono })}${arrow(262, 275, 354, BLUE)}
    ${text(8, 331, 'account.balanceValue = 1000000;', { font: mono })}
    <path d="M292 326H318M312 312L332 340M332 312L312 340" fill="none" stroke="${RED}" stroke-width="3"/>
    ${text(8, 354, 'TypeScript reports an error', { color: RED, font: '600 14px system-ui' })}</svg>`);
}

const size = { width: 350, height: 296, css: 'h1{margin:0}body{margin:.8rem 0 !important}' };
const line = (t) => (p) => p.evaluate((t) => { document.querySelector('#balanceLine').textContent = t; }, t);
const on = (button) => ({ sel: `#${button}Button`, dy: 4 });
await pair('round1', await state(line('Balance: 100'), null, size), await state(async () => {}, null, size), 'The account<br>is an object<br>of your class');
await pair('round2', await state(click(20), on('deposit'), size), await state(click(20, 'deposit'), null, size), 'Click Deposit');
await pair('round3', await state(click(500), on('withdraw'), size), await state(click(500, 'withdraw'), null, size), 'Click<br>Withdraw');

await close();
