/* يستخرج المنهج من index.html حرفياً (بدون زيادة ولا نقصان) ويكتبه في arcade/data.js حق صالة الألعاب */
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const src=process.argv[2]||path.join(__dirname,'index.html'),out=process.argv[3]||path.join(__dirname,'arcade/data.js');
(async()=>{const h=fs.readFileSync(src,'utf8');const hook='route();splash();entryInit();';
 if(h.split(hook).length!==2)throw Error('boot line not found once');
 const t=h.replace(hook,'window.__X={APPS,all:{geo:LG,bio:LB,phys:LP,eng:LE},SUBS:Object.fromEntries(Object.keys(SUBS).map(k=>[k,SUBS[k]]))};');
 const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.error('PAGE',e.message));
 await p.route('**/*',r=>r.request().url()==='http://x.local/'?r.fulfill({contentType:'text/html; charset=utf-8',body:'<meta charset=utf-8>'+t}):r.abort());
 await p.goto('http://x.local/');
 const X=await p.evaluate(()=>{const o={};for(const s of window.__X.APPS){const L=window.__X.all[s],S=window.__X.SUBS[s]||{};o[s]={n:S.n||s,e:S.e||'',exam:S.exam||null,L:L.map(l=>({t:l.t,s:l.s,slides:l.slides.map(v=>({t:v.t,x:v.x,b:v.b,k:v.k,img:v.img&&[].concat(v.img).map(m=>({src:m.src,c:m.c||m.cap||''}))})),quiz:l.quiz}))};}return o;});
 for(const [s,d] of [['geo','g'],['bio','a']])X[s]&&X[s].L.forEach((l,i)=>l.slides.forEach((v,k)=>{const f=`${d}/l${i}s${k}.mp3`;if(fs.existsSync(path.join(__dirname,f)))v.au=f;}));
 await b.close();fs.mkdirSync(path.dirname(out),{recursive:true});
 fs.writeFileSync(out,'/* مولّد من index.html بـ mkarc_data.js. لا تعدله بيدك */\nwindow.ARC_DATA='+JSON.stringify(X)+';\n');
 for(const s in X){const q=X[s].L.flatMap(l=>l.quiz),k={};q.forEach(z=>k[z.k]=(k[z.k]||0)+1);console.log(s,X[s].n,X[s].exam,'lessons',X[s].L.length,'slides',X[s].L.flatMap(l=>l.slides).length,'q',q.length,JSON.stringify(k));}
 console.log((fs.statSync(out).size/1024|0)+'KB');
})();
