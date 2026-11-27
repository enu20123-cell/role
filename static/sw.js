// Offline-first service worker: the whole app shell + the curated content bank are cached,
// so a school with a flaky connection can keep working. API calls are never cached.
const CACHE = "tusin-v2";
const SHELL = [
  "/",
  "/static/app.js",
  "/static/style.css",
  "/static/offline_bank.json",
  "/static/icon.svg",
  "/static/vendor/tailwind.js",
  "/static/vendor/chart.umd.min.js",
  "/static/vendor/alpine.min.js",
  "/manifest.webmanifest",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/")) return;
  // Network-first so updates arrive when online; cache fallback when offline.
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("/")))
  );
});
