/* Laufzettel – Offline-Speicher. Bei jedem Update VERSION erhöhen. */
const VERSION = 'laufzettel-4';
/* Texterkennung für Screenshots: einmal laden, dann bleibt sie auch bei App-Updates liegen */
const TEXT = 'texterkennung-7';
const CDN = 'https://cdn.jsdelivr.net/npm/';
const DATEIEN = ['./', 'index.html', 'katalog.js?v=4', 'lernen.js?v=4', 'sprache.js?v=4', 'bild.js?v=4', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== TEXT).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Erst Netz (frisch), bei Funkloch im Laden aus dem Speicher. Nur fehlerfreie Antworten speichern. */
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET' && e.request.url.startsWith(CDN)) {
    e.respondWith(caches.open(TEXT).then(c => c.match(e.request.url).then(m => m || fetch(e.request.url, {mode: 'cors', credentials: 'omit'}).then(r => {
      if (r.ok) c.put(e.request.url, r.clone());
      return r;
    }))));
    return;
  }
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const k = r.clone(); caches.open(VERSION).then(c => c.put(e.request, k)); }
      return r.ok ? r : caches.match(e.request).then(m => m || r);
    }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(m => m || caches.match('index.html')))
  );
});
