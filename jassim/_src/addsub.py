import sys,re
p='/home/user/jassim/index.html';h=open(p,encoding='utf-8').read()
key,var,name,emoji,icons,units,heroword,datafile=sys.argv[1:9]
def rep(o,n,c=1):
    global h
    assert h.count(o)==c,(o[:90],h.count(o));h=h.replace(o,n)
m=re.search(r"const APPS=\[([^\]]*)\];",h);apps=m.group(1)
if f"'{key}'" not in apps: h=h.replace(m.group(0),f"const APPS=[{apps},'{key}'];",1)
m=re.search(r"const SUBN=\{([^}]*)\}\[SUBJ\];const SUBE=\{([^}]*)\};",h)
h=h.replace(m.group(0),f"const SUBN={{{m.group(1)},{key}:'{name}'}}[SUBJ];const SUBE={{{m.group(2)},{key}:'{emoji}'}};",1)
m=re.search(r"const L=\{([^}]*)\}\[SUBJ\];",h);h=h.replace(m.group(0),f"const L={{{m.group(1)},{key}:{var}}}[SUBJ];",1)
m=re.search(r"const APPL=s=>\(\{([^}]*)\}\)\[s\]\|\|LB;",h);h=h.replace(m.group(0),f"const APPL=s=>({{{m.group(1)},{key}:{var}}})[s]||LB;",1)
rep("const ICON=",f"const ICON=SUBJ==='{key}'?{icons}:",1)
rep("const UNITS=",f"const UNITS=SUBJ==='{key}'?{units}:",1)
h=re.sub(rf"( {key}:\{{n:'[^']*',e:'[^']*',k:)'pdf'",r"\1'app'",h,count=1)
h=h.replace("const HAS_AUDIO=SUBJ!=='math';const HAS_POD=SUBJ!=='math';","const HAS_AUDIO=['geo','bio'].includes(SUBJ);const HAS_POD=['geo','bio'].includes(SUBJ);")
rep("<h1>${SUBJ===",f"<h1>${{SUBJ==='{key}'?'{heroword}':SUBJ===",1)
data=open(datafile,encoding='utf-8').read()
i=h.index("\nconst V=SUBJ==='geo'?VG:");h=h[:i]+"\n"+data+h[i:]
open(p,'w',encoding='utf-8').write(h);print('added',key)
