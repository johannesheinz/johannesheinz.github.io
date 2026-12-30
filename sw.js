/* other projects live under this address too: only the files of this page are handled here */
const CACHE = 'personal-page';
const FILES = ['/', '/style.css', '/settings.js', '/languages.js', '/main.js', '/app.js', '/favicon.svg', '/manifest.webmanifest', '/fonts/familjen-grotesk.woff2', '/icons/icon-192.png', '/icons/icon-512.png', '/icons/maskable-512.png', '/icons/apple-touch-icon.png'];

addEventListener('install', event => {
  skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(path => new Request(path, { cache: 'no-cache' })))));
});

/* the newest version when online, the stored copy when not */
async function answer(path) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = await fetch(path, { cache: 'no-cache' });
    if (!fresh.ok) throw new Error(path + ' answered ' + fresh.status);
    await cache.put(path, fresh.clone());
    return fresh;
  } catch (error) {
    const stored = await cache.match(path);
    if (stored) return stored;
    throw error;
  }
}

addEventListener('fetch', event => {
  const url = new URL(event.request.url), path = url.pathname === '/index.html' ? '/' : url.pathname;
  if (event.request.method === 'GET' && url.origin === location.origin && FILES.includes(path)) event.respondWith(answer(path));
});
