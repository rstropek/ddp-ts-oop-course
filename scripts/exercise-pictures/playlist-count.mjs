// Pictures for the exercise with the number of songs
// (0070-data-structures/0020-iteration.qmd): the annotated map of the empty
// playlist and one before/after pair for rounds 1 and 2.
// Run from anywhere: node scripts/exercise-pictures/playlist-count.mjs
//
// The exercise continues the playlist app, so the pictures use its demo. `count`
// adds what the student builds here: the paragraph #songCount and the gray dropdown.
import { fileURLToPath } from 'node:url';
import { pictures } from './tools.mjs';

const page = fileURLToPath(new URL('../../demos/playlist/index.html', import.meta.url));
const { open, annotate, state, pair, save, close } = await pictures({ demo: 'playlist-count', part: '0070-data-structures', page });

const SONGS = [['Levitating', 'Dua Lipa'], ['Believer', 'Imagine Dragons'], ['Yellow', 'Coldplay']];
const add = async (p, songs) => {
  for (const [title, artist] of songs) {
    await p.fill('#songTitle', title);
    await p.fill('#songArtist', artist);
    await p.click('#addSong');
  }
};
const count = (p, disables = true) => p.evaluate((disables) => {
  const songs = document.querySelectorAll('#songs li').length;
  document.querySelector('#chain').insertAdjacentHTML('beforebegin', `<p id="songCount">${songs} songs</p>`);
  document.querySelector('#afterTitle').disabled = disables && songs === 0;
  window.scrollTo(0, 0);
}, disables);

const map = await open(900, 440, count, 'body{margin-left:1.2rem !important}h1{margin:0 0 1rem}#songForm{margin-top:1.3rem;padding-top:1rem}');
await annotate(map, [
  { sel: '#songCount', badge: '1', label: 'Show the number', side: 'right' },
  { sel: '#afterTitle', badge: '2', label: 'Turn the dropdown gray', side: 'top', dx: 103 },
  { sel: '#chain', badge: '3', label: 'Use forEach', side: 'right' },
], { left: 150, right: 195 });
await save(map, 'map');

// Only what a round changes, and no To top button, because it is a bonus.
const base = 'h1,#message{display:none}body{margin:.8rem auto !important;padding:0 .9rem !important}h2{margin-top:.6rem}#songCount{margin:.5rem 0}#songForm{flex-wrap:wrap}#songForm input{width:6.4rem}#songs li button:first-of-type{display:none}#songs li button + button{margin-left:auto}';
const view = (songs, target, { disables, ...size }) => state(async (p) => {
  await add(p, songs);
  await p.addStyleTag({ content: size.css });
  await count(p, disables);
}, target, size);

const round1 = { width: 420, height: 330, disables: false, css: `${base}#songs,h2:last-of-type{display:none}` };
const typed = async (songs, next, target, size) => state(async (p) => {
  await add(p, songs);
  await p.fill('#songTitle', next[0]);
  await p.fill('#songArtist', next[1]);
  await p.addStyleTag({ content: size.css });
  await count(p, size.disables);
}, target, size);
await pair('round1', await typed(SONGS.slice(0, 2), SONGS[2], { sel: '#addSong', dy: 4 }, round1), await view(SONGS, null, round1), 'Click<br>Add song');

const round2 = { width: 420, height: 396, disables: true, css: base };
await pair('round2', await view(SONGS.slice(0, 1), { sel: '#songs li button:last-of-type', dy: 4 }, round2), await view([], null, round2), 'Click its<br>Delete');

await close();
