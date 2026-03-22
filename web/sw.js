/* ═══════════════════════════════════════════════════════
   CYANSHOP — Service Worker v2.0
   Estratégias: Network-First (API), Cache-First (assets)
   Stale-While-Revalidate (páginas)
   ═══════════════════════════════════════════════════════ */

const CACHE_NAME   = 'cyanshop-v2';
const ASSETS_CACHE = 'cyanshop-assets-v2';
const API_CACHE    = 'cyanshop-api-v2';

const STATIC_ASSETS = [
  '/', '/index.html', '/products.html', '/checkout.html',
  '/login.html', '/style.css', '/app.js', '/data.js',
  '/manifest.json',
  'https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,600&display=swap',
];

/* ── INSTALL ── */
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

/* ── ACTIVATE ── */
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys
        .filter(k => k !== CACHE_NAME && k !== ASSETS_CACHE && k !== API_CACHE)
        .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

/* ── FETCH ── */
self.addEventListener('fetch', (e) => {
  const { url, method } = e.request;
  if (method !== 'GET') return;

  // API → Network First
  if (url.includes('/api/') || url.includes('viacep.com.br')) {
    e.respondWith(networkFirst(e.request, API_CACHE, 60));
    return;
  }

  // Imagens → Cache First
  if (/\.(png|jpg|jpeg|gif|webp|svg|ico)$/.test(url)) {
    e.respondWith(cacheFirst(e.request, ASSETS_CACHE));
    return;
  }

  // Fonts/CDN → Cache First
  if (url.includes('fonts.googleapis') || url.includes('fonts.gstatic') || url.includes('cdnjs')) {
    e.respondWith(cacheFirst(e.request, ASSETS_CACHE));
    return;
  }

  // Páginas e scripts → Stale While Revalidate
  e.respondWith(staleWhileRevalidate(e.request, CACHE_NAME));
});

async function networkFirst(request, cacheName, maxAge) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(cacheName);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await caches.match(request);
    return cached || new Response('{}', { headers: { 'Content-Type': 'application/json' } });
  }
}

async function cacheFirst(request, cacheName) {
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    const cache = await caches.open(cacheName);
    cache.put(request, response.clone());
    return response;
  } catch {
    return new Response('', { status: 404 });
  }
}

async function staleWhileRevalidate(request, cacheName) {
  const cache  = await caches.open(cacheName);
  const cached = await cache.match(request);
  const fetchPromise = fetch(request).then(response => {
    if (response.ok) cache.put(request, response.clone());
    return response;
  }).catch(() => {});
  return cached || fetchPromise;
}

/* ── PUSH NOTIFICATIONS ── */
self.addEventListener('push', (e) => {
  const data = e.data ? e.data.json() : {};
  e.waitUntil(
    self.registration.showNotification(data.title || 'CyanShop', {
      body:  data.body  || 'Você tem uma nova notificação',
      icon:  '/assets/icons/icon-192.png',
      badge: '/assets/icons/badge-72.png',
      data:  { url: data.url || '/' },
      actions: [
        { action: 'open',    title: 'Ver agora' },
        { action: 'dismiss', title: 'Dispensar' },
      ],
    })
  );
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  if (e.action === 'open' || !e.action) {
    e.waitUntil(clients.openWindow(e.notification.data?.url || '/'));
  }
});

/* ── BACKGROUND SYNC ── */
self.addEventListener('sync', (e) => {
  if (e.tag === 'sync-cart') {
    e.waitUntil(syncCart());
  }
  if (e.tag === 'sync-order') {
    e.waitUntil(syncPendingOrders());
  }
});

async function syncCart() {
  // Envia carrinho local para o servidor quando online
  console.log('[SW] Sincronizando carrinho...');
}

async function syncPendingOrders() {
  // Envia pedidos pendentes para o servidor quando online
  console.log('[SW] Sincronizando pedidos pendentes...');
}
