/* OrçaPix — service worker: funciona sem internet (orçamento offline) e mostra avisos de resposta do cliente. */
// 고칠 때마다 판을 올린다: 아래 VERSION 과 dkSW 의 v, app.js 의 VERSION, novidades.json 맨 앞 판을 함께. 같은 판으로 다시 올리면 누르기 전에 화면이 섞임.
// VERSION 글자(orcapix-vX.Y.Z-n)는 손님 화면(o/o.js)의 새 버전 띠가 읽으므로 지우지 않는다.
// 업체 앱 화면 파일은 kit 공용 워커(dk-sw)가 "꽂힌 판"에서 꺼낸다 — 새 판은 [업데이트]를 누를 때 들어간다 [KIL 1227]
var VERSION = 'orcapix-v1.3.27-1';
var GUEST = /^\/(o|p|buscar)\//, guest = {};
// 손님·업체 찾기 화면은 지금처럼 늘 인터넷에서: 그 화면이 부르는 공용 파일(app.css·api.js 등)도 앱의 꽂힌 옛 판을 주지 않게 여기서 멈춤(dkSW 보다 먼저 등록)
self.addEventListener('fetch', function (e) {
  if (e.request.mode === 'navigate') { if (GUEST.test(new URL(e.request.url).pathname) && e.resultingClientId) guest[e.resultingClientId] = 1; return; }
  var from = ''; try { from = new URL(e.request.referrer).pathname; } catch (x) { /* sem referrer */ }
  if (guest[e.clientId] || GUEST.test(from)) e.stopImmediatePropagation();
});
importScripts('/kit/dk-sw.js?v=1508', '/db.js', '/api.js', '/ev.js');
dkSW({
  app: 'orcapix', v: '1.3.27',
  // 페이지가 실제로 부르는 주소 그대로(?v 포함). js·css 는 빠짐없이
  shell: ['/', '/index.html', '/app.css', '/typo.js', '/vendor/qrcode.js', '/vendor/jspdf.umd.min.js', '/pix.js', '/deal.js', '/calc.js', '/steps.js', '/inputs.js', '/doc-i18n.js', '/ev.js', '/contract.js',
    '/i18n.js', '/i18n-ajuda.js', '/lembra.js', '/db.js', '/api.js', '/pdfdoc.js', '/kit/dk-antes.js?v=1800', '/kit/dk-copia.js?v=101', '/kit/duriup-kit.js?v=1800', '/app.js', '/inapp.js', '/wa.js',
    '/data/catalog.json', '/data/cidades.json', '/manifest.json', '/icons/icon-192.png', '/icons/favicon-48.png', '/icons/badge-96.png'],
  old: function (k) { return /^orcapix-v/.test(k); },   // 옛 셸 캐시
  live: function (u) { return GUEST.test(u.pathname); }  // 손님 화면·업체 찾기·업체 페이지는 늘 인터넷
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
