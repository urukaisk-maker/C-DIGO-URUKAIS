const CACHE_NAME = 'urukais-campo-v1';
const PRECACHE = ['/app/','/app/index.html','/app/styles/app.css','/app/manifest.webmanifest','/app/js/main.js','/app/js/storage.js','/app/js/tarjeta.js','/app/js/taxonomia.js','/app/js/certeza.js','/app/js/taquigrafia.js','/app/js/volcado.js','/app/js/ventana.js','/app/assets/icon-192.png','/app/assets/icon-512.png','/app/assets/icon-maskable-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(fetch(e.request).then((r) => { const cl = r.clone(); caches.open(CACHE_NAME).then((c) => c.put(e.request, cl)); return r; }).catch(() => caches.match(e.request)));
    return;
  }
  if (e.request.mode === 'navigate') { e.respondWith(caches.match(e.request).then((r) => r || caches.match('/app/index.html'))); return; }
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
