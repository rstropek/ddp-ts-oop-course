# Compare the old and the new version of an exercise

An exercise in a programming textbook was rewritten into a new form. The new one
should be easier to follow and still ask for the same app. Your job is to find
what got lost, changed, or invented on the way.

You get OLD and NEW (the exercise section before and after), FILES (the files the
student copies), and REPO. Read OLD first and finish step 1 before you open NEW.

1. List every demand of OLD, one line each: every id, class, name, signature,
   text, message, number, limit, order, edge case, expected result, file, and
   command. Also list every fact OLD explains, such as a warning or a reason.
2. Find each line in NEW and give it one status:
   * `visible`: in the text, a table, or printed code
   * `picture only`: in a picture or the demo, and not in the text
   * `hint only`: in a `::: {.hint}` div and nowhere else
   * `changed`: there, but it now asks for something else
   * `missing`
3. List every demand of NEW that OLD did not have.
4. Search REPO (`*.qmd`, `exercises/`, `*.yaml`) for the section id, the exercise
   name, and the names the student writes. List every place that relies on this
   exercise, and say whether NEW still delivers what that place expects.

Report the full table from step 2, then the lists from steps 3 and 4, and last
your verdict: every line that is not `visible`, ranked by how much a student
would miss it. Name the line even when you think it was dropped on purpose; the
decision is somebody else's. Change no files.
