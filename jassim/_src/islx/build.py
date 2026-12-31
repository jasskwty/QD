# يحدّث سنوات «🔥 جا» في isl_exam.html من نص أوراق الامتحانات (n/lm_isl.json)
# الاستخدام: python3 -I build.py /home/user/QD/jassim/isl_exam.html
import json,re,sys
P=sys.argv[1]; ROOT=P.rsplit('/',1)[0]
d=json.load(open(ROOT+'/n/lm_isl.json'))
EX=[('٢٠٢٤',2,8),('٢٠٢٢',16,22),('٢٠٢٠',23,29),('٢٠١٩',30,43),('٢٠١٧',44,50),('٢٠١٥',62,76),('ف١',9,15)]
def nz(s):
  s=re.sub('[ً-ٰٟـ]','',s);s=re.sub('[إأآٱ]','ا',s)
  return s.replace('ى','ي').replace('ة','ه').replace('ؤ','و').replace('ئ','ي')
TX={e:nz(' '.join(d[i-1] for i in range(a,b+1))) for e,a,b in EX}
def yrs(k):
  alts=[nz(a) for a in k.split('/')]
  return '، '.join(e for e,_,_ in EX if all(a in TX[e] for a in alts))
CK='ثلاث عشر|تمائم|طيرك|الفال|الكاهن|اربعين|التبرك|بالعلماء|الابراج|الساحر|لبيد|عجوه|الباطنه|قلبيه|يخيب|المصدر الثاني|نيسابور|اللقاء|التجاره|اصح كتاب|القرن الثالث|كفيف|هريره|الموبقات|النسيي|ثمانين|المرتد|الحبشه|عشيرته|الاقناع|الحباب|الخندق|العباس|سم الله|حنين|لا اب لي|عينين|ستين|يخل|الولي|المخطوبه|الرضاع|ام الزوجه|من النسب|بييه|للفراش|طاعه الزوج|المشترك|حسن الخلق|الصابرين|فدايي|خليله|تهادوا|لا يشكر|فرض كفايه|خالقهم|حمر النعم|خيريه|التطرف|الطمانينه'.split('|')
MK='الجامع الصحيح|الاشعث|سجستان|اجتنبوا|العرافه|صدقه|وقايه|الدفاعيه|المسير|غير المباشر|المطلقه|مستحب|المهر|افشوا|اسد الله|القراء|المجاهره'.split('|')
# سنوات الأحاديث مكتوبة يدوياً (قريناها بالعين لأن الـOCR خربان فيها)
L=open(P,encoding='utf-8').read().split('\n');ci=mi=hi=0;out=[];blk=''
for ln in L:
  if ln.startswith('const HD=['):blk='H'
  elif ln.startswith('const T=['):blk='T'
  elif ln.startswith('const C=['):blk='C'
  elif ln.startswith('const M=['):blk='M'
  elif ln.startswith('];'):blk=''
  if blk=='T':
    m=re.match(r"^(\['\d','[^']*','([^']*)',')([^']*)('\],?)$",ln)
    if m:ln=m.group(1)+yrs(m.group(2).split('|')[0])+m.group(4)
  elif blk=='C':
    m=re.match(r"^(\['\d','[^']*',\[[^\]]*\],')([^']*)(')(.*)$",ln)
    if m:ln=m.group(1)+yrs(CK[ci])+m.group(3)+m.group(4);ci+=1
  elif blk=='M':
    m=re.match(r"^(\['\d','[^']*',\[\[.*\]\],')([^']*)('\],?)$",ln)
    if m:ln=m.group(1)+yrs(MK[mi])+m.group(3);mi+=1
  out.append(ln)
assert ci==len(CK) and mi==len(MK),(ci,len(CK),mi,len(MK))
open(P,'w',encoding='utf-8').write('\n'.join(out))
print('ok',ci,mi)
