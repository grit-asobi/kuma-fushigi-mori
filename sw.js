const key='kuma-v5';
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','adventure.js','lands.jpg','motion.js','music.js','bunny.png','meadow.jpg','index.html','game.js','game.webmanifest','icon.png',...'01-forest 02-snack 03-peekaboo happy clear shut friends'.split(' ').map(n=>n+'.jpg')])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.delete('kuma-v4').then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.open(key).then(c=>c.match(e.request,{ignoreSearch:false})).then(r=>r||fetch(e.request)))});
