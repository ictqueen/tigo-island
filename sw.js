const CACHE = "tigo-island-kg2-v21";
const ASSETS = ["./", "index.html", "styles.css?v=21", "app.js?v=21", "manifest.webmanifest", "assets/tigo-hero.jpg", "assets/island-english.jpg", "assets/island-bangla.jpg", "assets/island-math.jpg", "assets/island-map.jpg", "assets/icon-192.png", "assets/icon-512.png", "assets/favicon.png", "assets/audio/bn-voice-v20.mp3", "assets/audio/en-voice-v21.mp3", "assets/word-sheet-1.jpg", "assets/word-sheet-2.jpg", "assets/word-sheet-3.jpg", "assets/word-sheet-4.jpg", "assets/tigo-poses.jpg"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  const isCode = e.request.mode === "navigate" || /\.(html|js|css|webmanifest|mp3)$/.test(url.pathname);
  if (isCode) {
    /* Network-first for code so fixes reach users immediately; cache is offline fallback. */
    e.respondWith(fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request, {ignoreSearch:true})));
  } else {
    e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
  }
});
