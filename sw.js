// Hors ligne : Calé est gardé sur le téléphone. Ne touche qu'à ses propres fichiers, Déclic est sur le même site.
const V = "cale-3aa5f11c", CORE = ["./","index.html","cale.bin","manifest.json","icone-180.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("cale-") && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => { const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin) return; e.respondWith(caches.open(V).then(async c => await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === "navigate" ? await c.match("index.html") : null) || fetch(e.request))); });
