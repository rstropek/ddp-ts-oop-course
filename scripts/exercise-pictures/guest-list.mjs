// Pictures for the guest list exercise (0020-dom/0110-forms.qmd): the annotated
// map, one before/after pair per round, and the inside of an entry.
// Run from anywhere: node scripts/exercise-pictures/guest-list.mjs
import { BLUE, ORANGE, pictures } from './tools.mjs';

const { open, annotate, state, pair, drawing, save, close } = await pictures({ demo: 'guest-list', part: '0020-dom' });

const type = async (p, name, age) => {
  await p.fill('#guestName', name);
  await p.fill('#guestAge', age);
};
const add = async (p, ...guests) => {
  for (const [name, age] of guests) {
    await type(p, name, age);
    await p.click('#addGuest');
  }
};
const LENA = ['Lena', '17'], JONAS = ['Jonas', '16'], MIA = ['Mia', '18'];

// The badges for the form row need a place above the words "Name" and "Age" and
// next to each other. An invisible anchor over each element carries the badge,
// `x` pixels from its left edge, and the element draws its own frame.
const ANCHORS = { guestName: 60, guestAge: 40, addGuest: 90 };
const UP = 30; // how far the badges move up, out of the frame of the form
const map = await open(980, 440, async (p) => {
  await add(p, LENA, JONAS, MIA);
  await add(p, ['Emil', '700']);
  await p.addStyleTag({ content: `h1{margin-bottom:4.4rem}.error{margin:1.4rem 0}#guestCount{margin-top:1.5rem}#guests li{padding-inline:.5rem}
    #guestForm input,#guestForm button{outline:2px solid ${BLUE};outline-offset:2px;border-radius:3px}` });
  await p.evaluate(({ ANCHORS, UP }) => {
    const top = document.querySelector('#guestName').getBoundingClientRect().y - UP;
    for (const [id, x] of Object.entries(ANCHORS)) {
      const r = document.querySelector(`#${id}`).getBoundingClientRect();
      const anchor = document.createElement('div');
      anchor.id = `${id}Anchor`;
      anchor.style = `position:absolute;width:1px;height:1px;left:${r.x + x - 26}px;top:${top}px`;
      document.body.append(anchor);
    }
  }, { ANCHORS, UP });
});
await annotate(map, [
  { sel: '#guestForm', badge: 'A', label: '#guestForm', side: 'left', pad: 9 },
  { sel: '#guestNameAnchor', badge: 'B', label: '#guestName', side: 'top', noBox: true, pad: 4 - UP },
  { sel: '#guestAgeAnchor', badge: 'C', label: '#guestAge', side: 'top', noBox: true, pad: 4 - UP },
  { sel: '#guestError', badge: 'D', label: '#guestError', side: 'left', pad: 4 },
  { sel: '#guests', badge: 'E', label: '#guests', side: 'left', pad: 7 },
  { sel: '#guestCount', badge: 'F', label: '#guestCount', side: 'left', pad: 4 },
  { sel: '#addGuestAnchor', badge: 'G', label: '#addGuest', side: 'top', noBox: true, pad: 4 - UP },
  { sel: '#guests li:nth-child(1)', badge: '1', label: 'Add a guest', side: 'right', pad: -1 },
  { sel: '#guests li:nth-child(2) button', badge: '2', label: 'Remove a guest', side: 'right', pad: 2 },
  { sel: '#guestCount', badge: '3', label: 'Count the guests', side: 'right', noBox: true, pad: 4 },
  { sel: '#guestError', badge: '4', label: 'Refuse bad entries', side: 'right', noBox: true, pad: 4 },
  { sel: '#addGuest', badge: '5', label: 'Bonus: on and off', side: 'right', noBox: true, pad: 4 },
]);
await save(map, 'map');

const small = `h1{font-size:1.4rem;margin:.2rem 0 .8rem}body{padding:0 .8rem !important;margin:.6rem 0 !important}
  #guestForm input{box-sizing:border-box}#guestName{width:8.2rem}#guestAge{width:4rem}.error{margin:.4rem 0 .2rem}#guests{margin:0}#guests li{padding-block:.62rem}#guestCount{margin:.7rem 0 0}`;
const LATER = { count: '#guestCount{display:none}', remove: '#guests li button{display:none}' };
const all = (p) => add(p, LENA, JONAS, MIA);
const withoutJonas = async (p) => { await all(p); await p.click('#guests li:nth-child(2) button'); };
// Only the bonus switches the button off. The rounds before it show a button
// that is always on.
const on = (setup) => async (p) => {
  await setup(p);
  await p.evaluate(() => { document.querySelector('#addGuest').disabled = false; });
};
const ADD = { sel: '#addGuest', dy: 6 }, REMOVE = { sel: '#guests li:nth-child(2) button', dy: 4 };

const one = { css: small + LATER.count + LATER.remove, height: 234 };
await pair('round1',
  await state(on(async (p) => { await add(p, LENA); await type(p, ...JONAS); }), ADD, one),
  await state(on((p) => add(p, LENA, JONAS)), null, one), 'Click Add guest');
const two = { css: small + LATER.count, height: 278 };
await pair('round2', await state(on(all), REMOVE, two), await state(on(withoutJonas), null, two), 'Click Remove');
const three = { css: small, height: 314 };
await pair('round3', await state(on(all), REMOVE, three), await state(on(withoutJonas), null, three), 'Click Remove');
const four = { css: small, height: 274 };
await pair('round4',
  await state(on(async (p) => { await add(p, LENA, JONAS); await type(p, 'lena', '15'); }), ADD, four),
  await state(on((p) => add(p, LENA, JONAS, ['lena', '15'])), null, four), 'Click Add guest');
await pair('round5',
  await state((p) => add(p, LENA, JONAS), null, four),
  await state(async (p) => { await add(p, LENA, JONAS); await p.fill('#guestName', 'Mia'); }, null, four), 'Type a name');

await drawing('entry', 760, 116, `<style>*{box-sizing:border-box}body{margin:0;padding:6px 4px;font:16px system-ui;color:#222}
.li{position:relative;width:752px;height:102px;border:2px dashed ${ORANGE};border-radius:8px;padding:40px 18px 0;display:flex;gap:16px;align-items:flex-start}
.tag{position:absolute;top:8px;left:12px;font:600 15px monospace;color:${ORANGE}}
.b{border:2px dashed ${ORANGE};border-radius:6px;padding:9px 14px}.b code{font:600 15px monospace;color:${ORANGE};margin-right:12px}.b:last-child{margin-left:auto}.later{position:absolute;top:10px;right:22px;font-size:15px;color:${ORANGE}}</style>
<div class="li"><span class="later">comes in round 2</span><span class="tag">li</span><span class="b"><code>span.guest-name</code><b>Lena</b></span><span class="b"><code>span</code>(17)</span><span class="b"><code>button</code>Remove</span></div>`);

await close();
