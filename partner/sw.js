// Yalnız kabuk önbelleği; veri (müşteri, kazanç) hiçbir zaman önbelleğe alınmaz.
var K = 'partner-v1';
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(K).then(function (c) { return c.addAll(['./', 'ikon-192.png']); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== K; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var c = r.clone(); caches.open(K).then(function (x) { x.put(e.request, c); }); return r; }).catch(function () { return caches.match(e.request); }));
});
