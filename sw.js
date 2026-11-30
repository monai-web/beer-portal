const C='beerdesk-v3',A=['./','index.html','bjcp.html','manifest.webmanifest','icon-192.webp','icon-512.webp','price.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const html=r.mode==='navigate'||/\.html?$/.test(new URL(r.url).pathname)||new URL(r.url).pathname.endsWith('/');
e.respondWith(fetch(r,html?{cache:'no-cache'}:undefined).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))});
