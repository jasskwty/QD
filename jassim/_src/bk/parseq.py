import json,re,sys
from fixar import fixline,tashk
s=sys.argv[1]; P=json.load(open(s+'.json'))
MAP=json.loads(sys.argv[2])  # [[startpage,li],...]
def li_of(p):
    r=None
    for a,l in MAP:
        if p>=a:r=l
    return r
items=[];cur=None
JUNK=re.compile(r'QR code|^\d+$|تدرب وتفوق|جاوب على أهم|ممكن أن يأتي السؤال|A qr code|Description automatically')
for pi,t in enumerate(P):
    p=pi+1
    if li_of(p) is None: continue
    for line in t.split('\n'):
        if JUNK.search(line): continue
        parts=re.split(r'(?:^|\s)Q\s*',line)
        if len(parts)>1 or line.startswith('Q'):
            pre=parts[0]
            if cur and pre.strip(): cur['a'].append(pre)
            for seg in parts[1:]:
                cur={'p':p,'li':li_of(p),'q':seg,'a':[]};items.append(cur)
        elif cur: cur['a'].append(line)
out=[]
for it in items:
    q=fixline(it['q']); a=[fixline(x) for x in it['a']]
    # split question/answer inside q line
    m=re.match(r'(.+[؟?])\s*(.*)$',q) or re.match(r'(.+?:)\s*(.*)$',q)
    if m and m.group(2): q,a=m.group(1),[m.group(2)]+a
    while a and re.fullmatch(r'.*[؟?]\s*',a[0]) and len(a)>1: q=q+' '+a.pop(0)
    if re.fullmatch(r'(علل|عل)( ما يأتي)?\s*[:\-]?\s*',q) and a: q='علل: '+a.pop(0)
    a=[x for x in a if x and tashk(x)<0.2]
    out.append({'p':it['p'],'li':it['li'],'q':q,'a':'\n'.join(a)})
json.dump(out,open(s+'_q.json','w'),ensure_ascii=False,indent=0)
print(len(out))
