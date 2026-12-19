const CACHE = 'para30-v107';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./','./index.html','./manifest.json','./icon-512.png'])));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => { if(k!==CACHE) return caches.delete(k) }))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if(e.request.url.includes('api.alquran.cloud') || e.request.url.includes('cdn.islamic.network')) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
