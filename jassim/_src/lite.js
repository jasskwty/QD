/* ===== lite + offline + settings ===== */
function setLite(v){try{localStorage.setItem('jlite',v?'1':'0')}catch(e){}document.documentElement.classList.toggle('lite',v);}
const CAN_SW=('serviceWorker' in navigator)&&location.protocol==='https:'&&/githack|github\.io|localhost/.test(location.hostname);
if(CAN_SW){navigator.serviceWorker.register('sw.js').catch(()=>{});}
function allAssets(){const out=[];[[LB,'a/'],[LG,'g/']].forEach(([LL,p])=>LL.forEach((l,i)=>{l.slides.forEach((_,k)=>out.push(`${p}l${i}s${k}.mp3`));l.quiz.forEach((_,j)=>out.push(`${p}l${i}q${j}.mp3`));}));
 ['pod/u1','pod/u2','gpod/u1','gpod/u2','me/hi','me/letter'].forEach(x=>out.push(x+'.mp3'));return out;}
async function cachedCount(){if(!('caches' in window))return 0;try{const c=await caches.open('jassim-v1');const ks=await c.keys();const set=new Set(ks.map(r=>new URL(r.url).pathname));const base=new URL('.',location.href).pathname;return allAssets().filter(a=>set.has(base+a)).length;}catch(e){return 0;}}
let dlRun=false;
async function downloadAll(bar,txt){if(dlRun)return;dlRun=true;const A=allAssets();let n=0,fail=0;
 try{await fetch('index.html',{cache:'reload'});await fetch('manifest.json');}catch(e){}
 const c=await caches.open('jassim-v1');const ks=new Set((await c.keys()).map(r=>new URL(r.url).pathname));const base=new URL('.',location.href).pathname;
 const todo=A.filter(a=>!ks.has(base+a));n=A.length-todo.length;
 const upd=()=>{bar.style.width=(n/A.length*100)+'%';txt.textContent=`${ar(n)} / ${ar(A.length)} ملف`+(fail?` · ${ar(fail)} فشل`:'');};upd();
 let idx=0;const worker=async()=>{while(idx<todo.length){const a=todo[idx++];try{const r=await fetch(a);if(!r.ok)throw 0;await r.arrayBuffer();n++;}catch(e){fail++;}upd();}};
 await Promise.all([worker(),worker(),worker(),worker()]);dlRun=false;
 txt.textContent=fail?`خلص بس ${ar(fail)} ملف ما نزل، اضغط مرة ثانية`:'✅ كل شي نازل! الحين يشتغل بدون نت';if(!fail){store.offline=1;save();}}
function settings(){const lite=document.documentElement.classList.contains('lite');
 const d=modal(`<div class="ltr st"><h2>⚙️ الإعدادات</h2>
 <div class="srow"><div><b>⚡ الوضع الخفيف</b><small>يشيل المؤثرات الثقيلة عشان يصير سريع على الآيباد والأجهزة القديمة</small></div><button class="tg ${lite?'on':''}" id="tl"><i></i></button></div>
 <div class="srow"><div><b>🌓 الوضع الليلي</b><small>يريح العين بالليل</small></div><button class="ghost2" id="tt">بدّل</button></div>
 <div class="sbox"><b>📥 بدون نت</b>${CAN_SW?`<small>نزّل كل الصوت والبودكاست مرة وحدة (حوالي ٤٥ ميجا، الأفضل على واي فاي). بعدها يشتغل كل شي بدون نت إلا المعلم الذكي.</small><div class="dl"><i id="dlb"></i></div><span id="dlt" class="why">يحسب...</span><button class="big" id="dla">نزّل كل شي</button>
  <small class="hint">💡 بالآيباد: اضغط زر المشاركة <b>⬆️</b> بسفاري، بعدين <b>«إضافة إلى الشاشة الرئيسية»</b>. يصير عندك تطبيق «عالم جاسم» يفتح بدون نت ويحفظ تقدمك.</small>`:`<small>هالميزة تشتغل على رابط githack. افتح الموقع منه وبتلقى زر التنزيل هني.</small>`}</div>
 <div class="sbox"><b>💾 نسخة احتياطية لتقدمك</b><small>تقدمك محفوظ تلقائياً على هالجهاز. إذا تبي تنقله لجهاز ثاني أو تحفظه احتياط، انسخ الكود.</small>
  <div class="row"><button class="ghost2" id="bx">انسخ الكود</button><button class="ghost2" id="bi">ألصق كود</button></div><textarea id="bt" rows="3" hidden></textarea></div></div>`,'stm');
 d.querySelector('#tl').onclick=e=>{const v=!document.documentElement.classList.contains('lite');setLite(v);e.currentTarget.classList.toggle('on',v);toast(v?'⚡ الوضع الخفيف شغال':'المؤثرات رجعت');};
 d.querySelector('#tt').onclick=()=>$('#thm').click();
 if(CAN_SW){const b=d.querySelector('#dlb'),t=d.querySelector('#dlt');const A=allAssets().length;cachedCount().then(n=>{b.style.width=(n/A*100)+'%';t.textContent=n>=A?'✅ كل شي نازل، يشتغل بدون نت':`نازل ${ar(n)} من ${ar(A)} ملف`;});
  d.querySelector('#dla').onclick=()=>downloadAll(b,t);}
 const bt=d.querySelector('#bt');
 d.querySelector('#bx').onclick=async()=>{const data={};['j_geo','j_bio','jsub'].forEach(k=>{try{data[k]=localStorage.getItem(k)}catch(e){}});const code=btoa(unescape(encodeURIComponent(JSON.stringify(data))));bt.hidden=false;bt.value=code;bt.select();try{await navigator.clipboard.writeText(code);toast('✅ انتسخ الكود، احفظه بالملاحظات');}catch(e){toast('انسخ الكود من المربع');}};
 d.querySelector('#bi').onclick=()=>{if(bt.hidden){bt.hidden=false;bt.value='';bt.placeholder='ألصق الكود هني واضغط «ألصق كود» مرة ثانية';bt.focus();return;}
  try{const data=JSON.parse(decodeURIComponent(escape(atob(bt.value.trim()))));if(!confirm('بيستبدل تقدمك الحالي بالنسخة الاحتياطية. أكيد؟'))return;Object.entries(data).forEach(([k,v])=>{if(v!=null)localStorage.setItem(k,v);});location.reload();}catch(e){toast('الكود مو صحيح');}};}
