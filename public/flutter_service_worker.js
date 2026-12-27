// The previous version of this site (Flutter) installed a service worker under this name.
// This replacement removes it, and the files it cached, from returning visitors' browsers.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('flutter')).map((k) => caches.delete(k))))
    .then(() => self.registration.unregister())
));
