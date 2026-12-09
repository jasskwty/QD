import re
p='/home/user/jassim/index.html';h=open(p,encoding='utf-8').read()
q=open('/home/user/jassim/px_q.js',encoding='utf-8').read()
blk='/*PXQ>*/'+q+'/*<PXQ*/\n'
if '/*PXQ>*/' in h: h=re.sub(r'/\*PXQ>\*/.*?/\*<PXQ\*/\n',lambda m:blk,h,flags=re.S)
else: h=h.replace('const PX={',blk+'const PX={',1)
open(p,'w',encoding='utf-8').write(h)
