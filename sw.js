// Service worker : l'application s'ouvre même avec une mauvaise connexion.
// Réseau d'abord (tu vois toujours la dernière version), cache en secours.
const CACHE = "sixaar-v17b";
const CACHE_PDF = "sixaar-pdf"; // khassidas déjà ouverts, lisibles hors ligne
const CACHE_CORAN = "sixaar-coran"; // sourates déjà ouvertes, lisibles hors ligne
const BASE = ["./", "index.html", "style.css", "script.js", "pratique.js", "pratique-plus.js", "data.js", "manifest.json", "img/logo.png", "img/motif.svg", "img/motif-clair.svg", "liseuse.js"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== CACHE_CORAN && k !== CACHE_PDF).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Coran et hadiths : cache d'abord, pour relire hors ligne ce qui a déjà été ouvert
  if (url.hostname === "api.alquran.cloud" || (url.hostname === "cdn.jsdelivr.net" && url.pathname.includes("/hadith-api"))) {
    e.respondWith(caches.open(CACHE_CORAN).then((c) => c.match(req).then((m) => m || fetch(req).then((res) => {
      if (res.ok) c.put(req, res.clone());
      return res;
    }))));
    return;
  }
  if (url.origin !== location.origin) return;
  // Khassidas (PDF) et lecteur PDF : cache d'abord, pour relire hors ligne
  if (/\/pdf\/[^/]+\.pdf$/i.test(url.pathname) || url.pathname.includes("/lib/pdfjs/")) {
    e.respondWith(caches.open(CACHE_PDF).then((c) => c.match(req).then((m) => m || fetch(req).then((res) => {
      if (res.ok && res.status === 200) c.put(req, res.clone());
      return res;
    }))));
    return;
  }
  e.respondWith(
    fetch(req).then((res) => {
      const copie = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copie));
      return res;
    }).catch(() => caches.match(req))
  );
});
