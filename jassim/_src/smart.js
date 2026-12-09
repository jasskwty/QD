/* ---------- offline smart tutor: grading + answering without any key ---------- */
const AD='٠١٢٣٤٥٦٧٨٩';
function nrm(s){return String(s).replace(/[٠-٩]/g,d=>AD.indexOf(d)).replace(/[ً-ْـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/−|–/g,'-').toLowerCase();}
const STOP=new Set('في من على الى عن ان او ثم مع هو هي هذا هذه ذلك التي الذي الذين كل بين عند لان لأن لكن قد لا ما لم لن كان يكون تكون اي حيث بعد قبل كما عندما اذا او و يا انه انها ليش شنو شلون وش اللي هذي يعني عشان بس جدا مثل غير ايضا فقط احد نوع حتى بسبب وجود ذلك لذلك تساوي يساوي'.split(' ').map(nrm));
function stem(w){for(const p of ['وال','بال','فال','كال','لل','ال','و','ف','ب','ل']){if(w.startsWith(p)&&w.length-p.length>=3){w=w.slice(p.length);break;}}for(const x of ['ات','ون','ين','ها','هم','ه','ي']){if(w.endsWith(x)&&w.length-x.length>=3){w=w.slice(0,-x.length);break;}}return w;}
function toks(s){const out=[];plain(s).split(/\s+/).forEach(r=>{const o=r.replace(/[^\wء-ي.\-−]/g,'');nrm(o).split(/[^a-z0-9ء-ي.]+/).filter(Boolean).forEach(w=>out.push({o:o.replace(/[ً-ْ]/g,''),n:w,s:stem(w)}));});return out;}
function nums(s){return (nrm(plain(s)).match(/-?\d+(\.\d+)?/g)||[]).map(Number);}
const near=(a,b)=>a===b||(a.length>=4&&b.length>=4&&(a.startsWith(b.slice(0,4))&&b.startsWith(a.slice(0,4))))||(a.length>=4&&b.includes(a))||(b.length>=4&&a.includes(b));
const OPP=[['اكبر','اصغر'],['اكثر','اقل'],['يزيد','يقل'],['تزداد','تقل'],['يزداد','يقل'],['ارتفاع','انخفاض'],['طردي','عكسي'],['موجب','سالب'],['ماص','طارد'],['قوي','ضعيف'],['اقوي','اضعف'],['محوري','جانبي'],['سيجما','باي'],['قطبي','غير'],['صلب','سائل'],['يذوب','يترسب']];
function smartGrade(v,model){const st=toks(v),mt=toks(model);const seen=new Set();const terms=[];
 mt.forEach(t=>{if(t.s.length<3||STOP.has(t.n)||STOP.has(t.s)||/^-?\d/.test(t.s)||seen.has(t.s))return;seen.add(t.s);terms.push(t);});
 const hit=[],miss=[];terms.forEach(t=>(st.some(x=>near(x.s,t.s))?hit:miss).push(t.o));
 const mn=nums(model),sn=nums(v);let numMsg='',s;
 const opp=[];OPP.forEach(([a,b])=>{const ma=mt.some(t=>t.s.startsWith(a)),mb=mt.some(t=>t.s.startsWith(b)),sa=st.some(t=>t.s.startsWith(a)),sb=st.some(t=>t.s.startsWith(b));if(ma&&!mb&&sb&&!sa)opp.push([b,a]);if(mb&&!ma&&sa&&!sb)opp.push([a,b]);});
 const r=terms.length?hit.length/terms.length:0;
 if(mn.length){const fin=mn[mn.length-1];const okFin=sn.some(x=>Math.abs(x-fin)<=Math.max(.011,Math.abs(fin)*.012));const some=mn.filter(m=>sn.some(x=>Math.abs(x-m)<=Math.max(.011,Math.abs(m)*.012))).length;
  if(okFin){s=2;numMsg='الناتج النهائي صح 🎯';}
  else if(sn.some(x=>Math.abs(Math.abs(x)-Math.abs(fin))<=Math.abs(fin)*.012)){s=1;numMsg='الرقم صح بس <b>الإشارة غلط</b> (موجب/سالب). راجع: قلبت المعادلة؟ طارد ولا ماص؟';}
  else if(some){s=1;numMsg=`خطواتك فيها أرقام صح (${some} من ${mn.length})، بس <b>الناتج النهائي</b> لازم يطلع <b dir="ltr">${fin}</b>. شوف وين اختلفت الخطوة.`;}
  else{s=sn.length?0:(r>=.5?1:0);numMsg=sn.length?`أرقامك ما تطابق الحل. الناتج الصح <b dir="ltr">${fin}</b>. تأكد من: تحويل الوحدات (mL←L، g←kg)، والقانون، والضرب بالمعامل.`:'ما كتبت الأرقام! بالمسائل لازم تكتب الحساب والناتج.';}}
 else s=r>=.6?2:r>=.3?1:0;
 if(opp.length&&s===2)s=1;
 const words=plain(v).trim().split(/\s+/).filter(Boolean).length;
 const tips=[];
 opp.forEach(([w,c])=>tips.push(`🔄 <b>قلبتها!</b> كتبت «${w}…» والصح «${c}…». هذي أشهر غلطة، ركز عليها.`));
 if(numMsg)tips.push(numMsg);
 if(!mn.length&&miss.length&&s<2)tips.push(`📝 ناقصك تذكر: ${miss.slice(0,6).map(m=>`<span class="kw no">${esc(m)}</span>`).join(' ')} — هذي الكلمات اللي المصحح يدور عليها.`);
 if(words<4&&plain(model).split(/\s+/).length>10)tips.push('✂️ جوابك قصير مرة. «علّل» يبي <b>السبب كامل</b>: الفكرة + ليش + النتيجة.');
 if(s===2&&!opp.length)tips.push('💪 كفو! جوابك فيه الأفكار الأساسية.');
 const ver=s===2?'✅ صح':s===1?'🟡 قريب بس ناقص':'❌ غلط';
 const html=`<div class="sg2 g${s}"><b>${ver}</b>${hit.length&&!mn.length?`<p>✔ ذكرت: ${hit.slice(0,8).map(m=>`<span class="kw ok">${esc(m)}</span>`).join(' ')}</p>`:''}${tips.map(t=>`<p>${t}</p>`).join('')}<p class="mdl"><b>الحل النموذجي:</b> ${model}</p></div>`;
 return {s,html};}
/* offline tutor answering from the curriculum */
let TIDX=null;
function buildIdx(){TIDX=[];L.forEach((l,i)=>{l.slides.forEach((s,k)=>TIDX.push({i,k,t:s.t,body:s.x,b:s.b,kk:s.k,hq:s.hq,txt:toks([l.t,s.t,s.x,s.b||'',(s.k||[]).join(' '),s.hq?s.hq.q+' '+s.hq.a:''].join(' '))}));
 l.quiz.forEach(q=>{const a=q.k==='mc'?q.o[q.a]:q.k==='tf'?(q.a?'صح':'خطأ')+(q.w?' — '+q.w:''):q.a;TIDX.push({i,q:q.q,a,txt:toks(q.q+' '+a)});});});
 const df={};TIDX.forEach(d=>new Set(d.txt.map(t=>t.s)).forEach(w=>df[w]=(df[w]||0)+1));TIDX.df=df;}
function offAnswer(v){if(!TIDX)buildIdx();const qt=toks(v).filter(t=>t.s.length>=2&&!STOP.has(t.n));const N=TIDX.length;
 const sc=d=>{let x=0;qt.forEach(q=>{if(d.txt.some(t=>near(t.s,q.s)))x+=Math.log(1+N/(TIDX.df[q.s]||1));});if(d.t&&qt.some(q=>toks(d.t).some(t=>near(t.s,q.s))))x+=2;return x;};
 const r=TIDX.map(d=>({d,x:sc(d)})).filter(o=>o.x>0).sort((a,b)=>b.x-a.x);
 if(!r.length)return `ما لقيت هالشي بمنهج ${SUBN} 🤔 جرب تكتب كلمة من الدرس، مثل: ${L.slice(0,3).map(l=>'«'+l.t+'»').join('، ')}.\n\nأو اكتب **اختبرني** وأسألك أنا.`;
 const sl=r.find(o=>o.d.t),qs=r.filter(o=>o.d.q).slice(0,2);let out='';
 if(sl){const d=sl.d;out+=`### ${plain(d.t)}\n${plain(d.body)}\n`;if(d.b)out+=`\n**احفظ:** ${plain(d.b)}\n`;if(d.kk)out+='\n'+d.kk.map(x=>'- '+plain(x)).join('\n')+'\n';
  if(d.hq){out+=`\n**مثال محلول:** ${plain(d.hq.q)}\n`+(d.hq.s||[]).map((x,n)=>`${n+1}. ${plain(x)}`).join('\n')+`\n\n✅ **${plain(d.hq.a)}**\n`;}}
 if(qs.length)out+='\n**أسئلة قريبة من سؤالك:**\n'+qs.map(o=>`- ${plain(o.d.q)} ← **${plain(o.d.a)}**`).join('\n')+'\n';
 const li=(sl||r[0]).d.i;out+=`\n📚 درس ${li+1}: ${L[li].t}`;return out;}
function offQuiz(){const pool=[];L.forEach((l,i)=>{const done=(store['p'+i]||0)>0;l.quiz.forEach(q=>{if(q.k==='why')pool.push({q,i,w:done?3:1});});});if(!pool.length)return null;
 let t=Math.random()*pool.reduce((a,b)=>a+b.w,0);for(const p of pool){t-=p.w;if(t<=0)return p;}return pool[0];}
