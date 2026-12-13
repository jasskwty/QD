# Builds the predicted geology exam page (geo_exam.html) from past exams + official bank.
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from build_concepts import load_concepts, load_items, load_map, ORDER, QUIZ

C = load_concepts(); I = load_items(); M = load_map()
FIN = [e for e in ORDER if e not in QUIZ]
RECENT = ['2021-2022', '2022-2023', '2023-2024']
LBL = {'2016-2017': '٢٠١٧', '2017-2018': '٢٠١٨', '2018-2019': '٢٠١٩', '2019-2020': '٢٠٢٠',
       'T2-old': 'نموذج قديم', '2021-2022': '٢٠٢٢', '2022-2023': '٢٠٢٣', '2023-2024': '٢٠٢٤',
       'farwaniya-quiz': 'كويز الفروانية'}

PARTS = ['ch0', 'minA', 'minB', 'ign', 'sed', 'metmass']
B = {}; BM = {}
for p in PARTS:
    d = json.load(open(os.path.join(HERE, 'bank', f'bank_{p}.json'), encoding='utf-8'))
    for x in (d['items'] if isinstance(d, dict) else d):
        B[x['id']] = x
    m = json.load(open(os.path.join(HERE, 'bank', f'map_{p}.json'), encoding='utf-8'))
    BM.update(m['map'])
    for cid, v in m['new'].items():
        if cid not in C:
            C[cid] = dict(id=cid, lesson=str(v['lesson']), concept=v['text'], course_src='bank', unreadable=False)

bankC = {}
for k, c in BM.items():
    bankC.setdefault(c, []).append(k)
exams = {}
for k, c in M.items():
    exams.setdefault(c, set()).add(I[k]['exam'])

# ---------- concept stats ----------
CON = {}
for cid, c in C.items():
    if c.get('unreadable'):
        continue
    ex = exams.get(cid, set())
    fin = [e for e in FIN if e in ex]
    b = len(bankC.get(cid, []))
    if not fin and not b and 'farwaniya-quiz' not in ex:
        continue
    if c['course_src'] == '-' and not b:
        continue  # old curriculum, not in the current bank
    r = sum(e in RECENT for e in fin)
    score = len(fin) + r + (2 if b else 0) + 0.3 * min(b, 3) + (0.5 if 'farwaniya-quiz' in ex else 0)
    CON[cid] = dict(L=c['lesson'], t=c['concept'], ex=[LBL[e] for e in fin], b=b,
                    s=round(score, 2), qz=int('farwaniya-quiz' in ex))

# ---------- question pool ----------
NOISE = re.compile(r'غير مقروء|OCR|غير واضح|تخمين|تقدير|مقطوع|\(رسم|بالشكل|الشكل|الصورة|المخطط|الرسم|الخريطة|\?\?|إجابة أولى')
SEC = {'mc': 'mc', 'tf': 'tf', 'term': 'term', 'complete': 'complete', 'why': 'why', 'odd': 'odd',
       'compare': 'compare', 'expect': 'expect', 'list': 'other', 'other': 'other', 'problem': 'other'}
LET = {'أ': 0, 'ب': 1, 'ج': 2, 'د': 3, 'a': 0, 'b': 1, 'c': 2, 'd': 3}


def clean_q(q, t):
    q = re.sub(r'^\s*(المصطلح العلمي|علل|عللي)\s*[:：]\s*', '', q.strip())
    q = re.sub(r'\s*\(\s*ص\s*[\d\-–]+\s*\)|\s+ص\s*\d+\s*$', '', q)
    return q.strip()


def tf_val(a):
    a = a.strip()
    if re.match(r'^(✓|صح|صحيح)', a):
        return 1, ''
    if re.match(r'^(✗|خطأ|خطا|غير صحيح)', a):
        m = re.search(r'[\(:：](.+)$', a)
        note = m.group(1).strip(' )') if m else ''
        note = re.sub(r'^خطأ\s*[:：]?\s*', '', note)
        return 0, note
    return None, ''


def make(x, cid, src, exl):
    t = SEC.get(x['type'])
    if not t:
        return None
    q = clean_q(x.get('question') or '', t)
    a = x.get('answer')
    a = '' if a is None else str(a).strip()
    if not q or not a or NOISE.search(q + ' ' + a + ' ' + ' '.join(x.get('options') or [])):
        return None
    if t == 'mc':
        o = [str(s).strip() for s in (x.get('options') or []) if str(s).strip()]
        if len(o) < 3:
            return None
        if a in o:
            ai = o.index(a)
        elif a[:1] in LET and len(a) <= 2:
            ai = LET[a[:1]]
        else:
            hits = [i for i, s in enumerate(o) if s and (s in a or a in s)]
            if len(hits) != 1:
                return None
            ai = hits[0]
        if ai >= len(o):
            return None
        return [cid, 'mc', 'mc', q, o, ai, '', src, exl]
    if t == 'tf':
        v, note = tf_val(a)
        if v is None:
            return None
        return [cid, 'tf', 'tf', q, None, v, note, src, exl]
    return [cid, 'txt', t, q, None, a, '', src, exl]


POOL = []
seen = set()
for k, c in BM.items():  # bank first (official 2026/27 wording)
    if c not in CON:
        continue
    it = make(B[k], c, 'b', '')
    if it and (it[3], it[2]) not in seen:
        seen.add((it[3], it[2])); POOL.append(it)
for k, c in M.items():
    if c not in CON:
        continue
    x = I[k]
    it = make(x, c, 'p', LBL[x['exam']])
    if it and (it[3], it[2]) not in seen:
        seen.add((it[3], it[2])); POOL.append(it)
# drop concepts that ended with no usable question
have = {p[0] for p in POOL}
CON = {k: v for k, v in CON.items() if k in have}

# ---------- honest numbers ----------
def pct(a, b):
    return round(100 * a / b) if b else 0

rows = []
tot = [0, 0, 0, 0]
for e in FIN:
    its = [c for k, c in M.items() if I[k]['exam'] == e and not c.startswith('U.')
           and (C[c]['course_src'] != '-' or c in bankC)]
    n = len(its)
    b = sum(c in bankC for c in its)
    o = sum(bool(exams[c] - {e} - QUIZ) for c in its)
    ob = sum((c in bankC) or bool(exams[c] - {e} - QUIZ) for c in its)
    rows.append([LBL[e], n, pct(b, n), pct(o, n), pct(ob, n)])
    tot = [tot[0] + n, tot[1] + b, tot[2] + o, tot[3] + ob]
# forward test: recent exams predicted only from earlier finals
fwd = []
for e in RECENT:
    before = set(FIN[:FIN.index(e)])
    its = [c for k, c in M.items() if I[k]['exam'] == e and not c.startswith('U.')]
    fwd.append([LBL[e], pct(sum(bool(exams[c] & before) for c in its), len(its)),
                pct(sum(bool(exams[c] & before) or c in bankC for c in its), len(its))])
STATS = dict(nFin=len(FIN), nPast=len(I), nBank=len(B), nCon=len(CON),
             bank=pct(tot[1], tot[0]), loo=pct(tot[2], tot[0]), both=pct(tot[3], tot[0]),
             rows=rows, fwd=fwd,
             bankOnly=sum(1 for v in CON.values() if not v['ex'] and v['b'] and not v['qz']))

DATA = json.dumps(dict(CON={k: [v['L'], v['t'], v['ex'], v['b'], v['s'], v['qz']] for k, v in CON.items()},
                       POOL=POOL, STATS=STATS), ensure_ascii=False, separators=(',', ':'))
tpl = open(os.path.join(HERE, 'exam_tpl.html'), encoding='utf-8').read()
out = tpl.replace('/*__DATA__*/', 'const D=' + DATA + ';')
dst = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'geo_exam.html')
open(dst, 'w', encoding='utf-8').write(out)

import collections
print('concepts', len(CON), 'pool', len(POOL), 'bytes', len(out))
print('by lesson', collections.Counter(v['L'] for v in CON.values()))
print('pool kinds', collections.Counter(p[2] for p in POOL))
print('pool kinds L012', collections.Counter(p[2] for p in POOL if CON[p[0]]['L'] in ('0', '1', '2')))
print('STATS', json.dumps(STATS, ensure_ascii=False))
