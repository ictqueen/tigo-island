const CACHE = "tigo-island-kg2-v2";
const ASSETS = ["./", "index.html", "styles.css", "app.js", "manifest.webmanifest", "assets/tigo-hero.jpg", "assets/island-english.jpg", "assets/island-bangla.jpg", "assets/island-math.jpg"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
