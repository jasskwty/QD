import re
h=open('/home/user/jassim/gh.html',encoding='utf-8').read()
# صالة الألعاب حق جاسم بس: تنشال من هالنسخة
h=re.sub(r'<!--ARC>-->.*?<!--<ARC-->|/\*ARC>\*/.*?/\*<ARC\*/','',h,flags=re.S)
def rep(a,b,cnt=1):
    global h
    n=h.count(a)
    assert (n==cnt if cnt else n>=1),(a[:60],n);h=h.replace(a,b)
rep("const ME={name:'جاسم',full:'جاسم القناعي',cls:'١١ع/٢'};","")
k=h.rfind('<script>',0,h.index('const RULES='))+len('<script>')
h=h[:k]+"const FP=(()=>{try{return JSON.parse(localStorage.getItem('f_prof')||'null')}catch(e){return null}})();const ME=FP?{name:FP.name,full:FP.name,cls:FP.cls||'١١ علمي'}:{name:'بطل',full:'بطل',cls:'١١ علمي'};\n"+h[k:]
rep("الطالب اسمه جاسم القناعي (صف ١١ع/٢)، وهذا موقعه الخاص.","الطالب اسمه ${ME.name} (صف ${ME.cls})، وهذا موقعه الخاص.${FP?' '+FP.desc:''}")
rep("<span>جاسم<b>${SUBN","<span>${ME.name}<b>${SUBN")
h=h.replace("بطيء الاستيعاب اسمه جاسم","اسمه ${ME.name}")
for a in ["شرح جاسم","اسمه جاسم","يا جاسم","جواب جاسم","أخطاء جاسم","(جاسم)","هلا جاسم","لجاسم"]:
    h=h.replace(a,a.replace('جاسم','${ME.name}'))
h=h.replace("عالم جاسم","عالم الدراسة")
h=h.replace("||'جاسم')","||'بطل')")
h=h.replace("نفَس عميق يا ${ME.name}","نفَس عميق").replace("بالتوفيق يا ${ME.name}","بالتوفيق")
rep("مسوي بحب لـ ${ME.full} 💙","© حقوق الطبع والنشر: جاسم القناعي · نسخة ${ME.name} · <button class=\"lnk\" onclick=\"if(confirm('تعيد الأسئلة وترتيب الجدول؟')){localStorage.removeItem('f_prof');location.reload()}\">غيّر إجاباتك</button>")
rep("$('#lt').onclick=letter;","{const x=$('#lt');x&&x.remove();}")
rep("let p=(rem[s]>0?rem[s]:.15)/Math.max(.5,dl);","let p=(rem[s]>0?rem[s]:.15)/Math.max(.5,dl)*((FP&&FP.w&&FP.w[s])||1);")
# quran/writing footers copyright
h=h.replace("<footer>","<footer>© حقوق الطبع والنشر: جاسم القناعي<br>")
left=[m.start() for m in re.finditer('جاسم',h)]
print('remaining جاسم:',len(left),[h[i-40:i+20] for i in left][:12])
ob=open('/home/user/jassim/friend_ob.js',encoding='utf-8').read()
rep("route();splash();entryInit();",ob+"\nif(!FP){fOnboard();}else{route();splash();entryInit();}")
h=h.replace('<meta name="apple-mobile-web-app-title" content="عالم الدراسة">','<meta name="apple-mobile-web-app-title" content="مذاكرتي">')
open('/home/user/QD/jassim/friend.html','w',encoding='utf-8').write(h)
try: open('/tmp/claude-0/-home-user/dbdc17cd-1d4c-5ec4-8a40-298fc848b2ae/scratchpad/srv3/friend.html','w',encoding='utf-8').write(h)
except OSError: pass
print('ok',len(h))
