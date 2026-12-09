/* Offline cache — o‘yin internetsiz ham ishlaydi */
const CACHE = 'm3kvest-v17';
const FILES = ["./", "index.html", "css/style.css", "vendor/three.min.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "js/core.js", "js/i18n.js", "js/art.js", "js/icons.js", "js/visuals.js", "js/gen.js", "js/aids.js", "js/widgets.js", "js/content1.js", "js/content2.js", "js/content3.js", "js/music.js", "js/voice.js", "js/world3d.js", "js/stage2d.js", "js/anim.js", "js/avatars.js", "js/app.js", "js/arcade.js", "fonts/nunito-cyrillic-600-normal.woff2", "fonts/nunito-cyrillic-700-normal.woff2", "fonts/nunito-cyrillic-800-normal.woff2", "fonts/nunito-cyrillic-900-normal.woff2", "fonts/nunito-latin-600-normal.woff2", "fonts/nunito-latin-700-normal.woff2", "fonts/nunito-latin-800-normal.woff2", "fonts/nunito-latin-900-normal.woff2", "fonts/rubik-cyrillic-500-normal.woff2", "fonts/rubik-cyrillic-700-normal.woff2", "fonts/rubik-cyrillic-800-normal.woff2", "fonts/rubik-cyrillic-900-normal.woff2", "fonts/rubik-latin-500-normal.woff2", "fonts/rubik-latin-700-normal.woff2", "fonts/rubik-latin-800-normal.woff2", "fonts/rubik-latin-900-normal.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
const AUDIO = 'm3kvest-audio-1';
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== AUDIO).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin === location.origin && /\/audio\/(uz|ru)\/[^/]+\.mp3$/.test(u.pathname)) {
    /* klip: avval keshdan; yo‘q bo‘lsa to‘liq (Range’siz) yuklab, keshga qo‘yamiz */
    e.respondWith(caches.open(AUDIO).then(c => c.match(u.pathname).then(hit => hit || fetch(u.pathname).then(r => { if (r.ok && r.status === 200) c.put(u.pathname, r.clone()); return r; }))));
    return;
  }
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); if (r.ok && r.status === 200 && u.origin === location.origin) caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
