// The picture for "what the trip is worth" (0050-testing/0020-vitest.qmd): the
// terminal with all tests of the travel classes green.
// Run from anywhere: node scripts/exercise-pictures/travel-tests.mjs
//
// GREEN is recorded from a real run of `npm test` (Vitest 4.1.11, in a terminal 76
// characters wide), without the header and the two lines with times. The classes are
// explained at `terminal` in tools.mjs. After a new major version of Vitest, record it
// again.
import { pictures } from './tools.mjs';

const { terminal, close } = await pictures({ demo: 'travel-tests', part: '0050-testing' });

const test = (name, time = 0) => `     <i class=g>✓</i> ${name}<i class=g> ${time}</i><i class="g dim">ms</i>`;
const group = (name, count) => `   <i class=g>✓</i> ${name} <i class=dim>(${count})</i>`;

const GREEN = ` <i class=g>✓</i> src/travel.test.ts <i class=dim>(11 tests | </i><i class=d>1 todo</i><i class=dim>)</i><i class=g> 6</i><i class="g dim">ms</i>
${group('Car', 4)}
${test('pays 50 cents per kilometer for the driver', 2)}
${test('pays 15 cents more for one passenger')}
${test('pays 30 cents more for two passengers')}
${test('describes the trip in one line')}
${group('Motorcycle', 1)}
${test('pays 25 cents per kilometer')}
${group('Bicycle', 2)}
${test('pays the same as a motorcycle')}
${test('pays nothing for 1 km')}
${group('Walk', 4)}
${test('pays 38 cents per kilometer')}
${test('pays nothing for 1 km')}
${test('pays for a walk of 3 km')}
     <i class="d dim">□</i> refuses a negative distance

<i class=dim> Test Files </i> <i class="g bold">1 passed</i><i class=d> (1)</i>
<i class=dim>      Tests </i> <i class="g bold">10 passed</i><i class=dim> | </i><i class=d>1 todo (11)</i>`;

const box = { left: 32, right: 505 };
await terminal('map', 850, 530, GREEN, [
  { from: 1, to: 4, ...box, badge: '1', label: 'Test the car' },
  { from: 5, ...box, badge: '4', label: 'Test the summary' },
  { from: 6, to: 10, ...box, badge: '2', label: 'Test the motorcycle and the bicycle' },
  { from: 11, to: 14, ...box, badge: '3', label: 'Test the walk' },
  { from: 15, ...box, badge: '4', label: 'Leave a reminder' },
  { from: 18, ...box, badge: '5', label: 'Bonus: no todo left' },
]);

await close();
