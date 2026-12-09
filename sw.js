// Guarda el panel para que abra rápido y sin conexión. Cambiar VERSION al publicar cambios grandes.
const VERSION = "panel-v26";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./assets/picana.png", "./assets/pulpo.png", "./assets/picana-crema.png", "./assets/pulpo-azul.png", "./assets/shark-logo-2.svg", "./assets/icon-192.png", "./assets/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
// Primero intenta la red (para ver siempre lo último) y si no hay conexión usa lo guardado.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(m => m || caches.match("./index.html"))));
});
