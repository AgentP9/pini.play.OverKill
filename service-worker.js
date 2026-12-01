const CACHE='pinioverkill-v2';
const ASSETS=['./','./index.html','./style.css','./game.js','./mobile.js','./manifest.json','./icon-192.svg','./icon-512.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pinioverkill-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 e.respondWith(fetch(e.request).then(async response=>{if(response.ok){const c=await caches.open(CACHE);await c.put(e.request,response.clone());}return response;}).catch(async()=>{const hit=await caches.match(e.request);if(hit)return hit;if(e.request.mode==='navigate'){const page=await caches.match('./index.html');if(page)return page;}return Response.error();}));
});
