import json,re
EMB="<script>if(window.self!==window.top)document.documentElement.classList.add('emb')</script><style>.emb .back{display:none}.emb header.top{padding-top:14px}</style>"
pages={}
for k in ['writing','tools']:
    h=open(f'/home/user/jassim/{k}.html',encoding='utf-8').read()
    if "classList.add('emb')" not in h:
        h=h.replace('</head>',EMB+'</head>',1)
        h=h.replace('<a class="btn fill" href="index.html">','<a class="btn fill" href="index.html#t-engW" target="_top">')
        open(f'/home/user/jassim/{k}.html','w',encoding='utf-8').write(h)
    pages[k]=h
js='/*QPG>*/const QPAGES='+json.dumps(pages,ensure_ascii=False).replace('</','<\\/')+';/*<QPG*/'
p='/home/user/jassim/index.html';s=open(p,encoding='utf-8').read()
if '/*QPG>*/' in s: s=re.sub(r'/\*QPG>\*/.*?/\*<QPG\*/',lambda m:js,s,flags=re.S)
else:
    a='/*BKN>*/';assert s.count(a)==1;s=s.replace(a,js+'\n'+a)
open(p,'w',encoding='utf-8').write(s);print('injected',len(js))
