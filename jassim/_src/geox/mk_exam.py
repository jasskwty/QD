# Builds the predicted geology exam page (geo_exam.html) from past exams + official bank.
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from build_concepts import load_concepts, load_items, load_map, ORDER, QUIZ

C = load_concepts(); I = load_items(); M = load_map()
FIN = [e for e in ORDER if e not in QUIZ]
LN = {'0': 'المقدمة', '1': 'المعادن ١', '2': 'المعادن ٢', '2s': 'التماثل', '3': 'النارية', '4': 'الرسوبية', '5': 'المتحولة', '6': 'التحرك الكتلي'}
RECENT = ['2022-2023', '2023-2024', '2025-2026']
LBL = {'2016-2017': '٢٠١٧', '2017-2018': '٢٠١٨', '2018-2019': '٢٠١٩', '2019-2020': '٢٠٢٠',
       'T2-old': 'نموذج قديم', '2021-2022': '٢٠٢٢', '2022-2023': '٢٠٢٣', '2023-2024': '٢٠٢٤', '2025-2026': '٢٠٢٦',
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
                    s=round(score, 2), qz=int('farwaniya-quiz' in ex), cp=-1, nw=0)

# ---------- learned model (weights from the 6-round backtest, 9 finals, top 33) ----------
BT = json.load(open(os.path.join(HERE, 'backtest9_K33.json'), encoding='utf-8'))
W = BT['with_bank']['final_weights']
POS = {e: i for i, e in enumerate(FIN)}
lsh = {}
for k, c in M.items():
    if I[k]['exam'] in FIN and c in C and not c.startswith('U.'):
        lsh[C[c]['lesson']] = lsh.get(C[c]['lesson'], 0) + 1
ntot = sum(lsh.values())
def model(cid):
    ex = exams.get(cid, set()); tr = [e for e in FIN if e in ex]; src = C[cid]['course_src']; b = len(bankC.get(cid, []))
    f = dict(cnt=len(tr) / len(FIN), rec=sum((POS[e] + 1) / len(FIN) for e in tr) / len(FIN),
             bank=1.0 if b else 0.0, bankn=min(b, 4) / 4, bold=1.0 if src == 'b' else 0.0,
             key=1.0 if src in ('k', 'q') else 0.0, quiz=1.0 if 'farwaniya-quiz' in ex else 0.0,
             lesson=lsh.get(C[cid]['lesson'], 0) / ntot * 8, old=1.0 if (src == '-' and not b) else 0.0)
    return sum(W.get(k, 0) * v for k, v in f.items())
def rankpct(d):
    ks = sorted(d, key=lambda k: d[k]); n = max(1, len(ks) - 1)
    return {k: i / n for i, k in enumerate(ks)}
MS = rankpct({k: model(k) for k in CON})

# ---------- the court (judge.json) ----------
JF = os.path.join(HERE, 'court', 'judge.json')
J = json.load(open(JF, encoding='utf-8')) if os.path.exists(JF) else None
if J:
    for x in J['new']:
        k = x['key']
        if k in CON or x.get('lesson') not in ('0', '1', '2', '2s', '3', '4', '5', '6'):
            continue
        CON[k] = dict(L=x['lesson'], t=x['idea'], ex=[], b=0, s=0, qz=0, cp=float(x.get('cp') or 0), nw=1)
    for k in CON:
        if k in J['p']:
            CON[k]['cp'] = J['p'][k]
    CS = rankpct({k: max(0.0, v['cp']) for k, v in CON.items()})
    MS.update({k: 0.0 for k in CON if k not in MS})
    for k, v in CON.items():  # judge: half the learned model, half the court
        v['s'] = round(10 * (0.5 * MS[k] + 0.5 * CS[k]), 2)
else:
    for k, v in CON.items():
        v['s'] = round(10 * MS[k], 2)

# ---------- question pool ----------
NOISE = re.compile(r'غير مقروء|OCR|غير واضح|تخمين|تقدير|مقطوع|\(رسم|بالشكل|الشكل|الصورة|المخطط|الرسم|الخريطة|\?\?|إجابة أولى')
SEC = {'mc': 'mc', 'tf': 'tf', 'term': 'term', 'complete': 'complete', 'why': 'why', 'odd': 'odd',
       'compare': 'compare', 'expect': 'expect', 'list': 'list', 'other': 'other', 'problem': 'other',
       'draw': 'draw', 'diagram': 'diagram'}
# draw / arrow-diagram items are text-answerable unless they point at a printed figure
NOISE_FIG = re.compile(r'غير مقروء|OCR|غير واضح|تخمين|تقدير|مقطوع|المقابل|الرسم|بالشكل|(يمثل|في|من|على) الشكل|المظلل|هذا القطاع|الصورة|الخريطة|\?\?|إجابة أولى|نص السؤال غير')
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
    nz = NOISE_FIG if t in ('draw', 'diagram') else NOISE
    if t in ('draw', 'diagram') and not re.match(r'(أكمل المخطط|ارسم|صمم مخطط|عندما)', q):
        return None  # needs the printed figure
    if not q or not a or nz.search(q + ' ' + a + ' ' + ' '.join(x.get('options') or [])):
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
if J:  # the court's new ideas (explorer, kept by the vote)
    for x in J['new']:
        k = x['key']
        if k not in CON:
            continue
        it = make(dict(type=x.get('type'), question=x.get('question'), answer=x.get('answer'),
                       options=x.get('options')), k, 'c', '')
        if it and (it[3], it[2]) not in seen:
            seen.add((it[3], it[2])); POOL.append(it)
# ---------- importance list (every idea, even with no usable question) ----------
RK = [[v['L'], v['t'], v['ex'], v['b'], v['s'], v['nw'], v['qz']] for k, v in CON.items()]
OLD = [[c['lesson'], c['concept'], [LBL[e] for e in FIN if e in exams.get(cid, set())]]
       for cid, c in C.items() if not c.get('unreadable') and c['course_src'] == '-' and not bankC.get(cid)
       and (exams.get(cid, set()) - QUIZ)]
LES = {}
for k, c in M.items():
    e = I[k]['exam']
    if e in FIN and c in C and not c.startswith('U.') and (C[c]['course_src'] != '-' or c in bankC):
        x = LES.setdefault(C[c]['lesson'], [0, 0]); x[0] += 1; x[1] += e == FIN[-1]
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
             bankOnly=sum(1 for v in CON.values() if not v['ex'] and v['b'] and not v['qz']),
             courtNew=sum(1 for v in CON.values() if v['nw']))
# 6-round iterative backtest + study-list curve
STATS['bt'] = [[r['round'], r['avg'], nb['avg'], [LBL[e] for e in r['targets']]]
               for r, nb in zip(BT['with_bank']['rounds'], BT['no_bank']['rounds'])]
STATS['btK'] = BT['with_bank']['K']
FW = os.path.join(HERE, 'fwd2526.json')
if os.path.exists(FW):
    STATS['f33'] = json.load(open(FW))
CV = os.path.join(HERE, 'curve.json')
if os.path.exists(CV):
    STATS['curve'] = json.load(open(CV))
if J:
    topc = sorted(((v, k) for k, v in J['p'].items() if k in CON and not k.startswith('NEW')), reverse=True)[:10]
    STATS['court'] = dict(round=J['round'], notes=J['notes'], dropped=J['dropped'],
                          top=[[CON[k]['t'], LN.get(CON[k]['L'], ''), round(100 * v)] for v, k in topc],
                          summary=[
        'أهم اكتشاف: الفكرة اللي جات بفاينلين ورا بعض رجعت بالفاينل اللي بعدهم <b>٢٤٪ بس</b> من المرات. يعني «جات السنة اللي فاتت» مو دليل إنها بتجي.',
        'الأربعة اتفقوا إنه ما في فكرة احتمالها أكثر من حوالي <b>٥٠٪</b>. أي أحد يقولك «هذا أكيد جاي» يبالغ.',
        'الفجوات اللي ممكن تفاجئك: <b>أنسجة الصخور النارية</b> (البورفيري والدقيق: ١٩ سؤال بالبنك وما جات كفكرة لحالها)، و<b>علّل الدرس اللي ما انسألت</b> (ملوحة المحيطات، التركيب الكيميائي ما يكفي لتمييز المعدن، الجبس والأنهيدريت)، وتعريف <b>المعدن</b> وتعريف <b>التحرك الكتلي</b>.',
        'قسم الرسم بالغالب واحد من: أشكال الصخور النارية، أو علامات النيم، أو قطاع الطغيان والانحسار، أو أوجه البلورة.',
        'تصحيح: <b>أول غلاف تكوّن = اليابس</b> حسب بنك الأسئلة الرسمي (صفحة ٦، سؤال ٧). صلّحته بموقعك.'])

DATA = json.dumps(dict(CON={k: [v['L'], v['t'], v['ex'], v['b'], v['s'], v['qz'], round(v['cp'], 2), v['nw']] for k, v in CON.items()},
                       POOL=POOL, STATS=STATS, RK=RK, OLD=OLD, LES=LES, LAST=LBL[FIN[-1]], NF=len(FIN)), ensure_ascii=False, separators=(',', ':'))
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
