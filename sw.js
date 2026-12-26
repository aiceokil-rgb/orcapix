/* OrçaPix — service worker: funciona sem internet (orçamento offline) e mostra avisos de resposta do cliente.
 * Ao publicar mudança, aumente VERSION para os aparelhos pegarem os arquivos novos. */
var VERSION = 'orcapix-v1.3.2-1';
var SHELL = ['./', 'index.html', 'app.css', 'app.js', 'i18n.js', 'i18n-ajuda.js', 'pix.js', 'calc.js', 'steps.js', 'lembra.js', 'inputs.js', 'doc-i18n.js', 'ev.js', 'contract.js', 'kit/duriup-kit.js', 'db.js', 'api.js', 'pdfdoc.js', 'typo.js', 'inapp.js',
  'vendor/qrcode.js', 'vendor/jspdf.umd.min.js', 'data/catalog.json', 'data/cidades.json', 'manifest.json', 'icons/icon-192.png', 'icons/favicon-48.png', 'icons/badge-96.png'];
importScripts('db.js', 'api.js', 'ev.js');

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || /^\/(o|p|buscar)\//.test(u.pathname)) return; // API, fontes, página do cliente e do profissional [M2.18]: rede
  // rede primeiro (pega versão nova), cache se estiver sem internet
  // [M2.23-2] 브라우저 HTTP 캐시(10분)에서 옛 app.js 를 받지 않게 늘 서버에 한 번 물어봄(no-cache = 바뀐 게 없으면 304, 가벼움)
  var rq = e.request; if (rq.mode !== 'navigate') { try { rq = new Request(e.request, { cache: 'no-cache' }); } catch (x) { rq = e.request; } }
  e.respondWith(fetch(rq).then(function (r) {
    if (r.ok) { var cp = r.clone(); caches.open(VERSION).then(function (c) { c.put(e.request, cp); }); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (m) { return m || caches.match('index.html'); }); }));
});

// [M2.8-5] aviso sem conteúdo → busca novidades, grava no sino (kv inbox), põe o número no ícone e mostra
// "João P. assinou o contrato" no idioma da tela (ev.js). Antes: textos só em português e nada no sino/ícone.
function kv(k) { return DB.get('kv', k).catch(function () { return null; }); }
self.addEventListener('push', function (ev) {
  ev.waitUntil(Promise.all([DB.all('docs'), kv('inbox'), kv('lang'), kv('ptestAt'), kv('apiBase'), kv('inboxGone'), kv('lemb'), kv('pushHide'), kv('remLog')]).then(function (x) {
    var docs = x[0], inbox = x[1] || [], L = x[2] || 'pt', ptest = x[3] || 0, gone = x[5] || [];
    if (x[4]) Api.setBase(x[4]); // (teste local)
    var mine = docs.filter(function (d) { return d.server; });
    return Api.sync(mine.map(function (d) { return { t: d.server.t, k: d.server.k, since: d.lastEventAt || 0 }; })).catch(function () { return { docs: [] }; }).then(function (r) { // 망이 끊겨도 예약 알림은 휴대폰 안 자료로 보임
      var best = null, now = Date.now(), hide = !!x[7], rlog = x[8] || [], seenNow = {}; // [1223] 때가 된 예약 알림
      r.docs.forEach(function (y) {
        var d = mine.find(function (z) { return z.server.t === y.t; }); if (!d) return;
        (y.events || []).forEach(function (e) {
          if (!OrcaEv.isNews(e)) return;
          var id = d.id + ':' + e.type + ':' + e.at;
          var isNew = gone.indexOf(id) < 0 && !inbox.some(function (i) { return i.id === id; }); if (e.type === 'view') seenNow[d.id] = 1;
          if (gone.indexOf(id) < 0 && !inbox.some(function (i) { return i.id === id; })) inbox.unshift({ id: id, did: d.id, type: e.type, data: e.data || null, at: e.at, read: false });
          var both = e.type === 'sign' && y.state && y.state.contractDone;
          if (!best || e.at > best.e.at) best = { d: d, e: e, both: both, isNew: isNew };
        });
      });
      inbox = inbox.slice(0, 100);
      // 예약한 때가 됐고(하루 안) 아직 안 보인 것. 방금 온 손님 소식이 있으면 그것이 먼저
      var due = (x[6] || []).filter(function (r) { return r.at <= now + 300000 && r.at > now - 86400000 && !rlog.some(function (l) { return l.id === r.did + r.k + r.at; }); });
      docs.forEach(function (d) { if (d.viewedV && d.server && d.viewedV === d.server.v) seenNow[d.id] = 1; });
      due = due.map(function (r) { return r.k === 'unseen' && seenNow[r.did] ? Object.assign({}, r, { k: 'seen', k0: 'unseen' }) : r; });
      if (due.length && !(best && best.isNew && now - best.e.at < 120000)) best = null; else due = [];
      if (due.length) rlog = rlog.concat(due.map(function (r) { return { id: r.did + (r.k0 || r.k) + r.at, k: r.k }; })).slice(-60);
      var n = inbox.filter(function (i) { return !i.read; }).length;
      return Promise.all([DB.put('kv', inbox, 'inbox'), due.length ? DB.put('kv', rlog, 'remLog') : 0]).then(function () {
        try { if (self.navigator.setAppBadge) self.navigator.setAppBadge(n).catch(function () {}); } catch (e) { /* sem número no ícone */ }
        return self.clients.matchAll({ type: 'window' });
      }).then(function (cs) {
        cs.forEach(function (c) { c.postMessage('sync'); });
        var title, body, url = './';
        if (due.length) { var rt = OrcaEv.remText(L, due, hide); title = rt.title; body = rt.body; url = due.length > 1 ? './#/' : './#/d/' + due[0].did; }
        else if (best) { title = OrcaEv.text(L, best.e, { nick: best.d.client.nick, num: best.d.num, kind: best.d.kind }, best.both, hide); body = OrcaEv.t(L, 'open'); url = './#/r/' + best.d.id; }
        else if (Date.now() - ptest < 120000) { title = OrcaEv.t(L, 'test'); body = OrcaEv.t(L, 'test_sub'); }
        else { title = 'OrçaPix'; body = OrcaEv.t(L, 'news'); }
        return self.registration.showNotification(title, { body: body, icon: 'icons/icon-192.png', badge: 'icons/badge-96.png', tag: best ? best.d.id : 'orcapix', renotify: true, actions: [{ action: 'open', title: OrcaEv.t(L, 'see') }], data: { url: url, rem: due.length ? due[0].k : '' } }); // [M2.25-6B] 흰 단색 배지 + 보기
      });
    });
  }).catch(function () { return self.registration.showNotification('OrçaPix', { body: OrcaEv.t('pt', 'news'), icon: 'icons/icon-192.png', badge: 'icons/badge-96.png', data: { url: './' } }); }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var rk = e.notification.data && e.notification.data.rem;
  var tap = rk ? kv('remLog').then(function (l) { return DB.put('kv', (l || []).concat([{ id: 'tap' + Date.now(), k: rk, tap: 1 }]).slice(-60), 'remLog'); }) : 0; // [1223] "받으면 누를까?" 세기(이름·금액 없음)
  var url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(Promise.all([tap, self.clients.matchAll({ type: 'window' }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) if ('focus' in cs[i]) { cs[i].navigate(url); return cs[i].focus(); }
    return self.clients.openWindow(url);
  })]));
});
