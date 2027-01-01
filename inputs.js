/* OrçaPix — campos sem digitar à toa (M2.1, KIL 1128): máscaras de dinheiro/telefone/CPF/CNPJ, e-mail com domínio pronto,
 * DDD → UF, lista de cidades IBGE (data/cidades.json, sem API externa). Usado pelo app e pela página do cliente. */
(function (root) {
  'use strict';
  var DDD_UF = {
    11: 'SP', 12: 'SP', 13: 'SP', 14: 'SP', 15: 'SP', 16: 'SP', 17: 'SP', 18: 'SP', 19: 'SP', 21: 'RJ', 22: 'RJ', 24: 'RJ', 27: 'ES', 28: 'ES',
    31: 'MG', 32: 'MG', 33: 'MG', 34: 'MG', 35: 'MG', 37: 'MG', 38: 'MG', 41: 'PR', 42: 'PR', 43: 'PR', 44: 'PR', 45: 'PR', 46: 'PR',
    47: 'SC', 48: 'SC', 49: 'SC', 51: 'RS', 53: 'RS', 54: 'RS', 55: 'RS', 61: 'DF', 62: 'GO', 64: 'GO', 63: 'TO', 65: 'MT', 66: 'MT', 67: 'MS',
    68: 'AC', 69: 'RO', 71: 'BA', 73: 'BA', 74: 'BA', 75: 'BA', 77: 'BA', 79: 'SE', 81: 'PE', 87: 'PE', 82: 'AL', 83: 'PB', 84: 'RN',
    85: 'CE', 88: 'CE', 86: 'PI', 89: 'PI', 91: 'PA', 93: 'PA', 94: 'PA', 92: 'AM', 97: 'AM', 95: 'RR', 96: 'AP', 98: 'MA', 99: 'MA'
  };
  var UFS = ['AC', 'AL', 'AM', 'AP', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MG', 'MS', 'MT', 'PA', 'PB', 'PE', 'PI', 'PR', 'RJ', 'RN', 'RO', 'RR', 'RS', 'SC', 'SE', 'SP', 'TO'];
  var DOMAINS = ['gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com.br', 'icloud.com', 'live.com', 'bol.com.br', 'uol.com.br'];

  function digits(s) { return String(s || '').replace(/\D/g, ''); }
  function fold(s) { return String(s || '').normalize('NFD').replace(/\p{M}+/gu, '').toLowerCase(); }

  /** centavos → "1.234,56" (sem R$) */
  function moneyText(c) { return Pix.brl(c || 0).replace('R$ ', ''); }
  /** o que está no campo ("80", "80,5", "1.200,00") → centavos */
  function moneyCents(v) {
    var p = String(v || '').replace(/[^\d,]/g, '').split(','), i = p[0].slice(0, 9), f = ((p[1] || '') + '00').slice(0, 2);
    return (parseInt(i, 10) || 0) * 100 + (parseInt(f, 10) || 0);
  }
  /** texto enquanto digita: 80 → "80" · 1200 → "1.200" · 80,5 → "80,5" (reais primeiro, vírgula para os centavos) */
  function moneyTyping(v) {
    v = String(v || '').replace(/[^\d,]/g, ''); if (!v) return '';
    var k = v.indexOf(','), i = (k < 0 ? v : v.slice(0, k)).replace(/^0+(?=\d)/, '').slice(0, 9) || '0';
    return i.replace(/\B(?=(\d{3})+$)/g, '.') + (k < 0 ? '' : ',' + v.slice(k + 1).replace(/,/g, '').slice(0, 2));
  }
  /** campo de dinheiro [KIL 1226]: 80 = 80,00 (전에는 센트부터라 80 이 0,80 이 됐음). 쉼표나 점을 치면 센트, 칸을 떠나면 80,00 으로 보임 */
  function moneyMask(el, onChange) {
    if (el.setAttribute) el.setAttribute('data-selall', '1'); // [아이폰 1222]
    el.setAttribute('inputmode', 'decimal'); el.setAttribute('autocomplete', 'off');
    var prev = '';
    function put(v) { el.value = prev = v; el.dataset.cents = moneyCents(v); }
    function fix() {
      var v = el.value, c = el.selectionStart == null ? v.length : el.selectionStart, k;
      if (v.length > prev.length) {
        if (v.charAt(c - 1) === '.') v = v.indexOf(',') >= 0 && v.length === prev.length + 1 ? v.slice(0, c - 1) + v.slice(c) : v.slice(0, c - 1).replace(/[.,]/g, '') + ',' + v.slice(c); // 점만 있는 자판
        else if (v.length > prev.length + 1) { k = v.match(/[.,](\d{1,2})\D*$/); if (k) v = v.slice(0, k.index).replace(/[.,]/g, '') + ',' + k[1]; else v = v.replace(/[.,](?=\d{3})/g, ''); } // 붙여 넣기 "R$ 1,234.56"
      } else if (v.length === prev.length - 1 && prev.charAt(c) === ',' && prev.slice(0, c) + prev.slice(c + 1) === v) v = prev; // 가운데 쉼표만 지우면 80,50 이 8.050 이 되므로 그대로 두고 커서만 옮김
      var left = v.slice(0, c).replace(/[^\d,]/g, '').length, all = v.replace(/[^\d,]/g, '').length, end = left >= all;
      put(moneyTyping(v));
      var x = el.value.length; if (!end) for (x = 0; x < el.value.length && left > 0; x++) if (el.value.charAt(x) !== '.') left--;
      try { el.setSelectionRange(x, x); } catch (e) { /* nada */ }
      if (onChange) onChange(+el.dataset.cents);
    }
    el.addEventListener('input', fix);
    el.addEventListener('focus', function () { prev = el.value; });
    el.addEventListener('blur', function () { if (el.value) put(moneyCents(el.value) ? moneyText(moneyCents(el.value)) : ''); });
    if (el.value) put(moneyText(moneyCents(el.value)));
    return function () { return +el.dataset.cents || 0; };
  }

  /** [M2.3-6] número de contato → só DDD + número. Contatos guardam prefixos: 0 (interurbano), 0 + operadora (0 21 11…),
   *  00 55 / +55 (internacional). Antes esses prefixos eram cortados no lugar errado e virava outro número. Estrangeiro (+1…) → null. */
  function brDigits(s) {
    var raw = String(s || '').trim(), d = digits(raw);
    if (raw.charAt(0) === '+' && d.indexOf('55') !== 0) return null;
    if (d.indexOf('00') === 0) { d = d.slice(2); if (d.indexOf('55') !== 0) return null; }
    if (d.length >= 12 && d.indexOf('55') === 0) d = d.slice(2);
    else if (d.charAt(0) === '0') { d = d.slice(1); if (d.length >= 12) d = d.slice(2); }
    return d;
  }
  /** telefone BR: "(11) 91234-5678" — 10 ou 11 dígitos */
  function phoneText(s) {
    var d = brDigits(s);
    if (d == null) return String(s || '');
    d = d.slice(0, 11);
    if (!d) return '';
    if (d.length <= 2) return '(' + d;
    var a = '(' + d.slice(0, 2) + ') ', r = d.slice(2);
    if (d.length <= 6) return a + r;
    if (d.length <= 10) return a + r.slice(0, 4) + '-' + r.slice(4);
    return a + r.slice(0, 5) + '-' + r.slice(5);
  }
  /** "+5511912345678" (para wa.me) ou '' */
  function phoneE164(s) { var d = brDigits(s); if (!d || (d.length !== 10 && d.length !== 11)) return ''; var k = Pix.phone(d); return k ? k.value : ''; }
  /** vários números de um contato → só os brasileiros válidos, celular primeiro, sem repetir */
  function contactPhones(tels) {
    var seen = {}, out = [];
    (tels || []).forEach(function (t) { var e = phoneE164(t); if (e && !seen[e]) { seen[e] = 1; out.push(e); } });
    return out.sort(function (a, b) { return (b.length === 14) - (a.length === 14); }); // +55 DD 9xxxx-xxxx (celular) antes do fixo
  }
  /** aviso de DDD inexistente / número incompleto ('' = ok ou vazio) */
  function phoneProblem(s) {
    var d = brDigits(s); if (d == null) return 'bad';
    if (!d) return '';
    if (d.length >= 2 && !DDD_UF[+d.slice(0, 2)]) return 'ddd';
    if (d.length < 10) return 'short';
    if (!Pix.phone(d)) return 'bad';
    return '';
  }
  function phoneMask(el, onChange) {
    el.setAttribute('inputmode', 'tel'); el.setAttribute('autocomplete', 'tel'); el.setAttribute('maxlength', '16');
    function fix() { el.value = phoneText(el.value); try { el.setSelectionRange(el.value.length, el.value.length); } catch (e) {} if (onChange) onChange(el.value); }
    el.addEventListener('input', fix); if (el.value) el.value = phoneText(el.value);
  }
  function ufOfPhone(s) { var d = brDigits(s) || ''; return DDD_UF[+d.slice(0, 2)] || ''; }

  function cpfText(s) { var d = digits(s).slice(0, 11); return d.replace(/^(\d{3})(\d)/, '$1.$2').replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d{1,2})$/, '.$1-$2'); }
  function cnpjText(s) {
    var d = String(s || '').toUpperCase().replace(/[^0-9A-Z]/g, '').slice(0, 14);
    return d.replace(/^(\w{2})(\w)/, '$1.$2').replace(/^(\w{2})\.(\w{3})(\w)/, '$1.$2.$3').replace(/^(\w{2})\.(\w{3})\.(\w{3})(\w)/, '$1.$2.$3/$4').replace(/\/(\w{4})(\d{1,2})$/, '/$1-$2');
  }
  /** CPF ou CNPJ conforme a quantidade de dígitos */
  function docText(s) { var d = String(s || '').replace(/[^0-9A-Za-z]/g, ''); return d.length <= 11 && /^\d*$/.test(d) ? cpfText(d) : cnpjText(d); }
  function maskWith(el, fn, mode) {
    el.setAttribute('inputmode', mode || 'numeric'); el.setAttribute('autocomplete', 'off');
    el.addEventListener('input', function () { el.value = fn(el.value); });
    if (el.value) el.value = fn(el.value);
  }

  /** sugestões de domínio enquanto digita o e-mail (como o SorteMax) */
  function emailSuggest(v) {
    v = String(v || '').trim().toLowerCase();
    if (!v || v.indexOf(' ') >= 0) return [];
    var at = v.indexOf('@'), user = at < 0 ? v : v.slice(0, at), dom = at < 0 ? '' : v.slice(at + 1);
    if (!user) return [];
    return DOMAINS.filter(function (d) { return d.indexOf(dom) === 0 && d !== dom; }).slice(0, 4).map(function (d) { return user + '@' + d; });
  }

  function tfetch(u, o, ms) { var c = typeof AbortController !== 'undefined' ? new AbortController() : null, h = c && setTimeout(function () { c.abort(); }, ms); o = o || {}; if (c) o.signal = c.signal; return fetch(u, o).then(function (r) { clearTimeout(h); return r; }, function (e) { clearTimeout(h); throw e; }); } // [M2.10-4] rede do celular: não fica esperando para sempre
  // cidades IBGE (carrega uma vez)
  var cities = null;
  function loadCities(base) {
    if (cities) return Promise.resolve(cities);
    return tfetch((base || '') + 'data/cidades.json', null, 15000).then(function (r) { return r.json(); }).then(function (j) {
      cities = {}; Object.keys(j.uf).forEach(function (uf) { cities[uf] = j.uf[uf].split('|'); });
      return cities;
    });
  }
  /** busca sem acento; começo de palavra primeiro */
  function searchCities(uf, q, max) {
    var list = (cities && cities[uf]) || [], f = fold(q).trim();
    if (!f) return list.slice(0, max || 12);
    var a = [], b = [];
    list.forEach(function (c) { var x = fold(c); if (x.indexOf(f) === 0) a.push(c); else if (x.indexOf(' ' + f) >= 0 || x.indexOf(f) > 0) b.push(c); });
    return a.concat(b).slice(0, max || 30);
  }

  var api = { DDD_UF: DDD_UF, UFS: UFS, digits: digits, fold: fold, moneyText: moneyText, moneyMask: moneyMask, moneyCents: moneyCents, moneyTyping: moneyTyping, phoneText: phoneText, phoneE164: phoneE164, phoneProblem: phoneProblem,
    phoneMask: phoneMask, ufOfPhone: ufOfPhone, brDigits: brDigits, contactPhones: contactPhones, cpfText: cpfText, cnpjText: cnpjText, docText: docText, maskWith: maskWith, emailSuggest: emailSuggest,
    loadCities: loadCities, searchCities: searchCities };
  /* [아이폰 1222] 금액·수량 칸을 처음 누르면 값 전체가 골라짐(40 을 치면 140 이 아니라 40). 두 번째 누름부터는 커서만(가운데 고치기).
   * 창이 열리며 칸이 먼저 잡혀 있던 때도 첫 누름이면 고름(selNew). 아이폰은 손가락을 뗀 뒤 커서를 다시 놓으므로 잠깐 뒤 한 번 더. */
  if (typeof document !== 'undefined') {
    var selNew = null;
    var isSel = function (el) { return !!el && el.tagName === 'INPUT' && (el.hasAttribute('data-selall') || el.getAttribute('inputmode') === 'decimal'); };
    var selAll = function (el) {
      var v0 = el.value, go = function () { if (document.activeElement !== el || el.value !== v0 || !v0) return; try { el.setSelectionRange(0, v0.length); } catch (x) { /* nada */ } };
      go(); setTimeout(go, 60); setTimeout(go, 260);
    };
    document.addEventListener('focusin', function (e) { selNew = isSel(e.target) ? e.target : null; if (selNew) selAll(selNew); });
    document.addEventListener('click', function (e) {
      if (selNew && e.target === selNew) { selNew = null; selAll(e.target); return; }
      // [0101] 금액 칸을 다시 누르면 커서는 늘 끝(가운데에 끼워 넣어 금액이 틀어지던 것)
      var el = e.target;
      if (el.tagName === 'INPUT' && el.hasAttribute('data-selall') && document.activeElement === el) { var end = function () { try { el.setSelectionRange(el.value.length, el.value.length); } catch (x) { /* nada */ } }; end(); setTimeout(end, 60); }
    });
    document.addEventListener('input', function (e) { if (e.target === selNew) selNew = null; });
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Inp = api;
})(this);
