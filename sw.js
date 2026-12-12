self.oninstall=e=>e.waitUntil(caches.open('qingyou-icon-v2').then(c=>c.addAll(['./','./index.html','./icon.png'])))
self.onfetch=e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))
