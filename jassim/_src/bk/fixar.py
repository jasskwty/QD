import re,json,itertools
AR='ء-ي'
H=re.compile('[ً-ْٰ]')
V=set()
import glob
for f in ['/home/user/jassim/index.html']+glob.glob('/home/user/jassim/lm/*/t*.txt')+glob.glob('/home/user/jassim/n/lm_*.json'):
    t=H.sub('',open(f,encoding='utf-8').read())
    V.update(re.findall('['+AR+']+',t))
SP={'هللا':'الله','باهلل':'بالله','وهللا':'والله','فاهلل':'فالله','تاهلل':'تالله','هلل':'لله','تعاىل':'تعالى','لله':'لله'}
def cands(w):
    idx=[m.start() for m in re.finditer('ال|أل|إل|آل',w)]
    for r in range(1,len(idx)+1):
        for comb in itertools.combinations(idx,r):
            s=list(w)
            for i in comb: s[i],s[i+1]=s[i+1],s[i]
            yield ''.join(s)
def fw(w):
    if w in SP: return SP[w]
    if w=='ال': return 'لا'
    if w in MAN: return MAN[w]
    if w[:1] in 'وفب' and w[1:] in MAN: return w[0]+MAN[w[1:]]
    if w in('وال','فال'): return w[0]+'لا'
    if 'هللا' in w: w=w.replace('هللا','الله')
    if w in V or not re.search('ال|أل|إل|آل',w): return w
    for c in cands(w):
        if c in V: return c
    # standalone
    w=re.sub(r'^([وفبك]?)اال',r'\1الا',w)
    if w=='إال': return 'إلا'
    if w=='أال': return 'ألا'
    return w
MAN={'داللة':'دلالة','ثالث':'ثلاث','ثالثة':'ثلاثة','بالء':'بلاء','البالد':'البلاد','طالسم':'طلاسم','قالدة':'قلادة','الشتمالهما':'لاشتمالهما','ألن':'لأن','ألنه':'لأنه','ألنها':'لأنها','ألنهم':'لأنهم','لإلنسان':'للإنسان','ألحد':'لأحد','ألربع':'لأربع','ألمر':'لأمر','سالمتها':'سلامتها','زالت':'زلات','محمال':'محملا','قائال':'قائلا','أخالقه':'أخلاقه','مالحظة':'ملاحظة','الإسالمي':'الإسلامي','الإسالمية':'الإسلامية','إسالم':'إسلام','عالم':'علام','الصالة':'الصلاة','صالة':'صلاة','الحالل':'الحلال','حالل':'حلال','عالقة':'علاقة','الثالثة':'الثلاثة','أخالق':'أخلاق','األخالق':'الأخلاق','إصالح':'إصلاح','اإلسالم':'الإسلام','السالم':'السلام','غالم':'غلام','غالماً':'غلاماً','والية':'ولاية','المالعنة':'الملاعنة','الطالق':'الطلاق','طالق':'طلاق','خالل':'خلال','الخالف':'الخلاف','جالله':'جلاله','إخالص':'إخلاص','الإخالص':'الإخلاص','كالهما':'كلاهما','الرجال':'الرجال','أال':'ألا','العالقة':'العلاقة','العالقات':'العلاقات','مثاال':'مثالا','رسوال':'رسولا','دليال':'دليلا','قليال':'قليلا','بدال':'بدلا','أوال':'أولا'}
def fixline(s):
    s=re.sub(r'(?<![^\s(«])[\u064b-\u0652]+','',s)
    s=s.replace('ـ','')
    s=re.sub(r'ا([إأآ])ل',r'ال\1',s)
    s=re.sub(r'،(?=['+AR+'])',' ',s)
    s=re.sub('['+AR+']+',lambda m:fw(m.group()),s)
    # merge split words "ف ي" -> "في"
    toks=s.split(' ');out=[]
    i=0
    while i<len(toks):
        if i+1<len(toks):
            a,b=toks[i],toks[i+1]; m=a+b
            ma=re.fullmatch('['+AR+']+',a); mb=re.fullmatch('['+AR+']+',b)
            if ma and mb and H.sub('',m) in V and (a not in V or b not in V or min(len(a),len(b))==1):
                out.append(m);i+=2;continue
        out.append(toks[i]);i+=1
    s=' '.join(out)
    s=s.replace('رسول ﷺ الله','رسول الله ﷺ')
    s=re.sub(r'(^|\s)([\u0621-\u064a]+)ﷺ',r'\1ﷺ \2',s)
    s=re.sub(r'\s+',' ',s).strip()
    return s
def tashk(s):
    L=len(re.findall('['+AR+']',s)) or 1
    return len(H.findall(s))/L
