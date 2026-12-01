/* OrçaPix — contrato de prestação de serviço (rascunho; revisar com profissional antes do lançamento).
 * Texto em doc-i18n.js (DOC_T[lang].contract) — o português é o que vale; os outros idiomas são tradução de cortesia.
 * Fonte do texto pt: docs/legal/contrato-pt.md. Usado pelo app (PDF do contrato) e pela página do cliente. */
(function (root) {
  'use strict';
  function T(lang, prof) { if (root.DocT) return root.DocT(lang, prof); var D = root.DOC_T || {}; return D[lang] || D.pt; }
  function fill(s, v) { s = String(s || ''); Object.keys(v || {}).forEach(function (k) { s = s.split('{' + k + '}').join(v[k] == null ? '' : v[k]); }); return s; }
  var PAY = { pix: 'Pix', dinheiro: 'dinheiro', cartao: 'cartão', transferencia: 'transferência bancária' };

  /** 'YYYY-MM-DDTHH:MM' → data e hora no formato do idioma */
  function fmtDate(s, lang) {
    if (!s) return '___/___/____';
    var t = T(lang || 'pt'), p = s.split('T'), d = new Date(p[0] + 'T12:00');
    var day = isNaN(d) ? p[0] : d.toLocaleDateString(t.loc || 'pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
    return day + (p[1] ? ' ' + (t.date ? t.date.at : 'às') + ' ' + p[1].slice(0, 5) : '');
  }

  /** devolve [{h: título, p: [parágrafos]}] — o mesmo texto vira PDF e tela */
  function build(o) {
    var lang = o.lang || (o.doc && o.doc.lang) || 'pt', t = T(lang, o.doc && o.doc.profId), c = t.contract;
    if (o.doc && o.doc.profId === 'criador') return buildPubli(o, lang, t, c);
    var doc = o.doc, tt = o.totals, s = o.schedule || {}, brl = o.brl;
    var biz = doc.biz || {}, cli = o.clientName || '________________________';
    var nameOf = root.PdfDoc ? function (l) { return PdfDoc.lineName(l, lang); } : function (l) { return l.name; };
    var items = (doc.lines || []).map(function (l) {
      return '• ' + nameOf(l) + ' — ' + String(l.qty).replace('.', ',') + ' × ' + brl(l.price) + (l.material ? ' (' + t.material + ')' : '');
    });
    var wa = biz.wa && root.Inp ? root.Inp.phoneText(biz.wa) : biz.wa;
    var days = s.days || 1;
    var out = [
      // [M2.9-3] logo no topo, em palavras simples: "Cliente: … / Profissional: …"
      { h: c.title, p: (c.who ? fill(c.who, { c: cli, p: biz.name || '' }).split('\n') : []).concat([fill(c.ref, { num: doc.num || '—', v: o.version || 1 }) + (s.cv > 1 ? ' · ' + fill(c.cv || '(contrato v{n})', { n: s.cv }) : '')]).concat(c.legalNote ? [c.legalNote] : []) },
      { h: c.h1, p: [
        fill(c.contractor, { biz: biz.name || '', doc: biz.docid ? fill(c.docid, { x: biz.docid }) : '', city: biz.city ? ', ' + biz.city : '', wa: wa ? fill(c.wa, { x: wa }) : '' }),
        fill(c.client, { n: cli, cpf: (o.clientCpf ? fill(String(o.clientCpf).replace(/[^0-9*]/g, '').length === 14 ? (c.cnpj || c.cpf) : c.cpf, { x: o.clientCpf }) : '') + (o.clientAddr ? fill(c.addr || ', {x}', { x: o.clientAddr }) : '') })
      ] },
      { h: c.h2, p: [c.service].concat(items) },
      { h: c.h3, p: [
        fill(c.total, { t: brl(tt.total), d: (tt.discount || tt.coupon) ? fill(c.withDiscount, { x: brl((tt.discount || 0) + (tt.coupon || 0)) }) : '' }),
        tt.deposit > 0 ? fill(c.deposit, { v: brl(tt.deposit), m: tt.materials ? fill(c.depMat, { x: brl(Math.min(tt.materials, tt.deposit)) }) : c.depLab }) : c.noDeposit,
        fill(c.rest, { v: brl(tt.balance), p: (c.pay && c.pay[s.pay]) || s.pay || 'Pix' }),
        c.direct
      ] },
      { h: c.h4, p: [fill(c.start, { d: fmtDate(s.start, lang), n: days + ' ' + (days === 1 ? t.date.day : t.date.days) }), c.delays].concat(s.note ? [fill(c.note, { x: s.note })] : []) },
      { h: c.h5, p: [c.changes].concat(doc.notes ? [fill(c.conditions, { x: doc.notes })] : []).concat(s.terms ? [fill(c.terms || '{x}', { x: s.terms })] : []) },
      { h: c.h6, p: [c.cancel1, c.cancel2] },
      { h: c.h7, p: [c.warranty] },
      { h: c.h8, p: [c.esign, t.notNF] }
    ];
    return out;
  }
  /** [M2.12-5] contrato de publicidade (criador ↔ marca). Datas/aprovação/alterações vêm de schedule.publi; uso e exclusividade, dos itens. */
  function buildPubli(o, lang, t, c) {
    var doc = o.doc, tt = o.totals, s = o.schedule || {}, brl = o.brl, pb = s.publi || {};
    var biz = doc.biz || {}, cli = o.clientName || '________________________';
    var nameOf = root.PdfDoc ? function (l) { return PdfDoc.lineName(l, lang); } : function (l) { return l.name; };
    var lines = doc.lines || [];
    var items = lines.map(function (l) { return '• ' + nameOf(l) + ' — ' + String(l.qty).replace('.', ',') + ' × ' + brl(l.price); });
    var qtyOf = function (id) { return lines.filter(function (l) { return l.id === id; }).reduce(function (a, l) { return a + (+l.qty || 0); }, 0); };
    var useDays = qtyOf('cri_uso90') ? 90 : qtyOf('cri_uso30') ? 30 : 0, ads = qtyOf('cri_ads'), excl = qtyOf('cri_exclusiva');
    var rev = pb.rev != null ? pb.rev : 1, appr = pb.appr || 3, when = pb.when || 'entrega';
    var wa = biz.wa && root.Inp ? root.Inp.phoneText(biz.wa) : biz.wa;
    var n = function (x) { return String(x).replace('.', ','); };
    return [
      { h: c.title, p: fill(c.who, { c: cli, p: biz.name || '' }).split('\n').concat([fill(c.ref, { num: doc.num || '—', v: o.version || 1 }) + (s.cv > 1 ? ' · ' + fill(c.cv || '(contrato v{n})', { n: s.cv }) : '')]).concat(c.legalNote ? [c.legalNote] : []) },
      { h: c.h1, p: [
        fill(c.contractor, { biz: biz.name || '', doc: biz.docid ? fill(c.docid, { x: biz.docid }) : '', city: biz.city ? ', ' + biz.city : '', wa: wa ? fill(c.wa, { x: wa }) : '' }),
        fill(c.client, { n: cli, cpf: (o.clientCpf ? fill(String(o.clientCpf).replace(/[^0-9*]/g, '').length === 14 ? (c.cnpj || c.cpf) : c.cpf, { x: o.clientCpf }) : '') + (o.clientAddr ? fill(c.addr || ', {x}', { x: o.clientAddr }) : '') })
      ] },
      { h: c.h2, p: [c.service].concat(items) },
      { h: c.h3, p: [fill(c.pubDate, { d: fmtDate(s.start, lang) }), fill(c.approve, { n: appr }), rev > 0 ? fill(c.revs, { n: rev }) : c.rev0].concat(s.note ? [fill(c.note, { x: s.note })] : []) },
      { h: c.h4, p: [useDays ? fill(c.use, { n: useDays }) : c.useNone].concat(ads ? [fill(c.ads, { n: n(ads) })] : []).concat([excl ? fill(c.excl, { n: n(excl) }) : c.noExcl]) },
      { h: c.h5, p: [c.ad1, c.ad2, c.ad3] },
      { h: c.h6, p: [
        fill(c.total, { t: brl(tt.total), d: (tt.discount || tt.coupon) ? fill(c.withDiscount, { x: brl((tt.discount || 0) + (tt.coupon || 0)) }) : '' }),
        tt.deposit > 0 ? fill(c.deposit, { v: brl(tt.deposit), m: '' }) : c.noDeposit,
        fill(c.rest, { v: brl(tt.balance), p: (c.pay && c.pay[s.pay]) || s.pay || 'Pix', w: when === 'entrega' ? c.whenEntrega : fill(c.whenD, { n: when }) }),
        c.direct
      ].concat(doc.notes ? [fill(c.conditions, { x: doc.notes })] : []).concat(s.terms ? [fill(c.terms || '{x}', { x: s.terms })] : []) },
      { h: c.h7, p: [c.cancel1, c.cancel2] },
      { h: c.h8, p: [c.esign, t.notNF] }
    ];
  }
  var api = { build: build, fmtDate: fmtDate, PAY: PAY };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Contract = api;
})(this);
