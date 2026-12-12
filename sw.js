const CACHE_NAME = "jogos-de-viagem-v19";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./styles.css",
  "./data.js",
  "./app.js",
  "./musica.js",
  "./extras.js",
  "./manifest.json",
  "./assets/icon.png",
  "./assets/suspeitos/1.jpg",
  "./assets/suspeitos/2.jpg",
  "./assets/suspeitos/3.jpg",
  "./assets/suspeitos/4.jpg",
  "./assets/suspeitos/5.jpg",
  "./assets/suspeitos/6.jpg",
  "./assets/suspeitos/7.jpg",
  "./assets/suspeitos/8.jpg",
  "./assets/suspeitos/9.jpg",
  "./assets/suspeitos/10.jpg",
  "./assets/suspeitos/11.jpg",
  "./assets/suspeitos/12.jpg",
  "./assets/suspeitos/13.jpg",
  "./assets/suspeitos/14.jpg",
  "./assets/suspeitos/15.jpg",
  "./assets/suspeitos/16.jpg",
  "./assets/suspeitos/17.jpg",
  "./assets/suspeitos/18.jpg",
  "./assets/suspeitos/19.jpg",
  "./assets/suspeitos/20.jpg",
  "./assets/suspeitos/21.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
  );

  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );

  self.clients.claim();
});

// Busca a versão mais nova na internet; sem conexão, usa a cópia salva.
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request, { cache: "no-cache" })
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
