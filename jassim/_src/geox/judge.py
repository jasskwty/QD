# The judge: merges the 4 court judges (round 2 if present, else round 1) into court/judge.json
import json, os, statistics
HERE = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(HERE, 'court')
ROLES = ['prosecutor', 'skeptic', 'explorer', 'setter']
AR = {'prosecutor': 'المدّعي', 'skeptic': 'المشكك', 'explorer': 'المستكشف', 'setter': 'واضع الامتحان'}
r1 = {}; r2 = {}
for r in ROLES:
    for rd, store in (('r1', r1), ('r2', r2)):
        f = os.path.join(D, f'{r}_{rd}.json')
        if os.path.exists(f):
            store[r] = json.load(open(f, encoding='utf-8'))
final = {r: (r2.get(r) or r1.get(r)) for r in ROLES if (r2.get(r) or r1.get(r))}

def num(x):
    try:
        return max(0.0, min(1.0, float(x)))
    except Exception:
        return None

# probability per id = mean over judges that rated it
ps = {}
for r, d in final.items():
    for k, v in (d.get('p') or {}).items():
        v = num(v)
        if v is not None:
            ps.setdefault(k, {})[r] = v
P = {k: round(statistics.mean(v.values()), 3) for k, v in ps.items()}

# explorer's new ideas: keep when most voters say keep (explorer r1 counts as a keep)
ideas = {x['key']: dict(x, by=AR[r]) for r in ROLES for x in (r1.get(r, {}).get('new_ideas') or []) if x.get('key')}
votes = {}
for r, d in r2.items():
    for k, v in (d.get('votes') or {}).items():
        votes.setdefault(k, {})[r] = v
kept = []
for k, x in ideas.items():
    v = votes.get(k, {})
    keep = sum(1 for s in v.values() if s == 'keep'); drop = sum(1 for s in v.values() if s == 'drop')
    if not v or keep > drop:
        x = dict(x, votes=f'{keep}/{keep + drop}' if v else 'r1', cp=P.get(k, num(x.get('p')) or 0.2))
        kept.append(x)

# merge duplicates found by more than one judge (same lesson + similar question or answer); explorer's wording wins
import difflib, re as _re
def _n(t): return _re.sub(r'[^\w]+', ' ', str(t or '')).strip()
kept.sort(key=lambda x: (0 if x['key'].startswith('NEW-explorer') else 1, x['key']))
uniq = []
for x in kept:
    dup = None
    for u in uniq:
        if u.get('lesson') != x.get('lesson'): continue
        qa = difflib.SequenceMatcher(None, _n(u.get('question')), _n(x.get('question'))).ratio()
        aa = difflib.SequenceMatcher(None, _n(u.get('answer')), _n(x.get('answer'))).ratio()
        if qa > 0.6 or (aa > 0.8 and len(_n(x.get('answer'))) > 3) or difflib.SequenceMatcher(None, _n(u.get('idea')), _n(x.get('idea'))).ratio() > 0.7:
            dup = u; break
    if dup:
        dup['cp'] = max(dup['cp'], x['cp']); dup.setdefault('also', []).append(x['key'])
    else:
        uniq.append(x)
merged = len(kept) - len(uniq); kept = uniq

notes = {AR[r]: (r2.get(r, {}).get('verdict') or r1.get(r, {}).get('notes') or '') for r in final}
reb = []
for r, d in r2.items():
    for x in (d.get('rebuttals') or [])[:3]:
        reb.append(dict(by=AR[r], to=AR.get(x.get('to'), x.get('to')), text=x.get('text', '')))
out = dict(round='r2' if len(r2) == 4 else ('mixed' if r2 else 'r1'), judges=[AR[r] for r in final],
           p=P, spread={k: round(max(v.values()) - min(v.values()), 2) for k, v in ps.items() if len(v) > 1},
           new=kept, dropped=len(ideas) - len(kept) - merged, merged=merged, notes=notes, rebuttals=reb)
json.dump(out, open(os.path.join(D, 'judge.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('round', out['round'], 'judges', len(final), 'rated ids', len(P), 'new kept', len(kept), 'dropped', out['dropped'], 'merged', merged)
print('sum p (existing ids)', round(sum(v for k, v in P.items() if not k.startswith('NEW')), 1))
top = sorted(((v, k) for k, v in P.items()), reverse=True)[:15]
print('top', top)
