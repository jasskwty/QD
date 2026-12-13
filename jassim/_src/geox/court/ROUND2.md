# ⚖️ Round 2: cross-examination (المحاورة)

All 4 round-1 files are now in `court/`: `prosecutor_r1.json`, `skeptic_r1.json`, `explorer_r1.json`, `setter_r1.json`.

1. Read the other three judges' files: their `notes`, their `argue` claims, their biggest `p` disagreements with you, and everyone's `new_ideas`.
2. Rebut. Pick the 8 most important disagreements and answer each with evidence from concepts.tsv, lessons.json or the bank. Concede where they are right.
3. Vote on EVERY `new_ideas` entry from ANY judge (mostly the explorer), by its `key`:
   - `keep`: a setter could realistically ask it, and it is correct per the course.
   - `drop`: wrong, too trivial, already covered by an existing concept, or not in the course.
   - Vote on your own ideas too. You may drop your weak ones.
4. Revise your `p` for all concepts, and give a `p` for each new idea key.

Write `court/<ROLE>_r2.json`:
```
{"role":"<ROLE>",
 "p": {...all concept ids + NEW keys...},
 "rebuttals":[{"to":"<role>","id":"<concept or NEW key>","text":"Arabic"}],
 "votes":{"NEW-explorer-1":"keep|drop", ...},
 "verdict":"Arabic, max 6 lines: your final position after hearing the others"}
```
Validate the JSON. Reply with ≤4 lines.
