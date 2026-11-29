/* OrçaPix — service worker: funciona sem internet (orçamento offline) e mostra avisos de resposta do cliente.
 * Ao publicar mudança, aumente VERSION para os aparelhos pegarem os arquivos novos. */
var VERSION = 'orcapix-v1.0.8-2';
var SHELL = ['./', 'index.html', 'app.css', 'app.js', 'i18n.js', 'i18n-ajuda.js', 'pix.js', 'calc.js', 'inputs.js', 'doc-i18n.js', 'contract.js', 'kit/duriup-kit.js', 'db.js', 'api.js', 'pdfdoc.js',
  'vendor/qrcode.js', 'vendor/jspdf.umd.min.js', 'data/catalog.json', 'data/cidades.json', 'manifest.json', 'icons/icon-192.png', 'icons/favicon-48.png'];
importScripts('db.js', 'api.js');

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.indexOf('/o/') === 0) return; // API, fontes e página do cliente: rede
  // rede primeiro (pega versão nova), cache se estiver sem internet
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var cp = r.clone(); caches.open(VERSION).then(function (c) { c.put(e.request, cp); }); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (m) { return m || caches.match('index.html'); }); }));
});

// aviso sem conteúdo → busca novidades e mostra "João P.: Achei caro"
var R = { aceito: 'Aceito', caro: 'Achei caro', negociar: 'Quero negociar', mudar: 'Quero mudar algo', pensando: 'Ainda pensando', comparando: 'Estou comparando' };
function text(e) {
  var d = e.data || {};
  if (e.type === 'view') return 'abriu o orçamento';
  if (e.type === 'reply') return R[d.type] || 'respondeu';
  if (e.type === 'sched_ans') return d.ok ? 'confirmou a data' : 'pediu outra data';
  if (e.type === 'sign') return 'assinou o contrato — falta a sua assinatura';
  return 'novidade no orçamento';
}
self.addEventListener('push', function (ev) {
  ev.waitUntil(DB.all('docs').then(function (docs) {
    var mine = docs.filter(function (d) { return d.server; });
    return Api.sync(mine.map(function (d) { return { t: d.server.t, k: d.server.k, since: d.lastEventAt || 0 }; })).then(function (r) {
      var best = null;
      r.docs.forEach(function (x) {
        var d = mine.find(function (y) { return y.server.t === x.t; });
        (x.events || []).forEach(function (e) {
          if (['view', 'reply', 'sched_ans', 'sign'].indexOf(e.type) < 0 || (e.type === 'sign' && e.data && e.data.role === 'owner')) return;
          if (!best || e.at > best.e.at) best = { d: d, e: e };
        });
      });
      return self.clients.matchAll({ type: 'window' }).then(function (cs) {
        cs.forEach(function (c) { c.postMessage('sync'); });
        var title = best ? best.d.client.nick + ': ' + text(best.e) : 'OrçaPix';
        return self.registration.showNotification(title, { body: best ? 'Orçamento nº ' + best.d.num : 'Novidade nos seus orçamentos', icon: 'icons/icon-192.png', badge: 'icons/favicon-48.png', tag: best ? best.d.id : 'orcapix', data: { url: best ? './#/r/' + best.d.id : './' } });
      });
    });
  }).catch(function () { return self.registration.showNotification('OrçaPix', { body: 'Novidade nos seus orçamentos', icon: 'icons/icon-192.png', data: { url: './' } }); }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) if ('focus' in cs[i]) { cs[i].navigate(url); return cs[i].focus(); }
    return self.clients.openWindow(url);
  }));
});
