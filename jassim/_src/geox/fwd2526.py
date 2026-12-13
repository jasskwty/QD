# Honest forward test: predict 2025-26 using only finals up to 2023-24 (no bank: the 2026/27 bank copies 2025-26).
import sys, json, hashlib, collections
sys.argv=['x','33']
exec(open('backtest9.py').read().split("GRID =")[0])
T='2025-2026'; items=TGT[T]; n=len(items)
train=[e for e in FIN if e!=T]
F=table(T)
U=[c for c in CIDS if (exams.get(c,set())-{T})]
def rank(w):
    return sorted(U,key=lambda c:(-sum(w.get(f,0)*F[c][f] for f in FEATS),hashlib.md5(c.encode()).hexdigest()))
bt=json.load(open('backtest9_K33.json'))
WS={'naive cnt':{'cnt':1},'learned no_bank':bt['no_bank']['final_weights'],
    'cnt+rec':{'cnt':1,'rec':1},'cnt+bold':{'cnt':1,'bold':0.5},'cnt+last':{'cnt':1,'last':0.5}}
# lesson shares from training finals
sh=collections.Counter(C[c]['lesson'] for e in train for c in TGT[e])
tot=sum(sh.values())
def quota(r,K=33):
    q={l:round(K*v/tot) for l,v in sh.items()}
    out=[];cnt=collections.Counter()
    for c in r:
        L=C[c]['lesson']
        if cnt[L]<q.get(L,0): out.append(c);cnt[L]+=1
        if len(out)>=K:break
    return out
for name,w in WS.items():
    r=rank(w)
    h=lambda top:sum(c in set(top) for c in items)
    print(f'{name:16s} top33 {h(r[:33])}/{n}  quota33 {h(quota(r))}/{n}  top60 {h(r[:60])}  top100 {h(r[:100])}')
print('target lessons',collections.Counter(C[c]['lesson'] for c in items))
print('quota',{l:round(33*v/tot) for l,v in sorted(sh.items())})
r=rank(WS['learned no_bank']); r0=rank(WS['naive cnt'])
h=lambda top:sum(c in set(top) for c in items)
json.dump(dict(n=n,naive=h(r0[:33]),learned=h(r[:33]),top100=h(r[:100]),known=sum(bool(exams.get(c,set())-{T}) for c in items)),open('fwd2526.json','w'))
