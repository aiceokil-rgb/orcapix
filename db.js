/* OrçaPix — armazenamento no navegador (IndexedDB). Sem conta: tudo fica neste aparelho.
 * Lojas: docs (documentos), clients (clientes), kv (configurações). Usado pelo app e pelo service worker. */
(function (root) {
  'use strict';
  var NAME = 'orcapix', VER = 1, dbp = null;
  function open() {
    if (dbp) return dbp;
    dbp = new Promise(function (res, rej) {
      var r = indexedDB.open(NAME, VER);
      r.onupgradeneeded = function () {
        var d = r.result;
        if (!d.objectStoreNames.contains('docs')) d.createObjectStore('docs', { keyPath: 'id' });
        if (!d.objectStoreNames.contains('clients')) d.createObjectStore('clients', { keyPath: 'id' });
        if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv');
      };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
    return dbp;
  }
  function tx(store, mode, fn) {
    return open().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction(store, mode), s = t.objectStore(store), out;
        var q = fn(s);
        if (q) q.onsuccess = function () { out = q.result; };
        t.oncomplete = function () { res(out); };
        t.onerror = t.onabort = function () { rej(t.error); };
      });
    });
  }
  var DB = {
    all: function (store) { return tx(store, 'readonly', function (s) { return s.getAll(); }).then(function (x) { return x || []; }); },
    get: function (store, key) { return tx(store, 'readonly', function (s) { return s.get(key); }); },
    put: function (store, val, key) { return tx(store, 'readwrite', function (s) { return key === undefined ? s.put(val) : s.put(val, key); }); },
    del: function (store, key) { return tx(store, 'readwrite', function (s) { return s.delete(key); }); },
    clear: function (store) { return tx(store, 'readwrite', function (s) { return s.clear(); }); },
    kvAll: function () {
      return open().then(function (d) {
        return new Promise(function (res, rej) {
          var out = {}, t = d.transaction('kv', 'readonly'), c = t.objectStore('kv').openCursor();
          c.onsuccess = function () { var cur = c.result; if (cur) { out[cur.key] = cur.value; cur.continue(); } };
          t.oncomplete = function () { res(out); };
          t.onerror = function () { rej(t.error); };
        });
      });
    }
  };
  root.DB = DB;
})(typeof self !== 'undefined' ? self : this);
