import json,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from build_concepts import load_concepts,load_items,load_map,ORDER,QUIZ
C=load_concepts();I=load_items();M=load_map()
FIN=[e for e in ORDER if e not in QUIZ]
BM={};NEW={}
for p in ['ch0','minA','minB','ign','sed','metmass']:
    d=json.load(open(f'bank/map_{p}.json'));BM.update(d['map']);NEW.update(d['new'])
bankC=set(BM.values())
bad=[c for c in bankC if c not in C and c not in NEW]
print('bank items',len(BM),'bank concepts',len(bankC),'new',len(NEW),'bad ids',bad[:5])
ex_of={}
for k,c in M.items(): ex_of.setdefault(c,set()).add(I[k]['exam'])
print('\nexam | items(readable,in-course) | in bank% | seen in other finals% | other finals OR bank%')
tot=[0,0,0,0]
for e in FIN:
    its=[(k,c) for k,c in M.items() if I[k]['exam']==e and not c.startswith('U.')]
    inc=[(k,c) for k,c in its if C[c]['course_src']!='-' or c in bankC]
    n=len(inc); b=sum(c in bankC for k,c in inc)
    o=sum(bool(ex_of[c]-{e}-QUIZ) for k,c in inc)
    ob=sum((c in bankC) or bool(ex_of[c]-{e}-QUIZ) for k,c in inc)
    oos=len(its)-n
    tot=[tot[0]+n,tot[1]+b,tot[2]+o,tot[3]+ob]
    print(f'{e} | {n} (+{oos} old-course) | {100*b/n:.0f} | {100*o/n:.0f} | {100*ob/n:.0f}')
n,b,o,ob=tot
print(f'ALL | {n} | {100*b/n:.0f} | {100*o/n:.0f} | {100*ob/n:.0f}')
# per lesson for scope 0,1,2
for L in [['0','1','2'],['0','1','2','2s','3','4','5','6']]:
    its=[(k,c) for k,c in M.items() if I[k]['exam'] in FIN and not c.startswith('U.') and C[c]['lesson'] in L and (C[c]['course_src']!='-' or c in bankC)]
    print(L,len(its),'in bank %.0f%%'%(100*sum(c in bankC for k,c in its)/len(its)))
# concepts stats
pastC=set(c for c in M.values() if not c.startswith('U.'))
print('past concepts',len(pastC),'in bank',len(pastC&bankC),'past concepts old-course & not bank',sum(1 for c in pastC if C[c]['course_src']=='-' and c not in bankC))
print('bank-only concepts',len(bankC-pastC))
