// The picture for "two attempts at the same cat" (0080-e2e/0030-skills.qmd): the
// commits on the left, the two attempts of the agent on the right, and the
// comparison between them. It names no git command, because the commands are the
// answers to the research questions.
// Run from anywhere: node scripts/exercise-pictures/two-attempts.mjs
import { BLUE, ORANGE, pictures } from './tools.mjs';

const { drawing, close } = await pictures({ demo: 'two-attempts', part: '0080-e2e' });

const badge = (x, y, step) => `<circle cx="${x}" cy="${y}" r="14" fill="${ORANGE}"/><text x="${x}" y="${y + 5}" class="badge">${step}</text>`;
const text = (x, y, content, style = '') => `<text x="${x}" y="${y}" class="${style}">${content}</text>`;
const box = (x, y, width, height, style = '') => `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="8" class="box ${style}"/>`;
const arrow = (d, style = '') => `<path d="${d}" class="arrow ${style}" marker-end="url(#${style || 'gray'})"/>`;
const commit = (y, step, title, second) => `<circle cx="24" cy="${y}" r="10" fill="${BLUE}"/>${badge(58, y, step)}${text(82, y - 3, title, 'bold')}${text(82, y + 18, second)}`;
const head = (id, color) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="${color}"/></marker>`;

await drawing('map', 780, 470, `<style>body{margin:0}text{font:15px system-ui;fill:#222}.bold{font-weight:600}.mono{font-family:monospace}.gray{fill:#555}
  .badge{fill:#fff;font-weight:700;text-anchor:middle}.box{fill:#fff;stroke:${ORANGE};stroke-width:2}.save{stroke:#888;stroke-dasharray:6 4}
  .arrow{fill:none;stroke:#666;stroke-width:2}.back{stroke:${BLUE}}</style>
<svg width="780" height="470">${head('gray', '#666')}${head('back', BLUE)}
  ${text(10, 24, 'Your commits', 'gray')}${text(400, 24, 'The two attempts', 'gray')}
  <path d="M24 72V436" stroke="${BLUE}" stroke-width="3"/>
  ${commit(72, 1, 'The start', 'humans and dogs, no recipe')}
  ${arrow('M304 66H394')}
  ${box(400, 40, 346, 60)}${badge(424, 70, 2)}${text(448, 65, 'Attempt one, without a recipe', 'bold')}${text(448, 87, 'the agent adds a class for cats')}
  ${arrow('M573 100V130')}
  ${box(400, 136, 346, 42, 'save')}${text(416, 162, 'a copy, outside of your repository')}
  ${arrow('M394 86H350V112H34', 'back')}${text(44, 134, 'back to the last commit')}
  ${commit(220, 3, 'The recipe', '<tspan class="mono">tested-class/SKILL.md</tspan>')}
  ${arrow('M304 220H394')}
  ${box(400, 194, 346, 60)}${badge(424, 224, 4)}${text(448, 219, 'Attempt two, with the recipe', 'bold')}${text(448, 241, 'the agent gets the same prompt again')}
  ${arrow('M573 254V280')}
  ${arrow('M746 157H772V320H752')}
  ${box(400, 286, 346, 112)}${badge(424, 316, 5)}${text(448, 321, 'Compare and choose', 'bold')}
  ${text(448, 344, 'Which files did the agent change?')}${text(448, 365, 'Is a new test file among them?')}${text(448, 386, 'How many tests pass?')}
  ${arrow('M573 398V436H324')}
  ${commit(436, 6, 'The better attempt', 'and one new rule in <tspan class="mono">AGENTS.md</tspan>')}
</svg>`);

await close();
