/* QueenShot service worker: install support only. It deliberately
   caches nothing, so the game page always loads fresh from the
   network and updates land the moment they are published. */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {});
