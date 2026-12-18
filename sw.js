const CACHE = 'para30-v17';
const CORE = ['./','./index.html','./manifest.json','./icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k=>k!==CACHE && !k.startsWith('audio-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', e => {
  let url = e.request.url;
  // آواز والی فائل - الگ محفوظ کرو
  if (url.includes('cdn.islamic.network')) {
    e.respondWith(
      caches.open('audio-para30').then(async cache => {
        let hit = await cache.match(e.request);
        if (hit) return hit;
        try {
          let res = await fetch(e.request);
          if (res.ok) cache.put(e.request, res.clone());
          return res;
        } catch(err) { return hit; }
      })
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      let copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(()=>caches.match('./index.html')))
  );
});
