import json,sys,os
sys.argv=[sys.argv[0],'60']
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
exec(open(f'{HERE}/backtest6.py').read().split("ROUNDS =")[0])
w=json.load(open(f'{HERE}/backtest6_K60.json'))['with_bank']['final_weights']
naive={f:0.0 for f in FEATS};naive['cnt']=1.0
nin=len(INCOURSE)
CUR={}
for name,ww in (('naive',naive),('learned',w)):
    row=[]
    for K in (30,60,100,150,200,len(CIDS)):
        row.append((K,round(100*mean_rec(FIN,ww,K))))
    print(name,row)
    CUR[name]=row

json.dump(CUR,open(f'{HERE}/curve.json','w'))
