const C='jassim-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-180.png','icon-512.png']).catch(()=>{})));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
async function rangeResp(req,res){const range=req.headers.get('range');const blob=await res.blob();const type=res.headers.get('content-type')||'audio/mpeg';
 if(!range)return new Response(blob,{status:200,headers:{'Content-Type':type,'Content-Length':blob.size,'Accept-Ranges':'bytes'}});
 const m=/bytes=(\d*)-(\d*)/.exec(range);let s=m&&m[1]?+m[1]:0,e=m&&m[2]?+m[2]:blob.size-1;if(e>=blob.size)e=blob.size-1;
 return new Response(blob.slice(s,e+1),{status:206,headers:{'Content-Type':type,'Content-Range':`bytes ${s}-${e}/${blob.size}`,'Content-Length':e-s+1,'Accept-Ranges':'bytes'}});}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.pathname.endsWith('.mp3')){const key=u.origin+u.pathname;e.respondWith((async()=>{const c=await caches.open(C);let hit=await c.match(key);
  if(!hit){const net=await fetch(key,{mode:'cors',credentials:'omit'});if(!net.ok)return net;const b=await net.blob();hit=new Response(b,{headers:{'Content-Type':'audio/mpeg'}});await c.put(key,hit.clone());}
  return rangeResp(r,hit);})());return;}
 if(u.hostname.includes('fonts.g')){e.respondWith(caches.open(C).then(async c=>{const h=await c.match(r);if(h)return h;const n=await fetch(r);c.put(r,n.clone());return n;}));return;}
 if(u.origin===location.origin){e.respondWith((async()=>{const c=await caches.open(C);try{const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n;}catch(err){const h=await c.match(r,{ignoreSearch:true})||await c.match('index.html');if(h)return h;throw err;}})());}});
