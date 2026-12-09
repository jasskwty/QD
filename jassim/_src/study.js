/* ================= STUDY OS: subjects, planner, focus sessions, reader, retrieval, AI keys ================= */
const DAY=864e5;
const kd=d=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');};
const atDay=s=>new Date(s+'T00:00:00');
const LAMLOUM='https://www.lamloum.net/m/2025/m2025.php';
const SUBS={
 math:{n:'الرياضيات',e:'📐',k:'pdf',docs:[['math',42]],pps:4,exam:'2026-12-20',c:'#0EA5E9'},
 isl:{n:'الإسلامية',e:'🕌',k:'pdf',docs:[['isl',66]],pps:8,exam:'2026-12-21',c:'#14B8A6'},
 chem:{n:'الكيمياء',e:'⚗️',k:'pdf',docs:[['chem',32]],pps:5,exam:'2026-12-23',c:'#8B5CF6'},
 arab:{n:'العربي',e:'📖',k:'pdf',docs:[['arab',64]],pps:7,exam:'2026-12-24',c:'#F59E0B',note:'الفاينل بدون تعبير وتلخيص'},
 phys:{n:'الفيزياء',e:'🚀',k:'pdf',docs:[['phys',33]],pps:4,exam:'2026-12-27',c:'#3B82F6'},
 geo:{n:'الجيولوجيا',e:'🌍',k:'app',exam:'2026-12-28',c:'#C2410C'},
 bio:{n:'الأحياء',e:'🧬',k:'app',exam:'2026-12-30',c:'#16A34A'},
 eng:{n:'الإنجليزي',e:'🇬🇧',k:'pdf',docs:[['eng_bank',10],['eng_words',28]],pps:7,exam:'2026-12-31',c:'#6366F1',note:'الفاينل بدون تعبير وترجمة'},
 quran:{n:'القرآن',e:'📿',k:'task',units:5,c:'#059669',wk:1,how:'راجع السور المقررة بصوت عالي، سمّع لنفسك آية آية، وعلّم على المواضع اللي تتلخبط فيها وارجع لها.'},
 arabW:{n:'عربي: تعبير وتلخيص',e:'✍️',k:'task',units:3,c:'#D97706',wk:1,write:1,how:'اكتب تعبير أو لخّص نص، وخل المعلم الذكي يصححه لك.'},
 engW:{n:'إنجليزي: تعبير وترجمة',e:'📝',k:'task',units:3,c:'#4F46E5',wk:1,write:1,how:'Write a short essay or translate a passage, then let the AI tutor mark it.'}};
const rd=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return {}}};
const wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const subStore=s=>s===SUBJ?store:rd('j_'+s);
const APPL=s=>s==='geo'?LG:LB;
function examDate(s){const o=SUBS[s];if(o.exam)return o.exam;const u=rd('j_wk');return u[s]||null;}
function units(s){const o=SUBS[s];
 if(o.k==='app'){const st=subStore(s),LL=APPL(s);const left=LL.filter((_,i)=>!(st['p'+i]>=1)).length;return {left,next:LL.findIndex((_,i)=>!(st['p'+i]>=1)),total:LL.length,done:LL.length-left};}
 if(o.k==='pdf'){const pr=rd('j_pdf');let tot=0,done=0;o.docs.forEach(([d,n])=>{tot+=n;done+=Math.min(n,pr[d]||0);});return {left:Math.ceil((tot-done)/o.pps),total:tot,done,pagesLeft:tot-done};}
 const t=rd('j_task');const d=t[s]||0;return {left:Math.max(0,o.units-d),total:o.units,done:d};}
function pct(s){const u=units(s);return u.total?Math.round(u.done/u.total*100):0;}
/* ---- planner ---- */
function capacity(d){const k=kd(d),w=d.getDay();const exams=Object.keys(SUBS).filter(s=>examDate(s)===k);
 if(k>='2026-12-20'&&k<='2026-12-31')return exams.length?4:7;
 if(exams.length)return 3;return (w===5||w===6)?6:3;}
function buildPlan(){const today=atDay(kd(Date.now()));const end=atDay('2026-12-31');const rem={},cur={};const days=[];
 Object.keys(SUBS).forEach(s=>{const u=units(s);rem[s]=u.left+(SUBS[s].k==='task'?0:2);cur[s]=0;});
 const sess=rd('j_sess');const doneToday=(sess.log||[]).filter(x=>x.d===kd(Date.now())).length;
 for(let d=new Date(today);d<=end;d=new Date(d.getTime()+DAY)){const k=kd(d);let cap=capacity(d);if(k===kd(Date.now())){const h=new Date().getHours();cap=Math.max(doneToday+1,Math.min(cap,Math.ceil((23-h)/1.1)));}
  const slots=[];const cnt={};
  const live=Object.keys(SUBS).filter(s=>{const e=examDate(s)||(SUBS[s].wk?'2026-12-08':null);return e&&e>k;});
  for(let i=0;i<cap;i++){let best=null,bs=-1;
   live.forEach(s=>{const e=examDate(s)||'2026-12-08';const dl=(atDay(e)-d)/DAY;let p=(rem[s]>0?rem[s]:.15)/Math.max(.5,dl);if(dl<=1)p*=12;if(SUBS[s].wk&&dl<=7)p*=1.6;if((cnt[s]||0)>=2&&dl>1)p*=.15;if(slots.length&&slots[slots.length-1].s===s&&dl>1)p*=.5;if(p>bs){bs=p;best=s;}});
   if(!best)break;cnt[best]=(cnt[best]||0)+1;const o=SUBS[best];let label,act;
   if(rem[best]>(o.k==='task'?0:2)){const n=cur[best]++;
    if(o.k==='app'){const u=units(best);const li=Math.min(u.next+n,APPL(best).length-1);label=`درس ${ar(li+1)}: ${APPL(best)[li].t}`;act={li};}
    else if(o.k==='pdf'){const u=units(best);const from=u.done+n*o.pps+1;const to=Math.min(u.total,from+o.pps-1);label=`صفحات ${ar(from)}–${ar(to)}`;act={pg:from};}
    else {label=`جلسة ${ar(units(best).done+n+1)} من ${ar(o.units)}`;act={};}}
   else{label=(atDay(examDate(best)||'2026-12-08')-d)/DAY<=1?'مراجعة نهائية + امتحان سابق':'مراجعة + أخطائي + امتحان سابق';act={rev:1};}
   rem[best]--;slots.push({s:best,label,act});}
  days.push({k,d:new Date(d),slots,exams:Object.keys(SUBS).filter(s=>examDate(s)===k)});}
 return days;}
/* ---- session engine ---- */
const SS=()=>rd('j_sess');const SSw=v=>wr('j_sess',v);
let sTick=null,fx={idle:Date.now(),hid:0,hidAt:0,ans:[]};
['pointerdown','keydown','scroll','touchstart'].forEach(ev=>addEventListener(ev,()=>{fx.idle=Date.now();},{passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.hidden)fx.hidAt=Date.now();else if(fx.hidAt){fx.hid+=Date.now()-fx.hidAt;fx.hidAt=0;const s=SS();if(s.cur){s.cur.hid=(s.cur.hid||0)+0;}}});
function noteAnswer(ok){fx.ans.push({ok,t:Date.now()});if(fx.ans.length>12)fx.ans.shift();}
function focusScore(){const s=SS();if(!s.cur)return 100;let f=100;const now=Date.now();
 const idle=(now-fx.idle)/1000;if(idle>90)f-=Math.min(40,(idle-90)/6+15);
 if(fx.hid>45000)f-=Math.min(30,fx.hid/6000);
 const a=fx.ans.slice(-6);if(a.length>=4){const acc=a.filter(x=>x.ok).length/a.length;if(acc<.5)f-=25;else if(acc<.67)f-=10;
  let rush=0;for(let i=1;i<a.length;i++)if(a[i].t-a[i-1].t<2500)rush++;if(rush>=3)f-=20;}
 return Math.max(0,Math.round(f));}
function nextSlot(){const p=buildPlan();const s=SS();const doneToday=(s.log||[]).filter(x=>x.d===kd(Date.now())).length;const t=p[0];
 if(t&&t.slots[doneToday])return t.slots[doneToday];const n=p.find(x=>x.slots.length&&x.k>kd(Date.now()));return n?n.slots[0]:null;}
function startSession(slot,auto){if(!slot)return;const s=SS();s.cur={s:slot.s,label:slot.label,act:slot.act,t0:Date.now(),low:0};delete s.brk;SSw(s);fx={idle:Date.now(),hid:0,hidAt:0,ans:[]};
 toast(`🎯 جلسة ${SUBS[slot.s].n} بدت · ٤٥ دقيقة`,'lv');openSlot(slot);paintSess();}
function openSlot(slot){const o=SUBS[slot.s];
 if(o.k==='app'){const go={h:slot.act.rev?'mis':('l'+((slot.act.li||0)+1))};if(slot.s!==SUBJ){wr('j_go',go);try{localStorage.setItem('jsub',slot.s)}catch(e){}location.hash='';location.reload();return;}
  if(slot.act.rev)mistakes();else lesson(slot.act.li||0,0);return;}
 if(o.k==='pdf'){const pr=rd('j_pdf');const d=o.docs.find(([dd,n])=>(pr[dd]||0)<n)||o.docs[0];reader(slot.s,d[0],Math.min(d[1],(pr[d[0]]||0)+1));return;}
 taskPage(slot.s);}
function endSession(reason){const s=SS();if(!s.cur)return;const mins=Math.max(1,Math.round((Date.now()-s.cur.t0)/60000));
 s.log=s.log||[];s.log.push({d:kd(Date.now()),s:s.cur.s,m:mins,f:focusScore()});const brk=Math.max(5,Math.round(mins/3));
 s.brk={end:Date.now()+brk*60000,mins:brk,why:reason,was:s.cur.s};delete s.cur;SSw(s);addXP(Math.min(30,mins),'جلسة تركيز');showBreak();}
function paintSess(){let b=$('#sbar');const s=SS();
 if(!s.cur){b&&b.remove();return;}
 if(!b){b=document.createElement('div');b.id='sbar';b.className='sbar';document.body.appendChild(b);b.onclick=()=>openSlot(s.cur);}
 const el=(Date.now()-s.cur.t0)/1000,left=Math.max(0,2700-el),f=focusScore();
 b.innerHTML=`<span class="se">${SUBS[s.cur.s].e}</span><span class="sl"><b>${SUBS[s.cur.s].n}</b><small>${esc(s.cur.label)}</small></span><span class="fm" title="تركيزك"><i style="width:${f}%;background:${f>65?'var(--ok)':f>40?'var(--yel)':'var(--bad)'}"></i></span><b class="st2">${Math.floor(left/60)}:${String(Math.floor(left%60)).padStart(2,'0')}</b>`;}
function sessLoop(){const s=SS();if(s.brk){if(Date.now()<s.brk.end){if(!$('#brk'))showBreak();return;}delete s.brk;SSw(s);const b=$('#brk');b&&b.remove();const nx=nextSlot();if(nx){toast('⏰ خلصت الراحة، يلا الجلسة الجاية','lv');startSession(nx,true);}return;}
 if(!s.cur)return;paintSess();const el=(Date.now()-s.cur.t0)/60000;const f=focusScore();
 if(el>=45){endSession('خلصت ٤٥ دقيقة 👏');return;}
 if(el>=15&&f<45){s.cur.low=(s.cur.low||0)+1;SSw(s);if(s.cur.low>=4){endSession('حسيت إن تركيزك نزل، فوقفتك');return;}}else if(s.cur.low){s.cur.low=0;SSw(s);}}
function showBreak(){const s=SS();if(!s.brk)return;let d=$('#brk');if(!d){d=document.createElement('div');d.id='brk';d.className='brk';document.body.appendChild(d);}
 const tips=['اشرب ماي 💧','قوم تمشى شوي 🚶','غمّض عيونك دقيقة 😌','مدد ظهرك ورقبتك 🙆','لا تفتح الجوال، خله راحة حقيقية 📵'];
 const draw=()=>{const s2=SS();if(!s2.brk){d.remove();return;}const l=Math.max(0,(s2.brk.end-Date.now())/1000);
  d.innerHTML=`<div class="bc"><small>راحة إجبارية · ${esc(s2.brk.why||'')}</small><div class="breath"><span>تنفس</span></div><b>${Math.floor(l/60)}:${String(Math.floor(l%60)).padStart(2,'0')}</b><p>${tips[Math.floor(Date.now()/20000)%tips.length]}</p><em>بعد الراحة أدخلك على الجلسة الجاية على طول، ما راح أنطرك.</em></div>`;};
 draw();clearInterval(d._t);d._t=setInterval(draw,1000);}
/* ---- reader for PDF subjects ---- */
let pdfTxt={};
async function pageText(doc,pg){if(!pdfTxt[doc]){try{pdfTxt[doc]=await (await fetch(`n/${doc}.json`)).json();}catch(e){pdfTxt[doc]=[];}}return pdfTxt[doc][pg-1]||'';}
function reader(s,doc,pg){stopSay();nav.hidden=true;setH(`r-${s}-${doc}-${pg}`);markNav('subs');const o=SUBS[s];const n=o.docs.find(x=>x[0]===doc)[1];pg=Math.max(1,Math.min(n,pg));
 const pr=rd('j_pdf');
 app.innerHTML=`<div class="top"><button class="home" id="hm">المواد</button><h2>${o.e} ${o.n}${o.docs.length>1?' · '+(doc==='eng_bank'?'بنك الستبوك':'الكلمات والقواعد'):''}</h2></div><div class="prog"><i style="width:${pg/n*100}%"></i></div>
 <div class="rd"><img src="n/${doc}/p-${String(pg).padStart(2,'0')}.jpg" alt="صفحة ${pg}" loading="eager"></div>
 <div class="aiact" id="raic" hidden><button data-a="ex">✨ اشرح لي هالصفحة ببساطة</button><button data-a="qz">✨ اختبرني عليها</button><button data-a="ask">✨ اسأل</button></div><div class="aiout" id="raio" hidden></div>
 <div class="row" style="justify-content:center;margin-top:10px"><a class="ghost2" href="${LAMLOUM}" target="_blank" rel="noopener">📚 امتحانات سابقة (لملوم)</a>${o.docs.length>1?`<button class="ghost2" id="sdoc">بدّل المذكرة</button>`:''}${doc==='eng_words'?'<button class="ghost2" id="vc">🃏 بطاقات الكلمات</button>':''}</div>`;
 const next=()=>{const p=rd('j_pdf');p[doc]=Math.max(p[doc]||0,pg);wr('j_pdf',p);if(pg<n)reader(s,doc,pg+1);else{toast('🎉 خلصت المذكرة!');subjects();}};
 nav.hidden=false;nav.innerHTML=`<button id="pv">السابق</button><span>${ar(pg)} / ${ar(n)}</span><button class="go" id="nx">${pg<n?'خلصت، التالي':'خلصت المذكرة'}</button>`;
 $('#pv').onclick=()=>pg>1&&reader(s,doc,pg-1);$('#nx').onclick=()=>{noteAnswer(true);next();};$('#hm').onclick=subjects;
 const sd=$('#sdoc');sd&&(sd.onclick=()=>{const d2=o.docs.find(x=>x[0]!==doc);reader(s,d2[0],Math.max(1,(rd('j_pdf')[d2[0]]||0)));});const vc=$('#vc');vc&&(vc.onclick=vocab);
 onAI(()=>{if(aiState!=='on')return;const box=$('#raic');if(!box)return;box.hidden=false;const out=$('#raio');let ctl;
  const ask=async(prompt,lab)=>{ctl&&ctl.abort();ctl=new AbortController();out.hidden=false;out.innerHTML=`<div class="aih">✨ ${lab}</div><div class="aib"><span class="think">يقرا الصفحة<i>.</i><i>.</i><i>.</i></span></div>`;
   try{const t=await pageText(doc,pg);await AI(prompt.replace('@@',t.slice(0,6000)),{signal:ctl.signal,modelTier:'quick',onText:({text})=>{out.querySelector('.aib').innerHTML=md(text);}});}catch(e){if(e.code!=='cancelled')out.querySelector('.aib').innerHTML=`<p class="why">${aiErr(e)}</p>`;}};
  const H=`أنت معلم خصوصي كويتي لطالب الصف الحادي عشر علمي اسمه جاسم، مادة ${o.n}. هذا نص صفحة من مذكرته (النص مستخرج آلياً وقد يكون ترتيب بعض الكلمات العربية مقلوب، افهم المقصود):\n"""@@"""\n`;
  box.querySelector('[data-a="ex"]').onclick=()=>ask(H+'اشرح محتوى الصفحة بطريقة مبسطة جداً باللهجة الكويتية، بنقاط قصيرة وأمثلة من الحياة، وركّز على اللي يجي بالامتحان. بحد أقصى ٢٠٠ كلمة.','شرح مبسط');
  box.querySelector('[data-a="qz"]').onclick=()=>ask(H+'اكتب ٣ أسئلة امتحان على هالصفحة (اختيار أو أكمل أو علّل أو مسألة حسب المادة). اكتب الأسئلة أول، وبعدين تحت عنوان «الأجوبة» اكتب الحل مختصر، عشان يحاول قبل لا يشوف.','اختبار على الصفحة');
  box.querySelector('[data-a="ask"]').onclick=()=>tutor(`عندي سؤال عن صفحة ${pg} من مذكرة ${o.n}: `);});
 window.scrollTo(0,0);}
function taskPage(s){stopSay();nav.hidden=true;setH('t-'+s);markNav('subs');const o=SUBS[s];const u=units(s);
 app.innerHTML=`<div class="labhd"><h1>${o.e} ${o.n}</h1><p>${o.how}</p></div><div class="labbox"><div class="state mid">الجلسات المنجزة: ${ar(u.done)} من ${ar(u.total)}</div>
 ${o.write?`<textarea id="wt" rows="9" placeholder="${s==='engW'?'Write here...':'اكتب هني...'}" ${s==='engW'?'dir="ltr"':''}></textarea><div class="row"><button class="aib2" id="wg" hidden>✨ صحح لي</button></div><div id="wo"></div>`:''}
 <button class="big" id="td">✅ خلصت هالجلسة</button></div>`;
 $('#td').onclick=()=>{const t=rd('j_task');t[s]=(t[s]||0)+1;wr('j_task',t);toast('👏 تمام');subjects();};
 if(o.write)onAI(()=>{if(aiState!=='on')return;const b=$('#wg');b.hidden=false;b.onclick=async()=>{const v=$('#wt').value.trim();if(v.length<30){toast('اكتب أكثر شوي');return;}const out=$('#wo');out.innerHTML='<div class="aibox"><span class="think">يصحح<i>.</i><i>.</i><i>.</i></span></div>';
  try{await AI(s==='engW'?`You are a kind English teacher in Kuwait marking a grade 11 student's writing/translation (student: Jassim). Give: 1) a mark out of 10, 2) the main mistakes with corrections (grammar, spelling, vocabulary), 3) an improved version, 4) two tips. Explain briefly in simple Kuwaiti Arabic where helpful.\n\nStudent text:\n${v}`:`أنت معلم لغة عربية بالكويت تصحح تعبير أو تلخيص طالب الصف الحادي عشر (جاسم). أعطه: ١) درجة من ١٠، ٢) الأخطاء الإملائية والنحوية مع التصحيح، ٣) ملاحظات على الأفكار والترابط وعلامات الترقيم، ٤) نسخة محسنة قصيرة، ٥) نصيحتين. باختصار وبأسلوب مشجع.\n\nنص الطالب:\n${v}`,{onText:({text})=>{out.innerHTML='<div class="aibox">'+md(text)+'</div>';}});}catch(e){out.innerHTML=`<p class="why">${aiErr(e)}</p>`;}};});
 window.scrollTo(0,0);}
function subjects(){stopSay();nav.hidden=true;setH('subs');markNav('subs');const order=Object.keys(SUBS).sort((a,b)=>(examDate(a)||'2026-12-08').localeCompare(examDate(b)||'2026-12-08'));
 app.innerHTML=`<div class="labhd"><h1>📚 كل موادك</h1><p>مرتبة حسب أقرب امتحان. اضغط أي مادة وكمّل من وين وقفت.</p></div><div class="sgrid">${order.map(s=>{const o=SUBS[s],u=units(s),e=examDate(s);const dl=e?Math.ceil((atDay(e)-atDay(kd(Date.now())))/DAY):null;
  return `<button class="sc2" data-s="${s}" style="--c:${o.c}"><span class="sci">${o.e}</span><span class="scb"><b>${o.n}</b><small>${e?`امتحانها بعد ${ar(dl)} يوم`:'حدد تاريخ امتحانها من الجدول'}${o.note?' · '+o.note:''}</small><span class="bar" style="--p:${pct(s)}%"><i></i></span><small>${o.k==='pdf'?`${ar(u.done)}/${ar(u.total)} صفحة`:o.k==='app'?`${ar(u.done)}/${ar(u.total)} دروس`:`${ar(u.done)}/${ar(u.total)} جلسات`}</small></span></button>`;}).join('')}</div>
 <div class="row" style="margin-top:14px"><a class="ghost2" href="${LAMLOUM}" target="_blank" rel="noopener">📚 امتحانات سابقة لكل المواد (لملوم)</a><button class="ghost2" id="vc2">🃏 كلمات الإنجليزي</button></div>`;
 app.querySelectorAll('.sc2').forEach(b=>b.onclick=()=>{const s=b.dataset.s,o=SUBS[s];if(o.k==='app'){if(s!==SUBJ)switchSubj(s);else home();}else if(o.k==='pdf'){const pr=rd('j_pdf');const d=o.docs.find(([dd,n])=>(pr[dd]||0)<n)||o.docs[0];reader(s,d[0],Math.min(d[1],(pr[d[0]]||0)+1));}else taskPage(s);});
 $('#vc2').onclick=vocab;window.scrollTo(0,0);}
/* ---- plan page ---- */
function planPage(){stopSay();nav.hidden=true;setH('plan');markNav('plan');const P=buildPlan();const s=SS();const doneToday=(s.log||[]).filter(x=>x.d===kd(Date.now())).length;const wk=rd('j_wk');
 const mins=(s.log||[]).reduce((a,x)=>a+x.m,0);
 app.innerHTML=`<div class="labhd"><h1>📅 جدولك</h1><p>يتعدل تلقائياً كل ما تخلص شي. كل مربع = جلسة ٤٥ دقيقة وبعدها راحة.</p></div>
 <div class="wkx"><b>امتحانات الأسبوع الجاي</b><small>حدد التواريخ عشان أرتب لك صح:</small>${['quran','arabW','engW'].map(k=>`<label>${SUBS[k].e} ${SUBS[k].n}<input type="date" data-k="${k}" value="${wk[k]||''}" min="2026-12-01" max="2026-12-19"></label>`).join('')}</div>
 <div class="dash" style="grid-template-columns:repeat(3,1fr)"><div class="dc"><div class="fl">⏱️</div><span><b>${ar(Math.round(mins/60*10)/10)} ساعة</b><small>مجموع تركيزك</small></span></div><div class="dc"><div class="fl">✅</div><span><b>${ar(doneToday)} جلسات اليوم</b><small>من ${ar(P[0]?P[0].slots.length:0)}</small></span></div><div class="dc"><div class="fl">🎯</div><span><b>${ar((s.log||[]).length)}</b><small>جلسة من البداية</small></span></div></div>
 <button class="big" id="sgo" style="margin:6px 0 14px">${s.cur?'كمّل جلستك ←':'ابدأ الجلسة الجاية الحين ←'}</button>
 <div class="plan2">${P.map((d,j)=>{const dn=d.d.toLocaleDateString('ar-KW',{weekday:'long',day:'numeric',month:'long'});return `<div class="pd ${j===0?'today':''} ${d.exams.length?'ex':''}"><div class="pdh"><b>${j===0?'اليوم · ':''}${dn}</b>${d.exams.map(x=>`<span class="xb" style="--c:${SUBS[x].c}">🔥 امتحان ${SUBS[x].n}</span>`).join('')}</div>
  <div class="pss">${d.slots.map((sl,i)=>`<span class="ps ${j===0&&i<doneToday?'dn':''}" style="--c:${SUBS[sl.s].c}"><i>${SUBS[sl.s].e}</i><b>${SUBS[sl.s].n}</b><small>${esc(sl.label)}</small></span>`).join('')||'<small class="why">راحة 😴</small>'}</div></div>`;}).join('')}</div>`;
 app.querySelectorAll('.wkx input').forEach(inp=>inp.onchange=()=>{const w=rd('j_wk');w[inp.dataset.k]=inp.value||undefined;wr('j_wk',w);planPage();});
 $('#sgo').onclick=()=>{const c=SS().cur;if(c)openSlot(c);else startSession(nextSlot());};window.scrollTo(0,0);}
/* ---- english vocab SRS ---- */
let VOC=null;async function loadVoc(){if(!VOC){try{VOC=await (await fetch('n/eng_vocab.json')).json();}catch(e){VOC=[];}}return VOC;}
async function vocab(){stopSay();nav.hidden=true;setH('vocab');markNav('subs');const W=await loadVoc();const sr=rd('j_voc');const now=Date.now();
 let list=shuffle(W.filter(w=>sr[w.w]&&sr[w.w].due<=now)).concat(shuffle(W.filter(w=>!sr[w.w])).slice(0,10));let i=0;
 const draw=()=>{const c=list[i];app.innerHTML=`<div class="labhd"><h1>🇬🇧 كلمات الإنجليزي</h1><p>${ar(W.length)} كلمة من المذكرة. مراجعة متباعدة مثل البطاقات.</p></div>
  ${c?`<div class="flip" id="fl"><div class="fi"><div class="fr"><small>${esc(c.u)} · Lesson ${esc(c.l)}</small><b dir="ltr">${esc(c.w)}</b><em>${esc(c.pos)} · اضغط تشوف المعنى</em></div><div class="bk"><b>${esc(c.ar)}</b></div></div></div>
  <div class="rate" id="rt" hidden><button data-r="0" class="r0">😵 ما عرفتها</button><button data-r="1" class="r1">🤔 صعبة</button><button data-r="2" class="r2">😎 عرفتها</button></div><p class="cnt2">${ar(i+1)} / ${ar(list.length)}</p>`:`<div class="empty"><div class="big3">🎉</div><b>خلصت كلمات اليوم</b></div>`}`;
  if(!c)return;const fl=$('#fl');fl.onclick=()=>{fl.classList.toggle('on');$('#rt').hidden=false;};
  app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const r=+b.dataset.r;const s=rd('j_voc');const o=s[c.w]||{b:0};const nb=r===0?1:r===1?Math.max(1,o.b):Math.min(5,o.b+1);s[c.w]={b:nb,due:r===0?Date.now()+60000:Date.now()+BOX[nb]*DAY-36e5};wr('j_voc',s);if(r===0)list.push(c);if(r===2)noteAnswer(true);else noteAnswer(false);i++;draw();});};
 draw();window.scrollTo(0,0);}
/* ---- spaced retrieval on entry ---- */
function retrievalPool(){const now=Date.now();const q=rd('j_qsrs');const out=[];
 ['geo','bio'].forEach(s=>{const st=subStore(s),LL=APPL(s);LL.forEach((l,li)=>{if(!(st['p'+li]>=1))return;l.quiz.forEach((x,qi)=>{if(x.k==='why')return;const key=s+':'+li+':'+qi;const r=q[key];if(!r||r.due<=now)out.push({...x,s,li,qi,key,age:r?r.due:0});});});});
 return out;}
function retrieval(after){const pool=retrievalPool();if(pool.length<2){after&&after();return;}
 const byS={};shuffle(pool).forEach(x=>{(byS[x.s]=byS[x.s]||[]).push(x);});const Q=[];while(Q.length<5&&Object.values(byS).some(a=>a.length))Object.values(byS).forEach(a=>{if(a.length&&Q.length<5)Q.push(a.shift());});
 let n=0,sc=0;const d=document.createElement('div');d.className='pal rtv';document.body.appendChild(d);
 const draw=()=>{if(n>=Q.length){d.innerHTML=`<div class="pbox mbox" style="text-align:center"><div class="big3">${sc>=Q.length-1?'🧠':'💪'}</div><h2>${ar(sc)} من ${ar(Q.length)}</h2><p class="why">${sc>=Q.length-1?'ذاكرتك حديد! هالأسئلة بترجع لك بعد أيام.':'اللي غلطت فيه بيرجع لك قريب، وانضاف لدفتر الأخطاء.'}</p><button class="big" id="rg">يلا نبدأ ←</button></div>`;d.querySelector('#rg').onclick=()=>{d.remove();after&&after();};addXP(sc*3,'استرجاع');return;}
  const q=Q[n];const LL=APPL(q.s);const opts=q.k==='mc'?q.o:['صح ✓','خطأ ✗'];const right=q.k==='mc'?q.a:(q.a?0:1);
  d.innerHTML=`<div class="pbox mbox"><small class="rtag">🔁 استرجاع سريع قبل لا تبدأ · ${ar(n+1)}/${ar(Q.length)} · ${SUBS[q.s].e} ${LL[q.li].t}</small><h3 class="rq">${q.q}</h3><div class="opts">${opts.map((o,j)=>`<button class="opt" data-j="${j}">${o}</button>`).join('')}</div><p class="why" id="rw"></p></div>`;
  const t0=Date.now();d.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const all=d.querySelectorAll('.opt');if(all[0].disabled)return;all.forEach(x=>x.disabled=true);const ok=+b.dataset.j===right;all[right].classList.add('ok');if(!ok)b.classList.add('no');
   const qs=rd('j_qsrs');const o=qs[q.key]||{b:0};const nb=ok?Math.min(5,o.b+1):1;qs[q.key]={b:nb,due:Date.now()+(ok?BOX[nb]:1)*DAY-36e5};wr('j_qsrs',qs);
   if(ok)sc++;else{const st=subStore(q.s);st.mis=st.mis||[];if(!st.mis.some(m=>m.li===q.li&&m.qi===q.qi))st.mis.push({li:q.li,qi:q.qi,y:opts[+b.dataset.j]});st.hadMis=1;if(q.s===SUBJ)save();else wr('j_'+q.s,st);}
   d.querySelector('#rw').innerHTML=(ok?'<b style="color:var(--ok)">صح!</b> ':'<b style="color:var(--bad)">غلط.</b> ')+(q.w?esc(q.w):'');setTimeout(()=>{n++;draw();},ok?700:1800);});};
 draw();}
/* ---- AI via user's own key (works on the normal site) ---- */
const AIK=()=>rd('jai');
let _sdk=null;async function anthropic(){if(!_sdk){const m=await import('https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk@1.9.0/+esm');_sdk=m.default||m.Anthropic;}return new _sdk({apiKey:AIK().key,dangerouslyAllowBrowser:true});}
function toTurns(input){return typeof input==='string'?[{role:'user',content:input}]:input.reduce((a,m)=>{if(a.length&&a[a.length-1].role===m.role)a[a.length-1].content+='\n\n'+m.content;else a.push({role:m.role,content:m.content});return a;},[]);}
async function b64(file){const buf=await file.arrayBuffer();let s='';const u=new Uint8Array(buf);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return {data:btoa(s),type:file.type||'image/jpeg'};}
function keyAI(){const call=async(input,opt={})=>{const k=AIK();const turns=toTurns(input);const imgs=opt.images?await Promise.all([].concat(Array.from(opt.images)).map(b64)):[];
  try{if(k.prov==='claude'){const c=await anthropic();const msgs=turns.map((m,i)=>i===turns.length-1&&imgs.length&&m.role==='user'?{role:'user',content:[...imgs.map(x=>({type:'image',source:{type:'base64',media_type:x.type,data:x.data}})),{type:'text',text:m.content}]}:m);
    const st=c.beta.messages.stream({model:k.model||'claude-opus-5-5',max_tokens:16000,output_config:{effort:'low'},betas:['server-side-fallback-2026-07-01'],fallbacks:'default',messages:msgs},{signal:opt.signal});
    let text='';for await(const ev of st){if(ev.type==='content_block_delta'&&ev.delta.type==='text_delta'){text+=ev.delta.text;opt.onText&&opt.onText({text,delta:ev.delta.text});}}
    const fin=await st.finalMessage();if(fin.stop_reason==='refusal')throw {code:'refused'};if(!text)throw {code:'empty_completion'};return {text,truncated:fin.stop_reason==='max_tokens'};}
   const contents=turns.map((m,i)=>({role:m.role==='assistant'?'model':'user',parts:[...(i===turns.length-1&&imgs.length?imgs.map(x=>({inline_data:{mime_type:x.type,data:x.data}})):[]),{text:m.content}]}));
   const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${k.model||'gemini-2.5-flash'}:generateContent?key=${encodeURIComponent(k.key)}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents}),signal:opt.signal});
   const j=await r.json();if(!r.ok)throw {code:r.status===429?'rate_limited':r.status===400||r.status===403?'bad_key':'upstream_error',message:j.error&&j.error.message};
   const text=((j.candidates||[])[0]||{}).content?.parts?.map(p=>p.text||'').join('')||'';if(!text)throw {code:'empty_completion'};opt.onText&&opt.onText({text,delta:text});return {text,truncated:false};}
  catch(e){if(e&&e.name==='AbortError')throw {code:'cancelled'};if(e&&e.code)throw e;const st=e&&e.status;throw {code:st===401||st===403?'bad_key':st===429?'rate_limited':'upstream_error',message:String(e&&e.message||e)};}};
 call.json=async(input,opt={})=>{const r=await call((typeof input==='string'?input:input.map(m=>m.content).join('\n'))+'\n\nرد فقط بـ JSON صالح بدون أي كلام ثاني.',opt);const t=r.text;const m=t.match(/```(?:json)?\s*([\s\S]*?)```/);const s=m?m[1]:t.slice(Math.min(...['{','['].map(c=>t.indexOf(c)).filter(x=>x>=0)),Math.max(t.lastIndexOf('}'),t.lastIndexOf(']'))+1);try{return JSON.parse(s);}catch(e){throw {code:'invalid_json',text:t};}};
 call.limits=async()=>({images:{maxCount:1}});return call;}
function aiKeyBox(){const k=AIK();return `<div class="sbox"><b>✨ الذكاء الاصطناعي على الرابط العادي</b><small>حط مفتاحك مرة وحدة ويشتغل المعلم والتصحيح وشرح الأخطاء هني. المفتاح ينحفظ على جهازك بس.</small>
 <div class="row"><select id="kp"><option value="gemini" ${k.prov!=='claude'?'selected':''}>Gemini (مجاني)</option><option value="claude" ${k.prov==='claude'?'selected':''}>Claude (مدفوع)</option></select><select id="km"></select></div>
 <input id="kk" type="password" placeholder="الصق المفتاح هني" value="${k.key?'••••••••':''}" dir="ltr" autocomplete="off"><div class="row"><button class="big" id="ks">احفظ وجرّب</button>${k.key?'<button class="ghost2" id="kx">امسح المفتاح</button>':''}</div><span class="why" id="kr"></span>
 <small class="hint">🔑 <b>مفتاح Gemini مجاني:</b> ادخل aistudio.google.com/apikey بحساب قوقل، اضغط Create API key، وانسخه هني.<br>🔑 <b>Claude:</b> من console.anthropic.com (مدفوع).<br>لا ترسل المفتاح لأحد.</small></div>`;}
function bindKeyBox(d){const kp=d.querySelector('#kp'),km=d.querySelector('#km');const M={gemini:[['gemini-2.5-flash','Gemini 2.5 Flash (سريع ومجاني)']],claude:[['claude-opus-5-5','Claude Opus 5.5 (الأقوى)'],['claude-haiku-5-5','Claude Haiku 5.5 (الأرخص)']]};
 const fill=()=>{const k=AIK();km.innerHTML=M[kp.value].map(([v,t])=>`<option value="${v}" ${k.model===v?'selected':''}>${t}</option>`).join('');};fill();kp.onchange=fill;
 d.querySelector('#ks').onclick=async()=>{const v=d.querySelector('#kk').value.trim();const k=AIK();const key=v&&!v.startsWith('••')?v:k.key;if(!key){toast('الصق المفتاح');return;}wr('jai',{prov:kp.value,model:km.value,key});
  const r=d.querySelector('#kr');r.textContent='يجرب...';AI=keyAI();aiState='on';document.documentElement.classList.add('has-ai');
  try{const t=await AI('قل «هلا جاسم، أنا شغال ✅» بس.',{});r.textContent=t.text.slice(0,80);toast('✨ الذكاء شغال');}catch(e){r.textContent=e.code==='bad_key'?'المفتاح غلط أو مو مفعل':aiErr(e)+(e.message?' ('+e.message.slice(0,80)+')':'');}};
 const kx=d.querySelector('#kx');kx&&(kx.onclick=()=>{wr('jai',{});toast('انمسح المفتاح');location.reload();});}
