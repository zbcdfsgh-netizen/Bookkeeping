self.oninstall=e=>e.waitUntil(caches.open('qingyou1').then(c=>c.addAll(['./','./index.html'])))
self.onfetch=e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))
