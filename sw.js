// Garde l'application sur l'appareil. La liste et l'empreinte sont écrites par scripts/construire.mjs.
const FICHIERS = ["./","app-SMSTQNHZ.css","app-ZSTZ2YAP.js","icones/apple-180.png","icones/icone-192.png","icones/icone-512.png","icones/icone-masque-512.png","icones/icone.svg","manifest.webmanifest","polices/lecture-OJ4U2DJK.woff2","polices/panneau-SOSBRNL4.woff2","polices/panneau-italique-TLGIKAH2.woff2"];
const PREFIXE = 'veille-expert-', CACHE = PREFIXE + 'e088800be9fb';

self.addEventListener('install', (ev) => {
  ev.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', (ev) => {
  // D'autres applications partagent cette adresse : on ne touche qu'à nos propres caches.
  ev.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith(PREFIXE) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (ev) => { if (ev.data === 'installer') self.skipWaiting(); });
self.addEventListener('fetch', (ev) => {
  const { request } = ev, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  ev.respondWith(caches.open(CACHE).then(async (c) => {
    const trouve = await c.match(request.mode === 'navigate' ? './' : request, { ignoreSearch: true });
    return trouve ?? fetch(request);
  }));
});
