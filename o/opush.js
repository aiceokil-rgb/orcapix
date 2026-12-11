/* OrçaPix — [M2.16-4a] avisos no celular do CLIENTE (opcional, sem cadastro). Usado pela página (o.js) e pelo
 * service worker dela (o/sw.js). Guarda no aparelho só: token do link, nome do profissional, idioma e um "resumo" do estado
 * (para saber o que mudou quando chega um aviso — o aviso do servidor vem vazio). */
(function (root) {
  'use strict';
  var DBN = 'orcapix-cliente', ST = 'links';
  function open() {
    return new Promise(function (res, rej) {
      var r = indexedDB.open(DBN, 1);
      r.onupgradeneeded = function () { if (!r.result.objectStoreNames.contains(ST)) r.result.createObjectStore(ST, { keyPath: 't' }); };
      r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); };
    });
  }
  function tx(mode, fn) { return open().then(function (db) { return new Promise(function (res, rej) { var x = db.transaction(ST, mode), s = x.objectStore(ST), out = fn(s); x.oncomplete = function () { res(out && out.result !== undefined ? out.result : out); }; x.onerror = function () { rej(x.error); }; }); }); }
  /** o que importa para o cliente na resposta do servidor (para comparar depois) */
  function sig(j) {
    var s = j.schedule || {}, g = j.signs || {};
    return { k: (j.doc && j.doc.kind) || '', v: j.v, sat: s.at || 0, cv: s.cv || 1, own: g.owner ? 1 : 0, done: j.contractDone ? 1 : 0, nc: j.noContract ? 1 : 0, paid: JSON.stringify(j.paid || null), cancel: j.canceled ? 1 : 0, ra: (j.restAsk && j.restAsk.at) || 0 }; // [M2.27] ra = 잔금 요청
  }
  /** [1211] 새 판 글: Pix 청구(cob)면 '새 Pix 청구서', 아니면 옛 '새 견적' */
  function verKey(b) { return b.k === 'cob' ? 'cnVerCob' : 'cnVer'; }
  /** o que mudou de a para b → chave do texto (DOC_T[L].page.cn*) */
  function what(a, b) {
    if (!a) return 'cnAny';
    if (b.cancel && !a.cancel) return 'cnCancel';
    if (b.v !== a.v) return verKey(b);
    if (b.cv > a.cv) return 'cnCt';
    if (b.own && !a.own) return 'cnSign';
    if (b.nc && !a.nc) return 'cnNoCt';
    if ((b.ra || 0) > (a.ra || 0) && b.paid.indexOf('"all"') < 0) return 'cnRest'; // 잔금 요청이 입금 확인(선금)보다 나중 일
    if (b.paid !== a.paid) return 'cnPaid';
    if (b.sat !== a.sat) return 'cnDate';
    return null;
  }
  var api = {
    put: function (rec) { return tx('readwrite', function (s) { s.put(rec); }); },
    get: function (t) { return tx('readonly', function (s) { return s.get(t); }); },
    all: function () { return tx('readonly', function (s) { return s.getAll(); }); },
    del: function (t) { return tx('readwrite', function (s) { s.delete(t); }); },
    sig: sig, what: what, verKey: verKey
  };
  root.OPush = api;
})(typeof self !== 'undefined' ? self : this);
