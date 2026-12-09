/* ===== friend edition: onboarding + personal plan ===== */
const FSUB=['math','isl','chem','arab','phys','geo','bio','eng'];
const FSTY={read:['📝','أقرأ وأكتب ملخص','التفريغ: تقرأ الدرس، ثم تقفل المذكرة وتكتب كل ما تتذكره، ثم تقارن وتكمل الناقص.',['blurt']],
 listen:['🎧','أسمع شرح','اسمع البودكاست أو الشرح أولًا، ثم حل أسئلة الدرس مباشرة حتى يثبت.',['pomo']],
 practice:['✍️','أحل أسئلة','ابدأ بأسئلة الدرس والامتحانات السابقة، وإذا أخطأت ارجع للشرح. الخطأ هنا هو الذي يعلّمك.',['blurt']],
 teach:['🗣️','أشرح لغيري','طريقة فاينمان: اشرح الدرس بصوتك كأنك تعلّم صديقًا، وأي جزء تتلعثم فيه ارجع له.',['fey']]};
const FFOC={15:'جلسات قصيرة: ١٥ دقيقة تركيز ثم ٥ دقائق راحة.',25:'بومودورو: ٢٥ دقيقة تركيز ثم ٥ دقائق راحة، وبعد ٤ جلسات راحة طويلة.',45:'جلسات طويلة: ٤٥ دقيقة تركيز ثم ١٠ دقائق راحة.'};
const FTIME={am:'الصبح',pm:'العصر',night:'الليل'};
(function(){if(!FP)return;
 const ms=(FSTY[FP.style]||FSTY.read)[3];
 Object.keys(METH).forEach(s=>{if(FSUB.includes(s))METH[s]=ms.slice();});
 const c0=capacity;capacity=function(d){const k=kd(d),w=d.getDay();const ex=Object.keys(SUBS).some(s=>examDate(s)===k);if(ex)return Math.min(c0(d),Math.max(2,Math.round(FP.cap/2)));return (w===5||w===6)?FP.cap+2:FP.cap;};
})();
function fChips(name,opts,multi){return `<div class="fch" data-n="${name}" data-m="${multi?1:0}">${opts.map(([v,t])=>`<button type="button" data-v="${v}">${t}</button>`).join('')}</div>`;}
function fOnboard(){
 const sp=document.querySelector('.splash');sp&&sp.remove();
 const subs=FSUB.map(s=>[s,SUBS[s].e+' '+SUBS[s].n]);
 const d=document.createElement('div');d.className='fob';
 d.innerHTML=`<div class="fobi"><div class="fh"><div class="fe">👋</div><h1>هلا! خلنا نعرفك</h1><p>جاوب على هذي الأسئلة (دقيقة وحدة)، وبعدها أرتب لك جدولك وطريقة مذاكرتك على كيفك.</p></div>
 <label>١. شنو اسمك؟<input id="fn" maxlength="20" placeholder="اسمك الأول"></label>
 <label>٢. صفك وشعبتك؟<input id="fc" maxlength="12" placeholder="مثل: ١١ع/٢"></label>
 <div class="fq">٣. كم ساعة تقدر تذاكر في اليوم العادي؟</div>${fChips('hours',[[1,'ساعة'],[2,'ساعتين'],[3,'٣ ساعات'],[4,'٤ وأكثر']])}
 <div class="fq">٤. كم دقيقة تقدر تركز قبل ما تتشتت؟</div>${fChips('focus',[[15,'١٥ دقيقة'],[25,'٢٥ دقيقة'],[45,'٤٥ دقيقة']])}
 <div class="fq">٥. وش أكثر شي يخليك تفهم؟</div>${fChips('style',Object.entries(FSTY).map(([k,v])=>[k,v[0]+' '+v[1]]))}
 <div class="fq">٦. أي المواد أصعب عليك؟ <small>(اختر أكثر من وحدة)</small></div>${fChips('hard',subs,1)}
 <div class="fq">٧. أي المواد أسهل عليك؟ <small>(اختياري)</small></div>${fChips('easy',subs,1)}
 <div class="fq">٨. متى تذاكر أحسن؟</div>${fChips('time',Object.entries(FTIME))}
 <div class="fq">٩. شلون مستواك بشكل عام؟</div>${fChips('level',[['top','ممتاز'],['mid','جيد'],['help','أحتاج مساعدة']])}
 <div class="ferr" id="fer"></div>
 <button class="fgo" id="fgo">رتّب لي جدولي ←</button>
 <div class="fcr">© حقوق الطبع والنشر: جاسم القناعي</div></div>`;
 document.body.appendChild(d);
 d.addEventListener('click',e=>{const b=e.target.closest('.fch button');if(!b)return;const g=b.parentElement;
  if(g.dataset.m==='1')b.classList.toggle('on');else{g.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');}
  if(g.dataset.n==='hard'||g.dataset.n==='easy'){const o=d.querySelector(`.fch[data-n="${g.dataset.n==='hard'?'easy':'hard'}"] [data-v="${b.dataset.v}"]`);if(b.classList.contains('on')&&o)o.classList.remove('on');}});
 const val=n=>[...d.querySelectorAll(`.fch[data-n="${n}"] .on`)].map(x=>x.dataset.v);
 d.querySelector('#fgo').onclick=()=>{const name=d.querySelector('#fn').value.trim();const one=n=>val(n)[0];
  const miss=!name?'اكتب اسمك':!one('hours')?'اختر كم ساعة تذاكر':!one('focus')?'اختر مدة تركيزك':!one('style')?'اختر وش يخليك تفهم':!one('time')?'اختر وقت مذاكرتك':!one('level')?'اختر مستواك':'';
  if(miss){d.querySelector('#fer').textContent='⚠️ '+miss;return;}
  const hours=+one('hours'),hard=val('hard'),easy=val('easy'),w={};hard.forEach(s=>w[s]=1.6);easy.forEach(s=>w[s]=.7);
  const lv={top:'مستواه ممتاز',mid:'مستواه جيد',help:'يحتاج شرحًا مبسطًا وخطوة بخطوة'}[one('level')];
  const p={name,cls:d.querySelector('#fc').value.trim()||'١١ علمي',hours,cap:{1:2,2:3,3:5,4:6}[hours],focus:+one('focus'),style:one('style'),hard,easy,time:one('time'),level:one('level'),w,
   desc:`${lv}. يفهم أكثر عن طريق: ${FSTY[one('style')][1]}. يركز تقريبًا ${one('focus')} دقيقة.${hard.length?' أصعب المواد عليه: '+hard.map(s=>SUBS[s].n).join('، ')+'.':''}`};
  try{localStorage.setItem('f_prof',JSON.stringify(p));}catch(e){}
  fSummary(p,d);};
}
function fSummary(p,d){
 const st=FSTY[p.style];const ex=Object.keys(SUBS).filter(s=>SUBS[s].exam).sort((a,b)=>SUBS[a].exam.localeCompare(SUBS[b].exam));
 const fd=s=>new Date(s+'T12:00:00').toLocaleDateString('ar-KW',{weekday:'long',day:'numeric',month:'long'});
 d.querySelector('.fobi').innerHTML=`<div class="fh"><div class="fe">✅</div><h1>جاهز يا ${p.name}!</h1><p>هذي خطتك على حسب إجاباتك. تقدر تغيرها أي وقت من أسفل الصفحة الرئيسية.</p></div>
 <div class="fcard"><b>⏰ جدولك</b><ul><li>الأيام العادية: <b>${ar(p.cap)} جلسات</b> باليوم (على قد ${({1:'ساعة',2:'ساعتين',3:'٣ ساعات',4:'٤ ساعات وأكثر'})[p.hours]}).</li><li>الجمعة والسبت: ${ar(p.cap+2)} جلسات.</li><li>يوم الامتحان: جلسات خفيفة بس.</li><li>أحسن وقت لك: <b>${FTIME[p.time]}</b>، فخل المواد الصعبة فيه.</li>${p.hard.length?`<li>المواد الصعبة (${p.hard.map(s=>SUBS[s].n).join('، ')}) أعطيتها وقتًا أكثر في الجدول.</li>`:''}${p.easy.length?`<li>المواد السهلة (${p.easy.map(s=>SUBS[s].n).join('، ')}) أعطيتها وقتًا أقل.</li>`:''}</ul></div>
 <div class="fcard"><b>${st[0]} طريقة مذاكرتك</b><p>${st[2]}</p><p>${FFOC[p.focus]}</p>${p.level==='help'?'<p>وإذا ما فهمت شي، اسأل «المعلم» في الموقع يشرحه لك خطوة بخطوة.</p>':''}</div>
 <div class="fcard"><b>📅 امتحاناتك</b><ul>${ex.map(s=>`<li>${SUBS[s].e} ${SUBS[s].n}: ${fd(SUBS[s].exam)}${SUBS[s].tmn?' · '+SUBS[s].tmn:''}</li>`).join('')}</ul></div>
 <button class="fgo" id="fst">يلا نبدأ ←</button><div class="fcr">© حقوق الطبع والنشر: جاسم القناعي</div>`;
 d.scrollTop=0;d.querySelector('#fst').onclick=()=>{location.hash='plan';location.reload();};}
(function(){const s=document.createElement('style');s.textContent=`.fob{position:fixed;inset:0;z-index:99;background:var(--bg);overflow:auto;-webkit-overflow-scrolling:touch}
.fobi{max-width:560px;margin:0 auto;padding:24px 16px 60px}
.fh{text-align:center;margin-bottom:14px}.fe{font-size:46px}.fh h1{margin:6px 0;font-size:26px}.fh p{color:var(--dim);margin:0}
.fobi label{display:block;font-weight:700;margin:16px 0 6px}.fobi input{display:block;width:100%;margin-top:6px;font:inherit;font-weight:400;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink)}
.fq{font-weight:700;margin:18px 0 8px}.fq small{color:var(--dim);font-weight:400}
.fch{display:flex;flex-wrap:wrap;gap:8px}.fch button{font:inherit;font-size:15px;padding:8px 14px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}
.fch button.on{background:var(--acc);border-color:var(--acc);color:#fff}
.ferr{color:var(--bad);margin-top:14px;min-height:1em}
.fgo{display:block;width:100%;margin-top:14px;font:inherit;font-weight:700;font-size:18px;padding:14px;border:0;border-radius:14px;background:var(--acc);color:#fff;cursor:pointer}
.fcard{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 16px;margin:12px 0}.fcard p{margin:6px 0}.fcard ul{margin:6px 0;padding-inline-start:20px}
#ltb,#lt{display:none!important}
.fcr{text-align:center;color:var(--dim);font-size:13px;margin-top:18px}`;document.head.appendChild(s);})();
