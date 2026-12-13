# 6-round iterative backtest: each round hides 4 finals, predicts them from the rest,
# then re-fits the feature weights on everything seen so far (online learning).
import json, os, sys, itertools, hashlib
UNI = {}
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from build_concepts import load_concepts, load_items, load_map, ORDER, QUIZ

C = load_concepts(); I = load_items(); M = load_map()
FIN = [e for e in ORDER if e not in QUIZ]
BM = {}
for p in ['ch0', 'minA', 'minB', 'ign', 'sed', 'metmass']:
    m = json.load(open(f'{HERE}/bank/map_{p}.json')); BM.update(m['map'])
    for k, v in m['new'].items():
        C.setdefault(k, dict(id=k, lesson=str(v['lesson']), concept=v['text'], course_src='bank', unreadable=False))
bankn = {}
for k, c in BM.items():
    bankn[c] = bankn.get(c, 0) + 1
exams = {}
for k, c in M.items():
    exams.setdefault(c, set()).add(I[k]['exam'])
CIDS = [c for c in C if not c.startswith('U.')]
INCOURSE = {c for c in CIDS if C[c]['course_src'] != '-' or bankn.get(c)}
# target items per exam: readable + in current course
TGT = {e: [c for k, c in M.items() if I[k]['exam'] == e and c in INCOURSE] for e in FIN}
POS = {e: i for i, e in enumerate(FIN)}

FEATS = ['cnt', 'rec', 'bank', 'bankn', 'bold', 'key', 'quiz', 'lesson', 'old', 'last']
def feats(c, train):
    ex = exams.get(c, set())
    tr = [e for e in train if e in ex]
    src = C[c]['course_src']
    return dict(cnt=len(tr) / len(train),
                rec=sum((POS[e] + 1) / len(FIN) for e in tr) / len(train),
                bank=1.0 if bankn.get(c) else 0.0,
                bankn=min(bankn.get(c, 0), 4) / 4,
                bold=1.0 if src == 'b' else 0.0,
                key=1.0 if src in ('k', 'q') else 0.0,
                quiz=1.0 if 'farwaniya-quiz' in ex else 0.0,
                lesson=0.0,  # filled below
                old=1.0 if (src == '-' and not bankn.get(c)) else 0.0,
                last=0.0)

FCACHE = {}
def table(target):
    if target in FCACHE: return FCACHE[target]
    train = [e for e in FIN if e != target]
    F = {c: feats(c, train) for c in CIDS}
    # lesson weight = share of training items from that lesson
    tot = {}; n = 0
    for e in train:
        for c in TGT[e]:
            tot[C[c]['lesson']] = tot.get(C[c]['lesson'], 0) + 1; n += 1
    prev = [e for e in FIN[:FIN.index(target)]][-1:] if FIN.index(target) else []
    for c in CIDS:
        F[c]['lesson'] = tot.get(C[c]['lesson'], 0) / n * 8
        F[c]['last'] = 1.0 if prev and prev[0] in exams.get(c, set()) else 0.0
    FCACHE[target] = F
    return F

def recall(target, w, K):
    F = table(target)
    # universe = ideas known WITHOUT the target exam (other finals, quiz, bank); ties broken by a fixed hash
    U = UNI.get(target)
    if U is None:
        U = UNI[target] = [c for c in CIDS if (exams.get(c, set()) - {target}) or bankn.get(c)]
    sc = sorted(U, key=lambda c: (-sum(w[f] * F[c][f] for f in FEATS), hashlib.md5(c.encode()).hexdigest()))
    top = set(sc[:K])
    items = TGT[target]
    return sum(c in top for c in items) / len(items)

def mean_rec(targets, w, K):
    return sum(recall(e, w, K) for e in targets) / len(targets)

GRID = {f: [-2, -1, -0.5, 0, 0.25, 0.5, 1, 2, 3, 5] for f in FEATS}
def fit(targets, w0, K, allow_bank=True):
    w = dict(w0); best = mean_rec(targets, w, K)
    for _ in range(4):
        improved = False
        for f in FEATS:
            if f in ('bank', 'bankn') and not allow_bank: continue
            for v in GRID[f]:
                t = dict(w, **{f: v}); r = mean_rec(targets, t, K)
                if r > best + 1e-9: best, w, improved = r, t, True
        if not improved: break
    return w, best

ROUNDS = [[0, 2, 4, 6], [1, 3, 5, 8], [0, 1, 7, 8], [2, 3, 5, 6], [4, 6, 7, 8], [0, 3, 5, 8]]
K = int(sys.argv[1]) if len(sys.argv) > 1 else 60
out = {}
for track, allow in (('with_bank', True), ('no_bank', False)):
    w = {f: 0.0 for f in FEATS}; w['cnt'] = 1.0  # round 1 starts naive: frequency only
    seen = []; log = []
    for r, idx in enumerate(ROUNDS, 1):
        tg = [FIN[i] for i in idx]
        per = {e: round(100 * recall(e, w, K)) for e in tg}
        avg = round(sum(per.values()) / 4)
        seen += tg
        w_new, fit_score = fit(seen, w, K, allow)
        log.append(dict(round=r, targets=tg, recall=per, avg=avg, weights_used=w,
                        learned_after={k: v for k, v in w_new.items() if v}))
        w = w_new
    final_w, _ = fit(FIN, w, K, allow)
    out[track] = dict(K=K, rounds=log, final_weights=final_w)
    print(f'== {track} (study top {K} of {len(CIDS)} ideas) ==')
    for L in log:
        print(f"R{L['round']}: avg {L['avg']}% | " + ', '.join(f"{e}:{v}" for e, v in L['recall'].items()))
    print('final weights', {k: v for k, v in final_w.items() if v})
# also: the plain current-page score (bank-aware hand score) as a reference
json.dump(out, open(f'{HERE}/backtest9_K{K}.json', 'w'), ensure_ascii=False, indent=1)
