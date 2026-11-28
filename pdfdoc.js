/* OrçaPix — PDF no navegador (jsPDF, sem servidor). Modelo = docs/design/v1/PDF.dc.html.
 * Documento sempre em português. Fonte Helvetica (Latin-1): letras fora disso são retiradas. */
(function (root) {
  'use strict';
  var KIND = { orc: 'ORÇAMENTO', os: 'ORDEM DE SERVIÇO', rec: 'RECIBO' };
  var TEAL = [15, 118, 110], INK = [11, 15, 13], MUTED = [91, 99, 94], LINE = [220, 224, 219];
  var KEEP = '–—‘’“”•…€×';

  function clean(s) {
    s = String(s == null ? '' : s);
    var out = '';
    for (var i = 0; i < s.length; i++) { var c = s.charAt(i), n = s.charCodeAt(i); if ((n >= 32 && n <= 255) || KEEP.indexOf(c) >= 0 || c === '\n') out += c; }
    return out.replace(/ {2,}/g, ' ');
  }
  function ddmmyyyy(ms) { var d = new Date(ms); return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear(); }
  function qty(q) { return String(Math.round(q * 1000) / 1000).replace('.', ','); }
  function money(c) { return Pix.brl(c).replace('R$ ', ''); }
  function initials(name) { var w = clean(name).trim().split(/\s+/); return ((w[0] || 'O').charAt(0) + (w[1] ? w[1].charAt(0) : '')).toUpperCase(); }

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
    if (doc.kind === 'rec' || t.total <= 0) return null;
    if (doc.kind === 'os') return { amount: t.balance > 0 ? t.balance : t.total, label: 'Valor a pagar' };
    if (t.deposit > 0) return { amount: t.deposit, label: 'Sinal ' + (doc.depositPct ? doc.depositPct + '% ' : '') + '(após assinatura do contrato)' };
    return { amount: t.total, label: 'Pagamento ao final do serviço' };
  }
  function pixPayload(doc, amount) {
    var b = doc.biz || {};
    if (!b.pix || !b.pix.value) return null;
    try { return Pix.build({ key: b.pix, name: b.name, city: b.city, amountCents: amount, txid: (doc.kind === 'rec' ? 'REC' : doc.kind === 'os' ? 'OS' : 'ORC') + String(doc.num || '').replace(/\D/g, '') }); }
    catch (e) { return null; }
  }

  function header(pdf, doc, W, y, title) {
    var b = doc.biz || {};
    if (b.logo) { try { pdf.addImage(b.logo, 'JPEG', 15, y, 16, 16); } catch (e) { b = Object.assign({}, b, { logo: null }); } }
    if (!b.logo) {
      pdf.setFillColor.apply(pdf, TEAL); pdf.roundedRect(15, y, 16, 16, 3, 3, 'F');
      pdf.setTextColor(255, 255, 255); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(12);
      pdf.text(initials(b.name), 23, y + 10.3, { align: 'center' });
    }
    pdf.setTextColor.apply(pdf, INK); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(13);
    pdf.text(clean(b.name), 35, y + 6);
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(9); pdf.setTextColor.apply(pdf, MUTED);
    var wa = b.wa && root.Inp ? Inp.phoneText(b.wa) : b.wa;
    var sub = [b.docid ? 'CPF/CNPJ ' + b.docid : '', wa || '', b.city || ''].filter(Boolean).join(' · ');
    pdf.text(clean(sub), 35, y + 11);
    if (b.prof) pdf.text(clean(b.prof), 35, y + 15.5);
    pdf.setTextColor.apply(pdf, TEAL); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(14);
    pdf.text(title || KIND[doc.kind] || KIND.orc, W - 15, y + 6, { align: 'right' });
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(9); pdf.setTextColor.apply(pdf, MUTED);
    pdf.text('nº ' + clean(doc.num || '—') + ' · ' + ddmmyyyy(doc.createdAt || Date.now()), W - 15, y + 11, { align: 'right' });
    if (!title && doc.kind === 'orc' && doc.validDays) pdf.text('Válido até ' + ddmmyyyy((doc.createdAt || Date.now()) + doc.validDays * 86400000), W - 15, y + 15.5, { align: 'right' });
    y += 20;
    pdf.setDrawColor.apply(pdf, TEAL); pdf.setLineWidth(0.6); pdf.line(15, y, W - 15, y);
    return y + 6;
  }

  /** orçamento / ordem de serviço / recibo → jsPDF */
  function quote(doc, opts) {
    opts = opts || {};
    var t = Calc.docTotals(doc);
    var pdf = new jspdf.jsPDF({ unit: 'mm', format: 'a4', compress: true }), W = 210, H = 297, y = 15;
    pdf.setProperties({ title: (KIND[doc.kind] || '') + ' ' + (doc.num || ''), creator: 'OrçaPix' });
    y = header(pdf, doc, W, y);
    var nick = opts.clientName || (doc.client && doc.client.nick);
    if (nick) {
      pdf.setFontSize(9); pdf.setTextColor.apply(pdf, MUTED); pdf.text('Cliente', 15, y);
      pdf.setFontSize(11); pdf.setTextColor.apply(pdf, INK); pdf.setFont('helvetica', 'bold'); pdf.text(clean(nick), 15, y + 5);
      pdf.setFont('helvetica', 'normal');
      if (opts.clientPhone) { pdf.setFontSize(9); pdf.setTextColor.apply(pdf, MUTED); pdf.text(clean(root.Inp ? Inp.phoneText(opts.clientPhone) : opts.clientPhone), 15, y + 9.5); y += 4; }
      y += 11;
    }
    // tabela
    var cx = [15, 128, 148, 172, W - 15];
    pdf.setFillColor(243, 244, 241); pdf.rect(15, y - 4, W - 30, 7, 'F');
    pdf.setFontSize(8.5); pdf.setTextColor.apply(pdf, MUTED); pdf.setFont('helvetica', 'bold');
    pdf.text('Descrição', cx[0] + 2, y); pdf.text('Qtd', cx[2] - 2, y, { align: 'right' }); pdf.text('Unit.', cx[3] - 2, y, { align: 'right' }); pdf.text('Total', cx[4] - 2, y, { align: 'right' });
    y += 6; pdf.setFont('helvetica', 'normal'); pdf.setFontSize(10); pdf.setTextColor.apply(pdf, INK);
    var prev = opts.prevLines ? opts.prevLines.reduce(function (m, l) { m[l.id] = l; return m; }, {}) : null;
    (doc.lines || []).forEach(function (l) {
      var name = clean(l.name) + (l.material ? ' (material)' : '');
      var rows = pdf.splitTextToSize(name, cx[1] - cx[0] - 4);
      var h = rows.length * 4.6 + 2;
      if (y + h > H - 60) { pdf.addPage(); y = 20; }
      if (prev && (!prev[l.id] || prev[l.id].qty !== l.qty || prev[l.id].price !== l.price)) { pdf.setFillColor(255, 241, 219); pdf.rect(15, y - 4, W - 30, h, 'F'); }
      pdf.text(rows, cx[0] + 2, y);
      pdf.text(qty(l.qty) + (l.unit && l.unit !== 'un' ? ' ' + l.unit.replace('m2', 'm²') : ''), cx[2] - 2, y, { align: 'right' });
      pdf.text(money(l.price), cx[3] - 2, y, { align: 'right' });
      pdf.text(money(Calc.lineAmount(l.qty, l.price)), cx[4] - 2, y, { align: 'right' });
      y += h; pdf.setDrawColor.apply(pdf, LINE); pdf.setLineWidth(0.2); pdf.line(15, y - 4, W - 15, y - 4);
    });
    y += 2;
    function sumRow(label, val, bold) {
      pdf.setFont('helvetica', bold ? 'bold' : 'normal'); pdf.setFontSize(bold ? 13 : 10);
      pdf.text(label, 130, y); pdf.text(val, W - 17, y, { align: 'right' }); y += bold ? 7 : 5.5;
    }
    if (t.discount || t.extra || t.coupon) {
      sumRow('Subtotal', Pix.brl(t.subtotal));
      if (t.discount) sumRow('Desconto', '- ' + Pix.brl(t.discount));
      if (t.coupon) sumRow(clean('Cupom ' + doc.coupon.code), '- ' + Pix.brl(t.coupon));
      if (t.extra) sumRow('Adicional', Pix.brl(t.extra));
    }
    pdf.setDrawColor.apply(pdf, INK); pdf.setLineWidth(0.5); pdf.line(130, y - 3.5, W - 15, y - 3.5); y += 2;
    sumRow('TOTAL', Pix.brl(t.total), true);
    pdf.setFont('helvetica', 'normal');

    if (doc.kind === 'rec') {
      y += 4; pdf.setFontSize(10.5);
      var txt = pdf.splitTextToSize(clean('Recebi de ' + (nick || '________________') + ' a importância de ' + Pix.brl(opts.paid != null ? opts.paid : t.total) + ', referente aos itens acima.'), W - 70);
      pdf.text(txt, 15, y);
      pdf.setDrawColor.apply(pdf, TEAL); pdf.setTextColor.apply(pdf, TEAL); pdf.setLineWidth(1); pdf.roundedRect(W - 50, y - 6, 34, 13, 2, 2, 'S');
      pdf.setFont('helvetica', 'bold'); pdf.setFontSize(18); pdf.text('PAGO', W - 33, y + 3, { align: 'center' });
      pdf.setFont('helvetica', 'normal'); pdf.setTextColor.apply(pdf, INK);
      y += txt.length * 5 + 10;
    }
    var plan = pixPlan(doc, t), payload = plan && pixPayload(doc, plan.amount);
    if (payload) {
      if (y > H - 75) { pdf.addPage(); y = 20; }
      y += 3;
      pdf.setFillColor(243, 250, 248); pdf.setDrawColor(207, 231, 226); pdf.setLineWidth(0.3); pdf.roundedRect(15, y, W - 30, 46, 3, 3, 'FD');
      pdf.addImage(qrPng(payload, 360), 'PNG', 19, y + 4, 38, 38);
      var x = 62, yy = y + 9;
      pdf.setTextColor.apply(pdf, INK); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(12); pdf.text('Pague com Pix', x, yy); yy += 6;
      pdf.setFont('helvetica', 'normal'); pdf.setFontSize(9.5); pdf.text(clean(plan.label) + ': ', x, yy);
      pdf.setFont('helvetica', 'bold'); pdf.text(Pix.brl(plan.amount), x + pdf.getTextWidth(clean(plan.label) + ': '), yy); yy += 5;
      pdf.setFont('helvetica', 'normal');
      var k = doc.biz.pix; pdf.text('Chave (' + ({ CPF: 'CPF', CNPJ: 'CNPJ', PHONE: 'celular', EMAIL: 'e-mail', EVP: 'aleatória' }[k.type] || '') + '): ' + clean(Pix.display(k)), x, yy); yy += 5;
      pdf.setFontSize(7); pdf.setTextColor.apply(pdf, MUTED); pdf.text('Pix copia e cola:', x, yy); yy += 3.2;
      pdf.text(pdf.splitTextToSize(payload, W - 15 - x - 4).slice(0, 4), x, yy);
      y += 52;
    }
    pdf.setFontSize(9); pdf.setTextColor.apply(pdf, MUTED);
    if (t.fair && doc.kind === 'orc') { pdf.setTextColor.apply(pdf, TEAL); pdf.setFont('helvetica', 'bold'); pdf.text('Orçamento justo OrçaPix · sinal até 10% da mão de obra', 15, y); pdf.setFont('helvetica', 'normal'); pdf.setTextColor.apply(pdf, MUTED); y += 5; }
    if (doc.notes) { var nt = pdf.splitTextToSize(clean(doc.notes), W - 30); if (y + nt.length * 4 > H - 30) { pdf.addPage(); y = 20; } pdf.text(nt, 15, y); y += nt.length * 4 + 2; }
    pdf.text('Este documento não é nota fiscal.', 15, y); y += 5;
    if (doc.kind === 'os') {
      if (y > H - 35) { pdf.addPage(); y = 20; }
      y += 14; pdf.setDrawColor(150, 150, 150); pdf.line(15, y, 85, y); pdf.text('Assinatura do cliente', 15, y + 4);
    }
    if (opts.feitoCom) { pdf.setFontSize(8); pdf.text('Feito com OrçaPix · orcapix.duriup.com.br', W - 15, H - 10, { align: 'right' }); }
    if (opts.promo !== false && PROMO) promoBand(pdf, W, H, y);
    return pdf;
  }

  /** contrato com as duas assinaturas */
  function contract(doc, state) {
    var t = Calc.docTotals(doc);
    var cs = (state.signs && state.signs.client) || {}, os = (state.signs && state.signs.owner) || {};
    var parts = Contract.build({ doc: doc, totals: t, schedule: state.schedule, brl: Pix.brl, clientName: cs.name, clientCpf: cs.cpf, version: state.v });
    var pdf = new jspdf.jsPDF({ unit: 'mm', format: 'a4', compress: true }), W = 210, H = 297, y = 15;
    pdf.setProperties({ title: 'Contrato ' + (doc.num || ''), creator: 'OrçaPix' });
    y = header(pdf, doc, W, y, 'CONTRATO');
    parts.forEach(function (sec, i) {
      if (y > H - 30) { pdf.addPage(); y = 20; }
      pdf.setTextColor.apply(pdf, i === 0 ? TEAL : INK); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(i === 0 ? 13 : 10.5);
      pdf.text(clean(sec.h), 15, y); y += 5.5;
      pdf.setFont('helvetica', 'normal'); pdf.setFontSize(9.5); pdf.setTextColor.apply(pdf, INK);
      sec.p.forEach(function (para) {
        var rows = pdf.splitTextToSize(clean(para), W - 30);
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
      pdf.text(label, x, y + 30);
      pdf.text(clean(who || ''), x, y + 34);
      if (s && s.at) pdf.text('Assinado em ' + ddmmyyyy(s.at) + ' ' + new Date(s.at).toTimeString().slice(0, 5), x, y + 38);
    }
    sig(15, 'CONTRATANTE', cs, cs.name);
    sig(115, 'CONTRATADO', os, doc.biz && doc.biz.name);
    return pdf;
  }

  function fileName(doc, what) {
    var base = (what || (doc.kind === 'rec' ? 'recibo' : doc.kind === 'os' ? 'ordem-servico' : 'orcamento')) + '-' + (doc.num || '') + '-' + clean((doc.client && doc.client.nick) || '').replace(/[^A-Za-z0-9]+/g, '-');
    return base.replace(/-+$/, '') + '.pdf';
  }
  /** [M2.2-3] faixa "OrçaPix" no pé da última página (design v1 PDF-Promo): texto, botão e QR levam ao site (link no PDF).
   *  Sem espaço: uma linha com link no rodapé. Desligável (PROMO=false, depois por Pro). */
  var PROMO = true, PROMO_URL = 'https://orcapix.duriup.com.br/?ref=pdf';
  function promoBand(pdf, W, H, y) {
    var bh = 40, top = H - 12 - bh;
    if (y > top - 4) {
      pdf.setFontSize(8); pdf.setTextColor(15, 118, 110);
      pdf.textWithLink('Feito com OrçaPix em 1 minuto — toque e use grátis: orcapix.duriup.com.br', 15, H - 9, { url: PROMO_URL });
      return;
    }
    pdf.setFillColor(238, 246, 244); pdf.roundedRect(15, top, W - 30, bh, 3, 3, 'F');
    pdf.link(15, top, W - 30, bh, { url: PROMO_URL }); // a faixa toda leva ao site
    var x = 21, yy = top + 8;
    pdf.setFillColor.apply(pdf, TEAL); pdf.roundedRect(x, yy - 4.6, 6.5, 6.5, 1.6, 1.6, 'F');
    pdf.setTextColor(255, 255, 255); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(8.5); pdf.text('O', x + 3.25, yy, { align: 'center' });
    pdf.setTextColor.apply(pdf, INK); pdf.setFontSize(11); pdf.text('OrçaPix', x + 9, yy);
    var gx = x + 9 + pdf.getTextWidth('OrçaPix') + 2.5;
    pdf.setFillColor(255, 255, 255); pdf.roundedRect(gx, yy - 3.4, 11, 4.6, 2.3, 2.3, 'F');
    pdf.setTextColor.apply(pdf, TEAL); pdf.setFontSize(6.5); pdf.text('grátis', gx + 5.5, yy - 0.2, { align: 'center' });
    pdf.setTextColor.apply(pdf, INK); pdf.setFontSize(9.5); pdf.text('Este orçamento foi feito em 1 minuto pelo celular.', x, yy + 6);
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(7.8); pdf.setTextColor(63, 71, 67);
    pdf.text(pdf.splitTextToSize('Você também trabalha por conta própria? Faça orçamentos, receba por Pix e assine contrato com o cliente — tudo pelo WhatsApp.', W - 30 - 46 - 12).slice(0, 2), x, yy + 10.5);
    var label = 'Toque aqui e use grátis » orcapix.duriup.com.br';
    pdf.setFont('helvetica', 'bold'); pdf.setFontSize(8); var bw = pdf.getTextWidth(clean(label)) + 8;
    pdf.setFillColor.apply(pdf, TEAL); pdf.roundedRect(x, yy + 18.5, bw, 6.5, 3.2, 3.2, 'F');
    pdf.setTextColor(255, 255, 255); pdf.textWithLink(clean(label), x + 4, yy + 23, { url: PROMO_URL });
    pdf.link(x, yy + 18.5, bw, 6.5, { url: PROMO_URL });
    var qs = 26, qx = W - 15 - 6 - qs, qy = top + 4.5;
    pdf.setFillColor(255, 255, 255); pdf.rect(qx - 1.2, qy - 1.2, qs + 2.4, qs + 2.4, 'F');
    pdf.addImage(qrPng(PROMO_URL, 240), 'PNG', qx, qy, qs, qs);
    pdf.link(qx, qy, qs, qs, { url: PROMO_URL });
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(6.5); pdf.setTextColor(63, 71, 67); pdf.text('Aponte a câmera', qx + qs / 2, qy + qs + 4, { align: 'center' });
  }

  root.PdfDoc = { PROMO: PROMO, PROMO_URL: PROMO_URL, quote: quote, contract: contract, qrPng: qrPng, pixPayload: pixPayload, pixPlan: pixPlan, fileName: fileName, clean: clean, KIND: KIND };
})(this);
