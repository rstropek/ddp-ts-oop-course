// Pictures for "every rule of the bracelet" (0050-testing/0020-vitest.qmd): the
// terminal with all tests green, and the red run after one rule is broken.
// Run from anywhere: node scripts/exercise-pictures/bracelet-tests.mjs
//
// GREEN and RED are recorded from real runs of `npm test` (Vitest 4.1.11, in a
// terminal 76 characters wide), without the header, the line below the code, and
// the two lines with times. The classes are explained at `terminal` in tools.mjs.
// After a new major version of Vitest, record both again.
import { pictures } from './tools.mjs';

const { terminal, close } = await pictures({ demo: 'bracelet-tests', part: '0050-testing' });

const GREEN = ` <i class=g>✓</i> src/bracelet.test.ts <i class=dim>(8 tests)</i><i class=g> 7</i><i class="g dim">ms</i>
   <i class=g>✓</i> Bracelet <i class=dim>(8)</i>
     <i class=g>✓</i> starts with no items<i class=g> 2</i><i class="g dim">ms</i>
     <i class=g>✓</i> holds two items after a letter and a spacer<i class=g> 1</i><i class="g dim">ms</i>
     <i class=g>✓</i> stays empty when there is nothing to remove<i class=g> 0</i><i class="g dim">ms</i>
     <i class=g>✓</i> removes only the last item<i class=g> 0</i><i class="g dim">ms</i>
     <i class=g>✓</i> rejects a second letter in a row<i class=g> 0</i><i class="g dim">ms</i>
     <i class=g>✓</i> rejects a spacer on an empty bracelet<i class=g> 0</i><i class="g dim">ms</i>
     <i class=g>✓</i> warns when a spacer of another color joins<i class=g> 0</i><i class="g dim">ms</i>
     <i class=g>✓</i> gives the color warning only once<i class=g> 0</i><i class="g dim">ms</i>

<i class=dim> Test Files </i> <i class="g bold">1 passed</i><i class=d> (1)</i>
<i class=dim>      Tests </i> <i class="g bold">8 passed</i><i class=d> (8)</i>`;

const RED = ` <i class=r>❯</i> src/bracelet.test.ts <i class=dim>(8 tests | </i><i class=r>1 failed</i><i class=dim>)</i><i class=g> 7</i><i class="g dim">ms</i>
   <i class=r>❯</i> Bracelet <i class=dim>(8)</i>
     <i class=g>✓</i> starts with no items<i class=g> 2</i><i class="g dim">ms</i>
     <i class=g>✓</i> holds two items after a letter and a spacer<i class=g> 1</i><i class="g dim">ms</i>
     <i class=g>✓</i> stays empty when there is nothing to remove<i class=g> 0</i><i class="g dim">ms</i>
     <i class=g>✓</i> removes only the last item<i class=g> 0</i><i class="g dim">ms</i>
     <i class=r>× rejects a second letter in a row</i><i class=g> 2</i><i class="g dim">ms</i>
     <i class=g>✓</i> rejects a spacer on an empty bracelet<i class=g> 0</i><i class="g dim">ms</i>
     <i class=g>✓</i> warns when a spacer of another color joins<i class=g> 0</i><i class="g dim">ms</i>
     <i class=g>✓</i> gives the color warning only once<i class=g> 0</i><i class="g dim">ms</i>

<i class=r>──────────────────────────────</i><i class="fail bold"> Failed Tests 1 </i><i class=r>──────────────────────────────</i>

<i class="fail bold"> FAIL </i> src/bracelet.test.ts<i class=dim> &gt; </i>Bracelet<i class=dim> &gt; </i>rejects a second letter in a row
<i class="r bold">AssertionError</i><i class=r>: expected function to throw an error, but it didn't</i>
 <i class="c dim">❯</i><i class=c> src/bracelet.test.ts:</i><i class="c dim">42:43</i>
    <i class=d> 40|</i>     bracelet<i class=y>.</i><i class=b>addLetter</i>(<i class=g>'A'</i>)<i class=y>;</i>
    <i class=d> 41|</i>
    <i class=d> 42|</i>     <i class=b>expect</i>(() <i class=y>=&gt;</i> bracelet<i class=y>.</i><i class=b>addLetter</i>(<i class=g>'B'</i>))<i class=y>.</i><i class=b>toThrow</i>(<i class=y>RuleError</i>)<i class=y>;</i>
    <i class=d>   |</i>                                           <i class=r>^</i>
    <i class=d> 43|</i>   })<i class=y>;</i>
    <i class=d> 44|</i>

<i class=dim> Test Files </i> <i class="r bold">1 failed</i><i class=d> (1)</i>
<i class=dim>      Tests </i> <i class="r bold">1 failed</i><i class=dim> | </i><i class="g bold">7 passed</i><i class=d> (8)</i>`;

await terminal('map', 800, 560, GREEN, [
  { from: 2, left: 40, right: 535, badge: 'A', label: 'from this chapter' },
  { from: 3, to: 5, left: 40, right: 535, badge: '1', label: 'Count the items' },
  { from: 6, to: 7, left: 40, right: 535, badge: '2', label: 'Refuse the wrong item' },
  { from: 8, to: 9, left: 40, right: 535, badge: '3', label: 'Warn only once' },
  { from: 12, left: 40, right: 535, badge: '4', label: 'Break a rule' },
]);

await terminal('red', 890, 700, RED, [
  { from: 13, left: 4, right: 690, badge: 'B', label: 'which test' },
  { from: 14, left: 4, right: 690, badge: 'C', label: 'what went wrong' },
  { from: 15, left: 4, right: 690, badge: 'D', label: 'where' },
  { from: 24, left: 4, right: 690, badge: 'E', label: 'how many' },
]);

await close();
