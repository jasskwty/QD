# ⚖️ محكمة التوقع: جيولوجيا ١١ علمي، فاينل الفترة الأولى (الكويت، ٢٠٢٦/٢٠٢٧)

You are one of 4 judges in a "court" that decides which ideas will appear in the coming geology final. The final covers the WHOLE first-period course:
- 0: introduction and the origin of Earth
- 1: minerals 1 (definition, optical properties)
- 2: minerals 2 (hardness, cleavage, crystals)
- 2s: crystal symmetry
- 3: igneous
- 4: sedimentary
- 5: metamorphic
- 6: mass movement

Work dir: /tmp/claude-0/-home-user/dbdc17cd-1d4c-5ec4-8a40-298fc848b2ae/scratchpad/geox

## Evidence files (read what you need; grep the big ones)
- `court/concepts.tsv` (MAIN, read fully): one row per exam "idea". Columns:
  - `past_finals`: which of the 8 past finals asked it (2016-17 … 2023-24, plus T2-old).
  - `asked_in_quiz`
  - `bank_count`: how many questions in the OFFICIAL 2026/27 question bank test it.
  - `past_question_types`
  - `course_src`:
    - `b`: bold definition in the course
    - `k`: key point or علّل
    - `x`: slide text
    - `q`: course quiz
    - `-`: NOT in the current course (old curriculum)
    - `bank`: idea found only in the bank
- `lessons.json`: the current course content, the full curriculum.
  - Each lesson has slides. Each slide has `t` (title), `x` (explanation), `b` (bold definition) and `k` (key points).
- `court/bank_all.json`: the official 2026/27 bank, 470 questions with answers and concept ids. Big: grep or read parts.
- `court/past_all.json`: all 379 past exam questions with concept ids. Big: grep or read parts.
- `out_<exam>.json`: past exams. The `structure` field gives the section layout, counts and marks.

Facts already measured (don't recompute):
- The bank covers 88% of past-exam questions.
- The recent finals (2021-22, 2022-23, 2023-24) are smaller than the old ones, and have more types: odd, expect, compare, list, draw.

## Your output
Write `court/<ROLE>_r1.json` (valid JSON, UTF-8, ensure_ascii False; write it with `python3 -I`):
```
{"role": "<ROLE>",
 "p": {"<concept id>": <0..1 probability this idea appears in the coming final, in any question form>, ...},
 "argue": [{"id": "<concept id or NEW-n>", "claim": "short Arabic argument with evidence"}],
 "new_ideas": [{"key": "NEW-<ROLE>-<n>", "lesson": "0|1|2|2s|3|4|5|6", "idea": "Arabic idea", "type": "mc|tf|term|complete|why|compare|expect|odd|list", "question": "exam-style Arabic question", "options": ["..."] (mc only), "answer": "model answer (mc: the correct option text; tf: صحيحة/خطأ)", "source": "lesson index + slide title it comes from", "p": 0..1}],
 "notes": "Arabic summary of your position, max 8 lines"}
```
- Give `p` for EVERY concept whose course_src is not `-`, or whose bank_count > 0, so about 254 ids.
  - Calibrate: a real final has about 35–45 items. So the sum of p over all ideas should be about 40–55.
- Everything must come from the course content (lessons.json) or the bank. Never invent geology facts. Copy the course wording for answers.
- Arabic for all text.

## Roles (do YOUR role)
- **prosecutor (المدّعي)**: make the case for what WILL come. `argue`: your strongest 30 claims, with evidence (frequency, recency, bank weight, bold definition…).
- **skeptic (المشكك)**: attack the obvious ranking. `argue`: 15 ideas that are OVERRATED (old curriculum, figure-only, asked every year so maybe rested, etc.) and 15 that are UNDERRATED (bold definitions or key points in the course, big bank weight, never asked yet).
- **explorer (المستكشف)**: scan lessons.json slide by slide.
  - Find ideas NOT covered by any row in concepts.tsv. Check the bank too: grep bank_all.json.
  - Output 25–40 `new_ideas` that a setter could realistically ask. Prefer `b` definitions, `k` key points, comparisons and علّل in the course.
  - Each needs an exam-style question and a model answer in course wording.
  - `argue`: why the setter would pick them.
- **setter (واضع الامتحان)**: think like the Ministry setter.
  - From the `structure` fields and the past types, build the setter profile: sections, counts, type mix, lesson balance, and repetition habits (does last year's idea repeat?). Put it in `notes`.
  - In `argue`, write a full predicted paper in the 2023-24 layout. Each claim = one section, listing the concept ids you'd put there.
  - Your `p` must reflect that profile.

Finish by validating the JSON with `python3 -I -c "import json;json.load(open('court/<ROLE>_r1.json'))"`. Reply with ≤5 lines: counts and your 3 boldest calls.
