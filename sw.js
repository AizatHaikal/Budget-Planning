// Network first, cached copy when offline
self.addEventListener('install',e=>e.waitUntil(caches.open('b1').then(c=>c.addAll(['./','index.html','icon.png']))));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open('b1').then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)))});
