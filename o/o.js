/* OrçaPix — página do cliente (sem instalar, sem cadastro). Design: docs/design/v1/Cliente.dc.html · Agenda.dc.html.
 * Fluxo: ver → responder (Aceito · Achei caro · …) → data → contrato (nome, CPF opcional, assinatura) → só então Pix do sinal. */
(function () {
  'use strict';
  var app = document.getElementById('app');
  var T = new URLSearchParams(location.search).get('t') || '';
  var st = null, form = null, padOk = false, padData = null;
  var R = [['caro', 'Achei caro'], ['negociar', 'Quero negociar'], ['mudar', 'Quero mudar algo'], ['pensando', 'Ainda pensando'], ['comparando', 'Estou comparando com outros']];
  var RL = { cupom: 'Cupom enviado', aceito: 'Aceito', caro: 'Achei caro', negociar: 'Quero negociar', mudar: 'Quero mudar algo', pensando: 'Ainda pensando', comparando: 'Estou comparando' };
  var QUICK = ['Se eu fechar hoje, tem desconto?', 'Dá pra parcelar?', 'Posso comprar o material?', 'Preciso para esta semana.'];
  var brl = function (c) { return Pix.brl(c); }, money = function (c) { return Pix.brl(c).replace('R$ ', ''); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ini(s) { var w = String(s || '').trim().split(/\s+/); return ((w[0] || '?').charAt(0) + (w[1] ? w[1].charAt(0) : '')).toUpperCase(); }
  function ddmm(ms) { var d = new Date(ms); return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2); }
  function toast(m) { var e = document.getElementById('toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(function () { e.classList.remove('on'); }, 2400); }
  function wa(phone, text) { var p = Pix.phone(phone || ''); return p ? 'https://wa.me/' + p.value.slice(1) + '?text=' + encodeURIComponent(text) : null; }

  function stage() {
    if (!st) return 0;
    var lr = st.lastReply, acc = lr && lr.type === 'aceito' && lr.ver === st.v;
    if (st.contractDone) return 4;
    if (st.schedAns && st.schedAns.ok) return 3;
    if (acc) return 2;
    return 1;
  }

  function render() {
    if (!st) return;
    var d = st.doc, b = d.biz, t = Calc.docTotals(d), s = stage(), lr = st.lastReply;
    var h = '<div class="o-url">orcapix.duriup.com.br/o/' + esc(T.slice(0, 4)) + '…</div>';
    if (s >= 2) h += '<ol class="steps">' + ['Orçamento', 'Data', 'Contrato', 'Sinal Pix'].map(function (x, i) { return '<li class="' + (i + 1 < s ? 'done' : i + 1 === s ? 'on' : '') + '"><span></span>' + x + '</li>'; }).join('') + '</ol>';
    h += '<main class="scroll">';
    if (st.canceled) h += '<section class="card"><h2>Orçamento cancelado</h2><p class="mut">' + esc(b.name) + ' cancelou este orçamento. Fale com ele pelo WhatsApp se tiver dúvida.</p></section>';
    // orçamento
    var prev = st.prev ? st.prev.lines.reduce(function (m, l) { m[l.id] = l; return m; }, {}) : null;
    var now = d.lines.reduce(function (m, l) { m[l.id] = l; return m; }, {});
    h += '<section class="card"><div class="q-biz"><span class="p-logo">' + (b.logo ? '<img src="' + esc(b.logo) + '" alt="">' : esc(ini(b.name))) + '</span><div><b>' + esc(b.name) + '</b><span>' + esc([b.prof, b.city].filter(Boolean).join(' · ')) + '</span></div>' + (t.fair && d.kind === 'orc' ? '<span class="fair-b">✓ Orçamento justo</span>' : '') + '</div>' +
      '<div class="q-sum"><span class="mut sm">Olá, ' + esc(d.client.nick) + ' · ' + ({ orc: 'Orçamento', os: 'Ordem de serviço', rec: 'Recibo' }[d.kind]) + ' nº ' + esc(d.num) + (st.v > 1 ? ' · versão ' + st.v : '') + '</span><span class="huge">' + brl(t.total) + '</span>' +
      '<span class="mut sm">' + (d.validDays ? 'Válido até ' + ddmm(d.createdAt + d.validDays * 86400000) + ' · ' : '') + (t.deposit ? 'sinal ' + brl(t.deposit) + ' só depois do contrato' : 'sem sinal: paga no final') + '</span></div>' +
      '<div class="q-lines">' + d.lines.map(function (l) {
        var p = prev && prev[l.id], tag = prev ? (!p ? 'novo' : (p.qty !== l.qty || p.price !== l.price) ? 'alterado' : '') : '';
        return '<div class="' + (tag ? 'chg' : '') + '"><span>' + esc(l.name) + (l.qty !== 1 ? ' × ' + String(l.qty).replace('.', ',') : '') + (tag ? ' <small>' + tag + '</small>' : '') + '</span><span>' + money(Calc.lineAmount(l.qty, l.price)) + '</span></div>';
      }).join('') + (prev ? st.prev.lines.filter(function (l) { return !now[l.id]; }).map(function (l) { return '<div class="gone"><span>' + esc(l.name) + ' <small>retirado</small></span><span>' + money(Calc.lineAmount(l.qty, l.price)) + '</span></div>'; }).join('') : '') +
      (t.discount ? '<div><span>Desconto</span><span>- ' + money(t.discount) + '</span></div>' : '') +
      (t.coupon ? '<div class="cpn"><span>Cupom ' + esc(d.coupon.code) + '</span><span>- ' + money(t.coupon) + '</span></div>' : '') + '</div>' +
      (d.notes ? '<p class="mut sm" style="margin:0;white-space:pre-line">' + esc(d.notes) + '</p>' : '') +
      '<button type="button" class="btn ghost" data-a="pdf">Ver PDF completo</button></section>';
    if (!st.canceled) {
      if (s === 1) h += answerBlock(lr);
      if (s === 2) h += dateBlock(t);
      if (s === 3) h += signBlock(t);
      if (s === 4) h += payBlock(t);
    }
    h += '</main><footer class="o-foot">O pagamento vai direto para ' + esc(b.name) + '. A OrçaPix não recebe dinheiro.<br>Feito com OrçaPix · <a href="../?utm_source=cliente">Encontre profissionais</a> · <a href="../?utm_source=cliente_cadastro">Cadastre seu negócio</a></footer>';
    app.innerHTML = h;
    var pad = document.getElementById('pad'); if (pad) initPad(pad);
    var cpf = document.getElementById('cpf'); if (cpf) Inp.maskWith(cpf, Inp.cpfText);
  }

  function answerBlock(lr) {
    var d = st.doc;
    if (form) {
      if (form.type === 'cupom') return '<section class="card ans"><h1>Tenho um cupom</h1><p>Digite o código. O profissional confirma e manda o orçamento com o desconto.</p>' +
        '<label>Código do cupom<input id="code" maxlength="20" autocapitalize="characters" placeholder="Ex.: ORCA7K2M"></label>' +
        '<div class="row"><button type="button" class="pill gray" data-a="cancelForm">Voltar</button><button type="button" class="btn grow" data-a="sendCode">Enviar código</button></div></section>';
      var money0 = form.type === 'caro' || form.type === 'negociar';
      return '<section class="card ans"><h1>' + esc(RL[form.type]) + '</h1>' +
        (money0 ? '<span class="mut sm">Quanto você acha justo? (opcional)</span><div class="chips">' + [5, 10, 15, 20].map(function (p) { var v = Math.round(Calc.docTotals(d).total * (100 - p) / 100); return '<button type="button" class="chip-s" data-want="' + v + '">−' + p + '% · ' + brl(v) + '</button>'; }).join('') + '</div><label>Ou outro valor<input id="want" placeholder="0,00"></label>' : '') +
        (form.type !== 'pensando' && form.type !== 'comparando' ? '<span class="mut sm">Quer tirar algum item? (opcional)</span>' + d.lines.map(function (l) { return '<label class="chk"><input type="checkbox" value="' + esc(l.id) + '"> ' + esc(l.name) + ' · ' + money(Calc.lineAmount(l.qty, l.price)) + '</label>'; }).join('') : '') +
        '<span class="mut sm">Recado (opcional) — toque ou escreva</span><div class="chips">' + QUICK.map(function (q, i) { return '<button type="button" class="chip-s" data-qn="' + i + '">' + esc(q) + '</button>'; }).join('') + '</div>' +
        '<label><textarea id="note" maxlength="300" rows="2" placeholder="Ex.: Se eu fechar hoje, dá pra tirar a visita?"></textarea></label>' +
        '<div class="row"><button type="button" class="pill gray" data-a="cancelForm">Voltar</button><button type="button" class="btn grow" data-a="sendForm">Enviar resposta</button></div></section>';
    }
    var sent = lr && lr.ver === st.v ? '<p class="ok-b" style="align-self:flex-start">Você respondeu: ' + esc(RL[lr.type]) + '</p>' : '';
    return '<section class="card ans">' + sent + '<h1>O que você achou?</h1><p>Um toque já avisa o profissional. Sem cadastro.</p>' +
      '<button type="button" class="btn full" data-r="aceito">Aceito, vamos combinar</button><div class="ans-grid">' +
      R.map(function (x) { return '<button type="button" data-r="' + x[0] + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>' +
      (d.coupon ? '' : '<button type="button" class="link" data-r="cupom">🏷 Tenho um cupom</button>') + '</section>';
  }
  function dateBlock(t) {
    var s = st.schedule, a = st.schedAns, b = st.doc.biz;
    if (!s) return '<section class="card"><h2>Aceito! ✓</h2><p class="mut">' + esc(b.name) + ' vai propor a data de início. Você recebe pelo WhatsApp e confirma aqui mesmo.</p></section>';
    if (a && !a.ok) return '<section class="card"><h2>Você pediu outra data</h2><p class="mut">' + (a.alt ? Contract.fmtDate(a.alt) + '. ' : '') + 'Aguardando ' + esc(b.name) + ' responder.</p></section>';
    return '<section class="card"><div class="row-b"><h2>Data proposta</h2></div>' + kvs(t) +
      '<button type="button" class="btn" data-a="dateOk">Confirmar data</button>' +
      (form && form.alt ? altChips() + '<label>Recado (opcional)<input id="an" maxlength="300"></label><button type="button" class="btn ghost" data-a="dateAlt">Pedir essa data</button>'
        : '<button type="button" class="pill gray" data-a="showAlt">Prefiro outra data</button>') + '</section>';
  }
  function iso(ms) { var d = new Date(ms); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function altChips() {
    var days = [];
    for (var i = 1; i <= 8; i++) { var ms = Date.now() + i * 86400000; days.push('<button type="button" class="chip-s" data-pv="ad" data-v="' + iso(ms) + '">' + (i === 1 ? 'Amanhã' : new Date(ms).toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')) + ' ' + ddmm(ms) + '</button>'); }
    return '<span class="mut sm">Outra data</span><div class="chips">' + days.join('') + '<label class="chip-s other">Outra<input type="date" id="ad" min="' + iso(Date.now()) + '"></label></div>' +
      '<span class="mut sm">Hora</span><div class="chips">' + ['07:00', '08:00', '09:00', '13:00', '14:00'].map(function (x) { return '<button type="button" class="chip-s' + (x === '08:00' ? ' on' : '') + '" data-pv="at" data-v="' + x + '">' + x + '</button>'; }).join('') +
      '<label class="chip-s other">Outra<input type="time" id="at" value="08:00" step="900"></label></div>';
  }
  function kvs(t, ok) {
    var s = st.schedule;
    return (ok ? '<div class="row-b"><h2>Data combinada</h2><span class="ok-b">Confirmada</span></div>' : '') +
      '<div class="kv"><span>Início</span><b>' + esc(Contract.fmtDate(s.start)) + '</b></div><div class="kv"><span>Duração</span><b>' + s.days + (s.days === 1 ? ' dia' : ' dias') + '</b></div>' +
      '<div class="kv"><span>Valor' + (st.v > 1 ? ' (versão ' + st.v + ')' : '') + '</span><b>' + brl(t.total) + '</b></div>' +
      (t.deposit ? '<div class="kv"><span>Sinal após assinar</span><b>' + brl(t.deposit) + '</b></div>' : '') +
      '<div class="kv"><span>Restante no fim</span><b>' + brl(t.balance) + ' · ' + esc(Contract.PAY[s.pay] || 'Pix') + '</b></div>';
  }
  function signBlock(t) {
    var sg = st.signs || {}, b = st.doc.biz;
    var h = '<section class="card">' + kvs(t, true) + '</section><section class="card"><div class="row-b"><h2>Contrato de serviço</h2><button type="button" class="link" data-a="read">' + (form && form.read ? 'Fechar' : 'Ler contrato') + '</button></div>';
    if (form && form.read) h += '<div class="contract">' + Contract.build({ doc: st.doc, totals: t, schedule: st.schedule, brl: brl, clientName: (document.getElementById('nm') || {}).value, version: st.v }).map(function (s) { return '<h3>' + esc(s.h) + '</h3>' + s.p.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join(''); }).join('') + '</div>';
    if (sg.client) return h + '<p><b>✓ Você assinou</b> (' + esc(sg.client.name) + ').</p><p class="mut">Aguardando a assinatura de ' + esc(b.name) + '. O Pix do sinal aparece aqui quando os dois assinarem.</p></section>';
    h += '<label>Seu nome completo<input id="nm" maxlength="80" autocomplete="name" value="' + esc((form && form.nm) || '') + '"></label>' +
      '<label>CPF (opcional)<input id="cpf" inputmode="numeric" maxlength="14" placeholder="000.000.000-00" value="' + esc((form && form.cpf) || '') + '"></label>' +
      '<span class="mut sm">Assine com o dedo</span><canvas class="pad" id="pad" width="600" height="200" aria-label="Área de assinatura"></canvas><button type="button" class="pill gray" data-a="clear" style="align-self:flex-start">Limpar</button></section>' +
      '<button type="button" class="btn" data-a="sign">' + (t.deposit ? 'Assinar e ver o Pix do sinal' : 'Assinar contrato') + '</button>';
    return h;
  }
  function payBlock(t) {
    var d = st.doc, b = d.biz;
    var pl = t.deposit > 0 ? PdfDoc.pixPayload(d, t.deposit) : null;
    return '<section class="card">' + kvs(t, true) + '</section>' +
      '<section class="card"><div class="row-b"><h2>Contrato assinado</h2><span class="ok-b">✓ os dois</span></div><button type="button" class="btn ghost" data-a="contract">Baixar contrato (PDF)</button></section>' +
      (pl ? '<section class="card pix-q"><h2>Pix do sinal · ' + brl(t.deposit) + '</h2><img alt="QR Code Pix" src="' + PdfDoc.qrPng(pl, 440) + '"><span class="mut sm">Chave: ' + esc(Pix.display(b.pix)) + ' · ' + esc(b.name) + '</span><textarea id="cc" readonly>' + esc(pl) + '</textarea><button type="button" class="btn full" data-a="copy">Copiar Pix copia e cola</button><span class="mut sm">Restante (' + brl(t.balance) + ') no fim do serviço.</span></section>'
        : '<section class="card"><p>Sem sinal. Você paga ' + brl(t.total) + ' no fim do serviço.</p></section>');
  }

  // assinatura
  function initPad(c) {
    var g = c.getContext('2d'), down = false, last = null;
    g.lineWidth = 3.2; g.lineCap = 'round'; g.strokeStyle = '#0B0F0D';
    function pt(e) { var r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) * c.width / r.width, y: (e.clientY - r.top) * c.height / r.height }; }
    c.addEventListener('pointerdown', function (e) { down = true; last = pt(e); e.preventDefault(); });
    c.addEventListener('pointermove', function (e) { if (!down) return; var p = pt(e); g.beginPath(); g.moveTo(last.x, last.y); g.lineTo(p.x, p.y); g.stroke(); last = p; padOk = true; e.preventDefault(); });
    window.addEventListener('pointerup', function () { down = false; });
  }
  function sigData() { var c = document.getElementById('pad'); if (!c || !padOk) return null; var o = document.createElement('canvas'); o.width = 360; o.height = 120; o.getContext('2d').drawImage(c, 0, 0, 360, 120); return o.toDataURL('image/png'); }

  function loadJsPdf() {
    if (window.jspdf) return Promise.resolve();
    return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = '../vendor/jspdf.umd.min.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  }
  function download(pdf, name) {
    var blob = pdf.output('blob'), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }
  function err(e) { toast(e && e.code === 'rate' ? 'Muitas tentativas. Espere um pouco.' : e && e.code === 'canceled' ? 'Orçamento cancelado.' : 'Sem conexão. Tente de novo.'); }

  app.addEventListener('click', function (e) {
    var pv = e.target.closest('[data-pv]'); if (pv) { Array.prototype.forEach.call(pv.parentNode.querySelectorAll('.chip-s'), function (x) { x.classList.toggle('on', x === pv); }); document.getElementById(pv.dataset.pv).value = pv.dataset.v; return; }
    var wt = e.target.closest('[data-want]'); if (wt) { Array.prototype.forEach.call(wt.parentNode.querySelectorAll('.chip-s'), function (x) { x.classList.toggle('on', x === wt); }); var wi = document.getElementById('want'); wi.value = Inp.moneyText(+wt.dataset.want); wi.dataset.cents = wt.dataset.want; return; }
    var qn = e.target.closest('[data-qn]'); if (qn) { var nt = document.getElementById('note'); nt.value = (nt.value ? nt.value + ' ' : '') + QUICK[+qn.dataset.qn]; qn.disabled = true; return; }
    var el = e.target.closest('[data-r],[data-a]'); if (!el) return;
    var a = el.dataset.a, r = el.dataset.r, b = st.doc.biz;
    if (r === 'aceito') {
      if (!confirm('Aceitar o orçamento de ' + brl(Calc.docTotals(st.doc).total) + '? Depois vocês combinam a data e assinam o contrato.')) return;
      Api.reply(T, { type: 'aceito' }).then(load).then(function () { toast('Pronto! ' + b.name + ' foi avisado.'); }, err);
      return;
    }
    if (r) { form = { type: r }; render(); var w = document.getElementById('want'); if (w) Inp.moneyMask(w); return; }

    if (a === 'cancelForm') { form = null; return render(); }
    if (a === 'sendCode') {
      var code = (document.getElementById('code').value || '').toUpperCase().replace(/[^A-Z0-9-]/g, '');
      if (!code) return document.getElementById('code').focus();
      el.disabled = true;
      Api.reply(T, { type: 'cupom', code: code }).then(function () { form = null; return load(); }).then(function () { toast(b.name + ' recebeu o cupom e vai confirmar.'); }, function (x) { el.disabled = false; err(x); });
      return;
    }
    if (a === 'sendForm') {
      var want = document.getElementById('want'), rm = Array.prototype.map.call(document.querySelectorAll('.chk input:checked'), function (x) { return x.value; });
      el.disabled = true;
      Api.reply(T, { type: form.type, want: want && +want.dataset.cents ? +want.dataset.cents : null, remove: rm, note: document.getElementById('note').value }).then(function () {
        form = null; return load();
      }).then(function () {
        toast(b.name + ' foi avisado e vai te responder.');
      }, function (x) { el.disabled = false; err(x); });
      return;
    }
    if (a === 'pdf') return loadJsPdf().then(function () { download(PdfDoc.quote(st.doc, { feitoCom: false, prevLines: st.prev && st.prev.lines }), PdfDoc.fileName(st.doc)); });
    if (a === 'contract') return loadJsPdf().then(function () { download(PdfDoc.contract(st.doc, st), PdfDoc.fileName(st.doc, 'contrato')); });
    if (a === 'dateOk') return Api.schedAnswer(T, { ok: true }).then(load).then(function () { toast('Data confirmada!'); }, err);
    if (a === 'showAlt') { form = { alt: true }; return render(); }
    if (a === 'dateAlt') {
      var dd = document.getElementById('ad').value; if (!dd) return toast('Escolha o dia.');
      return Api.schedAnswer(T, { ok: false, alt: dd + 'T' + (document.getElementById('at').value || '08:00'), note: document.getElementById('an').value }).then(function () { form = null; return load(); }).then(function () { toast(b.name + ' foi avisado.'); }, err);
    }
    if (a === 'read') { form = Object.assign(form || {}, { read: !(form && form.read), nm: (document.getElementById('nm') || {}).value, cpf: (document.getElementById('cpf') || {}).value }); return render(); }
    if (a === 'clear') { var c = document.getElementById('pad'); c.getContext('2d').clearRect(0, 0, c.width, c.height); padOk = false; return; }
    if (a === 'sign') {
      var nm = document.getElementById('nm').value.trim(), cpf = document.getElementById('cpf').value.trim(), sig = sigData();
      if (nm.length < 3 || nm.indexOf(' ') < 0) { document.getElementById('nm').focus(); return toast('Digite seu nome completo (nome e sobrenome).'); }
      if (cpf && !Pix.cpf(cpf)) { document.getElementById('cpf').focus(); return toast('CPF inválido (ou deixe em branco).'); }
      if (!sig) return toast('Assine no quadro com o dedo.');
      el.disabled = true;
      Api.clientSign(T, { name: nm, cpf: cpf || null, sig: sig }).then(function () { form = null; return load(); }).then(function () { toast('Contrato assinado!'); }, function (x) { el.disabled = false; err(x); });
      return;
    }
    if (a === 'copy') {
      var v = document.getElementById('cc').value;
      (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).catch(function () { document.getElementById('cc').select(); document.execCommand('copy'); }).then(function () { toast('Copiado! Cole no app do seu banco, em Pix copia e cola.'); });
    }
  });

  function load() {
    return Api.get(T).then(function (j) { st = j; render(); }, function (e) {
      if (e.status === 404) app.innerHTML = '<main class="scroll"><section class="card"><h2>Link não encontrado</h2><p class="mut">Este orçamento não existe mais (os links ficam 90 dias) ou o endereço está incompleto. Peça um novo ao profissional.</p></section></main><footer class="o-foot"><a href="../">OrçaPix</a></footer>';
      else if (!st) app.innerHTML = '<main class="scroll"><section class="card"><h2>Sem conexão</h2><p class="mut">Não deu para abrir o orçamento. Verifique a internet e tente de novo.</p><button class="btn" onclick="location.reload()">Tentar de novo</button></section></main>';
      throw e;
    });
  }
  if (!/^[A-Za-z0-9]{22,40}$/.test(T)) { app.innerHTML = '<main class="scroll"><section class="card"><h2>Link incompleto</h2><p class="mut">Abra o link completo que você recebeu no WhatsApp.</p></section></main>'; return; }
  load().catch(function () {});
  Api.hit('o', 'pt');
  // atualiza sozinho quando o profissional muda algo (data, versão nova, assinatura)
  setInterval(function () {
    if (document.visibilityState !== 'visible' || form || document.activeElement.matches('input,textarea') || padOk) return;
    Api.get(T, null, true).then(function (j) { if (j.v !== st.v || JSON.stringify([j.schedule, j.schedAns, j.signs, j.canceled, j.contractDone]) !== JSON.stringify([st.schedule, st.schedAns, st.signs, st.canceled, st.contractDone])) { st = j; render(); } }).catch(function () {});
  }, 20000);
})();
