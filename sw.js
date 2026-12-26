'use strict';

// Change this version with every release that updates a cached file.
const prefix = 'bakers-choice:' + self.registration.scope + ':';
const cacheName = prefix + 'v1';
const root = self.registration.scope;
const files = [
  './', 'styles.css', 'designer.js', 'shop.js', 'pwa.js', 'manifest.webmanifest',
  'assets/logo.svg', 'assets/icon-192.png', 'assets/icon-512.png',
  'assets/maskable-512.png', 'assets/apple-touch-icon.png',
  'assets/fonts/dm-sans-latin-wght-normal.woff2',
  'assets/fonts/playfair-display-latin-wght-normal.woff2',
  'assets/fonts/playfair-display-latin-wght-italic.woff2',
  ...['cherry', 'birthday', 'wedding', 'anniversary', 'baby', 'chocolate',
      'butterfly', 'callets', 'sprinkles', 'vanilla', 'mixer', 'tins', 'piping']
    .map(name => 'assets/' + name + '.jpg')
];
const urls = new Set(files.map(path => new URL(path, root).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll([...urls].map(url => new Request(url, {cache: 'reload'})))
  ));
});

self.addEventListener('message', event => {
  if (event.data === 'activate-update') event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith(prefix) && k !== cacheName)
      .map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(root)) return;
  const url = new URL(request.url);
  if (request.mode === 'navigate') {
    url.hash = '';
    url.search = '';
    if (url.href === root + 'index.html') url.href = root;
  }
  // Never cache customer data, social links or unrelated routes on this origin.
  if (!urls.has(url.href)) return;
  event.respondWith(caches.match(url.href, {cacheName}).then(hit => hit || fetch(request)));
});
