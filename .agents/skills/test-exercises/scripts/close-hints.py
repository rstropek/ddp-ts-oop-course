#!/usr/bin/env python3
"""Close the hints of a staged chapter, the way the online book shows them.

    close-hints.py book/ch-2-6.qmd  ->  .hints/ch-2-6.json

The staged chapter keeps every hint's title and the command that opens it
(open-hint.py). The texts are stored encoded: a tester that lists the workspace
or prints whole folders would otherwise read them all before it starts.
"""
import base64
import json
import re
import sys
from pathlib import Path

chapter = Path(sys.argv[1])
store = chapter.parent.parent / ".hints" / f"{chapter.stem}.json"
store.unlink(missing_ok=True)

out, body, depth, title, hints = [], [], 0, "", []
for line in chapter.read_text().splitlines():
    start = re.match(r'::: \{\.hint title="(.*)"\}\s*$', line)
    if depth == 0 and start:
        depth, title, body = 1, start[1], []
    elif depth == 0:
        out.append(line)
    else:
        if re.match(r":{3,}\s*$", line):
            depth -= 1
        elif re.match(r":{3,}\s*\S", line):
            depth += 1
        if depth:
            body.append(line)
            continue
        text = f"# {title}\n\n" + "\n".join(body) + "\n"
        hints.append(base64.b64encode(text.encode()).decode())
        out += [f'::: {{.hint title="{title}"}}', f"(closed; `./open-hint.py {chapter.stem} {len(hints)}` opens it)", ":::"]
if depth:
    sys.exit(f"{chapter}: the hint '{title}' is never closed")
chapter.write_text("\n".join(out) + "\n")
if hints:
    store.parent.mkdir(exist_ok=True)
    store.write_text(json.dumps(hints))
    print(f"{store}  ({len(hints)} closed hints)")
