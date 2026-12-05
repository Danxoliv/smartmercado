/* Service worker: app shell em cache para abrir offline/instalar. A API (/api) nunca é cacheada. */
const VERSAO = "sm-v7";
const SHELL = [
  "/",
  "/index.html",
  "/app.js",
  "/graficos.js",
  "/caixa.js",
  "/styles.css",
  "/manifest.webmanifest",
  "/vendor/html5-qrcode.min.js",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/favicon-32.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n !== VERSAO).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;

  if (req.mode === "navigate") {
    // Rede primeiro para pegar versões novas; cache se estiver offline.
    e.respondWith(fetch(req).catch(() => caches.match("/index.html")));
    return;
  }
  // Rede primeiro também para JS/CSS: HTML novo com script antigo deixava telas recém-publicadas vazias.
  // O cache só é usado quando não há internet.
  e.respondWith(
    fetch(req)
      .then((resp) => {
        if (resp.ok) {
          const copia = resp.clone();
          caches.open(VERSAO).then((c) => c.put(req, copia));
        }
        return resp;
      })
      .catch(() => caches.match(req))
  );
});
