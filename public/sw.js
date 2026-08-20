const CACHE_NAME = 'asl-communicator-v1'
const APP_SHELL = ['/asl-communicator/', '/asl-communicator/index.html']

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)))
})

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) {
        return cached
      }

      return fetch(event.request)
    }),
  )
})
