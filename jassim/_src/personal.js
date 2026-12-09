/* ================= JASSIM PERSONAL LAYER ================= */
const ME={name:'جاسم',full:'جاسم القناعي',cls:'١١ع/٢'};
const EXAMS={geo:{d:new Date('2026-12-28T08:00:00+03:00'),n:'الجيولوجيا',e:'🌍',day:'الاثنين ٢٨ ديسمبر'},bio:{d:new Date('2026-12-30T08:00:00+03:00'),n:'الأحياء',e:'🧬',day:'الأربعاء ٣٠ ديسمبر'}};
const OTHER=SUBJ==='geo'?'bio':'geo';
const MOT=['كل درس تخلصه اليوم، ما راح تحتاج تخاف منه بالامتحان.','مو لازم تكون مثالي، لازم بس تكمّل.','اللي علّم المعلمين بورشة، يقدر يفهم أي درس.','خمس وعشرين دقيقة تركيز أحسن من ثلاث ساعات تشتت.','تعبك الحين، راحتك يوم النتيجة.','ارجع لدفتر الأخطاء، هناك الدرجات المخفية.','درس واحد زيادة اليوم = سؤال مضمون بالامتحان.'];
function otherStore(){try{return JSON.parse(localStorage.getItem('j_'+OTHER)||'{}')}catch(e){return {}}}
function subjProg(st,n){const f=[...Array(n)].filter((_,i)=>st['p'+i]>=1).length;return f;}
function countdown(){const now=Date.now();return Object.entries(EXAMS).map(([k,x])=>{const ms=x.d-now;const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4);return {k,x,ms,d,h,m};});}
function switchSubj(s){if(s===SUBJ)return;try{localStorage.setItem('jsub',s)}catch(e){}location.hash='';location.reload();}
const BADGES=[
 ['🌱','أول خطوة','خلصت أول درس',()=>L.some((_,i)=>store['p'+i]>=1)],
 ['🎧','مستمع','سمعت حلقة بودكاست كاملة',()=>store.podDone],
 ['🔥','ثلاث أيام ورا بعض','سلسلة ٣ أيام',()=>streak()>=3],
 ['🃏','ذاكرة حديد','٢٠ بطاقة بالمراجعة',()=>Object.keys(store.srs).length>=20],
 ['✨','فضولي','سألت المعلم الذكي ٥ مرات',()=>(store.asks||0)>=5],
 ['📝','جاهز للامتحان','١٦ من ٢٠ بالامتحان التجريبي',()=>(store.ex||[]).some(p=>p>=80)],
 ['📕','صفر أخطاء','فضيت دفتر الأخطاء بعد ما غلطت',()=>store.hadMis&&!store.mis.length],
 ['🏅','بطل المادة','خلصت كل الدروس',()=>L.every((_,i)=>store['p'+i]>=1)]];
function modal(html,cls=''){const d=document.createElement('div');d.className='pal mdl '+cls;d.innerHTML=`<div class="pbox mbox"><button class="mx" aria-label="سكّر">✕</button>${html}</div>`;document.body.appendChild(d);const close=()=>{d.remove();if(mAu){mAu.pause();mAu=null;}};d.querySelector('.mx').onclick=close;d.onclick=e=>{if(e.target===d)close();};document.addEventListener('keydown',function k(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',k);}});return d;}
let mAu=null;
function letter(){const d=modal(`<div class="ltr"><div class="lh">💌</div><h2>رسالة لك يا ${ME.name}</h2>
 <p>${ME.name}، قبل لا تبدأ، اسمعني شوي.</p>
 <p>أنا شفتك هالفترة. سويت <b>ورشة كاملة تعلّم فيها المعلمين</b>. تخيّل، طالب يعلّم مدرسين. وسويت مشاريع لربعك، وبوستات للمدرسة، وعروض، وكنت تقول لي دايماً: <i>«بسرعة، المدرس جاي»</i>. كنت دايماً تركض عشان غيرك.</p>
 <p>اليوم، هذا الشي <b>لك انت</b>. مو للناس، مو للمدرسة. لك.</p>
 <p>ولا تخاف من الامتحان. اللي يقدر يوقف قدام معلمين ويشرح لهم، يقدر يفهم الثغور ومربع بانت والصخور النارية. خذها خطوة خطوة، درس ورا درس. وإذا تعبت، ارتاح وارجع.</p>
 <p>وتذكّر: يوم <b>٢٨</b> ويوم <b>٣٠</b> ديسمبر، انت داخل الامتحان وانت جاهز. وبعدها بتطلع وانت فخور بنفسك.</p>
 <p class="sig">وأنا من الحين فخور فيك. 💙</p>
 <button class="big" id="lp">🔊 اسمعها بصوت</button></div>`,'lmd');
 d.querySelector('#lp').onclick=e=>{if(mAu){mAu.pause();mAu=null;e.target.textContent='🔊 اسمعها بصوت';return;}mAu=new Audio(ME_SRC('letter'));mAu.play().catch(()=>{});e.target.textContent='❚❚ إيقاف';mAu.onended=()=>{e.target.textContent='🔊 اسمعها مرة ثانية';mAu=null;};};
 store.readLetter=1;save();}
function certificate(){const done=L.every((_,i)=>store['p'+i]>=1);const sc=L.map((_,i)=>store['s'+i]).filter(x=>x!=null);const avg=sc.length?Math.round(sc.reduce((a,b)=>a+b,0)/sc.length):0;
 if(!done){modal(`<div class="ltr" style="text-align:center"><div class="lh">🔒</div><h2>شهادتك تنتظرك</h2><p>خلّص كل دروس ${SUBN} (${ar(subjProg(store,L.length))} من ${ar(L.length)}) وتنفتح لك شهادة إتقان باسمك.</p></div>`);return;}
 const d=modal(`<div class="cert" id="cert"><div class="cb"><small>شهادة إتقان</small><h1>${ME.full}</h1><p>أتمّ بنجاح جميع دروس مادة <b>${SUBN}</b><br>للصف الحادي عشر علمي، الفترة الدراسية الأولى ٢٠٢٦/٢٠٢٧</p>
 <div class="cs"><span>${ar(L.length)} دروس</span><span>معدل ${ar(avg)}٪</span><span>${ar(store.xp)} XP</span></div><div class="seal">🏅</div><em>${ME.cls} · ${new Date().toLocaleDateString('ar-KW')}</em></div></div><div class="cta" style="justify-content:center;margin-top:12px"><button class="big" id="cp">🖨️ اطبعها</button></div>`,'cmd');
 confetti();d.querySelector('#cp').onclick=()=>{document.body.classList.add('printcert');print();setTimeout(()=>document.body.classList.remove('printcert'),500);};}
function splash(force){let seen=false;try{seen=!!sessionStorage.getItem('jsp')}catch(e){}if(seen&&!force)return;
 const first=!store.introDone;const d=document.createElement('div');d.className='splash';
 d.innerHTML=`<div class="stars">${Array.from({length:70},()=>`<i style="left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*3}s;transform:scale(${.5+Math.random()})"></i>`).join('')}</div>
 <div class="sc"><small>${first?'مسوي لك انت بس':'رجعت 👋'}</small><h1 class="tw" id="twn"></h1><p class="sub">${ME.cls} · الجيولوجيا والأحياء</p>
 <div class="cdn">${countdown().map(c=>`<div><span>${c.x.e} ${c.x.n}</span><b>${c.ms>0?ar(c.d):'✓'}</b><small>${c.ms>0?'يوم':'خلص'}</small></div>`).join('')}</div>
 <button class="big" id="go1">${first?'ادخل عالمك ←':'كمّل ←'}</button></div>`;
 document.body.appendChild(d);const nm=first?ME.full:'هلا '+ME.name;let j=0;const tw=d.querySelector('#twn');const t=setInterval(()=>{tw.textContent=nm.slice(0,++j);if(j>=nm.length)clearInterval(t);},first?110:70);
 d.querySelector('#go1').onclick=()=>{try{sessionStorage.setItem('jsp','1')}catch(e){}
  if(first){const a=new Audio(ME_SRC('hi'));a.play().catch(()=>{});store.introDone=1;save();}
  d.classList.add('out');setTimeout(()=>{d.remove();if(first){confetti();setTimeout(letterPeek,6500);}},700);};}
function letterPeek(){if(store.readLetter)return;toast('💌 فيه رسالة لك، اضغطها من فوق','lv');}

/* personal home */
function home(){stopSay();nav.hidden=true;setH('');markNav('');
 const done=i=>Math.round((store['p'+i]||0)*100);const fin=subjProg(store,L.length);
 const sc=L.map((_,i)=>store['s'+i]).filter(x=>x!=null);const avg=sc.length?Math.round(sc.reduce((a,b)=>a+b,0)/sc.length):null;
 const next=L.findIndex((_,i)=>!(store['p'+i]>=1));const ni=next<0?0:next;
 const tx=store.days[today()]||0,goal=100,hr=new Date().getHours();
 const greet=hr<5?'سهران':hr<12?'صباح الخير':hr<18?'مساء الخير':'مساء النور';
 const due=srsDue().length,mis=store.mis.length;
 const x=store.xp,l=lvl(x),lp=Math.min(100,(x-lvlXP(l))/(lvlXP(l+1)-lvlXP(l))*100);
 const os=otherStore();const oN=OTHER==='geo'?7:7;const ofin=subjProg(os,oN);
 const cds=countdown();const mine=cds.find(c=>c.k===SUBJ);
 const eve=mine.ms>0&&mine.ms<36*36e5;
 const mot=MOT[(new Date().getDate()+new Date().getMonth())%MOT.length];
 const card=(lsn,i)=>`<button class="lc" data-i="${i}"><span class="n">${ring(done(i),58,5)}<em>${ICON[i]}</em></span><span class="lcb">${HOT[i]?`<em class="hot">${HOT[i]}</em>`:''}<b>${ar(i+1)}. ${lsn.t}</b><small>${lsn.s} · ${ar(lsn.slides.length)} شرائح · ${ar(lsn.quiz.length)} سؤال${store['s'+i]!=null?` · ${ar(store['s'+i])}٪`:''}</small></span><span class="gd" data-g="${i}" title="ملخص الدرس">📄</span></button>`;
 const badges=BADGES.map(b=>{let ok=false;try{ok=!!b[3]()}catch(e){}return `<div class="bd ${ok?'ok':''}" title="${b[2]}"><span>${ok?b[0]:'🔒'}</span><b>${b[1]}</b><small>${b[2]}</small></div>`;}).join('');
 app.innerHTML=`<section class="hero3 hj"><div class="orb o1"></div><div class="orb o2"></div><div class="hc"><small>${greet} يا ${ME.name} 👋 · ${ME.cls}</small><h1>${SUBJ==='geo'?'الأرض':'الحياة'} كلها<br><span>بين إيدينك.</span></h1>
 <p>«${mot}»</p>
 <div class="cta"><button class="big" id="cont">${fin?'كمّل من الدرس '+ar(ni+1):'ابدأ الدرس الأول'} ←</button><button class="ghost" id="lt">💌 رسالة لك</button></div></div>
 <div class="cdw">${cds.map(c=>`<div class="cd ${c.k===SUBJ?'me':''}" data-s="${c.k}"><span>${c.x.e} ${c.x.n}</span>${c.ms>0?`<b>${ar(c.d)}</b><small>يوم · ${ar(c.h)} ساعة</small>`:`<b>✓</b><small>خلص 🎉</small>`}<em>${c.x.day}</em></div>`).join('')}</div></section>
 ${eve?`<div class="eve"><b>🌙 بكرة امتحان ${EXAMS[SUBJ].n}!</b><span>خطة الليلة: ١) الملخصات ٢) البطاقات ٣) دفتر الأخطاء ٤) نام بدري 💤. انت جاهز يا ${ME.name}.</span></div>`:''}
 <div class="dash"><div class="dc"><div class="rg2">${ring(lp,74,7,'var(--yel)')}<b>${ar(l)}</b></div><span><b>المستوى ${ar(l)}</b><small>${ar(x)} XP · باقي ${ar(lvlXP(l+1)-x)}</small></span></div>
 <div class="dc"><div class="rg2">${ring(Math.min(100,tx/goal*100),74,7,'var(--ok)')}<b>${tx>=goal?'✓':ar(Math.round(tx/goal*100))+'٪'}</b></div><span><b>هدف اليوم</b><small>${ar(tx)} / ${ar(goal)} XP</small></span></div>
 <div class="dc sw" data-s="${SUBJ}"><div class="rg2">${ring(fin/L.length*100,74,7,'var(--acc)')}<b>${EXAMS[SUBJ].e}</b></div><span><b>${SUBN}</b><small>${ar(fin)}/${ar(L.length)} دروس${avg!=null?' · '+ar(avg)+'٪':''}</small></span></div>
 <div class="dc sw" data-s="${OTHER}"><div class="rg2">${ring(ofin/oN*100,74,7,'#94A3B8')}<b>${EXAMS[OTHER].e}</b></div><span><b>${EXAMS[OTHER].n}</b><small>${ar(ofin)}/${ar(oN)} دروس · اضغط تنتقل</small></span></div></div>
 ${due||mis?`<div class="today"><b>📌 مهامك اليوم</b>${due?`<button data-go2="cards">🃏 ${ar(due)} بطاقة تبي مراجعة</button>`:''}${mis?`<button data-go2="mis">📕 ${ar(mis)} سؤال غلطت فيه</button>`:''}</div>`:''}
 <h2 class="sec">أدواتك يا ${ME.name}</h2>
 <div class="bento">
  <button class="bx b-ai" data-go2="tutor"><span class="bi">✨</span><b>معلمك الخاص</b><small>يعرفك باسمك، ويعرف منهج ${SUBN} كله. اسأله أي شي، يحل لك خطوة خطوة، ويحل سؤال من صورة.</small><em>جرّب: «${SUBJ==='geo'?'اشرح لي سلسلة باون بقصة':'اشرح لي التلقيح الاختباري كأني صغير'}»</em></button>
  <button class="bx b-pod" data-go2="pod"><span class="bi">🎧</span><b>بودكاست ${SUBN}</b><small>فهد ونورة يشرحون لك المادة بحوار، والنص يمشي معاك.</small><span class="wave">${Array.from({length:18},(_,i)=>`<i style="animation-delay:${i*.07}s"></i>`).join('')}</span></button>
  <button class="bx" data-go2="map"><span class="bi">🗺️</span><b>خريطة المفاهيم</b><small>المادة كلها بنظرة وحدة</small></button>
  ${SUBJ==='bio'?`<button class="bx" data-go2="lab"><span class="bi">🧪</span><b>المختبر</b><small>بانت، الثغر، التعويض، الورقة</small></button>`:`<button class="bx" id="crt2"><span class="bi">🏅</span><b>شهادتك</b><small>تنفتح لما تخلص الدروس</small></button>`}
  <button class="bx" data-go2="cards"><span class="bi">🃏</span><b>بطاقات ذكية</b><small>${ar(Object.keys(store.srs).length)} بطاقة بالمراجعة المتباعدة</small></button>
  <button class="bx" data-go2="match"><span class="bi">🎮</span><b>لعبة التوصيل</b><small>وصّل المصطلح بتعريفه ضد الوقت</small></button>
  <button class="bx" data-go2="exam"><span class="bi">📝</span><b>امتحان تجريبي</b><small>بنظام الامتحان، من ٢٠</small></button>
  <button class="bx" data-go2="mis"><span class="bi">📕</span><b>دفتر الأخطاء</b><small>${ar(mis)} سؤال يبيلك ترجع له</small></button>
 </div>
 <h2 class="sec">🏆 إنجازاتك</h2><div class="bds">${badges}</div>
 <div id="units">${UNITS.map(u=>`<h2 class="sec">${u[3]} ${u[0]}</h2><div class="grid">${u[1].map(i=>card(L[i],i)).join('')}</div>`).join('')}</div>
 <div class="cta" style="margin-top:18px"><button class="mixed" id="mix" style="flex:1">🎯 اختبار شامل سريع (٣٠ سؤال)</button><button class="mixed" id="crt" style="flex:1">🏅 شهادتك</button></div>
 <footer class="foot">مسوي بحب لـ ${ME.full} 💙 · <button class="lnk" id="rpl">شوف المقدمة مرة ثانية</button> · <kbd>Ctrl</kbd>+<kbd>K</kbd> للبحث</footer>`;
 app.querySelectorAll('.lc').forEach(b=>b.onclick=e=>{const g=e.target.closest('.gd');if(g){e.stopPropagation();guide(+g.dataset.g);return;}lesson(+b.dataset.i,0);});
 app.querySelectorAll('[data-go2]').forEach(b=>b.onclick=()=>go(b.dataset.go2));
 app.querySelectorAll('.sw,.cd').forEach(b=>b.onclick=()=>switchSubj(b.dataset.s));
 $('#mix').onclick=()=>quiz(-1);$('#cont').onclick=()=>lesson(ni,0);$('#lt').onclick=letter;$('#crt').onclick=certificate;const c2=$('#crt2');c2&&(c2.onclick=certificate);
 $('#rpl').onclick=()=>{store.introDone=0;save();splash(true);};
 if(L.every((_,i)=>store['p'+i]>=1)&&!store.certShown){store.certShown=1;save();setTimeout(certificate,600);}
 window.scrollTo(0,0);}
