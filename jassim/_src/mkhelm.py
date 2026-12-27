#!/usr/bin/env python3
# يبني helm.html: نسخة عامة «للناس» بهوية وتصميم «حلم الغد»، بدون أي أثر لجاسم.
# نفس فكرة mkfriend.py (onboarding بالاسم)، بس الحقوق والهوية كلها حلم الغد.
import re
h = open('/home/user/jassim/gh.html', encoding='utf-8').read()
# صالة الألعاب حق جاسم بس: تنشال من هالنسخة
h=re.sub(r'<!--ARC>-->.*?<!--<ARC-->|/\*ARC>\*/.*?/\*<ARC\*/','',h,flags=re.S)

def rep(a, b, cnt=1):
    global h
    n = h.count(a)
    assert (n == cnt if cnt else n >= 1), (a[:60], n)
    h = h.replace(a, b)

# ===== نفس إزالة هوية الطالب من mkfriend =====
rep("const ME={name:'جاسم',full:'جاسم القناعي',cls:'١١ع/٢'};", "")
k = h.rfind('<script>', 0, h.index('const RULES=')) + len('<script>')
h = h[:k] + "const FP=(()=>{try{return JSON.parse(localStorage.getItem('f_prof')||'null')}catch(e){return null}})();const ME=FP?{name:FP.name,full:FP.name,cls:FP.cls||'١١ علمي'}:{name:'بطل',full:'بطل',cls:'١١ علمي'};\n" + h[k:]
rep("الطالب اسمه جاسم القناعي (صف ١١ع/٢)، وهذا موقعه الخاص.", "الطالب اسمه ${ME.name} (صف ${ME.cls})، وهذا موقعه الخاص.${FP?' '+FP.desc:''}")
rep("<span>جاسم<b>${SUBN", "<span>${ME.name}<b>${SUBN")
h = h.replace("بطيء الاستيعاب اسمه جاسم", "اسمه ${ME.name}")
for a in ["شرح جاسم", "اسمه جاسم", "يا جاسم", "جواب جاسم", "أخطاء جاسم", "(جاسم)", "هلا جاسم", "لجاسم"]:
    h = h.replace(a, a.replace('جاسم', '${ME.name}'))
h = h.replace("||'جاسم')", "||'بطل')")
h = h.replace("نفَس عميق يا ${ME.name}", "نفَس عميق").replace("بالتوفيق يا ${ME.name}", "بالتوفيق")
rep("$('#lt').onclick=letter;", "{const x=$('#lt');x&&x.remove();}")
rep("let p=(rem[s]>0?rem[s]:.15)/Math.max(.5,dl);", "let p=(rem[s]>0?rem[s]:.15)/Math.max(.5,dl)*((FP&&FP.w&&FP.w[s])||1);")

# ===== هوية حلم الغد بدل جاسم =====
# الاسم في كل مكان
h = h.replace("عالم جاسم", "حلم الغد")
# الحقوق في الفوتر الرئيسي
rep("مسوي بحب لـ ${ME.full} 💙", "حلم الغد 🤍 · نسخة ${ME.name} · <button class=\"lnk\" onclick=\"if(confirm('تعيد الأسئلة وترتيب الجدول؟')){localStorage.removeItem('f_prof');location.reload()}\">غيّر إجاباتك</button>")
# فوتر القرآن/التعبير
h = h.replace("<footer>", "<footer>حلم الغد 🤍<br>")
# لون الثيم
h = h.replace('content="#0B1530"', 'content="#35185f"')

# ===== تصميم حلم الغد: البنفسجي والسلموني =====
# شاشة البداية
h = h.replace(
    "background:radial-gradient(120% 100% at 50% 0%,#1E3A8A,#0B1530 55%,#03060F)",
    "background:radial-gradient(120% 100% at 50% 0%,#4b2a86,#35185f 55%,#1e0f3a)")
h = h.replace(
    ".splash .big{background:#FFC21A;color:#111;",
    ".splash .big{background:#ef8b6c;color:#2a1747;")
h = h.replace("-webkit-text-fill-color:#FFC21A", "-webkit-text-fill-color:#f6a98d")
h = h.replace("color:#FFC21A}", "color:#f6a98d}")
# شيل مواد جاسم من شاشة البداية
rep("${ME.cls} · الجيولوجيا والأحياء", "${ME.cls}")
# شعار حلم الغد فوق شاشة البداية
rep('<div class="sc"><small>', '<div class="sc"><div class="hgb">✦ حلم الغد</div><small>')
# توحيد كل ألوان الموقع على هوية حلم الغد (بنفسجي + سلموني)
COLORMAP = {
    # درجات التمييز (أزرق/أخضر) -> بنفسجي حلم الغد
    '#2563EB': '#5a2d91', '#1E6FE0': '#5a2d91', '#0F7A5F': '#5a2d91', '#4CC79F': '#5a2d91',
    # درجات الوضع الداكن -> بنفسجي فاتح
    '#5B9BFF': '#a98cff', '#5B8CFF': '#a98cff',
    # تدرجات --acc2 الخفيفة
    '#E7F4EF': '#efe7fb', '#163028': '#241a3a',
    # الأصفر -> سلموني حلم الغد
    '#FFC21A': '#f6a98d',
}
for a, b in COLORMAP.items():
    h = h.replace(a, b).replace(a.lower(), b)
# CSS الشعار
rep('</head>', '<style>.splash .hgb{color:#f6a98d;font-weight:800;letter-spacing:.5px;margin-bottom:12px;font-size:1.15rem}.fcr,.fobi .fcr{}</style></head>')

# ===== إزالة صوت جاسم الشخصي (تسجيلاته) =====
rep("const a=new Audio(ME_SRC('hi'));a.play().catch(()=>{});", "")
rep("['pod/u1','pod/u2','gpod/u1','gpod/u2','me/hi','me/letter']", "['pod/u1','pod/u2','gpod/u1','gpod/u2']")
# اسم الكاش ما يبين لأحد بس نخليه نظيف
h = h.replace("jassim-v1", "helm-v1")

# ===== أول دخلة: لا تطلع أسئلة المراجعة (استرجاع سريع) — ما لها داعي أول مرة =====
rep("const last=+(localStorage.getItem('j_lastret')||0);if(Date.now()-last>3*36e5){try{localStorage.setItem('j_lastret',String(Date.now()))}catch(e){}retrieval(go2);}else go2();",
    "const hadRet=localStorage.getItem('j_lastret')!=null;const last=+(localStorage.getItem('j_lastret')||0);try{localStorage.setItem('j_lastret',String(Date.now()))}catch(e){}if(hadRet&&Date.now()-last>3*36e5){retrieval(go2);}else go2();")

# ===== onboarding (نفس friend_ob بس الحقوق حلم الغد) =====
ob = open('/home/user/jassim/friend_ob.js', encoding='utf-8').read()
ob = ob.replace("© حقوق الطبع والنشر: جاسم القناعي", "حلم الغد 🤍")
rep("route();splash();entryInit();", ob + "\nif(!FP){fOnboard();}else{route();splash();entryInit();}")

# تأكد ما بقى أي أثر لجاسم
left = [m.start() for m in re.finditer('جاسم', h)]
assert not left, ('بقي جاسم:', [h[i-40:i+20] for i in left][:12])

open('/home/user/QD/jassim/helm.html', 'w', encoding='utf-8').write(h)
print('ok helm.html', len(h))
