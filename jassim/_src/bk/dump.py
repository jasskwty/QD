import pymupdf,re,sys,json
U='/root/.claude/uploads/dbdc17cd-1d4c-5ec4-8a40-298fc848b2ae/'
F={'chem':'e44df412-a8192da74bc2512a7a749d1ca8c0049b.pdf','phys':'42ab9164-e66297e639c11b7c9ed913ea7c527b05.pdf','isl':'ba2890b3-d6b20974a43c2807e4909479b2ff243d.pdf','arab':'fad6d5c9-25dbc1853862186fb0561d0b2c18185d.pdf'}
AR='ء-يـ'
def fix(t):
    t=re.sub('ـ+','',t)
    t=re.sub(r'ا([إأآ])ل',r'ال\1',t)
    return t
for s,f in F.items():
    d=pymupdf.open(U+f);out=[]
    for i,p in enumerate(d):
        t=fix('\n'.join(' '.join(b[4].split()) for b in p.get_text('blocks',sort=True)))
        t='\n'.join(l for l in t.split('\n') if l.strip() and 'U U L A' not in l and 'محفوظة' not in l and '2027' not in l)
        out.append(t)
    json.dump(out,open(f'/home/user/jassim/bk/{s}.json','w'),ensure_ascii=False)
    open(f'/home/user/jassim/bk/{s}.txt','w').write(''.join(f'\n=====P{i+1}\n'+t for i,t in enumerate(out)))
    print(s,len(out),sum(map(len,out)))
