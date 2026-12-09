import re,glob,os
p='/home/user/jassim/index.html';h=open(p,encoding='utf-8').read()
parts=[]
for f in sorted(glob.glob('/home/user/jassim/bk/items/*.js')):
    s=os.path.basename(f)[:-3]
    body=open(f,encoding='utf-8').read()
    body='\n'.join(l for l in body.split('\n') if not l.startswith('//'))
    parts.append(f'{s}:{body.strip()}')
blk='/*BKN>*/const BKN={'+',\n'.join(parts)+'};\n(()=>{const nz=t=>String(t).replace(/<[^>]+>/g,\'\').replace(/[\\s\\u064B-\\u0652.,،:؛؟?!«»"\'()…ـ\\-]/g,\'\');for(const s in BKN){const LL=({geo:LG,bio:LB,isl:LI,chem:LC,arab:LA,phys:LP,eng:LE})[s];if(!LL)continue;BKN[s].forEach(q=>{if(q.li==null||!LL[q.li])return;const Q=LL[q.li].quiz;if(Q.some(x=>nz(x.q)===nz(q.q)))return;Q.push({...q,src:\'note\'});});}})();/*<BKN*/\n'
if '/*BKN>*/' in h: h=re.sub(r'/\*BKN>\*/.*?/\*<BKN\*/\n',lambda m:blk,h,flags=re.S)
else: h=h.replace('/*PXINJ*/',blk+'/*PXINJ*/',1)
h=h.replace("q.src==='bank'?' · 🏦 بنك الأسئلة':''}","q.src==='bank'?' · 🏦 بنك الأسئلة':q.src==='note'?' · 📒 من المذكرة':''}")
open(p,'w',encoding='utf-8').write(h)
