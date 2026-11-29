// TISB CMS · pàgina pont: service worker mínim (no desa res a la memòria cau).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
