const CACHE_NAME = 'cmd-launcher-v4';
const SHELL_ASSETS = ['./', './index.html', './manifest.json?v=2', './icon-192.png?v=2', './icon-512.png?v=2', './apple-touch-icon.png?v=2'];

self.addEventListener('install', function(ev) {
  ev.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(SHELL_ASSETS).catch(function() {});
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function(ev) {
  ev.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(keys.filter(function(k) { return k !== CACHE_NAME; }).map(function(k) { return caches.delete(k); }));
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function(ev) {
  if (ev.request.method !== 'GET') return;
  const url = new URL(ev.request.url);
  if (url.origin !== self.location.origin) return;
  ev.respondWith(
    fetch(ev.request).catch(function() {
      return caches.match(ev.request);
    })
  );
});
