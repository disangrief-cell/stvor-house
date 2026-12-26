// Bump this version when the app shell changes.
const CACHE = 'stvor-house-shell-v1';
const SHELL = ['./', './index.html', './styles.css', './app.js',
  './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(
    SHELL.map(path => new Request(new URL(path, self.registration.scope), { cache: 'reload' }))
  )).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith('stvor-house-shell-') && key !== CACHE)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin ||
      url.pathname.includes('/api/')) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () =>
      (await caches.match(new URL('./', self.registration.scope))) ||
      (await caches.match(new URL('./index.html', self.registration.scope))) ||
      Response.error()
    ));
    return;
  }
  const allowed = SHELL.some(path => new URL(path, self.registration.scope).href === url.href);
  if (allowed) event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
});
