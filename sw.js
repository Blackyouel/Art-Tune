/* Primero la red (así llegan las actualizaciones); sin internet, la última copia. */
const CACHE = 'art-tune';
const scope = new URL(self.registration.scope).pathname;
const SHELL = [scope, scope + 'manifest.webmanifest', scope + 'icon-192.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const path = url.pathname === scope + 'index.html' ? scope : url.pathname;
  if (e.request.method !== 'GET' || url.origin !== location.origin || !SHELL.includes(path)) return;
  e.respondWith(fetch(e.request).then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(path, copy)); } return res; }).catch(() => caches.match(path)));
});
