/* OrçaPix — contrato de prestação de serviço (rascunho; revisar com profissional antes do lançamento).
 * Texto em doc-i18n.js (DOC_T[lang].contract) — o português é o que vale; os outros idiomas são tradução de cortesia.
 * Fonte do texto pt: docs/legal/contrato-pt.md. Usado pelo app (PDF do contrato) e pela página do cliente.
 * [M2.13-B] Forma: cabeça fixa (quem são · o que será feito · resumo de valor, sinal e datas) + cláusulas que o profissional
 * liga/desliga, reordena, reescreve ou cria (ct.mode 'model') — ou o contrato dele inteiro (ct.mode 'own': texto ou PDF) —
 * + fim fixo (assinatura na tela, "não é nota fiscal", "modelo de referência"). Assim o contrato sempre bate com o orçamento. */
(function (root) {
  'use strict';
  function T(lang, prof) { if (root.DocT) return root.DocT(lang, prof); var D = root.DOC_T || {}; return D[lang] || D.pt; }
  function fill(s, v) { s = String(s || ''); Object.keys(v || {}).forEach(function (k) { s = s.split('{' + k + '}').join(v[k] == null ? '' : v[k]); }); return s; }
  var PAY = { pix: 'Pix', dinheiro: 'dinheiro', cartao: 'cartão', transferencia: 'transferência bancária' };
  /** cláusulas do modelo OrçaPix, na ordem. As "importantes" avisam quando desligadas (não bloqueiam) */
  var KEYS = { svc: ['pay', 'dates', 'changes', 'cancel', 'warranty'], publi: ['dates', 'use', 'ad', 'pay', 'cancel'] };
  var IMPORTANT = { pay: 1, ad: 1 };
  function tpl(prof) { return prof === 'criador' ? 'publi' : 'svc'; }

  /** 'YYYY-MM-DDTHH:MM' → data e hora no formato do idioma */
  function fmtDate(s, lang) {
    if (!s) return '___/___/____';
    var t = T(lang || 'pt'), p = s.split('T'), d = new Date(p[0] + 'T12:00');
    var day = isNaN(d) ? p[0] : d.toLocaleDateString(t.loc || 'pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
    return day + (p[1] && p[1].slice(0, 5) !== '23:59' /* [1228] 23:59 = 날짜만(판매·주문 제작 기한) */ ? ' ' + (t.date ? t.date.at : 'às') + ' ' + p[1].slice(0, 5) : '');
  }
  function noNum(h) { return String(h || '').replace(/^\s*\d+\.\s*/, ''); }
  function paras(s) { return String(s || '').split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean); }
  /** contrato que vale para este documento: o da versão do contrato (schedule.ct) senão o do orçamento (doc.ct) */
  function ctOf(o) { return o.ct !== undefined ? o.ct : (o.schedule && o.schedule.ct) || (o.doc && o.doc.ct) || null; }

  /** [1228] 판매·주문 제작이면 'sale'|'make', 아니면 ''. 날짜를 정하기 전(미리 보기)에는 견적의 mode */
  function goodsMode(o) { var d = o.doc || {}, m = o.schedule ? o.schedule.mode : d.mode; return d.profId !== 'criador' && (m === 'make' || m === 'sale') ? m : ''; }
  /** pedaços do contrato: {head, clauses (todas, com on), tail, own} — o editor do app usa isto; build() junta */
  function parts(o) {
    var doc = o.doc, prof = doc && doc.profId, lang = o.lang || (doc && doc.lang) || 'pt', t = T(lang, prof), c = t.contract;
    var gm = goodsMode(o), G = gm && root.DocGoods ? root.DocGoods(lang).c : null; if (G) c = Object.assign({}, c, G, { title: gm === 'sale' ? G.titleSale : G.titleMake, cancel1: gm === 'sale' ? G.cancelSale : G.cancelMake });
    var pre = G && ((o.schedule || {}).pw ? o.schedule.pw === 'pre' : gm === 'sale');
    var tt = o.totals, s = o.schedule || {}, brl = o.brl, publi = tpl(prof) === 'publi', pb = s.publi || {};
    var biz = doc.biz || {}, cli = o.clientName || '________________________';
    var nameOf = root.PdfDoc ? function (l) { return PdfDoc.lineName(l, lang); } : function (l) { return l.name; };
    var lines = doc.lines || [];
    var items = lines.map(function (l) { return '• ' + nameOf(l) + ' — ' + String(l.qty).replace('.', ',') + ' × ' + brl(l.price) + (!publi && l.material ? ' (' + t.material + ')' : ''); });
    var wa = biz.wa && root.Inp ? root.Inp.phoneText(biz.wa) : biz.wa;
    var days = s.days || 1, n = function (x) { return String(x).replace('.', ','); };
    var rev = pb.rev != null ? pb.rev : 1, appr = pb.appr || 3, when = pb.when || 'entrega';
    var qtyOf = function (id) { return lines.filter(function (l) { return l.id === id; }).reduce(function (a, l) { return a + (+l.qty || 0); }, 0); };
    var head = [
      // [M2.9-3] logo no topo, em palavras simples: "Cliente: … / Profissional: …"
      { k: 'title', h: c.title, p: (c.who ? fill(c.who, { c: cli, p: biz.name || '' }).split('\n') : []).concat([fill(c.ref, { num: doc.num || '—', v: o.version || 1 }) + (s.cv > 1 ? ' · ' + fill(c.cv || '(contrato v{n})', { n: s.cv }) : '')]).concat(c.legalNote ? [c.legalNote] : []) },
      { k: 'who', h: c.h1, p: [
        fill(c.contractor, { biz: biz.name || '', doc: biz.docid ? fill(c.docid, { x: biz.docid }) : '', city: biz.city ? ', ' + biz.city : '', wa: wa ? fill(c.wa, { x: wa }) : '' }),
        fill(c.client, { n: cli, cpf: (o.clientCpf ? fill(String(o.clientCpf).replace(/[^0-9*]/g, '').length === 14 ? (c.cnpj || c.cpf) : c.cpf, { x: o.clientCpf }) : '') + (o.clientAddr ? fill(c.addr || ', {x}', { x: o.clientAddr }) : '') })
      ] },
      { k: 'what', h: c.h2, p: [c.service].concat(items) },
      // [M2.13-B] resumo fixo: valor, sinal, resto e data — mesmo se o profissional trocar todas as cláusulas
      { k: 'sum', h: c.sumH || 'Resumo', p: [
        fill(c.total, { t: brl(tt.total), d: (tt.discount || tt.coupon) ? fill(c.withDiscount, { x: brl((tt.discount || 0) + (tt.coupon || 0)) }) : '' }),
        tt.deposit > 0 ? fill(c.deposit, { v: brl(tt.deposit), m: publi ? '' : tt.materials ? fill(c.depMat, { x: brl(Math.min(tt.materials, tt.deposit)) }) : G ? '' : c.depLab }) : pre ? c.noDepositPre : c.noDeposit,
        fill(pre ? c.restPre : c.rest, { v: brl(tt.balance), p: (c.pay && c.pay[s.pay]) || s.pay || 'Pix', w: when === 'entrega' ? c.whenEntrega : fill(c.whenD, { n: when }) }),
        publi ? fill(c.pubDate, { d: fmtDate(s.start, lang) }) : G ? fill(c.due, { d: fmtDate(s.start, lang), w: c['w_' + (s.dlv || 'ship')] }) : fill(c.start, { d: fmtDate(s.start, lang), n: days + ' ' + (days === 1 ? t.date.day : t.date.days) })
      ].concat(doc.notes ? [fill(c.conditions, { x: doc.notes })] : []).concat(s.terms ? [fill(c.terms || '{x}', { x: s.terms })] : []) }
    ];
    var base = publi ? {
      dates: { h: c.h3, p: [fill(c.approve, { n: appr }), rev > 0 ? fill(c.revs, { n: rev }) : c.rev0].concat(s.note ? [fill(c.note, { x: s.note })] : []) },
      use: { h: c.h4, p: [(qtyOf('cri_uso90') ? fill(c.use, { n: 90 }) : qtyOf('cri_uso30') ? fill(c.use, { n: 30 }) : c.useNone)].concat(qtyOf('cri_ads') ? [fill(c.ads, { n: n(qtyOf('cri_ads')) })] : []).concat([qtyOf('cri_exclusiva') ? fill(c.excl, { n: n(qtyOf('cri_exclusiva')) }) : c.noExcl]) },
      ad: { h: c.h5, p: [c.ad1, c.ad2, c.ad3] },
      pay: { h: c.h6, p: [c.direct] },
      cancel: { h: c.h7, p: [c.cancel1, c.cancel2] }
    } : {
      pay: { h: c.h3, p: [c.direct] },
      dates: { h: c.h4, p: [c.delays].concat(s.note ? [fill(c.note, { x: s.note })] : []) },
      changes: { h: c.h5, p: [c.changes] },
      cancel: { h: c.h6, p: [c.cancel1, c.cancel2] },
      warranty: { h: c.h7, p: [c.warranty] }
    };
    var keys = KEYS[tpl(prof)], ct = ctOf(o), clauses, own = null;
    var orig = function (l) { var D = root.DOC_T || {}; return fill(c.origNote || '({l})', { l: (D[l] || {}).name || l }); };
    /** texto escrito pelo profissional: no idioma do documento se traduzido; senão o original + "Texto original em …" */
    var mine = function (it) {
      var tr = it.tr && it.tr[lang], same = !it.lang || it.lang === lang;
      var h = same || !tr ? it.h : tr.h, p = same || !tr ? it.p : tr.p;
      return { h: h, p: p, note: !same && !tr ? orig(it.lang) : '' };
    };
    if (ct && ct.mode === 'own' && ct.own) {
      var ow = ct.own;
      own = ow.pdf ? { k: 'own', h: c.ownH, p: [fill(c.ownPdf, { f: ow.pdf.name || 'PDF' })], pdf: ow.pdf }
        : { k: 'own', h: c.ownH, p: paras(ow.text).concat(ow.lang && ow.lang !== lang ? [orig(ow.lang) + ' ' + (c.ownNoTr || '')] : []) };
      clauses = [];
    } else {
      var list = ct && ct.mode === 'model' && ct.items && ct.items.length ? ct.items.slice() : [];
      keys.forEach(function (k) { if (!list.some(function (it) { return it.k === k; })) list.push({ k: k, on: true }); }); // cláusula nova do modelo OrçaPix entra ligada
      clauses = list.filter(function (it) { return base[it.k] || /^x_/.test(it.k); }).map(function (it) {
        var b = base[it.k], custom = it.h != null || it.p != null, m = custom ? mine(it) : null;
        var h = m && m.h != null && m.h !== '' ? m.h : b ? noNum(b.h) : '';
        var p = m && m.p != null ? paras(m.p) : b ? b.p.filter(Boolean) : [];
        if (m && m.note) p = p.concat([m.note]);
        return { k: it.k, on: it.on !== false, h: h, p: p, base: !!b, edited: !!(b && custom), important: !!IMPORTANT[it.k] && (publi || it.k !== 'ad') };
      });
    }
    var tail = { k: 'sign', h: c.h8, p: [c.esign].concat(own ? [c.ownAgree || ''] : []).concat([t.notNF, c.refNote || '']).filter(Boolean) };
    return { head: head, clauses: clauses, own: own, tail: tail, lang: lang };
  }

  /** devolve [{h: título, p: [parágrafos], k, pdf?}] — o mesmo texto vira PDF e tela. Numeração refeita (o profissional reordena). */
  function build(o) {
    var x = parts(o), out = [x.head[0]], i = 0;
    var num = function (s) { i++; return { k: s.k, h: i + '. ' + noNum(s.h), p: s.p, pdf: s.pdf }; };
    x.head.slice(1).forEach(function (s) { out.push(num(s)); });
    if (x.own) out.push(num(x.own));
    x.clauses.forEach(function (s) { if (s.on && (s.h || s.p.length)) out.push(num(s)); });
    out.push(num(x.tail));
    return out;
  }
  /** modelo OrçaPix (sem mudanças) para a profissão — o editor começa daqui */
  function defaultCt(prof) { return { mode: 'model', items: KEYS[tpl(prof)].map(function (k) { return { k: k, on: true }; }) }; }
  var api = { build: build, parts: parts, fmtDate: fmtDate, PAY: PAY, KEYS: KEYS, IMPORTANT: IMPORTANT, defaultCt: defaultCt, tpl: tpl, ctOf: ctOf, goodsMode: goodsMode };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Contract = api;
})(this);
