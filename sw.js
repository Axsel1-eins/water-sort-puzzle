// Die alte Offline-Fassung meldet sich ab. Das Spiel liegt jetzt unter /platsch/ .
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.registration.unregister()));
