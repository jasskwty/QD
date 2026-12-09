const LMDONE=()=>rd('j_lm');
const lmYr=y=>/\d/.test(y)?ar(y):y;
const lmWhich=(s,pg)=>{const L=PX[s];for(let i=0;i<L.x.length;i++){const e=L.x[i];if(pg>=e[2]&&pg<=e[3]&&e[2])return {i,a:0};if(pg>=e[4]&&pg<=e[5]&&e[4])return {i,a:1};}return null;};
function pastList(s){stopSay();nav.hidden=true;markNav('subs');
 if(!s||!PX[s]){setH('px');const ks=Object.keys(SUBS).filter(k=>PX[k]).sort((a,b)=>(examDate(a)||'').localeCompare(examDate(b)||''));const dn=LMDONE();
  app.innerHTML=`<div class="labhd"><h1>📜 اختبارات سابقة</h1><p>امتحانات الوزارة للسنوات اللي طافت مع نماذج الإجابة. حل الامتحان على ورقة بوقت، وبعدين صحح من الإجابة.</p></div><div class="sgrid">${ks.map(k=>{const o=SUBS[k],L=PX[k],d=Object.keys(dn[k]||{}).length;
   return `<button class="sc2" data-s="${k}" style="--c:${o.c}"><span class="sci">${o.e}</span><span class="scb"><b>${o.n}</b><small>${ar(L.x.length)} امتحانات · حليت ${ar(d)}</small><span class="bar" style="--p:${d/L.x.length*100}%"><i></i></span></span></button>`;}).join('')}</div>
   <div class="row" style="margin-top:14px"><button class="ghost2" id="bk">← المواد</button></div>`;
  app.querySelectorAll('.sc2').forEach(b=>b.onclick=()=>pastList(b.dataset.s));$('#bk').onclick=subjects;window.scrollTo(0,0);return;}
 setH('px-'+s);const o=SUBS[s],L=PX[s],dn=LMDONE()[s]||{};const nx=L.x.findIndex((e,i)=>!dn[i]);
 const pg=(a,b)=>a?`ص ${ar(a)}${b>a?'–'+ar(b):''}`:'';
 app.innerHTML=`<div class="top"><button class="home" id="hm">كل المواد</button><h2>📜 ${o.e} ${o.n} · اختبارات سابقة</h2></div>
 <div class="labbox"><p class="why" style="margin-top:0">⏱️ الطريقة: اختار امتحان، حله على ورقة وحط مؤقت ساعتين، وبعدها افتح «الإجابة» وصحح نفسك. الأخطاء اكتبها بدفترك وراجعها.${s==='geo'||s==='bio'?'':''}</p>
 ${L.x.map((e,i)=>`<div class="lmr${dn[i]?' dn':''}${i===nx?' nx':''}"><div class="lmy"><b dir="ltr">${lmYr(e[0])}</b>${e[1]?`<small>${e[1]}</small>`:''}${i===nx?'<small class="lmn">👈 اقتراحي لك</small>':''}</div>
  <div class="lmb">${e[2]?`<button class="ghost2" data-p="${e[2]}">📝 الأسئلة <small>${pg(e[2],e[3])}</small></button>`:''}${e[4]?`<button class="ghost2" data-p="${e[4]}">✅ الإجابة <small>${pg(e[4],e[5])}</small></button>`:''}
  <label class="lmc"><input type="checkbox" data-i="${i}" ${dn[i]?'checked':''}> حليته</label></div></div>`).join('')}
 ${L.t?`<p class="why">ℹ️ ${L.t}</p>`:''}
 <div class="row" style="margin-top:12px">${APPS.includes(s)?'<button class="ghost2" id="mis2">🧠 أخطائي بالمادة</button>':''}<button class="ghost2" id="all2">كل المواد</button></div></div>`;
 app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>pastReader(s,+b.dataset.p));
 app.querySelectorAll('[data-i]').forEach(c=>c.onchange=()=>{const d=LMDONE();d[s]=d[s]||{};if(c.checked){d[s][c.dataset.i]=1;addXP(15,'حليت امتحان سابق 📜');}else delete d[s][c.dataset.i];wr('j_lm',d);pastList(s);});
 $('#hm').onclick=()=>pastList();$('#all2').onclick=()=>pastList();const m2=$('#mis2');m2&&(m2.onclick=()=>{if(s===SUBJ)mistakes();else{wr('j_go',{h:'mis'});try{localStorage.setItem('jsub',s)}catch(e){}location.hash='';location.reload();}});
 window.scrollTo(0,0);}
function pastReader(s,pg){stopSay();const L=PX[s];if(!L)return pastList();pg=Math.max(1,Math.min(L.n,pg));setH(`pr-${s}-${pg}`);markNav('subs');trackSeen('p','lm_'+s+':'+pg);const o=SUBS[s],w=lmWhich(s,pg),e=w&&L.x[w.i];
 const jump=e&&(w.a?(e[2]?['📝 ارجع للأسئلة',e[2]]:null):(e[4]?['✅ شوف الإجابة',e[4]]:null));
 app.innerHTML=`<div class="top"><button class="home" id="hm">الفهرس</button><h2>📜 ${o.n}${e?` · <span dir="ltr">${lmYr(e[0])}</span> · ${w.a?'الإجابة':'الأسئلة'}`:''}</h2></div><div class="prog"><i style="width:${pg/L.n*100}%"></i></div>
 <div class="rd"><img src="n/lm_${s}/p-${String(pg).padStart(2,'0')}.jpg" alt="صفحة ${pg}" loading="eager"></div>
 <div class="aiact" id="raic" hidden><button data-a="ex">✨ اشرح لي هالأسئلة</button><button data-a="sv">✨ حلها معاي خطوة خطوة</button><button data-a="ask">✨ اسأل</button></div><div class="aiout" id="raio" hidden></div>
 <div class="row" style="justify-content:center;margin-top:10px">${jump?`<button class="ghost2" id="jmp">${jump[0]}</button>`:''}</div>`;
 nav.hidden=false;nav.innerHTML=`<button id="pv">السابق</button><span>${ar(pg)} / ${ar(L.n)}</span><button class="go" id="nx">التالي</button>`;
 $('#pv').onclick=()=>pg>1&&pastReader(s,pg-1);$('#nx').onclick=()=>pg<L.n?pastReader(s,pg+1):pastList(s);$('#hm').onclick=()=>pastList(s);const j=$('#jmp');j&&(j.onclick=()=>pastReader(s,jump[1]));
 onAI(()=>{if(aiState!=='on')return;const box=$('#raic');if(!box)return;box.hidden=false;const out=$('#raio');let ctl;
  const ask=async(prompt,lab)=>{ctl&&ctl.abort();ctl=new AbortController();out.hidden=false;out.innerHTML=`<div class="aih">✨ ${lab}</div><div class="aib"><span class="think">يقرا الصفحة<i>.</i><i>.</i><i>.</i></span></div>`;
   try{const t=await pageText('lm_'+s,pg);await AI(prompt.replace('@@',t.slice(0,6000)),{signal:ctl.signal,modelTier:'quick',onText:({text})=>{out.querySelector('.aib').innerHTML=md(text);}});}catch(er){if(er.code!=='cancelled')out.querySelector('.aib').innerHTML=`<p class="why">${aiErr(er)}</p>`;}};
  const H=`أنت معلم خصوصي كويتي لطالب الصف الحادي عشر علمي اسمه جاسم، مادة ${o.n}. هذا نص صفحة من امتحان وزارة سابق${w&&w.a?' (نموذج الإجابة)':''} (النص مستخرج آلياً من صورة وقد يكون فيه أخطاء أو ترتيب كلمات مقلوب، افهم المقصود ولا تخترع أسئلة مو موجودة):\n"""@@"""\n`;
  box.querySelector('[data-a="ex"]').onclick=()=>ask(H+'وضّح شنو يبي كل سؤال بهالصفحة وشنو الفكرة اللي يختبرها، باللهجة الكويتية وبنقاط قصيرة. لا تعطي الحل النهائي، بس لمّح. بحد أقصى ٢٠٠ كلمة.','شنو يبون بالأسئلة');
  box.querySelector('[data-a="sv"]').onclick=()=>ask(H+'حل أسئلة هالصفحة خطوة خطوة بشرح بسيط باللهجة الكويتية. للمسائل اكتب القانون والتعويض والوحدة. إذا النص مو واضح لسؤال معين قول إنه مو واضح.','الحل خطوة خطوة');
  box.querySelector('[data-a="ask"]').onclick=()=>tutor(`عندي سؤال عن صفحة ${pg} من امتحان ${o.n} السابق: `);});
 window.scrollTo(0,0);}
