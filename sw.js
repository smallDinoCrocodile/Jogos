// Guarda o jogo no iPad para funcionar sem internet.
// Com internet vai buscar sempre a versão mais recente; sem internet usa a cópia guardada.
const CACHE = 'brincar-v13';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-512.png', './css/app.css',
  './js/core.js', './js/art-animals.js', './js/art-things.js', './js/art-animals-2.js', './js/art-things-2.js', './js/art-things-3.js', './js/pages.js', './js/scene.js', './js/ui.js', './js/games-1.js', './js/games-2.js', './js/games-3.js', './js/main.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {}); return res;
  }).catch(() => caches.match(e.request).then(r => r || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
