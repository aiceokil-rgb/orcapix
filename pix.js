/*
 * OrçaPix — Pix BR Code estático + validação de chaves (porta web de :core pix/BrCode.kt e pix/PixKey.kt).
 * Tudo roda no navegador: nenhuma chave ou valor sai do aparelho.
 * Fonte: BCB "Manual de Padrões para Iniciação do Pix", Anexo I (QR estático).
 * Se mudar algo aqui, mude também no app (core) e rode webtest/pix.test.js.
 */
(function (root) {
  'use strict';
  var GUI = 'br.gov.bcb.pix';

  var DDD = [11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35, 37, 38,
    41, 42, 43, 44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 63, 64, 65, 66, 67, 68, 69,
    71, 73, 74, 75, 77, 79, 81, 82, 83, 84, 85, 86, 87, 88, 89, 91, 92, 93, 94, 95, 96, 97, 98, 99];

  var EMAIL = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;
  var EVP = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
  var CPF_FMT = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
  var CNPJ_ALNUM = /^[0-9A-Z]{12}\d{2}$/;

  function digits(s) { return String(s).replace(/\D/g, ''); }
  function key(type, value) { return { type: type, value: value }; }

  function cpf(raw) {
    var d = digits(raw);
    if (d.length !== 11 || /^(\d)\1+$/.test(d)) return null;
    var n = d.split('').map(Number);
    function dv(len) {
      var sum = 0;
      for (var i = 0; i < len; i++) sum += n[i] * (len + 1 - i);
      var r = sum % 11;
      return r < 2 ? 0 : 11 - r;
    }
    return dv(9) === n[9] && dv(10) === n[10] ? key('CPF', d) : null;
  }

  function cnpjCheckDigits(base12) {
    var v = base12.toUpperCase().split('').map(function (c) { return c.charCodeAt(0) - 48; });
    var W = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    function dv(values) {
      var w = W.slice(W.length - values.length), s = 0;
      for (var i = 0; i < values.length; i++) s += values[i] * w[i];
      var r = s % 11;
      return r < 2 ? 0 : 11 - r;
    }
    var d1 = dv(v); v.push(d1);
    var d2 = dv(v);
    return '' + d1 + d2;
  }

  function cnpj(raw) {
    var s = String(raw).toUpperCase().replace(/[^0-9A-Z]/g, '');
    if (!CNPJ_ALNUM.test(s) || /^(.)\1+$/.test(s)) return null;
    return cnpjCheckDigits(s.slice(0, 12)) === s.slice(12) ? key('CNPJ', s) : null;
  }

  function phone(raw) {
    var t = String(raw).trim(), d = digits(t);
    if (t.charAt(0) === '+') {
      if (d.indexOf('55') !== 0) return null;
      d = d.slice(2);
    } else if (d.length >= 12 && d.indexOf('55') === 0) {
      d = d.slice(2);
    }
    if (d.length !== 10 && d.length !== 11) return null;
    if (DDD.indexOf(parseInt(d.slice(0, 2), 10)) < 0) return null;
    var num = d.slice(2);
    var ok = num.length === 9 ? num.charAt(0) === '9' : (num.charAt(0) >= '2' && num.charAt(0) <= '5');
    return ok ? key('PHONE', '+55' + d) : null;
  }

  function email(raw) {
    var s = String(raw).trim().toLowerCase();
    return s.length <= 77 && EMAIL.test(s) ? key('EMAIL', s) : null;
  }

  function evp(raw) {
    var s = String(raw).trim().toLowerCase();
    return EVP.test(s) ? key('EVP', s) : null;
  }

  /** {key, alternatives} — alternatives: 11 dígitos que são CPF e celular ao mesmo tempo */
  function detect(raw) {
    var s = String(raw || '').trim();
    if (!s) return { key: null, alternatives: [] };
    var one = function (k) { return { key: k, alternatives: [] }; };
    if (s.indexOf('@') >= 0) return one(email(s));
    if (s.length === 36 && s.indexOf('-') >= 0) return one(evp(s));
    if (s.charAt(0) === '+' || s.indexOf('(') >= 0) return one(phone(s));
    if (CPF_FMT.test(s)) return one(cpf(s));
    var compact = s.replace(/[.\-/\s]/g, '').toUpperCase();
    if (s.indexOf('/') >= 0 || (CNPJ_ALNUM.test(compact) && /[A-Z]/.test(compact))) return one(cnpj(s));
    var d = digits(s);
    if (d.length !== s.replace(/[^0-9A-Za-z]/g, '').length) return one(null);
    switch (d.length) {
      case 14: return one(cnpj(d));
      case 11:
        var c = cpf(d), p = phone(d);
        if (c && p) return { key: c, alternatives: [p] };
        return one(c || p);
      case 10: case 12: case 13: return one(phone(d));
      default: return one(null);
    }
  }

  function display(k) {
    var v = k.value;
    switch (k.type) {
      case 'CPF': return v.slice(0, 3) + '.' + v.slice(3, 6) + '.' + v.slice(6, 9) + '-' + v.slice(9);
      case 'CNPJ': return v.slice(0, 2) + '.' + v.slice(2, 5) + '.' + v.slice(5, 8) + '/' + v.slice(8, 12) + '-' + v.slice(12);
      case 'PHONE':
        var n = v.slice(3), num = n.slice(2);
        return '+55 (' + n.slice(0, 2) + ') ' + num.slice(0, -4) + '-' + num.slice(-4);
      default: return v;
    }
  }

  /** "1.234,56" / "145" / "145.5" → centavos (inteiro) ou null. Arredonda meio para cima. */
  function parseMoney(raw) {
    var s = String(raw == null ? '' : raw).replace(/[R$\s]/g, '');
    if (!s) return null;
    if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^\d+\.\d{1,2}$/.test(s)) { /* ponto decimal */ }
    else s = s.replace(/\./g, '');
    if (!/^\d+(\.\d+)?$/.test(s)) return null;
    var parts = s.split('.'), ip = parts[0], fp = (parts[1] || '') + '000';
    var cents = parseInt(ip, 10) * 100 + parseInt(fp.slice(0, 2), 10);
    if (parseInt(fp.charAt(2), 10) >= 5) cents += 1;
    return cents;
  }

  /** centavos → "145.00" (campo 54). 0 ou vazio → null (o pagador digita no banco) */
  function amountText(cents) {
    if (cents == null || !(cents > 0)) return null;
    var c = Math.round(cents);
    return Math.floor(c / 100) + '.' + ('0' + (c % 100)).slice(-2);
  }

  /** centavos → "R$ 1.234,56" */
  function brl(cents) {
    var c = Math.round(cents || 0), neg = c < 0; c = Math.abs(c);
    var ip = String(Math.floor(c / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (neg ? '-' : '') + 'R$ ' + ip + ',' + ('0' + (c % 100)).slice(-2);
  }

  function cleanText(s, max) {
    var t = String(s || '').normalize('NFD').replace(/\p{M}+/gu, '');
    t = t.replace(/[^A-Za-z0-9 .,\-&/']/g, ' ').replace(/\s+/g, ' ').trim();
    return t.slice(0, max).trim();
  }

  function cleanTxid(s) {
    var t = String(s || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 25);
    return t || '***';
  }

  function tlv(id, value) {
    if (value.length < 1 || value.length > 99) throw new Error('BR Code campo ' + id + ' tamanho ' + value.length);
    return id + ('0' + value.length).slice(-2) + value;
  }

  function crc16(s) {
    var bytes = new TextEncoder().encode(s), crc = 0xFFFF;
    for (var i = 0; i < bytes.length; i++) {
      crc ^= bytes[i] << 8;
      for (var j = 0; j < 8; j++) {
        crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
        crc &= 0xFFFF;
      }
    }
    return ('000' + crc.toString(16).toUpperCase()).slice(-4);
  }

  /** input: {key:{type,value}, name, city, amountCents?, txid?} */
  function build(input) {
    var mai = tlv('00', GUI) + tlv('01', input.key.value);
    var s = tlv('00', '01') + tlv('26', mai) + tlv('52', '0000') + tlv('53', '986');
    var a = amountText(input.amountCents);
    if (a) s += tlv('54', a);
    s += tlv('58', 'BR') +
      tlv('59', cleanText(input.name, 25) || 'N') +
      tlv('60', cleanText(input.city, 15) || 'BRASIL') +
      tlv('62', tlv('05', cleanTxid(input.txid))) +
      '6304';
    return s + crc16(s);
  }

  function isValid(payload) {
    if (!payload || payload.length < 8 || payload.slice(-8, -4) !== '6304') return false;
    return crc16(payload.slice(0, -4)) === payload.slice(-4).toUpperCase();
  }

  var api = {
    GUI: GUI, cpf: cpf, cnpj: cnpj, cnpjCheckDigits: cnpjCheckDigits, phone: phone, email: email, evp: evp,
    detect: detect, display: display, parseMoney: parseMoney, amountText: amountText, brl: brl,
    cleanText: cleanText, cleanTxid: cleanTxid, tlv: tlv, crc16: crc16, build: build, isValid: isValid
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Pix = api;
})(this);
