/* ---- hardest question, combo, entry flow ---- */
let comboN=0;function combo(ok){if(ok){comboN++;if(comboN>=3){toast(`🔥 كومبو ×${comboN}!`,'lv');addXP(comboN);if(comboN%5===0)confetti();}}else comboN=0;}
function hqOf(i,k,s){if(s.hq)return s.hq;const w=L[i].quiz.filter(q=>q.k==='why');if(!w.length)return null;const q=w[k%w.length];return {q:q.q,s:[],a:q.a,f:1};}
function hqCard(i,k,s){const H=hqOf(i,k,s);if(!H)return '';return `<div class="hq" id="hq"><div class="hqh"><b>🔥 ${H.f?'تحدي من الدرس':'أصعب سؤال'}</b><small>حاول بنفسك أول، بعدين اطلب تلميح</small></div><p class="hqq">${H.q}</p><div id="hqs"></div><div class="row"><button class="ghost2" id="hqn">${H.s&&H.s.length?'💡 أعطني تلميح':'👀 اعرض الحل'}</button></div></div>`;}
function bindHQ(i,k,s){const H=hqOf(i,k,s);if(!H||!$('#hqn'))return;let n=0;const st=H.s||[];const b=$('#hqn'),box=$('#hqs');
 b.onclick=()=>{if(n<st.length){box.insertAdjacentHTML('beforeend',`<div class="hstep"><i>${ar(n+1)}</i><span>${st[n]}</span></div>`);n++;b.textContent=n<st.length?'💡 الخطوة الجاية':'👀 الجواب النهائي';return;}
  box.insertAdjacentHTML('beforeend',`<div class="hans">✅ ${H.a}</div><div class="self" id="hself"><button id="hy" style="border-color:var(--ok)">حليتها صح 💪</button><button id="hn" style="border-color:var(--bad)">ما عرفت</button></div>`);b.remove();
  $('#hy').onclick=()=>{noteAnswer(true);addXP(n===0?20:Math.max(5,15-n*3),'أصعب سؤال');combo(true);$('#hq').classList.add('won');if(n===0)confetti();$('#hself').remove();};
  $('#hn').onclick=()=>{noteAnswer(false);combo(false);$('#hself').innerHTML='<p class="why">عادي! اقرا الخطوات على مهل وحاول تكتبها بنفسك بورقة. بترجع لك بالاسترجاع 💪</p>';};};}
let entryDone=false;
function entryInit(){setInterval(sessLoop,5000);const s=SS();if(s.brk){showBreak();return;}if(s.cur){paintSess();return;}let seen=false;try{seen=!!sessionStorage.getItem('jsp')}catch(e){}if(seen)setTimeout(entryFlow,600);}
function entryFlow(){if(entryDone)return;entryDone=true;const s=SS();if(s.brk||s.cur)return;const go2=()=>{const nx=nextSlot();if(nx)startSession(nx,true);};
 const last=+(localStorage.getItem('j_lastret')||0);if(Date.now()-last>3*36e5){try{localStorage.setItem('j_lastret',String(Date.now()))}catch(e){}retrieval(go2);}else go2();}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&SS().cur&&fx.hid>20000)toast('👀 رجعت! لا تخلي الجوال يسرق تركيزك');});
