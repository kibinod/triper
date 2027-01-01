// Кэш только этого приложения: чужие (например, drums) не трогаем
const V='trip27-app-v43';
const FILES=['./','index.html','manifest.json','manifest-en.json','icon-180.png','icon-512.png','icon-32.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>(n.startsWith('trip27-app-')&&n!==V)||n==='trip27-tiles').map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin!==location.origin||u.pathname.endsWith('.bin'))return;
 e.respondWith(fetch(r).then(n=>{if(n.ok){const x=n.clone();caches.open(V).then(c=>c.put(r,x))}return n}).catch(()=>caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==='navigate'?c.match('index.html'):Response.error())))))});
