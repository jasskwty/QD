/* ---------- offline Arabic essay marker (12 marks, Kuwait grade 11 rubric) ---------- */
const ESSAY_TOPICS=['الكتاب نافذة العقل على العالم، به تُبنى الأمم وترتقي العقول، وهو خير رفيق للإنسان في كل زمان.','للمسجد مكانة عظيمة في نفوس المسلمين، فهو مدرسة دينية تربوية ثقافية قديماً وحديثاً.','اللغة هوية الأمة ومرآتها، تعكس حضارتها وثقافتها وتنقل تاريخها وتحفظ تراثها.'];
const DIAL={'شلون':'كيف','وايد':'كثير','واجد':'كثير','اللي':'الذي / التي','مو':'ليس','يبي':'يريد','يبون':'يريدون','ابي':'أريد','عشان':'لكي / لأن','شنو':'ماذا','ليش':'لماذا','زين':'جيد','بس':'فقط / لكن','يعني':'أي','هالشي':'هذا الشيء','جذي':'هكذا','ترا':'(احذفها)','حيل':'جداً','الحين':'الآن','وين':'أين','يقدر':'يستطيع','اشوف':'أرى','نبي':'نريد','هاذي':'هذه','هذي':'هذه','ايش':'ماذا'};
const SPELL=[[/ان ?شاء الله|إنشاء الله|انشالله/g,'إن شاء الله'],[/لاكن/g,'لكن'],[/هاذا/g,'هذا'],[/هاذه/g,'هذه'],[/ذالك/g,'ذلك'],[/هاكذا/g,'هكذا'],[/اللذي/g,'الذي'],[/اللتي/g,'التي'],[/شيئ(?![ا-ي])/g,'شيء'],[/مسؤل/g,'مسؤول'],[/(^|\s)[إأ](ست[ا-ي]{2,})/g,'$1ا$2'],[/(^|\s)[إأ](نت[ا-ي]ار|نطلاق|نتشار)/g,'$1ا$2'],[/,/g,'،'],[/\?/g,'؟'],[/،(?=[^\s\d])/g,'، '],[/ +([،.؟!:؛])/g,'$1'],[/(^|\s)(ال)?(صلا|حيا|قراء|معرف|مهم|مفيد|كبير|عظيم|ثقاف|لغ|عباد|حضار|هوي|جماع|طاق|ثرو|رحل|مسؤولي|بيئ|أسر|نهض|فائد)ه(?=[\s،.؟!]|$)/g,'$1$2$3ة']];
const CONN=['من هنا','فضلا عن','فضلاً عن','علاوة على','إضافة إلى','بالإضافة','لذا','لذلك','إذ','كما أن','كما ان','ومن ثم','من ثم','وخلاصة القول','خلاصة القول','ختاما','ختاماً','وفي الختام','في الختام','وأخيرا','وأخيراً','أخيرا','أولا','أولاً','ثانيا','ثانياً','ثالثا','ثالثاً','لأن','لان','حيث','بينما','لكن','غير أن','إلا أن','ومما لا شك فيه','لا شك','وهكذا','وبذلك','على سبيل المثال','مثلا','مثلاً'];
const CLOSE=['خلاصة','ختام','ختاما','ختاماً','أخيرا','أخيراً','وأخير','نستنتج','وهكذا','وبذلك'];
function essayGrade(text,topic){const raw=String(text).replace(/\r/g,'').trim();
 const paras=raw.split(/\n+/).map(x=>x.trim()).filter(x=>x.split(/\s+/).length>=3);
 const words=raw.split(/\s+/).filter(Boolean);const W=words.length;
 const sents=raw.split(/[.؟!\n]+/).map(x=>x.trim()).filter(Boolean);
 const nw=words.map(w=>nrm(w.replace(/[^\u0621-\u064A\u064B-\u0652a-z0-9]/gi,''))).filter(Boolean);
 // errors
 const errs=[];SPELL.forEach(([re,fix])=>{let m;const r=new RegExp(re.source,re.flags);while((m=r.exec(raw))&&errs.length<30){const bad=m[0].trim();const good=m[0].replace(new RegExp(re.source,re.flags.replace('g','')),fix).trim();if(bad!==good)errs.push([bad,good]);if(!r.global)break;}});
 paras.forEach((p,i)=>{if(!/[.؟!]$/.test(p))errs.push([`آخر الفقرة ${i+1}: «…${p.slice(-18)}»`,'حط نقطة (.) بنهاية الفقرة']);});
 sents.forEach(s=>{if(s.split(/\s+/).length>40&&!/[،؛]/.test(s))errs.push([`جملة طويلة بدون فواصل: «${s.slice(0,30)}…»`,'قسّمها بفواصل (،) أو نقطة']);});
 const dial=[...new Set(nw.filter(w=>DIAL[w]))];
 const errN=errs.length,errCut=Math.min(2,errN*.25);
 // form
 const P=paras.length;const form=P>=5?2:P===4?2:P===3?1.5:P===2?1:W>20?.5:0;
 // ideas
 const tt=toks(topic||'').filter(t=>t.s.length>=3&&!STOP.has(t.n)&&!STOP.has(t.s));const st=toks(raw);
 const tHit=tt.filter(t=>st.some(x=>near(x.s,t.s)));const rel=tt.length?tHit.length/tt.length:.5;
 const connF=CONN.filter(c=>raw.includes(c));const conn=[...new Set(connF.map(c=>c.replace(/^و/,'')))];
 const ev={q:/﴿|قال تعالى|قوله تعالى|القرآن/.test(raw),h:/صلى الله عليه وسلم|ﷺ|قال رسول|الحديث الشريف|قال النبي/.test(raw),p:/الشاعر|بيت شعر|البيت الشعري|قال أحمد شوقي|قال المتنبي/.test(raw)};const evN=(ev.q?1:0)+(ev.h?1:0)+(ev.p?1:0);
 const lenS=Math.min(1,W/180),relS=Math.min(1,rel*1.6),connS=Math.min(1,conn.length/4),evS=Math.min(1,evN/1);
 const ideas=6*(.35*lenS+.3*relS+.2*connS+.15*evS);
 // style
 const div=nw.length?new Set(nw.map(stem)).size/nw.length:0;let style=4;style-=Math.min(2,dial.length*.5);if(div<.45)style-=1;else if(div<.55)style-=.5;
 if(sents.some(s=>s.split(/\s+/).length>45))style-=.5;if(W<60)style=Math.min(style,1.5);style=Math.max(0,style);
 const q=x=>Math.round(x*4)/4;let total=q(Math.max(0,Math.min(12,form+ideas+style-errCut)));
 // feedback
 const intro=paras[0]||'',outro=paras[P-1]||'';
 const fb=[];
 fb.push(['🏛️ فن المقال',q(form),2,P>=4?`ممتاز: ${ar(P)} فقرات (مقدمة + عرض + خاتمة).`:P===3?'عندك ٣ فقرات. زيد فقرة عرض ثانية عشان تصير: مقدمة + فقرتين عرض + خاتمة.':P===2?'بس فقرتين! المقال لازم: مقدمة، ٢–٣ فقرات عرض، خاتمة. ابدأ كل فقرة بسطر جديد.':'كتبته كتلة وحدة. قسّمه: مقدمة (٣ أسطر)، ٣ فقرات عرض (٤ أسطر لكل وحدة)، خاتمة (٣ أسطر).']);
 const id=[];if(W<150)id.push(`طوله ${ar(W)} كلمة، والمطلوب حوالي ١٨ سطر (≈ ١٨٠–٢٢٠ كلمة). زيد فكرة جديدة مع مثال.`);else id.push(`الطول ممتاز (${ar(W)} كلمة).`);
 if(rel<.35)id.push(`ابتعدت عن الموضوع شوي. استخدم كلمات الموضوع نفسه مثل: ${tt.filter(t=>!tHit.includes(t)).slice(0,5).map(t=>'«'+t.o+'»').join('، ')}.`);else id.push('ملتزم بالموضوع 👍');
 if(conn.length<3)id.push(`الربط ضعيف (${ar(conn.length)} روابط). استخدم: «ومن هنا، فضلاً عن ذلك، لذا، وخلاصة القول».`);else id.push(`ربطت الأفكار بـ ${ar(conn.length)} روابط: ${conn.slice(0,5).join('، ')} ✔`);
 if(!evN)id.push('ما فيه دليل! حط آية ﴿...﴾ أو حديث أو بيت شعر، يرفع الدرجة.');else id.push('استشهدت بـ'+[ev.q&&'آية',ev.h&&'حديث',ev.p&&'شعر'].filter(Boolean).join(' و')+' ✔');
 fb.push(['💡 الأفكار وترابطها',q(ideas),6,id.join('<br>')]);
 const sy=[];if(dial.length)sy.push('كلمات عامية لازم تتغير: '+dial.map(w=>`<span class="kw no">${w}</span> ← <span class="kw ok">${DIAL[w]}</span>`).join(' '));
 if(div<.55)sy.push('تكرر نفس الكلمات وايد. نوّع: بدل «مهم» قل «له أهمية كبرى / له شأن عظيم».');
 if(!sy.length)sy.push('أسلوبك فصيح ومتنوع 👏');
 fb.push(['🖋️ الأسلوب والفصاحة',q(style),4,sy.join('<br>')]);
 const tips=[];if(intro&&intro.split(/\s+/).length<15)tips.push('المقدمة قصيرة: ابدأ بجملة جذابة عن الموضوع، بعدين جملة تمهد للأفكار.');
 if(P>=2&&!CLOSE.some(c=>outro.includes(c)))tips.push('الخاتمة ما فيها كلمة ختام. ابدأها بـ «وخلاصة القول» أو «وفي الختام».');
 const html=`<div class="esg"><div class="esh"><b>📝 درجتك المتوقعة</b><span class="esn">${ar(String(total))} <small>/ ١٢</small></span></div>
 <table class="est">${fb.map(([n,s,m,t])=>`<tr><td><b>${n}</b><br><small>${ar(String(s))} من ${ar(m)}</small></td><td>${t}</td></tr>`).join('')}
 <tr><td><b>✏️ إملاء وترقيم</b><br><small>−${ar(String(errCut))} (ربع درجة لكل غلطة، ٢ بالكثير)</small></td><td>${errN?errs.slice(0,12).map(([a,b])=>`<div><span class="kw no">${esc(a)}</span> ← <span class="kw ok">${esc(b)}</span></div>`).join(''):'ما لقيت أغلاط إملاء أو ترقيم واضحة 👏'}</td></tr></table>
 ${tips.length?`<div class="tip">${tips.join('<br>')}</div>`:''}
 <p class="why">${total>=10?'🔥 كفو! هذا مستوى الدرجة الكاملة تقريباً.':total>=7?'💪 زين، صلّح النقاط فوق وتوصل ١٠+.':'لا تزعل، صلّح الأشياء الحمرا وأعد الكتابة، وبتشوف الدرجة ترتفع.'}<br><small>⚠️ هذا تصحيح تقريبي بالكمبيوتر حسب معايير الوزارة (فن المقال ٢، الأفكار ٦، الأسلوب ٤، والأغلاط تنقص). خل مدرسك يشوفه بعد.</small></p></div>`;
 return {total,html};}
