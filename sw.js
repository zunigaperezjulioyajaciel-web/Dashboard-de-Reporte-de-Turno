// Service worker: guarda la aplicación completa (incluidas las librerías) en el equipo para abrirla sin internet.
// Los reportes ya viven en el equipo; se envían a la nube cuando vuelve la conexión.
// Sube el número de versión cada vez que cambies archivos de la aplicación.
const CACHE = 'reporte-turno-v4';
const SHELL = [
  './', './index.html', './manifest.webmanifest',
  './libs/chart.umd.js', './libs/jspdf.umd.min.js', './libs/xlsx.full.min.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-192.png', './icons/icon-maskable-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;       // Google Apps Script y demás: directo a la red

  e.respondWith(
    caches.open(CACHE).then(async cache => {
      const cached = await cache.match(req, { ignoreSearch: true });
      const network = fetch(req).then(res => {
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      }).catch(() => null);
      if (cached) { e.waitUntil(network); return cached; }   // con copia guardada: responde al instante y se actualiza en segundo plano
      const res = await network;
      if (res) return res;
      if (req.mode === 'navigate') return (await cache.match('./index.html')) || Response.error();
      return Response.error();
    })
  );
});
