const CACHE_NAME = 'ludo-cache-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/src/main.tsx',
  '/src/App.tsx',
  '/src/index.css',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&display=swap',
  'https://www.soundjay.com/misc/sounds/dice-roll-1.mp3',
  'https://www.soundjay.com/button/sounds/button-20.mp3',
  'https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.mp3',
  'https://assets.mixkit.co/active_storage/sfx/2573/2573-preview.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // Skip cross-origin requests for now, except for the ones we explicitly cached
  const url = new URL(event.request.url);
  
  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        return response;
      }
      
      return fetch(event.request).then((networkResponse) => {
        // Cache new assets on the fly
        const isCacheable = networkResponse && networkResponse.status === 200 && 
                           (networkResponse.type === 'basic' || 
                            url.hostname === 'picsum.photos' || 
                            url.hostname === 'assets.mixkit.co' ||
                            url.hostname === 'www.soundjay.com' ||
                            url.hostname === 'fonts.googleapis.com' ||
                            url.hostname === 'fonts.gstatic.com');
        
        if (isCacheable) {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      }).catch(() => {
        // Fallback for offline
        if (event.request.mode === 'navigate') {
          return caches.match('/index.html');
        }
      });
    })
  );
});
