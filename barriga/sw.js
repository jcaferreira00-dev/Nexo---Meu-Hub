// bump this whenever the offline app-shell list below changes
const CACHE_VERSION = 'v6';
const CACHE_NAME = `barriga-${CACHE_VERSION}`;

const APP_SHELL = [
  './',
  './index.html',
  './portao.js',
  './firebase-sync.js',
  './apple-touch-icon.png',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './img/desenvolvimento-a.webp',
  './img/desenvolvimento-b.webp',
  './img/esteira-a.webp',
  './img/esteira-b.webp',
  './img/extensora-a.webp',
  './img/extensora-b.webp',
  './img/flexora-a.webp',
  './img/flexora-b.webp',
  './img/gluteo.webp',
  './img/inclinado-a.webp',
  './img/inclinado-b.webp',
  './img/lateral-a.webp',
  './img/lateral-b.webp',
  './img/leg-press-a.webp',
  './img/leg-press-b.webp',
  './img/panturrilha.webp',
  './img/peitoral.webp',
  './img/pelvica-a.webp',
  './img/pelvica-b.webp',
  './img/perdigueiro-a.webp',
  './img/perdigueiro-b.webp',
  './img/posterior.webp',
  './img/prancha-a.webp',
  './img/prancha-b.webp',
  './img/prancha-lateral-a.webp',
  './img/prancha-lateral-b.webp',
  './img/puxada-a.webp',
  './img/puxada-b.webp',
  './img/quadriceps.webp',
  './img/quadril.webp',
  './img/remada-a.webp',
  './img/remada-b.webp',
  './img/supino-a.webp',
  './img/supino-b.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('barriga-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // only handle GET requests on our own origin — everything else (Google Fonts,
  // Material Symbols CDN, Firebase, etc.) goes straight to the network
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) {
    return;
  }

  // HTML/navigation requests: network-first. Sempre tenta buscar a versão
  // mais nova primeiro — só cai pro cache se estiver offline. Isso evita o
  // efeito "preciso recarregar duas vezes pra ver a atualização", que
  // acontecia com o cache-first de antes.
  const isHTML = event.request.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname === '/' || url.pathname.endsWith('/');
  if (isHTML) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Outros arquivos (ícones, manifest): cache-first com atualização em
  // segundo plano — raramente mudam, então prioriza velocidade/offline.
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const network = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
