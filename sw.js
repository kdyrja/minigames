var CACHE_NAME = 'moje-hry-v2';
var FILES_TO_CACHE = [
  './',
  './index.html',
  './farma.html',
  './vlak.html',
  './vlak_dobrodruzstvi.html',
  './omalovanky.html',
  './tvary.html',
  './pexeso.html',
  './icon.png',
  './manifest.json',
  './parent.js'
];

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.map(function(key) {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      );
    })
  );
  self.clients.claim();
});

// Nejdřív zkusí síť (ať se při připojení stáhnou novější verze),
// když není internet, sáhne do cache.
self.addEventListener('fetch', function(e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(function(response) {
        if (response && response.status === 200) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function(cache) {
            cache.put(e.request, copy);
          });
        }
        return response;
      })
      .catch(function() {
        return caches.match(e.request);
      })
  );
});