const CACHE_NAME = 'bdl-static-v2';

const PRECACHE_URLS = [
  '/',
  '/offline.html',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-512.png',
  '/icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await cache.addAll(PRECACHE_URLS);
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();

      await Promise.all(
        cacheNames
          .filter((cacheName) => cacheName.startsWith('bdl-static-') && cacheName !== CACHE_NAME)
          .map((cacheName) => caches.delete(cacheName)),
      );

      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (request.method !== 'GET') {
    return;
  }

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) {
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const reponse = await fetch(request);
          // Application monopage : on garde la dernière coquille HTML pour rouvrir hors ligne.
          if (reponse.ok && reponse.type === 'basic') {
            const cache = await caches.open(CACHE_NAME);
            await cache.put('/', reponse.clone());
          }
          return reponse;
        } catch {
          return (
            (await caches.match(request)) ||
            (await caches.match('/')) ||
            (await caches.match('/offline.html'))
          );
        }
      })(),
    );

    return;
  }

  const isStaticResource =
    url.pathname === '/manifest.webmanifest' ||
    /\.(css|js|woff2?|ttf|otf|png|jpe?g|webp|svg|ico)$/i.test(url.pathname);

  if (!isStaticResource || url.pathname.startsWith('/api/')) {
    return;
  }

  if (request.headers.has('Authorization')) {
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cachedResponse = await cache.match(request);

      if (cachedResponse) {
        return cachedResponse;
      }

      const response = await fetch(request);

      if (response.ok && response.type === 'basic') {
        await cache.put(request, response.clone());
      }

      return response;
    })(),
  );
});
