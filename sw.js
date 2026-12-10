const C='patio-vibra-730121b019',A=["./", "app.webmanifest", "icones/192.png", "icones/180.png", "fontes/barlow-condensed-latin-600-normal.woff2", "fontes/barlow-condensed-latin-700-normal.woff2", "fontes/barlow-latin-400-normal.woff2", "fontes/barlow-latin-500-normal.woff2", "fontes/barlow-latin-600-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('patio-vibra-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())
  .then(()=>{caches.open(C).then(c=>c.add('leitor.js')).catch(()=>{})})));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C);try{const n=await Promise.race([fetch(r),new Promise((_,x)=>setTimeout(x,4000))]);if(n.ok)c.put('./',n.clone());return n.ok?n:await c.match('./')||n}catch(_){return await c.match('./')||Response.error()}})());return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(n=>{if(n.ok){const k=n.clone();caches.open(C).then(c=>c.put(r,k))}return n})))});
