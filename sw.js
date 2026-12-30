// keeps a copy so the app opens without internet; newest version wins when online
self.addEventListener("fetch", e => e.respondWith(
  fetch(e.request).then(r => { const c = r.clone();
    caches.open("montero-v1").then(x => x.put(e.request, c)); return r; })
  .catch(() => caches.match(e.request))));
