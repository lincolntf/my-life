const CACHE='my-life-v29-nutrition-overview-1';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('my-life-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 const isStatic=/\/(icon-192\.png|icon-512\.png|manifest\.webmanifest)$/.test(url.pathname);
 if(isStatic){e.respondWith(caches.open(CACHE).then(async c=>{const old=await c.match(req);if(old)return old;const r=await fetch(req);if(r.ok)await c.put(req,r.clone());return r}));return}
 if(req.mode==='navigate'){e.respondWith(fetch(req).then(async r=>{if(!r.ok)throw Error('network');let c=await caches.open(CACHE);await c.put('./index.html',r.clone());return r}).catch(async()=>await caches.match('./index.html')||Response.error()));return}
});
