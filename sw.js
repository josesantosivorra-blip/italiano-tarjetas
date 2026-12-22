// Con internet: siempre la versión nueva de la red (sin la memoria del navegador) y se guarda copia.
// Sin internet: la copia guardada.
const CACHE = "italiano-v12";
const FILES = ["./", "./index.html", "./data/load.js", "./data/it-A1.js", "./data/it-A2.js", "./data/it-B1.js", "./data/it-B2.js", "./data/it-C1.js", "./data/it-C2.js", "./data/en-A1.js", "./data/en-A2.js", "./data/en-B1.js", "./data/en-B2.js", "./data/en-C1.js", "./data/en-C2.js", "./data/pron-it.js", "./data/pron-en.js", "./data/en-EX.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => fetch(f, { cache: "reload" }).then(r => r.ok && c.put(f, r)).catch(() => {})))));
});
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
