// Service worker do Painel cria. — recebe aviso de pedido novo / pagamento confirmado
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: 'Painel cria.', body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Painel cria.', {
    body: d.body || '', icon: 'assets/painel/icon-192.png', badge: 'assets/painel/badge.png',
    tag: d.tag || 'cria-pedido', renotify: true, data: { url: d.url || './admin.html#pedidos' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './admin.html#pedidos', self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    for (const w of ws) if (w.url.includes('admin.html')) { w.focus(); w.postMessage({ abrir: url }); return; }
    return clients.openWindow(url);
  }));
});
