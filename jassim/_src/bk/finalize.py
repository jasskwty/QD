import json,re,sys
s=sys.argv[1]; o=json.load(open(s+'_q.json'))
HDR=re.compile(r'^(العقيدة|الحديث الشريف|السيرة والتراجم|الفقه|التهذيب|الثقافة الإسلامية|الوحدة|التمهيد)\b.{0,60}$|^\(أبو داود، النسائي')
drop=set(json.loads(sys.argv[2])) if len(sys.argv)>2 else set()
out=[];why={}
for i,x in enumerate(o):
    q=x['q'].strip(); a=x['a']
    a=a.split('\nإضاءة')[0]
    lines=[l for l in a.split('\n') if not HDR.match(l.strip())]
    a='\n'.join(lines).strip()
    r=None
    if re.search(r'(دلالة|المستفاد من)\s*(النص|النصوص|الحديث|الأحاديث|الموقف|الآية)',q) and re.search(r'(التالي|التالية|السابق|السابقة)',q):
        L=a.split('\n');txt=[];con=[]
        for l in L:
            (txt if ('«' in l or '»' in l or re.match(r'\s*(قال|قوله|عن |روى|لعن)',l) or (txt and not txt[-1].rstrip().endswith(('»',')','.')) and '«' in ''.join(txt) and '»' not in ''.join(txt))) else con).append(l)
        if txt and con and '«' in ''.join(txt):
            t=' '.join(txt).strip()
            if len(t)<420:
                q=re.sub(r'\s*(التالية|التالي|السابقة|السابق)\s*',' ',q).strip(' ؟?')+':\n'+t+'\n؟'
                q=q.replace('\n؟',' ؟') if False else q
                a='\n'.join(con).strip()
    if i in drop: r='manual'
    elif not a: r='empty'
    elif re.search(r'(التالي|التالية|السابق|السابقة)\s*[؟?:]?\s*$',q) and '«' not in q: r='ref'
    elif re.search(r'(التالي|التالية)\s*[؟?:]',q) and len(a)<120 and '«' not in a: r='ref2'
    elif len(a)>650: r='long'
    elif re.search('[ً-ْ]{3}',q): r='verse'
    if r: why[i]=r;continue
    q=re.sub(r'^(ما هو تعريف تعريف)','ما هو تعريف',q)
    out.append({'i':i,'li':x['li'],'k':'why','q':q,'a':a})
json.dump(out,open(s+'_f.json','w'),ensure_ascii=False,indent=0)
from collections import Counter
print(len(out),Counter(why.values()))
