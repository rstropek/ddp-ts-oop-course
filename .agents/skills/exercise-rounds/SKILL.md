---
name: exercise-rounds
description: The form of this book's exercises - a running demo, an annotated picture, and one round per visible behavior with "Code you need", "Try it", and closed hints. Load before writing, rewriting, or reviewing an exercise section in a chapter.
---

# Exercises in rounds

An exercise shows the student the finished thing first and then lets them build
it in **rounds**: one visible behavior per round, and a running app after each.
The text describes what the *app* does. Which line to write is the student's
work, and everything they need for it is named in the open.

The **model** is the to-do list in `0020-dom/0060-creating-elements.qmd`
(`#sec-creating-elements-exercise`), with its demo in `demos/todo-list/` and its
picture script `scripts/exercise-pictures/todo-list.mjs`. Read all three before
you start, and render or open the pictures: an exercise in rounds should look
like that one.

Load `student-technical-writing` as well. It owns the prose, `AGENTS.md` owns
the audience and the research-box contract, and this guide owns the form.

## Which form

| Exercise | Form |
| --- | --- |
| Builds a page, a drawing, or an app | Rounds, all parts below |
| Builds classes | Rounds, plus an overview picture of the class and **New in the class.** in every round (see "Classes"). Model: `#sec-classes-exercise` |
| Writes tests | Rounds of two or three tests, each with a table of rules (see "Tests"). Model: `#sec-vitest-exercise-bracelet` |
| Puts a tested class on the page | Rounds. Round 1 draws the structure and fills it with temporary calls in code; each later round adds one render helper. Same data as the chapter's diagrams. Model: `#sec-linked-list-exercise` |
| Walks through a tool or a process (git, the starter, an agent) | Numbered steps stay, because their order is the content. Add a picture of the end state |

## The parts, in order

1. **The demo.** `{{< demo <name> title="..." >}}` in an HTML-only div, with one
   sentence that says what to try. The PDF-only div next to it says that the
   online book has a running version. When the page's source is the solution
   (hand-written SVG), there is no demo: the map comes first, and `pictures()`
   takes the built page through its `page` option.
2. **The map.** One annotated picture. Blue letters `[A]{.mark-given}` mark what
   the student gets, orange numbers `[1]{.mark-todo}` what they build. The
   number of a mark is the number of its round.
3. **Letters are already there.** Names each letter with its id. When the
   exercise has files, they come through `{{< exercise <name> >}}`. When the
   student types the markup, print it here as a block to copy.
4. **Numbers are your job.** Always the same sentence: "Each orange number in the
   picture is one round, and the app runs after every round." ("Build one number"
   reads as producing a numeric value, above all in translation.)
5. **Get connected.** What happens to the starter's `src/index.ts` (its two
   lines crash on a page without `#helloWorldHeader`), imports and lookups,
   `npm start`, and how the student knows that it worked. A fresh page always
   logs a missing `favicon.ico`, so ask for "no error from `index.ts`", not for
   an empty console. Print the stylesheet import as a line to copy. When the
   student copies constants here that a later round uses, say that VS Code
   reports them as unused until then.
6. **The rounds.** Per round: a heading with its badge (`.unnumbered`, with an
   id), a before/after picture, what the app does now, **Code you need.**,
   **Try it.**, and hints.
7. **Bonus**, as a last round with the same parts, when the exercise has one.
8. **Make it yours.** A few small changes to pick from, one of them about the
   student's own interests.
9. `::: {.print-hints}` as the last thing, where the PDF prints the hints.

Leave a part out when the exercise has nothing for it. When finding out what
happens is the point of the exercise (`innerHTML` against `textContent`), let the
student find out: no demo and no picture of the result, and a "Try it" that asks
what they see.

## Classes

* **Print the skeleton** in "Get connected": the empty class, the constructor, and the
  line that creates the object.
* **The overview picture** comes after "Numbers are your job": the class as a box with
  its fields and methods in TypeScript notation, and next to every member the number of
  the round that adds it. Make it with `drawing()`. `+`, `-`, and `#` appear from 4.5 on.
* **New in the class.** repeats every new member in the text of its round, with the full
  signature and one sentence on what it does or returns, seen from outside. Names,
  signatures, and field types stay exactly as they were.
* A field arrives in the round that first needs it. Say that the constructor sets it,
  because TypeScript does not look into other methods.
* **A method that grows over several rounds** gets its full order printed as a numbered
  list in its last round.
* When an end state is rare (a draw after 42 clicks), find a constant that makes it quick
  to reach.

## Tests

* **Get ready.** takes the place of "Get connected" and says which tests in the file stay
  and which go, because the counts depend on it. "The app runs after every round"
  becomes "you run the tests after every round".
* **One table per round**: the name for the `it`, the calls in their order, the expected
  result. "Try it" is the number of passed tests.
* **Break a rule** is the last round: one quoted line to turn into a comment, the red run
  as a picture with letters on what to read, and the line back in. Its failure message
  names no matcher from the research box.
* There is no demo. The map is the green run. `terminal()` in `tools.mjs` draws recorded
  output.

## Rules

* **Cut rounds by behavior.** A round ends when the student can see or click
  something new. Three to five rounds fit most exercises; a round with nothing to
  see joins its neighbor.
* **Code you need names everything.** Known constructs as a list. Whatever the
  book has not used before gets "New:", its name, and one sentence on what it
  does. A construct that belongs to a research question is named by the
  question's number, never by its answer, and the example in that question
  is a different one from the solution. A tool from an earlier chapter that
  the solution needs is named even when it is close to an answer
  (`Number.isNaN`): say which tools a round takes and leave open what each is for.
* **Shorter than it wants to be.** The parts add up, and the students read in a
  second language. Aim for at most one and a half times the words of the old
  version, hints and printed code not counted. First to go: a sentence that a
  picture, a heading, or a "Try it" already says, a look back or ahead, and
  praise.
* **The order is part of the job.** When steps inside a listener only work in one
  order, or code belongs in more than one place, the visible text says so ("Call
  it above the loop that removes the class from every cell"). In 2.11 the test student got
  stuck in exactly the three rounds where only a hint named the order.
* **Say it before it bites.** A trap that follows from your own wording belongs in
  the visible text with its reason. Example: "put the counting into a function"
  leads to a `function` declaration, which loses the `null` check of the
  elements, so the text names `const showOpenCount = () => { ... };` and says
  why.
* **Try it is exact.** What to type or click, and what the page then shows, down to the
  number or the text.
* **Hints are for combining, never for new information.** An exercise must work
  with every hint closed. Title a hint with the symptom or question the student
  has ("The x never shows up", "Where do I put the click listener for an
  item?"). Its text says what to do, in which place, and why. A code example in a
  hint solves a similar problem, not this one.
* **Later chapters read this exercise.** `grep` the repo for its section id, for
  the exercise name, and for its class names, ids, and texts. Tests in Part 5
  and Part 8 and reused files depend on them, so they stay exactly as they are.
* **Write for a translator.** Many students read the page through the browser's
  translation, sentence by sentence. Say what literally happens: "removes the line
  through the text" where "brings it back" could mean a deleted item, "the number
  stays correct" where "is right after" reads as a position. Repeat the noun when
  "it" or "that one" has two candidates. Give a sentence its own verb as soon as it
  carries an order or a condition; only a plain list of tools may stay a fragment.
  Keep the chapter's term (`remove`, disabled, match, operator) and name the Enter
  key as "the Enter key", because "Enter" alone reads as a verb.
* **The first exercise explains the form.** 2.1 says what the orange numbers and
  the hints are. Later chapters rely on it and do not repeat it.
* **Pictures repeat the text.** Every requirement is in the text or in a printed
  table too, and every picture has a full `fig-alt`.

## Steps

1. **List what the old version demands.** Every id, text, limit, message, order,
   and file, one line each. Done when each numbered step of the old version has
   its lines. Keep the list for step 5.
2. **Build the finished app** in a scratch folder outside the repo, from the
   starter and `exercises/<name>/`. Use only what the book has taught up to this
   chapter. Done when `npx tsc --noEmit` and `npm run check` are clean and
   every demand from step 1 works in the browser. Use a fresh clone of the
   starter: when it has moved on, the outputs the book prints may be out of date.
3. **Make the demo and the pictures.**
   `node scripts/exercise-pictures/build-demo.mjs <app folder> <name>` writes
   the demo. Then write `scripts/exercise-pictures/<name>.mjs` on top of
   `tools.mjs` and run it. Open every picture you made: text readable, badges on
   the right element, no line through a label, the mouse pointer
   covers nothing the student needs to read, before and after differ only in
   what the round adds.
4. **Write the section,** then follow your own text from an empty app, reading it
   as literally as a sixteen-year-old would, with every hint closed. Done when
   that app also type-checks and passes every "Try it".
5. **Compare.** Mark every line from step 1 as visible, in a hint, or dropped on
   purpose with a reason. A demand that is only in a hint moves into the visible
   text.
6. **Audit.** Run the three greps from `student-technical-writing`, count the
   words, and render the chapter as HTML and PDF, in a copy of the repo while
   others are working in it.
7. **Check the traps of the PDF.** `grep -nE '^\s*\(?@[a-zA-Z0-9_-]+[.)]' */*.qmd`
   returns nothing: Pandoc reads a line that starts with `@sec-x.` or `(@sec-x)` as a
   list number, and then every link to that section in the PDF prints only a number.
   Part of a JSON file goes into a `js` fence, because a `json` fence prints it red.
   A new symbol or emoji needs an entry in `pdf-compact.tex` or `emoji-pdf.lua`.

You own the exercise's section, its demo, its pictures, and its picture script.
Other chapters, `tools.mjs`, `_extensions/`, and `AGENTS.md` are shared: when
one of them needs a change, report it instead of making it.

## Review

Three checks follow, each by someone who did not write the exercise:

* **Nothing lost.** A fresh agent with `assets/compare.md`, the old section, and
  the new one.
* **It can be followed.** The `test-exercises` skill.
* **It looks right.** The rendered page at phone and desktop width, and the PDF
  pages.
