#!/usr/bin/env python3
"""Open one hint: ./open-hint.py ch-2-6 3

setup.sh copies this file into the workspace. Every opening is recorded in
reports/hints.log.
"""
import base64
import json
import sys
from datetime import datetime
from pathlib import Path

root = Path(__file__).resolve().parent
if len(sys.argv) != 3:
    sys.exit("usage: ./open-hint.py ch-<n>-<m> <number of the hint>")
chapter, number = sys.argv[1], int(sys.argv[2])
hints = json.loads((root / ".hints" / f"{chapter}.json").read_text())
if not 1 <= number <= len(hints):
    sys.exit(f"{chapter} has the hints 1 to {len(hints)}")
text = base64.b64decode(hints[number - 1]).decode()
with (root / "reports" / "hints.log").open("a") as log:
    log.write(f"{datetime.now():%H:%M:%S} {chapter} {number} {text.splitlines()[0][2:]}\n")
print(text)
