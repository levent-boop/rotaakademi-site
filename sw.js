/* Rota Akademi servis çalışanı: sayfalar önce ağdan (haftalık içerik her zaman güncel), çevrimdışıyken kısa uyarı sayfası. */
var VER = 'rota-v1';
var STATIC = 'rota-static-' + VER;
var OFFLINE = '<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bağlantı yok</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0A1424;color:#F5F0E6;font:18px/1.6 Georgia,serif;text-align:center;padding:2rem}h1{font-weight:600;color:#E7CF98}button{margin-top:1rem;padding:.8rem 1.4rem;border:0;border-radius:999px;background:#C8A25B;color:#0A1424;font-size:1rem;font-weight:700}</style></head><body><div><h1>Bağlantı yok</h1><p>Rota Akademi sayfalarını görmek için internet bağlantınız gerekiyor.<br>Bağlandığınızda tekrar deneyin.</p><button onclick="location.reload()">Yeniden dene</button></div></body></html>';

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('rota-static-') === 0 && k !== STATIC; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(function () {
      return new Response(OFFLINE, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }));
    return;
  }
  if (/\.(?:png|jpe?g|webp|svg|ico|css|js|woff2?)$/i.test(url.pathname) && url.pathname !== '/sw.js') {
    e.respondWith(caches.open(STATIC).then(function (c) {
      return c.match(req).then(function (hit) {
        var net = fetch(req).then(function (res) { if (res && res.ok) c.put(req, res.clone()); return res; }).catch(function () { return hit; });
        return hit || net;
      });
    }));
  }
});
