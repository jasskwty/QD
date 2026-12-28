# 200 honest rounds: weights are chosen only on the OTHER finals, then scored on the hidden one.
import sys,json,random
sys.argv=['x','33']
exec(open('backtest20.py').read().split("GRID =")[0])
import ex2425 as Z
E=Z.E
for c in set(Z.ITEMS):
    if c not in C:
        C[c]=dict(id=c,lesson=c.split('.')[1][1:],concept='new',course_src='x',unreadable=False);CIDS.append(c)
    exams.setdefault(c,set()).add(E)
INCOURSE|=set(Z.ITEMS)
FIN.insert(FIN.index('2025-2026'),E);TGT[E]=list(Z.ITEMS)
for e in FIN:
    if e!=E: TGT[e]=[c for k,c in M.items() if I[k]['exam']==e and c in INCOURSE and not c.startswith('U.')]
POS.update({e:i for i,e in enumerate(FIN)})
FCACHE.clear();UNI.clear()
T8=[e for e in FIN if e not in('T2-old','2016-2017')];assert len(T8)==8
CIDS=[c for c in CIDS if c in INCOURSE and not c.startswith('U.')]
seen=lambda c,t:bool(exams.get(c,set())-{t}) or bool(bankn.get(c))
if __name__=='__main__' :
    cei={t:sum(seen(c,t) for c in TGT[t])/len(TGT[t]) for t in T8}
    for t in T8: print(t,len(TGT[t]),'ceiling',round(100*cei[t]),'U',len([c for c in CIDS if seen(c,t)]))
    print('CEILING mean',round(100*sum(cei.values())/8,1))
    rng=random.Random(200);Ks=[33,60,100,150,175,200,225,250,275,330]
    W=[{f:(1.0 if f=='cnt' else 0.0) for f in FEATS}]
    while len(W)<200: W.append({f:rng.choice([0,0,.25,.5,1,2,3]) for f in FEATS}|{'cnt':rng.choice([.5,1,2,3])})
    res={}
    import time;t0=time.time()
    S={}
    for K in Ks:
        S[K]=[{e:recall(e,w,K) for e in FIN} for w in W]
    for K in Ks:
        sc={}
        for t in T8:
            b=max(range(200),key=lambda i:sum(S[K][i][e] for e in FIN if e!=t))
            sc[t]=S[K][b][t]
        peek=max(sum(s[t] for t in T8)/8 for s in S[K])
        res[K]=dict(avg=round(100*sum(sc.values())/8,1),peek=round(100*peek,1),per={t:round(100*v) for t,v in sc.items()});print(K,res[K])
    json.dump(dict(ceiling={t:round(100*v,1) for t,v in cei.items()},K=res),open('bt200.json','w'),ensure_ascii=False,indent=1);print(time.time()-t0)
    for t in T8: print(t,'missing',[ (c,C[c]['concept'][:50]) for c in TGT[t] if not seen(c,t)])
