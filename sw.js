// Naikkan angka ini setiap kali berkas aplikasi berubah.
const V = 'dashboard-harian-v7';
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'fonts/figtree-latin-wght-normal.woff2', 'fonts/gabarito-latin-wght-normal.woff2'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('dashboard-harian-') && n !== V).map(n => caches.delete(n))))
    .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    // Halaman: ambil yang terbaru, paling lama 3 detik, lalu pakai salinan offline.
    e.respondWith((async () => {
      const c = await caches.open(V), old = await c.match('./');
      const net = fetch(r).then(async x => { if (x.ok) await c.put('./', x.clone()); return x; });
      if (!old) return net;
      net.catch(() => {});
      return Promise.race([net.then(x => x.ok ? x : old, () => old), new Promise(k => setTimeout(k, 3000, old))]);
    })());
  } else e.respondWith(caches.open(V).then(c => c.match(r)).then(x => x || fetch(r)));
});
