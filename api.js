/* OrçaPix — servidor do link do cliente (Cloudflare Workers + D1). Só API; páginas ficam no GitHub Pages.
 * No servidor vão: dados do negócio, itens, valores e o APELIDO do cliente. Telefone do cliente nunca é enviado. */
(function (root) {
  'use strict';
  var BASE = 'https://orcapix.duriup-cambio-server.workers.dev';
  try { var o = root.localStorage && root.localStorage.getItem('orcapix.api'); if (o) BASE = o; } catch (e) { /* sem localStorage (service worker) */ }
  var SITE = 'https://orcapix.duriup.com.br';

  function req(method, path, body, ownerKey) {
    var h = { 'Content-Type': 'application/json' };
    if (ownerKey) h['X-Owner-Key'] = ownerKey;
    // [M2.9-2] tempo-limite: na rede do celular uma busca podia ficar presa para sempre (e o botão "Atualizar" parava)
    var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null, tm = ctl ? setTimeout(function () { ctl.abort(); }, 15000) : 0;
    return fetch(BASE + path, { method: method, headers: h, body: body === undefined ? undefined : JSON.stringify(body), cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .finally(function () { clearTimeout(tm); })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok) { var e = new Error(j.error || ('http_' + r.status)); e.status = r.status; e.code = j.error; throw e; }
          return j;
        });
      });
  }
  root.Api = {
    BASE: BASE, SITE: SITE,
    setBase: function (u) { if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(u || '')) BASE = this.BASE = u; }, // só testes locais (service worker não lê localStorage)
    link: function (token) { return SITE + '/o/?t=' + token; },
    create: function (doc, device) { return req('POST', '/v1/docs', { doc: doc, device: device }); },
    update: function (t, k, doc) { return req('PUT', '/v1/docs/' + t, { doc: doc }, k); },
    get: function (t, k, noView) { return req('GET', '/v1/docs/' + t + (noView ? '?view=0' : ''), undefined, k); },
    updateBiz: function (t, k, biz) { return req('POST', '/v1/docs/' + t + '/biz', { biz: biz }, k); },
    cancel: function (t, k) { return req('POST', '/v1/docs/' + t + '/cancel', {}, k); },
    schedule: function (t, k, s) { return req('POST', '/v1/docs/' + t + '/schedule', s, k); },
    ownerSign: function (t, k, sig) { return req('POST', '/v1/docs/' + t + '/sign', { sig: sig }, k); },
    reply: function (t, r) { return req('POST', '/v1/docs/' + t + '/reply', r); },
    schedAnswer: function (t, a) { return req('POST', '/v1/docs/' + t + '/schedule-answer', a); },
    clientSign: function (t, s) { return req('POST', '/v1/docs/' + t + '/sign', s); },
    sync: function (items) { return req('POST', '/v1/sync', { items: items }); },
    notify: function (email, l) { return req('POST', '/v1/notify', { email: email, lang: l }); },
    pushKey: function () { return req('GET', '/v1/push/key'); },
    pushSub: function (device, sub) { return req('POST', '/v1/push', { device: device, sub: sub }); },
    plan: function (device, items) { return req('POST', '/v1/push/plan', { device: device, items: items }); }, // [1223] 알림 예약(링크 코드 + 시각만)
    pushTest: function (device) { return req('POST', '/v1/push/test', { device: device }); },
    paid: function (t, k, part) { return req('POST', '/v1/docs/' + t + '/paid', { part: part }, k); },
    contract: function (t, k, c) { return req('POST', '/v1/docs/' + t + '/contract', c, k); },
    askRest: function (t, k, amount) { return req('POST', '/v1/docs/' + t + '/ask-rest', { amount: amount }, k); }, // [M2.27-3]
    skipContract: function (t, k) { return req('POST', '/v1/docs/' + t + '/skip-contract', {}, k); },
    file: function (t, k, data, name) { return req('POST', '/v1/docs/' + t + '/file', { data: data, name: name }, k); }, // [M2.13-B3] PDF do contrato próprio (até 1 MB)
    fileUrl: function (t) { return BASE + '/v1/docs/' + t + '/file'; },
    // [M2.18] página pública do profissional · avaliação
    founder: function () { return req('GET', '/v1/founder'); },
    bizCreate: function (data, ref) { return req('POST', '/v1/biz', { data: data, ref: ref || undefined }); },
    bizGet: function (id, k) { return req('GET', '/v1/biz/' + id, undefined, k); },
    bizSave: function (id, k, body) { return req('POST', '/v1/biz/' + id, body, k); },
    pub: function (slug, src) { return req('GET', '/v1/pub/' + slug + (src ? '?src=' + encodeURIComponent(src) : '')); }, // [M2.25-5] 들어온 길 세기
    review: function (t, r) { return req('POST', '/v1/docs/' + t + '/review', r); },
    pubLink: function (slug) { return SITE + '/p/' + slug; },
    hoods: function (uf, city) { return req('GET', '/v1/hoods?uf=' + encodeURIComponent(uf) + '&city=' + encodeURIComponent(city)); }, // [M2.23-3c] 같은 도시 다른 업체가 넣은 동네(이름만)
    csub: function (t, sub, off) { return req('POST', '/v1/docs/' + t + '/csub', { sub: sub, off: off === true }); }, // [M2.16-4a] avisos do cliente
    hit: function () { /* [M2.10-3] saiu — visitas agora no GA do kit */ }
  };
})(typeof self !== 'undefined' ? self : this);
