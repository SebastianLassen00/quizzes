// The service worker, registered by shared/lang.js on every page. Network first: each file is
// asked for fresh (a cheap "has it changed?" request), so a deploy reaches everyone at once and
// pages never mix new and cached old files. Each answer is kept, so pages you've opened before
// still work offline. Browsers without service workers fall back to their normal cache (up to
// 10 minutes on GitHub Pages), which is why the daily page still versions its files with ?v=N.
// To get rid of it, replace this file's body with: self.registration.unregister();
const CACHE = "quizzes-1";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const key of await caches.keys()) if (key !== CACHE) await caches.delete(key);
  await self.clients.claim();
})()));

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req, { cache: "no-cache" });
      if (res.ok) cache.put(req, res.clone()).catch(() => {});
      return res;
    } catch (err) {
      // Offline: the kept copy (any ?query: the daily page reads its own from the address).
      return (await cache.match(req, { ignoreSearch: true })) || Response.error();
    }
  })());
});
