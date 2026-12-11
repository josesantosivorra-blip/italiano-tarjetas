// Sirve la copia guardada al instante y actualiza en segundo plano (la próxima apertura ya trae lo nuevo).
const CACHE = "italiano-v6";
const FILES = ["./", "./index.html", "./data/load.js", "./data/it-A1.js", "./data/it-A2.js", "./data/it-B1.js", "./data/it-B2.js", "./data/it-C1.js", "./data/it-C2.js", "./data/en-A1.js", "./data/en-A2.js", "./data/en-B1.js", "./data/en-B2.js", "./data/en-C1.js", "./data/en-C2.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
