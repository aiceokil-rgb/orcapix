/* OrçaPix — PDF no navegador (jsPDF, sem servidor). Modelo = docs/design/v1/PDF.dc.html (+ PDF-Promo).
 * M2.3: o PDF sai no IDIOMA DO DOCUMENTO (doc.lang: pt·en·es·ko·zh), textos em doc-i18n.js.
 * Latim: Helvetica (Latin-1). ko/zh: fonte Noto reduzida (fonts/*.ttf, baixada só quando precisa; o jsPDF embute só as letras usadas). */
(function (root) {
  'use strict';
  var TEAL = [15, 118, 110], INK = [11, 15, 13], MUTED = [91, 99, 94], LINE = [220, 224, 219];
  var KEEP = '–—‘’“”•…€×';
  var FONTS = { ko: { file: 'fonts/NotoSansKR-sub.ttf', name: 'NotoKR' }, zh: { file: 'fonts/NotoSansSC-sub.ttf', name: 'NotoSC' } };
  var fontB64 = {};
  var PROMO = true, PROMO_URL = 'https://orcapix.duriup.com.br/?src=pdf';

  var PROF = ''; // [M2.12] profissão do documento que está sendo desenhado (criador → Marca/Entrega)
  function T(lang) { if (root.DocT) return root.DocT(lang, PROF); var D = root.DOC_T || {}; return D[lang] || D.pt; }
  function fill(s, v) { s = String(s || ''); if (v) Object.keys(v).forEach(function (k) { s = s.split('{' + k + '}').join(v[k] == null ? '' : v[k]); }); return s; }
  function langOf(doc) { var l = doc && doc.lang; return root.DOC_T && root.DOC_T[l] ? l : 'pt'; }
  function tfetch(u, o, ms) { var c = typeof AbortController !== 'undefined' ? new AbortController() : null, h = c && setTimeout(function () { c.abort(); }, ms); o = o || {}; if (c) o.signal = c.signal; return fetch(u, o).then(function (r) { clearTimeout(h); return r; }, function (e) { clearTimeout(h); throw e; }); } // [M2.10-4] rede do celular: não fica esperando para sempre
  /** baixa a fonte do idioma (só ko/zh) antes de gerar o PDF */
  function ready(lang, base) {
    var f = FONTS[lang]; if (!f || fontB64[lang]) return Promise.resolve();
    return tfetch((base || '') + f.file, null, 30000).then(function (r) { if (!r.ok) throw new Error('font'); return r.arrayBuffer(); }).then(function (buf) {
      var b = new Uint8Array(buf), s = '', CH = 0x8000;
      for (var i = 0; i < b.length; i += CH) s += String.fromCharCode.apply(null, b.subarray(i, i + CH));
      fontB64[lang] = btoa(s);
    });
  }
  function clean(s) {
    s = String(s == null ? '' : s);
    var out = '';
    for (var i = 0; i < s.length; i++) { var c = s.charAt(i), n = s.charCodeAt(i); if ((n >= 32 && n <= 255) || KEEP.indexOf(c) >= 0 || c === '\n') out += c; }
    return out.replace(/ {2,}/g, ' ');
  }
  /** PDF + ferramentas do idioma */
  function mk(lang, title) {
    var pdf = new jspdf.jsPDF({ unit: 'mm', format: 'a4', compress: true }), f = FONTS[lang], cjk = !!(f && fontB64[lang]);
    if (cjk) { pdf.addFileToVFS(f.name + '.ttf', fontB64[lang]); pdf.addFont(f.name + '.ttf', f.name, 'normal'); }
    pdf.setProperties({ title: title, creator: 'OrçaPix' });
    return {
      pdf: pdf, L: lang, t: T(lang), W: 210, H: 297,
      cjk: !!cjk,
      font: function (bold) { if (cjk) pdf.setFont(f.name, 'normal'); else pdf.setFont('helvetica', bold ? 'bold' : 'normal'); },
      c: function (s) { return cjk ? String(s == null ? '' : s).replace(/[\u{1F000}-\u{1FFFF}☀-➿]/gu, '') : clean(s); },
      date: function (ms) { return new Date(ms).toLocaleDateString(T(lang).loc || 'pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }); }
    };
  }
  function qty(q) { return String(Math.round(q * 1000) / 1000).replace('.', ','); }
  function money(c) { return Pix.brl(c).replace('R$ ', ''); }
  function initials(name) { var w = String(name || '').trim().split(/\s+/); return ((w[0] || 'O').charAt(0) + (w[1] ? w[1].charAt(0) : '')).toUpperCase(); }
  /** nome do item no idioma do documento (padrão: nomes do catálogo/traduções → português → como foi escrito) */
  function lineName(l, lang) { var n = l.names || {}; return n[lang] || (lang === 'pt' ? l.name : n.pt) || l.name; }

  function qrPng(payload, px) {
    var q = qrcode(0, 'M'); q.addData(payload, 'Byte'); q.make();
    var n = q.getModuleCount(), m = 2, cell = Math.max(2, Math.floor(px / (n + m * 2))), size = cell * (n + m * 2);
    var c = document.createElement('canvas'); c.width = c.height = size;
    var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, size, size); g.fillStyle = '#000';
    for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (q.isDark(r, k)) g.fillRect((k + m) * cell, (r + m) * cell, cell, cell);
    return c.toDataURL('image/png');
  }

  /** valor e texto do quadro Pix conforme o tipo do documento */
  function pixPlan(doc, t) {
    var tt = T(langOf(doc));
    if (doc.kind === 'rec' || t.total <= 0) return null;
    if (doc.kind === 'cob') return { amount: t.total, label: tt.planCob || tt.planPay }; // [M2.9-7] cobrança: o total por Pix
    if (doc.kind === 'os') return { amount: t.balance > 0 ? t.balance : t.total, label: tt.planPay };
    if (t.deposit > 0) return { amount: t.deposit, label: fill(tt.planDeposit, { p: doc.depositPct ? doc.depositPct + '% ' : '' }) };
    return { amount: t.total, label: tt.planEnd };
  }
  function pixPayload(doc, amount) {
    var b = doc.biz || {};
    if (!b.pix || !b.pix.value) return null;
    try { return Pix.build({ key: b.pix, name: b.name, city: b.city, amountCents: amount, txid: (doc.kind === 'rec' ? 'REC' : doc.kind === 'os' ? 'OS' : doc.kind === 'cob' ? 'COB' : 'ORC') + String(doc.num || '').replace(/\D/g, '') }); }
    catch (e) { return null; }
  }

  function header(X, doc, y, title) {
    var pdf = X.pdf, W = X.W, b = doc.biz || {}, t = X.t;
    // [M2.29-4] 문서 이름은 맨 위 가운데 크게(굵게), 번호·날짜·유효기간은 그 아래 작은 글 — 전에는 오른쪽 위 작은 글
    pdf.setTextColor.apply(pdf, INK); X.font(true); pdf.setFontSize(21);
    if (X.cjk) { pdf.setDrawColor.apply(pdf, INK); pdf.setLineWidth(0.32); } // ko/zh 글꼴엔 굵은 판이 없어 테두리를 덧그려 굵게
    pdf.text(X.c(title || t.kind[doc.kind] || t.kind.orc), W / 2, y + 6, { align: 'center', renderingMode: X.cjk ? 'fillThenStroke' : 'fill' });
    X.font(false); pdf.setFontSize(9.5); pdf.setTextColor.apply(pdf, MUTED);
    pdf.text(X.c([t.no + ' ' + (doc.num || '—'), X.date(doc.createdAt || Date.now()), !title && doc.kind === 'orc' && doc.validDays ? fill(t.validUntil, { d: X.date((doc.createdAt || Date.now()) + doc.validDays * 86400000) }) : ''].filter(Boolean).join(' · ')), W / 2, y + 12, { align: 'center' });
    y += 18;
    if (b.logo) { try { pdf.addImage(b.logo, 'JPEG', 15, y, 16, 16); } catch (e) { b = Object.assign({}, b, { logo: null }); } }
    if (!b.logo) {
      pdf.setFillColor.apply(pdf, TEAL); pdf.roundedRect(15, y, 16, 16, 3, 3, 'F');
      pdf.setTextColor(255, 255, 255); X.font(true); pdf.setFontSize(12);
      pdf.text(X.c(initials(b.name)), 23, y + 10.3, { align: 'center' });
    }
    pdf.setTextColor.apply(pdf, INK); X.font(true); pdf.setFontSize(13);
    pdf.text(X.c(b.name), 35, y + 6);
    X.font(false); pdf.setFontSize(9); pdf.setTextColor.apply(pdf, MUTED);
    var wa = b.wa && root.Inp ? Inp.phoneText(b.wa) : b.wa;
    pdf.text(X.c([b.docid ? 'CPF/CNPJ ' + b.docid : '', wa || '', b.city || ''].filter(Boolean).join(' · ')), 35, y + 11);
    if (b.prof) pdf.text(X.c(b.prof), 35, y + 15.5);
    y += 20;
    pdf.setDrawColor.apply(pdf, TEAL); pdf.setLineWidth(0.6); pdf.line(15, y, W - 15, y);
    return y + 6;
  }

  /** orçamento / ordem de serviço / recibo → jsPDF (chame PdfDoc.ready(lang) antes, para ko/zh) */
  function quote(doc, opts) {
    PROF = doc.profId || '';
    opts = opts || {};
    var L = langOf(doc), X = mk(L, (T(L).kind[doc.kind] || '') + ' ' + (doc.num || '')), pdf = X.pdf, W = X.W, H = X.H, t = X.t, y = 15;
    var tt = Calc.docTotals(doc);
    y = header(X, doc, y);
    var nick = opts.clientName || (doc.client && doc.client.nick);
    if (nick) {
      pdf.setFontSize(9); pdf.setTextColor.apply(pdf, MUTED); X.font(false); pdf.text(X.c(t.client), 15, y);
      pdf.setFontSize(11); pdf.setTextColor.apply(pdf, INK); X.font(true); pdf.text(X.c(nick), 15, y + 5);
      X.font(false);
      if (opts.clientPhone) { pdf.setFontSize(9); pdf.setTextColor.apply(pdf, MUTED); pdf.text(X.c(root.Inp ? Inp.phoneText(opts.clientPhone) : opts.clientPhone), 15, y + 9.5); y += 4; }
      y += 11;
    }
    // ordem de serviço: data e endereço
    var os = doc.kind === 'os' ? (doc.os || {}) : null;
    if (os && (os.date || os.address)) {
      pdf.setFontSize(9.5); pdf.setTextColor.apply(pdf, INK);
      if (os.date) { pdf.text(X.c(t.os.date + ': ' + X.date(new Date(os.date + 'T12:00').getTime())), 15, y); y += 5; }
      if (os.address) { var ad = pdf.splitTextToSize(X.c(t.os.address + ': ' + os.address), W - 30); pdf.text(ad, 15, y); y += ad.length * 4.6; }
      y += 3;
    }
    // tabela
    var cx = [15, 128, 148, 172, W - 15];
    pdf.setFillColor(243, 244, 241); pdf.rect(15, y - 4, W - 30, 7, 'F');
    pdf.setFontSize(8.5); pdf.setTextColor.apply(pdf, MUTED); X.font(true);
    pdf.text(X.c(t.desc), cx[0] + 2 + (os ? 6 : 0), y); pdf.text(X.c(t.qty), cx[2] - 2, y, { align: 'right' }); pdf.text(X.c(t.unit), cx[3] - 2, y, { align: 'right' }); pdf.text(X.c(t.total), cx[4] - 2, y, { align: 'right' });
    y += 6; X.font(false); pdf.setFontSize(10); pdf.setTextColor.apply(pdf, INK);
    var prev = opts.prevLines ? opts.prevLines.reduce(function (m, l) { m[l.id] = l; return m; }, {}) : null;
    (doc.lines || []).forEach(function (l) {
      var name = X.c(lineName(l, L)) + (l.material ? ' (' + t.material + ')' : '');
      var rows = pdf.splitTextToSize(name, cx[1] - cx[0] - 4 - (os ? 6 : 0));
      var h = rows.length * 4.6 + 2;
      if (y + h > H - 60) { pdf.addPage(); y = 20; }
      if (prev && (!prev[l.id] || prev[l.id].qty !== l.qty || prev[l.id].price !== l.price)) { pdf.setFillColor(255, 241, 219); pdf.rect(15, y - 4, W - 30, h, 'F'); }
      if (os) { // caixa de "feito"
        pdf.setDrawColor(120, 120, 120); pdf.setLineWidth(0.3); pdf.rect(cx[0] + 2, y - 3.2, 3.6, 3.6);
        if (os.checks && os.checks[l.id]) { pdf.setDrawColor.apply(pdf, TEAL); pdf.setLineWidth(0.6); pdf.line(cx[0] + 2.6, y - 1.4, cx[0] + 3.6, y - 0.2); pdf.line(cx[0] + 3.6, y - 0.2, cx[0] + 5.4, y - 3); }
      }
      pdf.text(rows, cx[0] + 2 + (os ? 6 : 0), y);
      pdf.text(qty(l.qty) + (l.unit && l.unit !== 'un' ? ' ' + l.unit.replace('m2', 'm²') : ''), cx[2] - 2, y, { align: 'right' });
      pdf.text(money(l.price), cx[3] - 2, y, { align: 'right' });
      pdf.text(money(Calc.lineAmount(l.qty, l.price)), cx[4] - 2, y, { align: 'right' });
      y += h; pdf.setDrawColor.apply(pdf, LINE); pdf.setLineWidth(0.2); pdf.line(15, y - 4, W - 15, y - 4);
    });
    y += 2;
    function sumRow(label, val, bold) {
      X.font(bold); pdf.setFontSize(bold ? 13 : 10);
      pdf.text(X.c(label), 130, y); pdf.text(val, W - 17, y, { align: 'right' }); y += bold ? 7 : 5.5;
    }
    if (tt.discount || tt.extra || tt.coupon) {
      sumRow(t.subtotal, Pix.brl(tt.subtotal));
      if (tt.discount) sumRow(t.discount, '- ' + Pix.brl(tt.discount));
      if (tt.coupon) sumRow(t.coupon + ' ' + doc.coupon.code, '- ' + Pix.brl(tt.coupon));
      if (tt.extra) sumRow(t.extra, Pix.brl(tt.extra));
    }
    pdf.setDrawColor.apply(pdf, INK); pdf.setLineWidth(0.5); pdf.line(130, y - 3.5, W - 15, y - 3.5); y += 2;
    sumRow(t.TOTAL, Pix.brl(tt.total), true);
    X.font(false);

    if (doc.kind === 'rec') y = receiptBlock(X, doc, tt, y, nick, opts);
    var plan = pixPlan(doc, tt), payload = plan && pixPayload(doc, plan.amount);
    if (payload) {
      if (y > H - 75) { pdf.addPage(); y = 20; }
      y += 3;
      pdf.setFillColor(243, 250, 248); pdf.setDrawColor(207, 231, 226); pdf.setLineWidth(0.3); pdf.roundedRect(15, y, W - 30, 46, 3, 3, 'FD');
      pdf.addImage(qrPng(payload, 360), 'PNG', 19, y + 4, 38, 38);
      var x = 62, yy = y + 9;
      pdf.setTextColor.apply(pdf, INK); X.font(true); pdf.setFontSize(12); pdf.text(X.c(t.payPix), x, yy); yy += 6;
      X.font(false); pdf.setFontSize(9.5); var lab = X.c(plan.label) + ': '; pdf.text(lab, x, yy);
      X.font(true); pdf.text(Pix.brl(plan.amount), x + pdf.getTextWidth(lab), yy); yy += 5;
      X.font(false);
      var k = doc.biz.pix; pdf.text(X.c(fill(t.key, { t: t.kt[k.type] || '' }) + ': ' + Pix.display(k)), x, yy); yy += 5;
      pdf.setFontSize(7); pdf.setTextColor.apply(pdf, MUTED); pdf.text(X.c(t.copia), x, yy); yy += 3.2;
      pdf.text(pdf.splitTextToSize(payload, W - 15 - x - 4).slice(0, 4), x, yy);
      y += 52;
    }
    pdf.setFontSize(9); pdf.setTextColor.apply(pdf, MUTED);
    if (tt.fair && doc.kind === 'orc') { pdf.setTextColor.apply(pdf, TEAL); X.font(true); pdf.text(X.c(t.fair), 15, y); X.font(false); pdf.setTextColor.apply(pdf, MUTED); y += 5; }
    else if (doc.kind === 'orc' && t.fairAlt && (doc.depositPct || 0) > 10) { pdf.text(X.c(fill(t.fairAlt, { p: doc.depositPct })), 15, y); y += 5; } // [M2.12-4] 30·50%: sem selo, só o combinado
    if (doc.notes) { var nt = pdf.splitTextToSize(X.c(doc.notes), W - 30); if (y + nt.length * 4 > H - 30) { pdf.addPage(); y = 20; } pdf.text(nt, 15, y); y += nt.length * 4 + 2; }
    pdf.text(X.c(t.notNF), 15, y); y += 5;
    if (opts.link && doc.kind === 'orc') y = signLinkBox(X, opts.link, y);
    if (os) y = osBlock(X, doc, os, y);
    if (opts.feitoCom) { pdf.setFontSize(8); pdf.text('Feito com OrçaPix · orcapix.duriup.com.br', W - 15, H - 10, { align: 'right' }); }
    if (opts.bizPage) { // [M2.18] "Ver a página deste profissional" (só se o profissional publicou a página)
      if (y > H - 12 - 40 - 10) { pdf.addPage(); y = 20; }
      pdf.setFontSize(9); pdf.setTextColor.apply(pdf, TEAL); X.font(true);
      var bl = X.c((t.page && t.page.cpBiz) || '') + ': '; pdf.text(bl, 15, y); X.font(false);
      pdf.textWithLink(opts.bizPage.replace('https://', ''), 15 + pdf.getTextWidth(bl), y, { url: opts.bizPage });
      pdf.setTextColor.apply(pdf, INK); y += 6;
    }
    X.kind = doc.kind; // [M2.34] 견적이 아닌 문서는 '이 문서는…'
    if (opts.promo !== false && PROMO) promoBand(X, y);
    return pdf;
  }

  /** recibo: quanto foi recebido agora, como, quando, e quanto falta */
  function receiptBlock(X, doc, tt, y, nick, opts) {
    var pdf = X.pdf, W = X.W, t = X.t, r = doc.rec || {};
    var amount = r.amount != null ? r.amount : (opts.paid != null ? opts.paid : tt.total);
    y += 4; pdf.setFontSize(10.5); pdf.setTextColor.apply(pdf, INK); X.font(false);
    var txt = pdf.splitTextToSize(X.c(fill(t.received, { n: nick || '________________', v: Pix.brl(amount) })), W - 70);
    pdf.text(txt, 15, y);
    pdf.setDrawColor.apply(pdf, TEAL); pdf.setTextColor.apply(pdf, TEAL); pdf.setLineWidth(1); pdf.roundedRect(W - 50, y - 6, 34, 13, 2, 2, 'S');
    X.font(true); pdf.setFontSize(18); pdf.text(X.c(t.paid), W - 33, y + 3, { align: 'center' });
    X.font(false); pdf.setTextColor.apply(pdf, INK);
    y += txt.length * 5 + 4;
    pdf.setFontSize(9.5);
    var rows = [];
    if (r.what) rows.push(t.rec.receivedNow + ': ' + (t.rec.what[r.what] || '') + ' · ' + Pix.brl(amount));
    if (r.method) rows.push(t.rec.via + ': ' + (t.rec.method[r.method] || r.method));
    if (r.date) rows.push(t.rec.date + ': ' + X.date(new Date(r.date + 'T12:00').getTime()));
    if (r.ref) rows.push(t.rec.ref + ': ' + t.kindName.orc + ' ' + t.no + ' ' + r.ref);
    rows.forEach(function (s) { pdf.text(X.c(s), 15, y); y += 5; });
    if (r.refTotal != null) {
      var left = Math.max(0, r.refTotal - (r.paidBefore || 0) - amount);
      X.font(true); pdf.text(X.c(left > 0 ? fill(t.rec.remaining, { v: Pix.brl(left) }) : t.rec.settled), 15, y); X.font(false); y += 6;
    }
    return y + 2;
  }

  /** ordem de serviço: fotos antes/depois e assinatura do cliente na conclusão */
  function osBlock(X, doc, os, y) {
    var pdf = X.pdf, W = X.W, H = X.H, t = X.t;
    var ph = (os.photos || []).slice(0, 4);
    if (ph.length) {
      if (y > H - 70) { pdf.addPage(); y = 20; }
      y += 2; var x = 15, s = 40;
      ph.forEach(function (p) {
        try { pdf.addImage(p.src, 'JPEG', x, y + 4, s, s); } catch (e) {}
        pdf.setFontSize(8); pdf.setTextColor.apply(pdf, MUTED); pdf.text(X.c(p.w === 'after' ? t.os.after : t.os.before), x, y + 2.5);
        x += s + 4;
      });
      y += s + 10;
    }
    if (y > H - 45) { pdf.addPage(); y = 25; }
    y += 6;
    // [M2.6] assinou no app: a assinatura entra no lugar da linha; sem assinatura: linha para assinar no papel
    if (os.sig) { try { pdf.addImage(os.sig, 'PNG', 15, y, 70, 24); } catch (e) {} }
    else { pdf.setDrawColor(150, 150, 150); pdf.line(15, y + 26, 90, y + 26); }
    pdf.setFontSize(8.5); pdf.setTextColor.apply(pdf, MUTED); X.font(false);
    pdf.text(X.c(t.os.signDone), 15, y + 30);
    if (os.doneAt) pdf.text(X.c(fill(t.os.done, { d: X.date(os.doneAt) })), 15, y + 34);
    return y + 38;
  }

  /** contrato com as duas assinaturas */
  function contract(doc, state) {
    PROF = doc.profId || '';
    var L = langOf(doc), t0 = T(L), X = mk(L, t0.kind.ctr + ' ' + (doc.num || '')), pdf = X.pdf, W = X.W, H = X.H, y = 15;
    var tt = Calc.docTotals(doc);
    var cs = (state.signs && state.signs.client) || {}, os = (state.signs && state.signs.owner) || {};
    var parts = Contract.build({ doc: doc, totals: tt, schedule: state.schedule, brl: Pix.brl, clientName: cs.name, clientCpf: cs.cpf, clientAddr: cs.addr, version: state.v, lang: L });
    y = header(X, doc, y, t0.kind.ctr);
    parts.forEach(function (sec, i) {
      if (y > H - 30) { pdf.addPage(); y = 20; }
      pdf.setTextColor.apply(pdf, i === 0 ? TEAL : INK); X.font(true); pdf.setFontSize(i === 0 ? 13 : 10.5);
      pdf.text(X.c(sec.h), 15, y); y += 5.5;
      X.font(false); pdf.setFontSize(9.5); pdf.setTextColor.apply(pdf, INK);
      sec.p.forEach(function (para) {
        var rows = pdf.splitTextToSize(X.c(para), W - 30);
        if (y + rows.length * 4.3 > H - 20) { pdf.addPage(); y = 20; }
        pdf.text(rows, 15, y); y += rows.length * 4.3 + 1.2;
      });
      y += 2.5;
    });
    if (y > H - 55) { pdf.addPage(); y = 25; }
    y += 6;
    function sig(x, label, s, who) {
      if (s && s.sig) { try { pdf.addImage(s.sig, 'PNG', x, y, 70, 24); } catch (e) {} }
      pdf.setDrawColor(120, 120, 120); pdf.line(x, y + 26, x + 75, y + 26);
      pdf.setFontSize(8.5); pdf.setTextColor.apply(pdf, MUTED);
      pdf.text(X.c(label), x, y + 30);
      pdf.text(X.c(who || ''), x, y + 34);
      if (s && s.at) pdf.text(X.c(fill(t0.contract.signedAt, { d: X.date(s.at) + ' ' + new Date(s.at).toTimeString().slice(0, 5) })), x, y + 38);
    }
    sig(15, t0.contract.client_l, cs, cs.name);
    sig(115, t0.contract.contractor_l, os, doc.biz && doc.biz.name);
    return pdf;
  }

  function fileName(doc, what) {
    var base = (what || (doc.kind === 'rec' ? 'recibo' : doc.kind === 'os' ? 'ordem-servico' : doc.kind === 'cob' ? 'cobranca' : 'orcamento')) + '-' + (doc.num || '') + '-' + clean((doc.client && doc.client.nick) || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-');
    return base.replace(/-+$/, '') + '.pdf';
  }
  /** [M2.6] no lugar da linha "Assinatura do cliente": botão que abre o link (aprovar e assinar online) + o endereço para copiar */
  function signLinkBox(X, link, y) {
    var pdf = X.pdf, W = X.W, H = X.H, t = X.t;
    if (y > H - 12 - 40 - 30) { pdf.addPage(); y = 20; } // não encosta na faixa do OrçaPix
    y += 3;
    var label = X.c(t.signOnline || ''); X.font(true); pdf.setFontSize(11);
    var bw = Math.min(W - 30, pdf.getTextWidth(label) + 16), bh = 11;
    pdf.setFillColor.apply(pdf, TEAL); pdf.roundedRect(15, y, bw, bh, 5.5, 5.5, 'F');
    pdf.setTextColor(255, 255, 255); pdf.textWithLink(label, 15 + 8, y + 7.3, { url: link });
    pdf.link(15, y, bw, bh, { url: link });
    X.font(false); pdf.setFontSize(8); pdf.setTextColor.apply(pdf, MUTED);
    var hint = X.c(t.signHint || '') + ' ';
    pdf.text(hint, 15, y + bh + 5);
    pdf.setTextColor.apply(pdf, TEAL); pdf.textWithLink(link, 15 + pdf.getTextWidth(hint), y + bh + 5, { url: link });
    pdf.setTextColor.apply(pdf, INK);
    return y + bh + 10;
  }
  /** [M2.2-3] faixa "OrçaPix" no pé da última página: texto, botão e QR levam ao site (link no PDF). Sem espaço: uma linha. */
  function promoBand(X, y) {
    var pdf = X.pdf, W = X.W, H = X.H, p = X.t.promo;
    var bh = 40, top = H - 12 - bh;
    if (y > top - 4) {
      pdf.setFontSize(8); pdf.setTextColor(15, 118, 110); X.font(false);
      pdf.textWithLink(X.c(p.line), 15, H - 9, { url: PROMO_URL });
      return;
    }
    pdf.setFillColor(238, 246, 244); pdf.roundedRect(15, top, W - 30, bh, 3, 3, 'F');
    pdf.link(15, top, W - 30, bh, { url: PROMO_URL }); // a faixa toda leva ao site
    var x = 21, yy = top + 8;
    pdf.setFillColor.apply(pdf, TEAL); pdf.roundedRect(x, yy - 4.6, 6.5, 6.5, 1.6, 1.6, 'F');
    pdf.setTextColor(255, 255, 255); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(8.5); pdf.text('O', x + 3.25, yy, { align: 'center' });
    pdf.setTextColor.apply(pdf, INK); pdf.setFontSize(11); pdf.text('OrçaPix', x + 9, yy);
    var gx = x + 9 + pdf.getTextWidth('OrçaPix') + 2.5;
    X.font(false); pdf.setFontSize(6.5); var fw = Math.max(11, pdf.getTextWidth(X.c(p.free)) + 5);
    pdf.setFillColor(255, 255, 255); pdf.roundedRect(gx, yy - 3.4, fw, 4.6, 2.3, 2.3, 'F');
    pdf.setTextColor.apply(pdf, TEAL); pdf.text(X.c(p.free), gx + fw / 2, yy - 0.2, { align: 'center' });
    pdf.setTextColor.apply(pdf, INK); X.font(true); pdf.setFontSize(9.5); pdf.text(X.c(X.kind && X.kind !== 'orc' && p.title2 ? p.title2 : p.title), x, yy + 6);
    X.font(false); pdf.setFontSize(7.8); pdf.setTextColor(63, 71, 67);
    pdf.text(pdf.splitTextToSize(X.c(p.sub), W - 30 - 46 - 12).slice(0, 2), x, yy + 10.5);
    X.font(true); pdf.setFontSize(8); var label = X.c(p.btn), bw = pdf.getTextWidth(label) + 8;
    pdf.setFillColor.apply(pdf, TEAL); pdf.roundedRect(x, yy + 18.5, bw, 6.5, 3.2, 3.2, 'F');
    pdf.setTextColor(255, 255, 255); pdf.textWithLink(label, x + 4, yy + 23, { url: PROMO_URL });
    pdf.link(x, yy + 18.5, bw, 6.5, { url: PROMO_URL });
    var qs = 26, qx = W - 15 - 6 - qs, qy = top + 4.5;
    pdf.setFillColor(255, 255, 255); pdf.rect(qx - 1.2, qy - 1.2, qs + 2.4, qs + 2.4, 'F');
    pdf.addImage(qrPng(PROMO_URL, 240), 'PNG', qx, qy, qs, qs);
    pdf.link(qx, qy, qs, qs, { url: PROMO_URL });
    X.font(false); pdf.setFontSize(6.5); pdf.setTextColor(63, 71, 67); pdf.text(X.c(p.cam), qx + qs / 2, qy + qs + 4, { align: 'center' });
  }

  root.PdfDoc = { PROMO: PROMO, PROMO_URL: PROMO_URL, ready: ready, quote: quote, contract: contract, qrPng: qrPng, pixPayload: pixPayload, pixPlan: pixPlan, fileName: fileName, clean: clean, lineName: lineName, T: T, fill: fill,
    KIND: { orc: 'ORÇAMENTO', os: 'ORDEM DE SERVIÇO', rec: 'RECIBO' } };
})(this);
