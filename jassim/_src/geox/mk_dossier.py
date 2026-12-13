import json,os,sys
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
from build_concepts import load_concepts,load_items,load_map,ORDER,QUIZ
C=load_concepts();I=load_items();M=load_map()
FIN=[e for e in ORDER if e not in QUIZ]
B={};BM={}
for p in ['ch0','minA','minB','ign','sed','metmass']:
    d=json.load(open(f'{HERE}/bank/bank_{p}.json')); [B.__setitem__(x['id'],x) for x in (d['items'] if isinstance(d,dict) else d)]
    m=json.load(open(f'{HERE}/bank/map_{p}.json')); BM.update(m['map'])
    for k,v in m['new'].items():
        if k not in C: C[k]=dict(id=k,lesson=str(v['lesson']),concept=v['text'],course_src='bank',unreadable=False)
ex={};ty={}
for k,c in M.items(): ex.setdefault(c,set()).add(I[k]['exam']); ty.setdefault(c,[]).append(I[k]['type'])
bn={}
for k,c in BM.items(): bn[c]=bn.get(c,0)+1
L=['id\tlesson\tconcept\tpast_finals(years)\tasked_in_quiz\tbank_count\tpast_question_types\tcourse_src']
for cid,c in C.items():
    if c.get('unreadable'): continue
    e=ex.get(cid,set()); f=[x for x in FIN if x in e]
    if not f and not bn.get(cid) and 'farwaniya-quiz' not in e: continue
    L.append('\t'.join([cid,c['lesson'],c['concept'],','.join(f) or '-', 'yes' if 'farwaniya-quiz' in e else '-', str(bn.get(cid,0)), ','.join(sorted(set(ty.get(cid,[])))) or '-', c['course_src']]))
open(f'{HERE}/court/concepts.tsv','w').write('\n'.join(L)+'\n')
bank=[dict(id=k,concept=c,lesson=B[k]['lesson'],type=B[k]['type'],q=B[k]['question'],a=B[k].get('answer'),o=B[k].get('options')) for k,c in BM.items()]
json.dump(bank,open(f'{HERE}/court/bank_all.json','w'),ensure_ascii=False,indent=0)
past=[dict(exam=I[k]['exam'],q_no=I[k]['q_no'],concept=c,lesson=I[k]['lesson'],type=I[k]['type'],q=I[k]['question'],a=I[k]['answer']) for k,c in M.items()]
json.dump(past,open(f'{HERE}/court/past_all.json','w'),ensure_ascii=False,indent=0)
print(len(L)-1,'concepts',len(bank),'bank',len(past),'past')
