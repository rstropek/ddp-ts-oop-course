// Pictures for "your to-do list under test" (0080-e2e/0010-playwright.qmd): the
// page with the names the tests use, the terminal with all tests green, and the
// red run after the app is broken.
// Run from anywhere: node scripts/exercise-pictures/todo-e2e.mjs
//
// GREEN and RED are recorded from real runs of `npm run test:e2e` (Playwright
// 1.62.1, in a terminal 100 characters wide). RED leaves out the call log of the
// first failure, the lines of the test file, the paths, the third failure, and the
// names below `3 failed`, because they show the code the student has to write.
// The classes are explained at `terminal` in tools.mjs. After a new major version
// of Playwright, record both again.
import { fileURLToPath } from 'node:url';
import { pictures } from './tools.mjs';

const { open, annotate, terminal, save, close } = await pictures({
  demo: 'todo-e2e',
  part: '0080-e2e',
  page: fileURLToPath(new URL('../../demos/todo-list/index.html', import.meta.url)),
});

// The page at the moment before the click in test 3.
const page = await open(700, 262, async (p) => {
  for (const text of ['Buy milk', 'Walk the dog']) {
    await p.fill('#todoText', text);
    await p.click('#addTodo');
  }
  await p.addStyleTag({ content: 'body{max-width:21rem !important;margin-left:170px !important} #openCount{display:none} #todos li{margin-block:.5rem} h1{margin-bottom:3.2rem} #todoText{margin-left:.4rem} #addTodo{margin-left:.5rem}' });
});
await annotate(page, [
  { sel: '#todoText', badge: 'A', label: 'field "New item"', side: 'top' },
  { sel: '#addTodo', badge: 'B', label: 'button "Add"', side: 'right' },
  { sel: '#todos li:nth-child(1)', badge: 'C', label: 'list item', side: 'left', pad: 0 },
  { sel: '#todos li:nth-child(1) button', badge: 'D', label: 'button "x"', side: 'right', pad: 2 },
  { sel: '#todos li:nth-child(2)', badge: 'C', label: 'list item', side: 'left', pad: 0 },
  { sel: '#todos li:nth-child(2) button', badge: 'D', label: 'button "x"', side: 'right', pad: 2 },
], { left: 135, right: 148 });
await save(page, 'page');

const GREEN = `<i class=dim>Running </i>3<i class=dim> tests using </i>1<i class=dim> worker</i>

  <i class=g>✓</i>  <i class=dim>1 </i>e2e/todo.e2e.ts:3:1 › shows a new item in the list<i class=dim> (232ms)</i>
  <i class=g>✓</i>  <i class=dim>2 </i>e2e/todo.e2e.ts:12:1 › crosses an item out when it is clicked<i class=dim> (166ms)</i>
  <i class=g>✓</i>  <i class=dim>3 </i>e2e/todo.e2e.ts:22:1 › removes an item when its x button is clicked<i class=dim> (184ms)</i>

<i class=g>  3 passed</i><i class=dim> (1.5s)</i>`;

const RED = `<i class=dim>Running </i>3<i class=dim> tests using </i>1<i class=dim> worker</i>

  <i class=r>✘</i>  <i class=dim>1 </i><i class=r>e2e/todo.e2e.ts:3:1 › shows a new item in the list</i><i class=dim> (5.2s)</i>
  <i class=r>✘</i>  <i class=dim>2 </i><i class=r>e2e/todo.e2e.ts:12:1 › crosses an item out when it is clicked</i><i class=dim> (30.0s)</i>
  <i class=r>✘</i>  <i class=dim>3 </i><i class=r>e2e/todo.e2e.ts:22:1 › removes an item when its x button is clicked</i><i class=dim> (30.0s)</i>

<i class=r>  1) e2e/todo.e2e.ts:3:1 › shows a new item in the list <i class=dim>──────────────────────────</i></i>

    Error: expect(<i class=r>locator</i>)<i class=dim>.</i>toBeVisible<i class=dim>()</i> failed

    Locator: getByText('Buy milk')
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

<i class=r>  2) e2e/todo.e2e.ts:12:1 › crosses an item out when it is clicked <i class=dim>───────────────</i></i>

    <i class=r>Test timeout of 30000ms exceeded.</i>

    Error: locator.click: Test timeout of 30000ms exceeded.
    Call log:
    <i class=dim>  - waiting for getByText('Buy milk')</i>

<i class=r>  3 failed</i>`;

await terminal('map', 970, 790, GREEN, [
  { from: 2, left: 24, right: 774, badge: '1', label: 'Add an item' },
  { from: 3, left: 24, right: 774, badge: '2', label: 'Cross it out' },
  { from: 4, left: 24, right: 774, badge: '3', label: 'Delete it' },
  { from: 6, left: 24, right: 774, badge: '4', label: 'Break the app' },
]);

await terminal('red', 970, 790, RED, [
  { from: 2, to: 4, left: 24, right: 774, badge: 'E', label: 'how long' },
  { from: 13, left: 40, right: 774, badge: 'F', label: 'what is missing' },
  { from: 21, left: 40, right: 774, badge: 'G', label: 'the click waits' },
  { from: 23, left: 24, right: 774, badge: 'H', label: 'how many' },
]);

await close();
