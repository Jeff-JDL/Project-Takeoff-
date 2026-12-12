// Project Takeoff offline support. Change VERSION when you upload new files.
const VERSION = 'takeoff-v3';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // The app page: use the newest copy when online, the saved copy when offline.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put('./index.html', copy));
      return res;
    }).catch(() => caches.match('./index.html').then(r => r || caches.match('./'))));
    return;
  }
  // Icons, fonts and other files: saved copy first, then the network.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    const sameSite = new URL(req.url).origin === location.origin;
    const fonts = /fonts\.(googleapis|gstatic)\.com/.test(req.url);
    if ((sameSite && res.ok) || (fonts && (res.ok || res.type === 'opaque'))) {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(req, copy));
    }
    return res;
  })));
});
