
const CACHE_NAME = "poonjora-offline-v1";

const OFFLINE_URL = "/offline.html";

const OFFLINE_ASSETS = [
  OFFLINE_URL,
  "/icons/icon-192.png"
];

// Install service worker and cache offline resources
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(OFFLINE_ASSETS);
    })
  );

  self.skipWaiting();
});

// Remove outdated Poonjora offline caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter(
            (key) =>
              key.startsWith("poonjora-offline-") &&
              key !== CACHE_NAME
          )
          .map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

// Handle offline navigation
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Ignore non-GET and external requests
  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin
  ) {
    return;
  }

  // Always request live pages from the network
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() =>
        caches.match(OFFLINE_URL)
      )
    );

    return;
  }

  // Serve the offline logo when necessary
  if (url.pathname === "/icons/icon-192.png") {
    event.respondWith(
      fetch(request).catch(() =>
        caches.match("/icons/icon-192.png")
      )
    );
  }
});
