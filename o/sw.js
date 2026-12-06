/* OrçaPix — service worker só da página do cliente (/o/). [M2.16-4a]
 * Só existe para os avisos no celular do cliente: o servidor manda um aviso vazio quando o profissional faz algo
 * (versão nova, data, assinatura, sinal…); aqui buscamos o estado de cada link inscrito e dizemos o que mudou. */
importScripts('../doc-i18n.js', 'opush.js');
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (ev) {
  ev.waitUntil(OPush.all().then(function (list) {
    return Promise.all((list || []).map(function (r) {
      return fetch(r.base + '/v1/docs/' + r.t + '?view=0', { cache: 'no-store' }).then(function (x) { return x.ok ? x.json() : null; }).then(function (j) {
        if (!j) return null;
        var s2 = OPush.sig(j), k = OPush.what(r.sig, s2);
        r.sig = s2; var bz = (j.doc && j.doc.biz) || {}; r.b = (bz.call && bz.call !== bz.name ? bz.call + ' (' + bz.name + ')' : bz.name) || r.b; // [M2.25-3] 부르는 이름 먼저
        return OPush.put(r).then(function () {
          if (!k) return null;
          var T = (self.DOC_T && (DOC_T[r.L] || DOC_T.pt)) || null, txt = T && T.page && T.page[k] ? T.page[k].split('{v}').join(j.v) : k;
          return self.registration.showNotification(r.b || 'OrçaPix', { body: txt, tag: 'orca-' + r.t, renotify: true, icon: '../icons/icon-192.png', badge: '../icons/badge-96.png', actions: [{ action: 'open', title: (T && T.page && T.page.cnSee) || 'Ver' }], data: { url: './?t=' + r.t } }).then(function () { return true; });
        });
      }).catch(function () { return null; });
    })).then(function (shown) {
      if (!shown.some(Boolean)) return self.registration.showNotification('OrçaPix', { body: ((self.DOC_T && DOC_T.pt.page.cnAny) || ''), tag: 'orca-any', icon: '../icons/icon-192.png', badge: '../icons/badge-96.png' }); // o navegador exige mostrar algo
    });
  }));
});
self.addEventListener('notificationclick', function (ev) {
  ev.notification.close();
  var url = new URL((ev.notification.data && ev.notification.data.url) || './', self.registration.scope).href;
  ev.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (ws) {
    for (var i = 0; i < ws.length; i++) if (ws[i].url === url && 'focus' in ws[i]) return ws[i].focus();
    return self.clients.openWindow(url);
  }));
});
