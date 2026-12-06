// Central Droid Tycoon: funciona sem internet depois da primeira visita.
// Desde a v0.6, busca primeiro a versão mais nova e só usa a cópia guardada sem conexão.
const CACHE = "cdt-v0.7.1";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  e.respondWith(caches.open(CACHE).then(async c => {
    try {
      const res = await fetch(r, { cache: "no-cache" });
      if (res && (res.ok || res.type === "opaque")) c.put(r, res.clone());
      return res;
    } catch (err) {
      const hit = await c.match(r, { ignoreSearch: true });
      if (hit) return hit;
      if (r.mode === "navigate") { const page = await c.match("./index.html"); if (page) return page; }
      throw err;
    }
  }));
});
