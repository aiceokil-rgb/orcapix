/* OrçaPix — página do cliente (sem instalar, sem cadastro). Design: docs/design/v1/Cliente.dc.html · Agenda.dc.html.
 * Fluxo: ver → responder (Aceito · Achei caro · …) → data → contrato (nome, CPF opcional, assinatura) → só então Pix do sinal.
 * M2.13: contrato junto (schedule.early) → ler e assinar = aprovar; "Ver minuta" antes; contrato próprio (texto/PDF) + "Li e concordo".
 * M2.3: abre no idioma que o profissional escolheu (doc.lang); o cliente pode trocar no topo. "Orçamentos recebidos" fica só neste aparelho. */
(function () {
  'use strict';
  var app = document.getElementById('app');
  var T = new URLSearchParams(location.search).get('t') || '';
  var st = null, form = null, padOk = false, L = null, MY_KEY = 'orcapix.recebidos', keepSig = null, showDraft = false;
  /** [M2.13-A] contrato junto com o orçamento: ler e assinar = aprovar (sem "Aceito" → data → contrato) */
  function early() { return !!(st && st.schedule && st.schedule.early && !st.noContract && st.doc.kind === 'orc'); }
  function ctNow() { return Contract.ctOf({ doc: st.doc, schedule: st.schedule }); }
  function isOwn() { var c = ctNow(); return !!(c && c.mode === 'own'); }
  /** contrato na tela; contrato próprio em PDF aparece dentro da página (pdf.js) */
  function ctHtml(parts) {
    return '<div class="contract">' + parts.map(function (x) { return '<h3>' + esc(x.h) + '</h3>' + x.p.map(function (y) { return '<p>' + esc(y) + '</p>'; }).join('') + (x.pdf ? '<div class="ct-pdf"></div>' : ''); }).join('') + '</div>';
  }
  var pdfLib = null, pdfImgs = null, pdfJob = null;
  function loadPdfJs() {
    return pdfLib || (pdfLib = new Promise(function (res, rej) { var sc = document.createElement('script'); sc.src = '../vendor/pdfjs/pdf.min.js'; sc.onload = function () { var P2 = window.pdfjsLib; P2.GlobalWorkerOptions.workerSrc = '../vendor/pdfjs/pdf.worker.min.js'; res(P2); }; sc.onerror = function (e) { pdfLib = null; rej(e); }; document.head.appendChild(sc); }));
  }
  function mountPdf() {
    var box = document.querySelector('.ct-pdf'); if (!box) return;
    var link = '<a class="btn ghost full" href="' + esc(Api.fileUrl(T)) + '" target="_blank" rel="noopener">' + esc(P('openPdf')) + '</a>';
    if (pdfImgs) { box.innerHTML = pdfImgs.map(function (u) { return '<img src="' + u + '" alt="">'; }).join('') + link; return; }
    box.innerHTML = '<p class="mut sm">' + esc(P('pdfLoading')) + '</p>';
    pdfJob = pdfJob || loadPdfJs().then(function (P2) { return P2.getDocument({ url: Api.fileUrl(T) }).promise; }).then(function (pdf) {
      var out = [], n = Math.min(pdf.numPages, 30);
      return (function page(i) {
        if (i > n) return out;
        return pdf.getPage(i).then(function (pg) {
          var v0 = pg.getViewport({ scale: 1 }), v = pg.getViewport({ scale: 1000 / v0.width }), c = document.createElement('canvas'); c.width = v.width; c.height = v.height;
          return pg.render({ canvasContext: c.getContext('2d'), viewport: v }).promise.then(function () { out.push(c.toDataURL('image/jpeg', 0.85)); return page(i + 1); });
        });
      })(1);
    });
    pdfJob.then(function (imgs) { pdfImgs = imgs; mountPdf(); }, function () { pdfJob = null; var b2 = document.querySelector('.ct-pdf'); if (b2) b2.innerHTML = link; });
  }
  var brl = function (c) { return Pix.brl(c); }, money = function (c) { return Pix.brl(c).replace('R$ ', ''); };
  var DL = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg> '; // [M2.14-1] seta de baixar desenhada (antes era um caractere de seta)
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ini(s) { var w = String(s || '').trim().split(/\s+/); return ((w[0] || '?').charAt(0) + (w[1] ? w[1].charAt(0) : '')).toUpperCase(); }
  function D() { return window.DocT ? DocT(L, st && st.doc && st.doc.profId) : (DOC_T[L] || DOC_T.pt); } // [M2.12] criador → Marca/Entrega
  /** [1228] 판매·주문 제작 약속('sale'|'make')이면 그 낱말로 — 시작·기간·잔금 대신 받는 날·받는 방법 */
  function gm() { return st && st.doc && window.Contract ? Contract.goodsMode(st) : ''; }
  function prepay() { return !!gm() && !!st.schedule && st.schedule.pw === 'pre'; }
  function P(k, v) { var g = gm() && window.DocGoods ? DocGoods(L).p[k] : null, s = g || D().page[k]; if (s == null) s = DOC_T.pt.page[k]; return PdfDoc.fill(s, v); }
  /** [M2.36-2] 손님이 앞 판을 본 적이 없으면 차수 안 보임(처음 받는 사람에게 "2차" 는 헷갈림). 옛 서버(seenPrev 없음)는 그대로 */
  function verV() { return st && st.v > 1 && st.seenPrev !== false ? st.v : 0; }
  function dshort(ms) { return new Date(ms).toLocaleDateString(D().loc, { day: '2-digit', month: '2-digit' }); }
  var IC = { ok: ['#12B886', 'M6.5 12.5l3.6 3.6 7.4-7.6'], err: ['#E03131', 'M12 6.5v7M12 17.2v.3'], warn: ['#F08C00', 'M12 6.5v7M12 17.2v.3'], info: ['#1C7ED6', 'M12 11v6M12 7.3v.3'], news: ['#fff', 'M8 10a4 4 0 0 1 8 0c0 4 2 5 2 5H6s2-1 2-5M10.5 18a1.6 1.6 0 0 0 3 0'] }; // [M2.24-6] news = 주황 큰 알림창
  /** [M2.8-4] toast('ok'|'err'|'warn'|'info', texto, { retry }) — 3 s (erro 6 s), não empilha */
  function toast(kind, m, opt) {
    if (!IC[kind] || m === undefined) { opt = m; m = kind; kind = 'info'; }
    opt = opt || {};
    var e = document.getElementById('toast'), ic = IC[kind]; clearTimeout(toast.h);
    if (!(e.classList.contains('on') && e.dataset.m === m)) {
      e.dataset.m = m; e.className = 't-' + kind + (opt.retry || opt.go ? ' act' : ''); e.setAttribute('role', kind === 'err' ? 'alert' : 'status');
      e.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="' + ic[0] + '"/><path d="' + ic[1] + '" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span></span>' + (opt.retry ? '<button type="button">' + esc(P('retry')) + '</button>' : '');
      e.querySelector('span').textContent = m;
      if (kind === 'news') { var sv = e.querySelector('svg'); sv.setAttribute('width', 24); sv.setAttribute('height', 24); sv.querySelector('path').setAttribute('stroke', '#C2410C'); sv.querySelector('path').setAttribute('stroke-width', '2'); }
      toastSwipe(e);
      toastPlace(e); // [1230] 단추가 없는 자리에
      e.onclick = function (ev) { if (e.dataset.swiped) return; if (opt.retry && ev.target.closest('button')) { e.classList.remove('on'); opt.retry(); } else if (opt.go) { e.classList.remove('on'); opt.go(); } };
      void e.offsetWidth; e.classList.add('on');
    }
    toast.last = { kind: kind, m: m }; (toast.log = toast.log || []).push(toast.last); window.__otoast = toast.log;
    toast.h = setTimeout(function () { e.classList.remove('on'); }, kind === 'news' ? 7000 : kind === 'err' ? 6000 : 3000);
  }
  /** [1230] 알림창은 단추·칸·QR·금액을 덮지 않는 자리에 띄운다(아래에서부터 찾고, 화면을 밀면 다시 찾음). 전에는 아래 고정이라 "Já paguei" 를 덮었음 */
  function toastPlace(e) {
    var h = e.offsetHeight, w = e.offsetWidth, vw = document.documentElement.clientWidth, vh = window.innerHeight, x = (vw - w) / 2;
    var busy = [].filter.call(document.querySelectorAll('button,a[href],input,select,textarea,summary,label.chip-s,canvas,.huge,img[alt="QR Code Pix"]'), function (el) { return !e.contains(el); })
      .map(function (el) { return el.getBoundingClientRect(); }).filter(function (r) { return r.width && r.height && r.bottom > 0 && r.top < vh && r.right > x && r.left < x + w; });
    var best = 8, bad = Infinity;
    for (var y = vh - h - 16; y >= 4; y -= 2) {
      var over = busy.reduce(function (a, r) { return a + Math.max(0, Math.min(r.bottom, y + h + 2) - Math.max(r.top, y - 2)); }, 0);
      if (over < bad) { bad = over; best = y; if (!over) break; }
    }
    e.style.top = best + 'px'; e.style.bottom = 'auto';
  }
  window.addEventListener('scroll', function () { var e = document.getElementById('toast'); if (e && e.classList.contains('on')) toastPlace(e); }, { passive: true, capture: true });
  /** [M2.24-6] 알림창을 옆이나 아래로 밀면 닫힘(앱과 같음) */
  function toastSwipe(e) {
    if (e.dataset.sw) return; e.dataset.sw = 1;
    var x0 = null, y0 = 0, dx = 0, dy = 0;
    e.addEventListener('pointerdown', function (ev) { x0 = ev.clientX; y0 = ev.clientY; dx = dy = 0; e.style.transition = 'none'; });
    e.addEventListener('pointermove', function (ev) { if (x0 == null) return; dx = ev.clientX - x0; dy = Math.max(0, ev.clientY - y0); e.style.transform = 'translate(calc(-50% + ' + dx + 'px),' + dy + 'px)'; e.style.opacity = String(Math.max(.2, 1 - (Math.abs(dx) + dy) / 220)); });
    var end = function () { if (x0 == null) return; x0 = null; e.style.transition = ''; e.style.transform = ''; e.style.opacity = ''; if (Math.abs(dx) > 70 || dy > 40) { e.dataset.swiped = 1; e.classList.remove('on'); setTimeout(function () { delete e.dataset.swiped; }, 50); } };
    e.addEventListener('pointerup', end); e.addEventListener('pointercancel', end);
  }
  function who(b) { b = b || {}; return b.call && b.call !== b.name ? b.call + ' (' + b.name + ')' : (b.name || ''); } // [M2.25-3] 부르는 이름 먼저
  function ls(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function name(l) { return PdfDoc.lineName(l, L); }

  function stage() {
    if (!st) return 0;
    var lr = st.lastReply, acc = lr && lr.type === 'aceito' && lr.ver === st.v;
    if (st.contractDone) return 4;
    if (st.noContract && (acc || st.schedule)) return 4; // [M2.8-3] sem contrato: direto ao sinal
    if (early()) return 3;
    if (st.schedAns && st.schedAns.ok) return 3;
    if (acc) return 2;
    return 1;
  }
  function langBar() {
    return '<div class="o-top"><button type="button" class="o-my" data-a="mine">' + esc(P('myQuotes', { n: (ls(MY_KEY) || []).length })) + '</button>' +
      '<select class="o-lang" id="olang" aria-label="' + esc(P('lang')) + '">' + ['pt', 'en', 'es', 'ko', 'zh'].map(function (l) { return '<option value="' + l + '"' + (l === L ? ' selected' : '') + '>' + esc((DOC_T[l] || DOC_T.pt).name) + '</option>'; }).join('') + '</select></div>';
  }

  /** [M2.27-4] 화면 이름(견적서·영수증·Pix 청구·계약서)을 맨 위 가운데 크게, 번호·판은 그 아래 작게 */
  function pageTitle(s) {
    var d = st.doc, paid = st.paid && st.paid.all;
    var k = d.kind === 'rec' || (d.kind === 'cob' && paid) ? 'ttlRec' : d.kind === 'cob' ? 'ttlCob' : d.kind === 'os' ? 'ttlOs' : !st.canceled && s === 3 ? 'ttlCt' : 'ttlOrc';
    return '<div class="o-ttl"><h1>' + esc(P(k)) + '</h1><span>' + esc(D().no) + ' ' + esc(d.num) + (verV() ? ' · ' + esc(P('version', { v: st.v })) : '') + '</span></div>';
  }
  /* [1225] 뒤로 가기 = 창이나 답하기 칸만 닫힘(페이지를 나가지 않음) + 적던 글은 이 탭에 남겨 두어 나갔다 와도 그대로.
   * 서명 그림은 남기지 않는다. 보내면 지운다. 여는 것마다 기록 한 칸(history.state.oc), 닫으면 그 칸도 뺀다. */
  var vals = {}, DK = 'orcapix.typing.' + T, going = false;
  function fKey() { return form ? form.type || (form.ask ? 'ask' : form.alt ? 'alt' : 'sign') : 'sign'; }
  function grab() {
    var v = vals[fKey()] = vals[fKey()] || {};
    ['note', 'want', 'code', 'an', 'ad', 'at', 'nm', 'cpf', 'addr'].forEach(function (id) { var e = document.getElementById(id); if (e) { v[id] = e.value; if (form && form[id] != null && /^(nm|cpf|addr)$/.test(id)) form[id] = e.value; } });
    var ck = document.querySelectorAll('.ans .chk input'); if (ck.length) v.rm = [].filter.call(ck, function (x) { return x.checked; }).map(function (x) { return x.value; });
    var rt = document.getElementById('rvText'); if (rt && rv) { rv.text = rt.value; vals.rv = rv; }
    try { if (st) sessionStorage.setItem(DK, JSON.stringify({ v: st.v, s: stage(), form: form, vals: vals })); } catch (x) { /* 저장 못 하면 이 화면에서만 */ }
  }
  function fill() {
    var v = vals[fKey()]; if (!v) return;
    ['note', 'want', 'code', 'an', 'ad', 'at', 'nm', 'cpf', 'addr'].forEach(function (id) { var e = document.getElementById(id); if (!e || v[id] == null || e.value === v[id]) return; if ((id === 'nm' || id === 'cpf' || id === 'addr') && form && form[id] != null) return; e.value = v[id]; if (id === 'want') { e.dataset.cents = Inp.moneyCents(v[id]); setTimeout(function () { if (document.activeElement !== e && e.dataset.selall) e.dispatchEvent(new Event('blur')); }, 0); }; });
    if (v.rm) [].forEach.call(document.querySelectorAll('.ans .chk input'), function (x) { x.checked = v.rm.indexOf(x.value) >= 0; });
    ['ad', 'at'].forEach(function (id) { if (v[id] && document.getElementById(id)) [].forEach.call(document.querySelectorAll('[data-pv=' + id + ']'), function (x) { x.classList.toggle('on', x.dataset.v === v[id]); }); });
  }
  function reload() { // 다시 연 페이지: 같은 판·같은 단계일 때만 되살림
    var d = null; try { d = JSON.parse(sessionStorage.getItem(DK) || 'null'); } catch (x) { /* */ }
    if (!d || !st || d.v !== st.v || d.s !== stage()) return;
    vals = d.vals || {}; form = d.form || null; if (vals.rv && !st.review) rv = vals.rv;
  }
  function sent() { form = null; vals = vals.rv ? { rv: vals.rv } : {}; try { sessionStorage.removeItem(DK); } catch (x) { /* */ } }
  function sheetEl() { return document.querySelector('.sheet-w'); }
  function depth() { return (sheetEl() ? 1 : 0) + (form && (form.type || form.alt || form.ask) ? 1 : 0); }
  function lsync() {
    if (going) return;
    var c = (history.state && history.state.oc) || 0, d = depth();
    if (d > c) for (var i = c + 1; i <= d; i++) history.pushState({ oc: i }, '');
    else if (d < c) { going = true; history.go(d - c); setTimeout(function () { going = false; }, 600); }
  }
  window.addEventListener('popstate', function (e) {
    var to = (e.state && e.state.oc) || 0;
    if (going) { going = false; if (to !== depth()) lsync(); return; }
    if (depth() < to) return lsync(); // 앞으로: 닫힌 것은 다시 열지 않음
    if (depth() > to && sheetEl()) sheetEl().remove();
    if (depth() > to) { grab(); if (form.ask) form.ask = false; else form = null; render(); grab(); }
  });
  app.addEventListener('input', function () { grab(); });
  app.addEventListener('change', function (e) { if (e.target.id !== 'olang') grab(); });
  app.addEventListener('click', function () { setTimeout(function () { if (st) grab(); }, 0); });

  // ---- [1229 KIL] 새 문서(v2): 약속한 내용 · 이대로 좋아요 / 바꾸고 싶어요 → 같은 화면에서 Pix → 영수증 ----
  function cap(x) { x = String(x || ''); return x.charAt(0).toUpperCase() + x.slice(1); }
  function isV2() { return !!(st && st.doc && st.doc.v2 && st.doc.kind === 'orc'); }
  function v2When(ms) { return new Date(ms).toLocaleString(Deal.L(L).loc, { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); }
  function v2Rows() {
    var d = st.doc, T = Deal.L(L);
    return [[T.work, d.lines.map(function (l) { return name(l) + (l.qty !== 1 ? ' × ' + String(l.qty).replace('.', ',') : ''); }).join(' · ')]].concat(Deal.rows(L, d.deal));
  }
  function v2Summary(t) {
    var T = Deal.L(L), d = st.doc;
    return '<dl class="v2-rows">' + v2Rows().map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') +
      (t.discount ? '<div><dt>' + esc(D().discount) + '</dt><dd>- ' + brl(t.discount) + '</dd></div>' : '') +
      (t.coupon ? '<div><dt>' + esc(D().coupon) + ' ' + esc(d.coupon.code) + '</dt><dd>- ' + brl(t.coupon) + '</dd></div>' : '') + '</dl>';
  }
  function v2Keep(t, title) {
    var T = Deal.L(L);
    return '<section class="card"><div class="row-b"><h2>' + esc(title) + '</h2><b>' + brl(t.total) + '</b></div>' + v2Summary(t) + '<button type="button" class="link" data-a="v2img">' + esc(T.saveImg) + '</button></section><p class="v2-memo">' + esc(T.memo) + '</p>';
  }
  function v2Block(t) {
    var d = st.doc, b = d.biz, T = Deal.L(L), lr = st.lastReply, fresh = lr && lr.ver === st.v, liked = fresh && lr.type === 'aceito';
    var paid = st.paid || {}, money = (d.deal || {}).money, lp = st.lastPago, title = Deal.rows(L, d.deal).length ? T.title : cap(D().kindName.orc);
    var okline = liked ? '<p class="v2-ok">✓ ' + esc(Deal.fill(T.liked, { d: v2When(lr.at) })) + '</p>' : '';
    if (paid.all) return '<section class="card cp-now"><p class="ok-big">✓ ' + esc(Deal.fill(T.gotAll, { b: who(b) })) + '</p><span class="huge">' + brl(t.total) + '</span><button type="button" class="btn full" data-a="receipt">' + esc(T.receipt) + '</button></section>' + okline + v2Keep(t, title);
    if (liked || paid.deposit) {
      var part = paid.deposit ? 'rest' : money === 'half' ? 'deposit' : 'all';
      var amt = part === 'deposit' ? t.deposit : part === 'rest' ? t.balance : t.total;
      var head = part === 'deposit' ? T.payHalf : part === 'rest' ? T.payRest : money === 'all' ? T.payAll : money === 'end' ? T.payEnd : T.payNow;
      var claimed = !!(lp && lp.at > (paid.deposit || 0) && (part === 'deposit' || lp.part !== 'deposit'));
      return okline + (paid.deposit ? '<p class="v2-ok">✓ ' + esc(Deal.fill(T.gotHalf, { b: who(b), v: brl(t.deposit) })) + '</p>' : '') +
        pixCard({ k: claimed ? P('cpWait', { b: who(b) }) : P('cpNow'), title: head, amount: amt, part: part, claimed: claimed, sub: part === 'deposit' ? Deal.fill(T.restLater, { v: brl(t.balance) }) : '' }) + v2Keep(t, title);
    }
    var asked = fresh && lr.type === 'mudar' ? lr.about || 'content' : '';
    var W = { date: T.cDate, price: T.cPrice, content: T.cContent };
    return '<section class="card cp-now v2-card"><h2>' + esc(title) + '</h2><span class="huge v2-total">' + brl(t.total) + '</span>' + v2Summary(t) +
      (asked ? '<p class="sent-line">' + esc(Deal.fill(T.sent, { w: W[asked].toLowerCase() })) + '</p>' : '') +
      (form && form.v2chg ? '<p class="v2-q">' + esc(T.what) + '</p><div class="v2-chg">' + ['date', 'price', 'content'].map(function (k) { return '<button type="button" class="btn ghost" data-a="v2about" data-v="' + k + '">' + esc(W[k]) + '</button>'; }).join('') + '</div><button type="button" class="link" data-a="v2back">' + esc(T.cancel) + '</button>'
        : '<button type="button" class="btn full" data-a="v2like">' + esc(T.like) + '</button>' + (asked ? '' : '<button type="button" class="btn ghost full" data-a="v2chg">' + esc(T.change) + '</button>')) +
      '</section><p class="v2-memo">' + esc(T.memo) + '</p>';
  }
  /** 두 사람이 똑같은 요약을 그림 한 장으로 */
  function v2Image() {
    var d = st.doc, b = d.biz, T = Deal.L(L), t = Calc.docTotals(d), lr = st.lastReply;
    var W = 720, c = document.createElement('canvas'), g = c.getContext('2d'), F = '"Inter","Malgun Gothic","Apple SD Gothic Neo",sans-serif';
    var rows = v2Rows();
    if (t.discount) rows.push([D().discount, '- ' + brl(t.discount)]);
    var wrap = function (s, max) { var out = [], line = ''; String(s).split(/( )/).forEach(function (w) { if (g.measureText(line + w).width <= max || !line) line += w; else { out.push(line.trim()); line = w; } while (g.measureText(line).width > max) { var i = line.length - 1; while (i > 1 && g.measureText(line.slice(0, i)).width > max) i--; out.push(line.slice(0, i)); line = line.slice(i); } }); if (line.trim()) out.push(line.trim()); return out; };
    g.font = '30px ' + F; var lines = rows.map(function (r) { return [r[0], wrap(r[1], W - 300)]; });
    var H = 400 + lines.reduce(function (a, r) { return a + Math.max(1, r[1].length) * 42 + 22; }, 0);
    c.width = W; c.height = H; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.fillStyle = '#0F766E'; g.fillRect(0, 0, W, 14);
    g.fillStyle = '#0B0F0D'; g.font = '700 38px ' + F; g.fillText(Deal.rows(L, d.deal).length ? T.title : cap(D().kindName.orc), 40, 80);
    g.font = '28px ' + F; g.fillStyle = '#5B635E'; g.fillText(wrap(who(b), W - 80)[0], 40, 126); g.fillText(Deal.fill(T.to, { n: d.client.nick }) + ' · ' + D().no + ' ' + d.num, 40, 164);
    g.fillStyle = '#0B0F0D'; g.font = '700 64px ' + F; g.fillText(brl(t.total), 40, 250);
    var y = 310;
    lines.forEach(function (r) { g.fillStyle = '#ECEEEA'; g.fillRect(40, y - 36, W - 80, 2); g.font = '28px ' + F; g.fillStyle = '#5B635E'; g.fillText(r[0], 40, y); g.fillStyle = '#0B0F0D'; g.font = '600 30px ' + F; g.textAlign = 'right'; r[1].forEach(function (l, i) { g.fillText(l, W - 40, y + i * 42); }); g.textAlign = 'left'; y += Math.max(1, r[1].length) * 42 + 22; });
    g.font = '28px ' + F; g.fillStyle = '#0E6B3E'; if (lr && lr.type === 'aceito' && lr.ver === st.v) g.fillText('✓ ' + Deal.fill(T.liked, { d: v2When(lr.at) }), 40, y + 6);
    g.font = '24px ' + F; g.fillStyle = '#5B635E'; g.fillText(T.memo, 40, H - 36);
    c.toBlob(function (blob) {
      var nm = 'orcapix-' + d.num + '.png', f = null; try { f = new File([blob], nm, { type: 'image/png' }); } catch (e) { /* nada */ }
      if (/iPhone|iPad|iPod/.test(navigator.userAgent) && f && navigator.canShare && navigator.canShare({ files: [f] })) return navigator.share({ files: [f] }).catch(function (e) { if (!e || e.name !== 'AbortError') open2(blob, nm); });
      open2(blob, nm);
    }, 'image/png');
  }

  function render() {
    if (!st) return;
    var d = st.doc, b = d.biz, t = Calc.docTotals(d), s = stage(), lr = st.lastReply, K = D();
    var h = langBar() + '<div class="o-url"><span>orcapix.duriup.com.br/o/' + esc(T.slice(0, 4)) + '…</span><button type="button" class="o-pdf" data-a="pdf">' + DL + esc(P('pdfDl')) + '</button></div>';
    // [M2.15-5] barra de passos sempre no orçamento: ver e responder → data e contrato → sinal (sem contrato / contrato junto: ajustada)
    var last = t.deposit ? P('cpS3') : P('cpS3b'), bar = null, cu = 0;
    if (early()) { var sg0 = st.signs || {}; cu = !sg0.client ? 0 : !st.contractDone ? 1 : 2; bar = [P('stepQC'), P('stepSigns'), last]; }
    else if (d.kind === 'orc' && st.noContract) { bar = [P('cpS1'), last]; cu = s >= 4 ? 1 : 0; }
    else if (d.kind === 'orc') { bar = [P('cpS1'), P('cpS2'), last]; cu = s === 1 ? 0 : s < 4 ? 1 : 2; }
    if (isV2()) bar = null; // [1229] 단계 막대 없음
    h += pageTitle(s); // [M2.27-4] 맨 위 가운데 화면 이름
    if (bar && !st.canceled) h += '<ol class="steps cp-steps">' + bar.map(function (x, i) { return '<li class="' + (i < cu ? 'done' : i === cu ? 'on' : '') + '"><span></span>' + (i + 1) + ' ' + esc(x) + '</li>'; }).join('') + '</ol>';
    if (d.kind !== 'rec' && !st.canceled) h += '<p class="o-fresh">' + esc(P('fresh')) + '</p>'; // [1228] 옛 메시지 링크로 열어도 최신
    h += '<main class="scroll">';
    if (st.canceled) h += '<section class="card"><h2>' + esc(P('canceled')) + '</h2><p class="mut">' + esc(P('canceledSub', { b: who(b) })) + '</p></section>';
    var act = '';
    if (!st.canceled && (d.kind === 'cob' || d.kind === 'rec')) act = moneyBlock(t); // [M2.9-7]
    else if (!st.canceled && isV2()) act = v2Block(t);
    else if (!st.canceled) {
      if (s === 1) act = answerBlock(lr);
      if (s === 2) act = dateBlock(t);
      if (s === 3) act = early() && form && form.type ? answerBlock(lr) : signBlock(t);
      if (s === 4) act = payBlock(t);
    }
    var orcFirst = !st.canceled; // [M2.15] orçamento / [M2.27-3] cobrança também: QR em cima (antes ficava embaixo dos itens, fora da tela) orçamento: "o que fazer agora" em cima, o orçamento embaixo
    if (orcFirst) h += act;
    var prev = st.prev && verV() ? st.prev.lines.reduce(function (m, l) { m[l.id] = l; return m; }, {}) : null;
    var now = d.lines.reduce(function (m, l) { m[l.id] = l; return m; }, {});
    if (isV2() && !st.canceled) h = h.replace('<main class="scroll">', '<main class="scroll"><div class="q-biz v2-biz"><span class="p-logo">' + (b.logo ? '<img src="' + esc(b.logo) + '" alt="">' : esc(ini(b.name))) + '</span><div><b>' + esc(b.name) + '</b><span>' + esc(Deal.fill(Deal.L(L).to, { n: d.client.nick })) + '</span></div></div>');
    else {
    h += '<section class="card"><div class="q-biz"><span class="p-logo">' + (b.logo ? '<img src="' + esc(b.logo) + '" alt="">' : esc(ini(b.name))) + '</span><div><b>' + esc(b.name) + '</b>' + (b.call && b.call !== b.name ? '<span class="q-call">' + esc(P('pfCall', { c: b.call })) + '</span>' : '') + '<span>' + esc([b.prof, b.city].filter(Boolean).join(' · ')) + '</span></div>' + ''  + '</div>' +
      '<div class="q-sum"><span class="mut sm">' + esc(P('hello', { n: d.client.nick })) + '<span class="q-meta"><span class="nw">' + esc(K.kindName[d.kind] || '') + ' ' + esc(K.no) + ' ' + esc(d.num) + '</span>' + (verV() ? ' · <span class="nw">' + esc(P('version', { v: st.v })) + '</span>' : '') + '</span></span><span class="huge">' + brl(t.total) + '</span>' +
      (d.kind === 'cob' || d.kind === 'rec' ? '' : '<span class="mut sm">' + (d.validDays ? esc(P('validUntil', { d: dshort(d.createdAt + d.validDays * 86400000) })) + ' · ' : '') + esc(t.deposit ? P('depositAfter', { v: brl(t.deposit) }) : P('noDeposit')) + '</span>') + '</div>' +
      (orcFirst && d.kind === 'orc' && s === 1 && !prev ? '<details class="cp-items"><summary>' + esc(P('cpItems', { n: d.lines.length })) + '</summary>' : '') +
      '<div class="q-lines">' + d.lines.map(function (l) {
        var p = prev && prev[l.id], tag = prev ? (!p ? P('new') : (p.qty !== l.qty || p.price !== l.price) ? P('lineChanged') : '') : ''; // [M2.9] antes P('changed') — a mesma chave virou o aviso de "assine de novo" no M2.7
        return '<div class="' + (tag ? 'chg' : '') + '"><span>' + esc(name(l)) + (l.qty !== 1 ? ' × ' + String(l.qty).replace('.', ',') : '') + (tag ? ' <small>' + esc(tag) + '</small>' : '') + '</span><span>' + money(Calc.lineAmount(l.qty, l.price)) + '</span></div>';
      }).join('') + (prev ? st.prev.lines.filter(function (l) { return !now[l.id]; }).map(function (l) { return '<div class="gone"><span>' + esc(name(l)) + ' <small>' + esc(P('removed')) + '</small></span><span>' + money(Calc.lineAmount(l.qty, l.price)) + '</span></div>'; }).join('') : '') +
      (t.discount ? '<div><span>' + esc(K.discount) + '</span><span>- ' + money(t.discount) + '</span></div>' : '') +
      (t.coupon ? '<div class="cpn"><span>' + esc(K.coupon) + ' ' + esc(d.coupon.code) + '</span><span>- ' + money(t.coupon) + '</span></div>' : '') + '</div>' +
      (orcFirst && d.kind === 'orc' && s === 1 && !prev ? '</details>' : '') +
      (d.notes ? '<p class="mut sm" style="margin:0;white-space:pre-line">' + esc(d.notes) + '</p>' : '') +
      '</section>';
    }
    if (!orcFirst) h += act;
    if (!st.canceled && !d.v2 && (s === 1 || s === 2) && d.kind === 'orc') h += draftBlock(t); // [M2.13-A3] "Ver minuta" (sem assinatura)
    if (!st.canceled && st.paid && st.paid.all) h += reviewBlock(); // [M2.18-4]
    if (!st.canceled) h = h.replace('<!--push-->', '') + pushBlock(); // [M2.16-4a]
    if (!st.canceled) h += linksBlock(); // [M2.18] página do profissional · achar profissionais · cadastrar
    h += '</main><footer class="o-foot"><span class="f-l">' + esc(P('payDirect', { b: who(b) })) + '</span><span class="f-l"><a href="../buscar/?src=orca-cliente">' + esc(P('findPros')) + '</a> · <a href="../?src=orca-cliente">' + esc(P('register')) + '</a></span><span class="f-l"><a href="../privacidade/">' + esc(P('privacy')) + '</a> · <a href="https://duriup.com.br/apps/orcapix/?src=orca-sobre-o" target="_blank" rel="noopener">' + esc(P('aboutApp')) + '</a> · ' + esc(P('madeWith')) + '</span></footer>'; // [M2.10-3] GA aqui também → link da política
    app.innerHTML = h;
    var pad = document.getElementById('pad'); if (pad) { initPad(pad); if (keepSig) { var im = new Image(); im.onload = function () { pad.getContext('2d').drawImage(im, 0, 0, pad.width, pad.height); padOk = true; }; im.src = keepSig; } }
    var cpf = document.getElementById('cpf'); if (cpf) Inp.maskWith(cpf, form && form.pj ? Inp.cnpjText : (form && form.pj === false ? Inp.cpfText : (st.schedule && st.schedule.prefill && st.schedule.prefill.doc && st.schedule.prefill.doc.length === 14 ? Inp.cnpjText : Inp.cpfText)));
    var w = document.getElementById('want'); if (w) Inp.moneyMask(w);
    fill(); mountPdf(); lsync();
    newsMark(); pushKeep(); adBand();
  }
  // ---- [M2.24-5 → 1230] 내용 맨 아래 띠(화면에 띄우면 'Já paguei' 를 가렸음): OrçaPix 소개 → 홈. 닫으면 이번 화면만(다시 열면 또). 바깥 광고 없음 ----
  var adGone = false;
  function adBand() {
    if (adGone) return;
    var old = document.getElementById('oad'); if (old) old.remove(); // 언어를 바꾸면 글도 다시(처음 그린 언어로 남았음)
    var a = document.createElement('div'); a.id = 'oad'; a.className = 'o-ad';
    a.innerHTML = '<a class="ad" href="../?src=orca-cliente-ad" target="_blank" rel="noopener"><img src="../icons/icon-192.png" alt=""><span class="ad-t"><b>' + esc(P(st && st.doc && st.doc.kind && st.doc.kind !== 'orc' ? 'adT2' : 'adT')) + '</b><span>' + esc(P('adS')) + '</span></span><span class="o-ad-go">' + esc(P('adGo')) + ' ›</span></a><button type="button" class="o-ad-x" aria-label="' + esc(P('updX')) + '">×</button>';
    a.querySelector('.o-ad-x').onclick = function () { adGone = true; a.remove(); };
    a.querySelector('a').onclick = function () { try { if (window.gtag) gtag('event', 'client_ad_click', { prof: (st && st.doc && st.doc.profId) || '' }); } catch (e) { /* sem GA */ } };
    app.appendChild(a);
  }
  // ---- [M2.16-3] "Novidade": o que o profissional mandou desde a última vez que você abriu fica em outra cor, piscando ----
  var newsT = null;
  function newsMark() {
    if (!st || !window.OPush) return;
    var now = OPush.sig(st), prev = ls('orcapix.seenSig.' + T), k = prev ? OPush.what(prev, now) : firstNews(now);
    if (!k) { if (!prev) ls('orcapix.seenSig.' + T, now); return; }
    // [M2.17] antes: um selinho "← Novidade" piscando de lado (parecia botão e não fazia nada). Agora a novidade é o topo do próprio
    // cartão "O que fazer agora": título + o que mudou + seta para baixo; tocar leva ao botão do que fazer.
    var okb = document.querySelector('.ok-big'), c = (k === 'cnPaid' && okb && okb.closest('.card')) || document.querySelector('.cp-now') || (okb && okb.closest('.card')) || document.querySelector('main .card'), // [M2.23-1] 영수증·입금 확인이 새로 왔으면 그 상자를 주황으로
      hk = k.replace(/^cn/, 'cnh'), dk = k.replace(/^cn/, 'cnd');
    if ((dk === 'cndSign' || dk === 'cndNoCt') && !Calc.docTotals(st.doc).deposit) dk += '0'; // [1228] 선금 없는 견적
    if (c && !c.querySelector('.news-h')) {
      c.classList.add('news');
      c.insertAdjacentHTML('afterbegin', '<button type="button" class="news-h" data-a="newsgo"><span class="news-b"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>' + esc(P('cnews')) + '</span>' +
        '<b>' + esc(P(hk, { b: who(st.doc.biz), v: st.v })) + '</b><span>' + esc(P(dk)) + '</span>' + (c.querySelector('.btn') ? '<span class="news-go">' + esc(P('cnGo')) + ' ↓</span>' : '') + '</button>');
    }
    var seen = function () { ls('orcapix.seenSig.' + T, OPush.sig(st)); var b = document.querySelector('.news-b'); if (b) b.classList.add('still'); document.removeEventListener('pointerdown', seen, true); };
    clearTimeout(newsT); newsT = setTimeout(seen, 8000); document.addEventListener('pointerdown', seen, true);
  }
  /** [M2.24-3] 처음 여는 링크: 전에는 처음 연 화면은 늘 "본 것"으로 쳐서, 영수증·입금 확인 링크를 처음 열면 초록으로만 보였음.
   * 업체가 보낸 소식(영수증·입금 확인·업체 서명·계약 변경·새 판)이 이미 있으면 처음 열 때도 주황 */
  function firstNews(n) {
    if (n.ra && n.paid.indexOf('"all"') < 0) return 'cnRest'; // [M2.27-3] 잔금 요청 링크를 처음 열 때
    if (st.doc.kind === 'rec' || n.paid !== 'null') return 'cnPaid';
    if (n.own) return 'cnSign';
    if (n.cv > 1) return 'cnCt';
    if (n.v > 1 && verV()) return OPush.verKey(n);
    if (n.nc) return 'cnNoCt';
    return null;
  }
  // ---- [M2.16-4a] avisos no celular do cliente (opcional). O pedido de permissão só aparece depois do botão ----
  function acted() { return !!(st && (st.lastReply || st.schedAns || (st.signs && st.signs.client) || st.lastPago)); }
  function iosNoPush() { var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); return ios && !(navigator.standalone || matchMedia('(display-mode: standalone)').matches); }
  function iosOld() { var m = /OS (\d+)_(\d+)/.exec(navigator.userAgent); return !!m && +m[1] + m[2] / 100 < 16.04; } // [아이폰 1222] 웹 알림은 iOS 16.4 부터
  function pushBlock() {
    if (!acted()) return '';
    var b = who(st.doc.biz), on = ls('orcapix.cpush.' + T);
    if (on && typeof Notification !== 'undefined' && Notification.permission === 'granted') return '<section class="card cpush on tb-row"><div class="tb-t"><b>' + esc(P('cpushOnT')) + '</b><span>' + esc(P('cpushOnS', { b: b })) + '</span></div><button type="button" class="link" data-a="cpushOff">' + esc(P('cpushOff')) + '</button></section>';
    if (iosNoPush()) return ls('orcapix.cpushNo.' + T) ? '' : '<section class="card cpush"><p class="mut sm">' + esc(P(iosOld() ? 'cpushIosOld' : 'cpushIos')) + '</p><button type="button" class="link" data-a="cpushLater">' + esc(P('cpushLater')) + '</button></section>';
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || typeof Notification === 'undefined' || ls('orcapix.cpushNo.' + T)) return '';
    if (Notification.permission === 'denied') return '<section class="card cpush"><p class="mut sm">' + esc(P('cpushNo')) + '</p></section>';
    return '<section class="card cpush"><b>' + esc(P('cpushQ', { b: b })) + '</b><p class="mut sm">' + esc(P('cpushSub')) + '</p><div class="row"><button type="button" class="btn ghost grow" data-a="cpush">' + esc(P('cpushBtn')) + '</button><button type="button" class="pill gray" data-a="cpushLater">' + esc(P('cpushLater')) + '</button></div></section>';
  }
  function b64u(x) { var p = '='.repeat((4 - x.length % 4) % 4), r = atob((x + p).replace(/-/g, '+').replace(/_/g, '/')), o = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) o[i] = r.charCodeAt(i); return o; }
  function pushOn(btn) {
    if (btn) btn.disabled = true;
    Notification.requestPermission().then(function (perm) {
      if (perm !== 'granted') throw { code: 'denied' };
      return Promise.all([navigator.serviceWorker.register('sw.js', { scope: './' }).then(function () { return navigator.serviceWorker.ready; }), Api.pushKey()]);
    }).then(function (x) {
      return x[0].pushManager.getSubscription().then(function (old) { return old || x[0].pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(x[1].key) }); });
    }).then(function (sub) { return Api.csub(T, sub.toJSON()); }).then(function () {
      ls('orcapix.cpush.' + T, 1); return pushKeep(true);
    }).then(function () { render(); toast('ok', P('cpushOn', { b: who(st.doc.biz) })); }, function (e) {
      if (btn) btn.disabled = false;
      toast(e && e.code === 'denied' ? 'warn' : 'err', e && e.code === 'denied' ? P('cpushNo') : P('cpushFail'));
    });
  }
  function pushOff() {
    (navigator.serviceWorker.getRegistration('./') || Promise.resolve(null)).then(function (r) { return r && r.pushManager.getSubscription(); }).then(function (sub) {
      if (sub) Api.csub(T, sub.toJSON(), true).catch(function () {});
      ls('orcapix.cpush.' + T, null); if (window.OPush) OPush.del(T).catch(function () {});
      render();
    });
  }
  /** com avisos ligados: guarda o "resumo" atual — o service worker só avisa do que mudar depois disto */
  function pushKeep(force) {
    if (!window.OPush || !(force || ls('orcapix.cpush.' + T))) return Promise.resolve();
    return OPush.put({ t: T, b: who(st.doc.biz), L: L, base: Api.BASE, sig: OPush.sig(st) }).catch(function () {});
  }
  /** [M2.13-A3] contrato que ainda não vale: só para ler antes (sem datas combinadas, sem assinatura) */
  function draftBlock(t) {
    var h = '<section class="card draft"><button type="button" class="btn ghost full" data-a="draft">' + esc(showDraft ? P('hideDraft') : P('viewDraft')) + '</button>';
    if (showDraft) h += '<span class="draft-b">' + esc(P('draftBadge')) + '</span><p class="mut sm">' + esc(P('draftSub')) + '</p>' + ctHtml(Contract.build({ doc: st.doc, totals: t, schedule: st.schedule, brl: brl, clientName: '', version: verV() || 1, lang: L }));
    return h + '</section>';
  }

  var REPLIES = ['caro', 'negociar', 'mudar', 'pensando', 'comparando'];
  function answerBlock(lr) {
    var d = st.doc, r = D().page.r;
    if (form && form.type === 'cupom') return '<section class="card ans"><h1>' + esc(P('couponTitle')) + '</h1><p>' + esc(P('couponSub')) + '</p>' +
      '<label>' + esc(P('couponLbl')) + '<input id="code" maxlength="20" autocapitalize="characters" placeholder="ORCA7K2M"></label>' +
      '<div class="row"><button type="button" class="pill gray" data-a="cancelForm">' + esc(P('back')) + '</button><button type="button" class="btn grow" data-a="sendCode">' + esc(P('sendCode')) + '</button></div></section>';
    if (form && form.type === 'mudar') return changeBlock();
    if (form) {
      var money0 = form.type === 'caro' || form.type === 'negociar', q = D().page.quick || DOC_T.pt.page.quick;
      return '<section class="card ans"><h1>' + esc(r[form.type]) + '</h1>' +
        (money0 ? '<span class="mut sm">' + esc(P('fairPrice')) + '</span><div class="chips">' + [5, 10, 15, 20].map(function (p) { var v = Math.round(Calc.docTotals(d).total * (100 - p) / 100); return '<button type="button" class="chip-s" data-want="' + v + '">−' + p + '% · ' + brl(v) + '</button>'; }).join('') + '</div><label>' + esc(P('otherValue')) + '<input id="want" placeholder="0,00"></label>' : '') +
        (form.type !== 'pensando' && form.type !== 'comparando' ? '<span class="mut sm">' + esc(P('removeQ')) + '</span>' + d.lines.map(function (l) { return '<label class="chk"><input type="checkbox" value="' + esc(l.id) + '"> ' + esc(name(l)) + ' · ' + money(Calc.lineAmount(l.qty, l.price)) + '</label>'; }).join('') : '') +
        '<span class="mut sm">' + esc(P('noteLbl')) + '</span><div class="chips">' + q.map(function (x, i) { return '<button type="button" class="chip-s" data-qn="' + i + '">' + esc(x) + '</button>'; }).join('') + '</div>' +
        '<label><textarea id="note" maxlength="300" rows="2" placeholder="' + esc(P('notePh')) + '"></textarea></label>' +
        '<div class="row"><button type="button" class="pill gray" data-a="cancelForm">' + esc(P('back')) + '</button><button type="button" class="btn grow" data-a="sendForm">' + esc(P('sendReply')) + '</button></div></section>';
    }
    var t0 = Calc.docTotals(d), replied = lr && lr.ver === st.v, b = d.biz;
    var opts = '<details class="cp-more"' + (replied ? '' : '') + '><summary class="btn ghost full">' + esc(P('cpChange')) + '</summary><span class="mut sm">' + esc(P('cpPick')) + '</span><div class="ans-grid">' +
      ['mudar', 'caro', 'negociar', 'comparando'].map(function (x) { return '<button type="button" data-r="' + x + '">' + esc(r[x]) + '</button>'; }).join('') + '</div>' +
      (d.coupon ? '' : '<button type="button" class="link" data-r="cupom">' + esc(P('haveCoupon')) + '</button>') + '</details>';
    if (replied) return '<section class="card ans cp-now wait"><span class="cp-k">' + esc(P('cpWait', { b: who(b) })) + '</span><p class="ok-b" style="align-self:flex-start">' + esc(P('youReplied', { r: r[lr.type] || lr.type })) + '</p><p class="mut">' + esc(P('cpWaitReply', { b: who(b) })) + '</p>' +
      '<button type="button" class="btn full" data-r="aceito">' + esc(P('cpYes')) + '</button>' + opts + '</section>';
    return '<section class="card ans cp-now"><span class="cp-k">' + esc(P('cpNow')) + '</span><h1>' + esc(P('cpH1', { n: d.client.nick })) + '</h1>' +
      '<div class="row-b cp-tot"><span class="mut">' + esc(P('cpTotal')) + '</span><b>' + brl(t0.total) + '</b></div>' +
      '<button type="button" class="btn full" data-r="aceito">' + esc(P('cpYes')) + '</button>' + opts +
      '<button type="button" class="link cp-think" data-r="pensando">' + esc(P('cpThink')) + '</button>' +
      '<p class="mut sm cp-next">' + esc(t0.deposit ? P('cpNext', { v: brl(t0.deposit) }) : P('cpNextNoDep')) + '</p></section>';
  }
  function changeBlock() {
    var d = st.doc, q = form.qty || (form.qty = {}), rm = form.rm || (form.rm = {});
    var lines = d.lines.map(function (l) { var n = rm[l.id] ? 0 : (q[l.id] != null ? q[l.id] : l.qty); return { l: l, n: n }; });
    var newTot = Calc.docTotals(Object.assign({}, d, { lines: lines.filter(function (x) { return x.n > 0; }).map(function (x) { return Object.assign({}, x.l, { qty: x.n }); }) })).total;
    return '<section class="card ans"><h1>' + esc(P('qtyTitle')) + '</h1><p class="mut sm">' + esc(P('qtySub')) + '</p><div class="chg-lines">' + lines.map(function (x) {
      var l = x.l, off = x.n === 0, ch = !off && x.n !== l.qty;
      return '<div class="chg-l' + (off ? ' off' : ch ? ' ch' : '') + '"><div class="cl-t"><b>' + esc(name(l)) + '</b><span class="mut sm">' + money(l.price) + ' · ' + (off ? esc(P('removed')) : money(Calc.lineAmount(x.n, l.price))) + '</span></div>' +
        (off ? '<button type="button" class="pill gray" data-a="ln" data-id="' + esc(l.id) + '" data-op="back">' + esc(P('putBack')) + '</button>'
          : '<div class="step"><button type="button" data-a="ln" data-id="' + esc(l.id) + '" data-op="-" aria-label="−">−</button><span class="qn">' + String(x.n).replace('.', ',') + '</span><button type="button" data-a="ln" data-id="' + esc(l.id) + '" data-op="+" aria-label="+">+</button></div><button type="button" class="link sm" data-a="ln" data-id="' + esc(l.id) + '" data-op="rm">' + esc(P('removeItem')) + '</button>') + '</div>';
    }).join('') + '</div><div class="row-b new-tot"><span>' + esc(P('newTotal')) + '</span><b>' + brl(newTot) + '</b></div>' +
      '<label>' + esc(P('otherValue')) + '<input id="want" inputmode="numeric" placeholder="0,00" value="' + esc(form.want ? Inp.moneyText(form.want) : '') + '"></label>' +
      '<label>' + esc(P('noteLbl')) + '<textarea id="note" maxlength="300" rows="2" placeholder="' + esc(P('notePh')) + '">' + esc(form.note || '') + '</textarea></label>' +
      '<div class="row"><button type="button" class="pill gray" data-a="cancelForm">' + esc(P('back')) + '</button><button type="button" class="btn grow" data-a="sendChange">' + esc(P('sendChange')) + '</button></div></section>';
  }
  /** [M2.9-7] Cobrança Pix (a receber) e Recibo (já recebido) — o cliente nunca marca "pago"; só avisa "Já paguei" */
  function moneyBlock(t) {
    var d = st.doc, b = d.biz, paid = st.paid && st.paid.all, claimed = st.lastPago && st.lastPago.ver === st.v;
    if (d.kind === 'rec' || paid) return '<section class="card"><div class="row-b"><h2>' + esc(P('recTitle')) + '</h2><span class="ok-b">' + esc(D().paid || 'PAGO') + '</span></div><p class="ok-big">✓ ' + esc(P(d.kind === 'rec' ? 'recPaid' : 'paidOk', { b: who(b), v: brl(t.total) })) + '</p><button type="button" class="btn ghost" data-a="receipt">' + esc(P('receiptDl')) + '</button></section>';
    return pixCard({ k: claimed ? P('cpWait', { b: who(b) }) : P('cpNow'), from: P('cobFrom', { b: who(b) }), title: P('cobTitle'), amount: t.total, part: 'all', claimed: claimed }) +
      '<section class="card how"><h2>' + esc(P('howPay')) + '</h2><ol><li>' + esc(P('howPay1')) + '</li><li>' + esc(P('howPay2')) + '</li><li>' + esc(P('howPay3')) + '</li></ol></section>';
  }
  /** [M2.27-3] 낼 돈 카드 하나: 누구에게 · 금액 크게 · QR · Pix 코드 복사 · "이미 냈어요" (빠른 청구·잔금이 같이 씀) */
  function pixCard(o) {
    var d = st.doc, b = d.biz, pl = PdfDoc.pixPayload(d, o.amount);
    return '<section class="card pix-q cp-now' + (o.quiet ? ' quiet' : '') + '"><span class="cp-k">' + esc(o.k) + '</span>' + (o.from ? '<b class="pq-from">' + esc(o.from) + '</b>' : '') +
      '<h2>' + esc(o.title) + '</h2><span class="huge pq-amt">' + brl(o.amount) + '</span>' + (o.sub ? '<p class="mut sm" style="margin:0">' + esc(o.sub) + '</p>' : '') +
      (pl ? '<img alt="QR Code Pix" src="' + PdfDoc.qrPng(pl, 440) + '"><span class="mut sm">' + esc(P('keyOf', { k: Pix.display(b.pix), b: b.name })) + '</span><textarea id="cc" readonly>' + esc(pl) + '</textarea><button type="button" class="btn full" data-a="copy">' + esc(P('copyPix')) + '</button>' : '<p class="warn-box">' + esc(P('noPix', { b: who(b) })) + '</p>') +
      (o.claimed ? '<p class="ok-b" style="align-self:flex-start">' + esc(P('paidWait', { b: who(b) })) + '</p>' : '<span class="mut sm">' + esc(P('iPaidSub', { b: who(b) })) + '</span><button type="button" class="btn ghost full" data-a="ipaid" data-part="' + o.part + '">' + esc(P('iPaid')) + '</button>') + '</section>';
  }
  /** [M2.9-5] contrato inteiro na página quando os dois assinaram (PDF fica num botão pequeno em cima) */
  function contractFull(t) {
    var sg = st.signs || {}, K = D().contract;
    var parts = Contract.build({ doc: st.doc, totals: t, schedule: st.schedule, brl: brl, clientName: sg.client && sg.client.name, clientCpf: sg.client && sg.client.cpf, clientAddr: sg.client && sg.client.addr, version: verV() || 1, lang: L });
    var sig = function (x, who) { return x ? '<div class="sig-box">' + (x.sig ? '<img src="' + esc(x.sig) + '" alt="">' : '') + '<b>' + esc(who) + ' · ' + esc(x.name || '') + '</b><span>' + esc(PdfDoc.fill((D().contract || {}).signedAt || '{d}', { d: new Date(x.at).toLocaleString(D().loc, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) })) + '</span></div>' : ''; }; // [M2.20] 이름은 위 줄에 있으니 날짜만
    return '<section class="card contract-full"><div class="row-b"><h2>' + esc(P('contractFull')) + '</h2><button type="button" class="pill gray" data-a="contract">' + DL + 'PDF</button></div>' + ctHtml(parts) +
      '<div class="sig-row">' + sig(sg.client, K.client_l) + sig(sg.owner && Object.assign({}, sg.owner, { name: sg.owner.name || st.doc.biz.name }), K.contractor_l) + '</div></section>';
  }
  /** [M2.9-4] pedir alteração no contrato: chips + nota */
  function askBlock() {
    var w = form.what || (form.what = {});
    return '<section class="card ans"><h2>' + esc(P('askWhat')) + '</h2><div class="chips">' + ['data', 'prazo', 'pagamento', 'outro'].map(function (k) { return '<button type="button" class="chip-s' + (w[k] ? ' on' : '') + '" data-a="cw" data-v="' + k + '">' + esc(P({ data: 'cData', prazo: 'cPrazo', pagamento: 'cPag', outro: 'cOutro' }[k])) + '</button>'; }).join('') + '</div><p class="err" id="e_what"></p>' +
      '<label><textarea id="note" maxlength="300" rows="2" placeholder="' + esc(P('notePh')) + '">' + esc(form.note || '') + '</textarea></label>' +
      '<div class="row"><button type="button" class="pill gray" data-a="askCancel">' + esc(P('back')) + '</button><button type="button" class="btn grow" data-a="askSend">' + esc(P('askSend')) + '</button></div></section>';
  }
  /** o que mudou na versão nova do contrato */
  function cvChanges() {
    var s = st.schedule || {}, pv = s.prev; if (!pv || !(s.cv > 1)) return '';
    var K = D(), ch = [];
    if (pv.start !== s.start) ch.push(P('start') + ': ' + Contract.fmtDate(s.start, L));
    if ((pv.dlv || '') !== (s.dlv || '') && s.dlv) ch.push(P('dlvLbl') + ': ' + P('dlv_' + s.dlv));
    if (!gm() && pv.days !== s.days) ch.push(P('duration') + ': ' + s.days + ' ' + (s.days === 1 ? K.date.day : K.date.days));
    if (pv.pay !== s.pay) ch.push(P('cPag') + ': ' + ((K.contract.pay || {})[s.pay] || s.pay));
    if ((pv.terms || '') !== (s.terms || '')) ch.push(P('cTerms') + ': ' + (s.terms || '—'));
    if (JSON.stringify(pv.ct || null) !== JSON.stringify(s.ct || null)) ch.push(P('contract')); // [M2.13-B2] cláusulas mudaram
    return '<div class="warn-box cv-box"><b>' + esc(P('cUpdated')) + '</b>' + ch.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>';
  }
  function saveChange() { var w = document.getElementById('want'), n = document.getElementById('note'); if (w) form.want = +w.dataset.cents || null; if (n) form.note = n.value; }
  function iso(ms) { var d = new Date(ms); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function altChips() {
    var days = [];
    for (var i = 1; i <= 8; i++) { var ms = Date.now() + i * 86400000; days.push('<button type="button" class="chip-s" data-pv="ad" data-v="' + iso(ms) + '">' + esc(i === 1 ? P('tomorrow') : new Date(ms).toLocaleDateString(D().loc, { weekday: 'short' }).replace('.', '')) + ' ' + dshort(ms) + '</button>'); }
    return '<span class="mut sm">' + esc(P('otherDateLbl')) + '</span><div class="chips">' + days.join('') + '<label class="chip-s other">' + esc(P('otherLbl')) + '<input type="date" id="ad" min="' + iso(Date.now()) + '"></label></div>' + (gm() ? '' :
      '<span class="mut sm">' + esc(P('hour')) + '</span><div class="chips">' + ['07:00', '08:00', '09:00', '13:00', '14:00'].map(function (x) { return '<button type="button" class="chip-s' + (x === '08:00' ? ' on' : '') + '" data-pv="at" data-v="' + x + '">' + x + '</button>'; }).join('') +
      '<label class="chip-s other">' + esc(P('otherLbl')) + '<input type="time" id="at" value="08:00" step="900"></label></div>');
  }
  function dateBlock(t) {
    var s = st.schedule, a = st.schedAns, b = st.doc.biz;
    if (!s) return '<section class="card cp-now wait"><span class="cp-k">' + esc(P('cpWait', { b: who(b) })) + '</span><h2>' + esc(P('accepted')) + '</h2><p class="mut">' + esc(P('waitDate', { b: who(b) })) + '</p></section>';
    if (a && !a.ok) return '<section class="card cp-now wait"><span class="cp-k">' + esc(P('cpWait', { b: who(b) })) + '</span><h2>' + esc(P('askedOther')) + '</h2><p class="mut">' + (a.alt ? esc(Contract.fmtDate(a.alt, L)) + '. ' : '') + esc(P('waitAnswer', { b: who(b) })) + '</p></section>';
    return '<section class="card cp-now"><span class="cp-k">' + esc(P('cpNow')) + '</span><div class="row-b"><h2>' + esc(P('proposed')) + '</h2></div>' + kvs(t) +
      '<button type="button" class="btn" data-a="dateOk">' + esc(P('confirmDate')) + '</button>' +
      (form && form.alt ? altChips() + '<label>' + esc(P('noteLbl')) + '<input id="an" maxlength="300"></label><button type="button" class="btn ghost" data-a="dateAlt">' + esc(P('askDate')) + '</button>'
        : '<button type="button" class="pill gray" data-a="showAlt">' + esc(P('otherDate')) + '</button>') + '</section>';
  }
  function kvs(t, ok) {
    var s = st.schedule, K = D();
    return (ok ? '<div class="row-b"><h2>' + esc(P('agreed')) + '</h2><span class="ok-b">' + esc(P('confirmed')) + '</span></div>' : '') +
      '<div class="kv"><span>' + esc(P('start')) + '</span><b>' + esc(Contract.fmtDate(s.start, L)) + '</b></div>' + (gm() ? '<div class="kv"><span>' + esc(P('dlvLbl')) + '</span><b>' + esc(P('dlv_' + (s.dlv || 'ship'))) + '</b></div>' : st.doc.profId === 'criador' ? '' : '<div class="kv"><span>' + esc(P('duration')) + '</span><b>' + s.days + ' ' + esc(s.days === 1 ? K.date.day : K.date.days) + '</b></div>') + // [M2.13] criador não escolhe duração
      '<div class="kv"><span>' + esc(P('value')) + (verV() ? ' (' + esc(P('version', { v: st.v })) + ')' : '') + '</span><b>' + brl(t.total) + '</b></div>' +
      (t.deposit ? '<div class="kv"><span>' + esc(P('depositAfterSign')) + '</span><b>' + brl(t.deposit) + '</b></div>' : '') +
      '<div class="kv"><span>' + esc(P(prepay() ? 'restPre' : 'restEnd')) + '</span><b>' + brl(t.balance) + ' · ' + esc((K.contract.pay || {})[s.pay] || 'Pix') + '</b></div>';
  }
  /** dados digitados (ou já preenchidos pelo profissional) — guardados no form para não sumirem a cada redesenho */
  function saveForm() {
    var g = function (id) { var e = document.getElementById(id); return e ? e.value : undefined; };
    form = form || {};
    ['nm', 'cpf', 'addr'].forEach(function (k) { var v = g(k); if (v !== undefined) form[k] = v; });
    var ok = document.getElementById('dok'); if (ok) form.ok = ok.checked;
    var ag = document.getElementById('agr'); if (ag) form.agr = ag.checked;
    var s = sigData(); if (s) keepSig = s;
  }
  function signBlock(t) {
    var sg = st.signs || {}, b = st.doc.biz, pf = st.schedule && st.schedule.prefill, f = form || {};
    var pj = f.pj != null ? f.pj : !!(pf && pf.doc && pf.doc.length === 14);
    var nm0 = f.nm != null ? f.nm : (pf && pf.name) || '', doc0 = f.cpf != null ? f.cpf : (pf && pf.doc ? Inp.docText(pf.doc) : ''), ad0 = f.addr != null ? f.addr : (pf && pf.addr) || '';
    var ea = early(), rd = f.read != null ? f.read : ea; // [M2.13-A2] contrato junto: o texto já vem aberto, embaixo do orçamento
    var h = (ea ? '<section class="card cp-now"><span class="cp-k">' + esc(sg.client ? P('cpWait', { b: who(b) }) : P('cpNow')) + '</span><h2>' + esc(sg.client ? P('signedLock', { b: who(b) }) : P('ctReadSign')) + '</h2>' + (sg.client ? '' : '<p class="mut sm">' + esc(P('ctReadSignSub')) + '</p>') + kvs(t) + '</section>' : '<section class="card">' + kvs(t, true) + '</section>') +
      '<section class="card' + (ea ? '' : ' cp-now') + '">' + (ea ? '' : '<span class="cp-k">' + esc(sg.client ? P('cpWait', { b: who(b) }) : P('cpNow')) + '</span>') + '<div class="row-b"><h2>' + esc(P('contract')) + '</h2><button type="button" class="link" data-a="read">' + esc(rd ? P('close') : P('readContract')) + '</button></div>';
    if (rd) h += ctHtml(Contract.build({ doc: st.doc, totals: t, schedule: st.schedule, brl: brl, clientName: sg.client ? sg.client.name : nm0, clientCpf: sg.client ? sg.client.cpf : doc0, clientAddr: sg.client ? sg.client.addr : ad0, version: verV() || 1, lang: L }));
    if (form && form.ask) return h + '</section>' + askBlock();
    var askBtn = '<button type="button" class="link" data-a="askOpen">' + esc(P('askContract')) + '</button>';
    if (sg.client) return h + '<p class="sent-line">✓ ' + esc(P('signedLock', { b: who(b) })) + '</p><p class="mut sm">' + esc(P('signedLockSub', { b: who(b) })) + ' ' + esc(P(t.deposit ? 'signedWaitSub' : 'signedWaitSub0', { b: who(b) })) + '</p></section>'; // [M2.27-1] 서명 = 잠금: "바꿔 달라고 하기" 없음
    if (isOwn()) h += '<label class="chk big agree"><input type="checkbox" id="agr"' + (f.agr ? ' checked' : '') + '> ' + esc(P('agree')) + '</label><p class="err" id="e_agr"></p>'; // [M2.13-B3] contrato do profissional: "Li e concordo" 
    h += cvChanges();
    if (ls('orcapix.signed.' + T)) h += '<p class="warn-box">' + esc(P('changed')) + '</p>';
    if (pf && !f.fix) {
      // [M2.7-6] o profissional já preencheu: o cliente só confere e assina
      var noNm = !pfName(pf);
      h += '<div class="mydata"><b>' + esc(P('yourData')) + '</b>' + (noNm ? '<label>' + esc(pf.doc && pf.doc.length === 14 ? P('companyName') : P('fullName')) + '<input id="nm" maxlength="80" autocomplete="name" value="' + esc(f.nm || '') + '"></label><p class="hint" id="h_nm"></p><p class="err" id="e_nm"></p>' : '<span>' + esc(pf.name) + '</span>') + (pf.doc ? '<span>' + esc((pf.doc.length === 14 ? 'CNPJ ' : 'CPF ') + Inp.docText(pf.doc)) + '</span>' : '') + (pf.addr ? '<span>' + esc(pf.addr) + '</span>' : '') +
        '<label class="chk big"><input type="checkbox" id="dok"' + (f.ok ? ' checked' : '') + '> ' + esc(P('dataOk')) + '</label><p class="err" id="e_ok"></p><button type="button" class="pill gray" data-a="fix">' + esc(P('fix')) + '</button></div>';
    } else {
      h += '<label>' + esc(pj ? P('companyName') : P('fullName')) + '<input id="nm" maxlength="80" autocomplete="name" value="' + esc(nm0) + '"></label><p class="hint" id="h_nm"></p><p class="err" id="e_nm"></p>' +
        '<div class="chips" role="group">' + ['pf', 'pj'].map(function (k) { return '<button type="button" class="chip-s' + ((k === 'pj') === pj ? ' on' : '') + '" data-a="doct" data-v="' + k + '">' + esc(P(k)) + '</button>'; }).join('') + '</div>' +
        '<label>' + esc(pj ? P('cnpjLbl') : P('cpfOpt')) + '<input id="cpf" inputmode="numeric" maxlength="18" placeholder="' + (pj ? '00.000.000/0000-00' : '000.000.000-00') + '" value="' + esc(doc0) + '"></label><p class="err" id="e_cpf"></p>' +
        '<label>' + esc(P('addrLbl')) + '<input id="addr" maxlength="160" autocomplete="street-address" value="' + esc(ad0) + '"></label>';
    }
    h += '<span class="mut sm">' + esc(P('signHere')) + '</span><canvas class="pad" id="pad" width="600" height="200"></canvas><p class="err" id="e_sig"></p><button type="button" class="pill gray" data-a="clear" style="align-self:flex-start">' + esc(P('clear')) + '</button></section>' +
      '<button type="button" class="btn" data-a="sign">' + esc(ea ? (t.deposit ? P('signAcceptPix') : P('signAccept')) : t.deposit ? P('signPix') : P('sign')) + '</button>' + askBtn;
    if (ea) h += '<section class="card reply-first"><span class="mut sm">' + esc(P('replyFirst')) + '</span><div class="ans-grid">' + REPLIES.map(function (x) { return '<button type="button" data-r="' + x + '">' + esc(D().page.r[x]) + '</button>'; }).join('') + '</div></section>';
    return h;
  }
  function pfName(pf) { var n = (pf && pf.name || '').trim(); return n.length >= 2 ? n : ''; }
  /** [M2.8-2] nome de uma palavra: aceita, só lembra "como no documento" (não bloqueia) */
  function nameHint() { var i = document.getElementById('nm'), h = document.getElementById('h_nm'); if (!i || !h) return; var v = i.value.trim(); h.textContent = v.length >= 2 && !/\s/.test(v) && !(form && form.pj) ? P('nameHint') : ''; }
  /** erro ao lado do campo (não só um aviso que some) */
  function fieldErr(id, msg) {
    Array.prototype.forEach.call(document.querySelectorAll('.err'), function (e) { e.textContent = ''; });
    Array.prototype.forEach.call(document.querySelectorAll('.bad'), function (e) { e.classList.remove('bad'); });
    var e = document.getElementById('e_' + id); if (e) { e.textContent = msg; e.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    var i = document.getElementById(id === 'ok' ? 'dok' : id === 'sig' ? 'pad' : id === 'agr' ? 'agr' : id); if (i) { i.classList.add('bad'); if (id !== 'sig' && i.focus) i.focus({ preventScroll: true }); }
  }

  // [M2.18-4] avaliação real: só depois do pagamento confirmado pelo profissional; 1 por orçamento, dá para mudar por 7 dias
  var rv = null;
  function shortNick(n) { var w = String(n || '').trim().split(/\s+/); return w.length > 1 ? w[0] + ' ' + w[w.length - 1].charAt(0).toUpperCase() + '.' : (w[0] || ''); }
  var STAR = function (on) { return '<svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true" fill="' + (on ? '#F2A900' : 'none') + '" stroke="' + (on ? '#F2A900' : '#B8BEB9') + '" stroke-width="1.8" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>'; };
  function reviewBlock() {
    var b = st.doc.biz, r = st.review, edit = rv && rv.edit;
    if (r && !edit) {
      var canEdit = Date.now() < r.editUntil;
      return '<section class="card rv-card done"><b>' + esc(P('rvThanks')) + '</b><div class="rv-stars">' + [1, 2, 3, 4, 5].map(function (n) { return '<span>' + STAR(n <= r.stars) + '</span>'; }).join('') + '</div>' +
        (r.text ? '<p class="mut sm" style="margin:0">“' + esc(r.text) + '”</p>' : '') +
        (canEdit ? '<button type="button" class="link" data-a="rvEdit">' + esc(P('rvEdit', { d: dshort(r.editUntil) })) + '</button>' : '') + '</section>';
    }
    if (!rv) rv = { stars: r ? r.stars : 0, chips: (r ? r.chips : []).slice(), text: r ? r.text : '', edit: !!r };
    var CH = [['pontual', 'rvPontual'], ['limpo', 'rvLimpo'], ['preco', 'rvPreco'], ['gentil', 'rvGentil']];
    return '<section class="card rv-card" id="rvCard"><span class="cp-k">' + esc(P('rvK')) + '</span><h2>' + esc(P('rvQ', { b: who(b) })) + '</h2>' +
      '<div class="rv-stars" role="radiogroup">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-a="rvStar" data-n="' + n + '" aria-label="' + n + '" aria-checked="' + (n === rv.stars) + '" role="radio">' + STAR(n <= rv.stars) + '</button>'; }).join('') + '</div>' +
      '<p class="err" id="e_rvs"></p>' +
      '<div class="rv-chips">' + CH.map(function (c) { return '<button type="button" class="chip-s' + (rv.chips.indexOf(c[0]) >= 0 ? ' on' : '') + '" data-a="rvChip" data-v="' + c[0] + '">' + esc(P(c[1])) + '</button>'; }).join('') + '</div>' +
      '<label>' + esc(P('rvText')) + '<input id="rvText" maxlength="200" value="' + esc(rv.text) + '"></label>' +
      '<button type="button" class="btn full" data-a="rvSend">' + esc(P('rvSend')) + '</button>' +
      '<span class="mut sm">' + esc(P('rvNote', { n: shortNick(st.doc.client.nick) || 'Ana S.' })) + '</span></section>';
  }
  function linksBlock() {
    var paid = st.paid && st.paid.all;
    if (!st.bizPage && !paid) return '';
    return '<section class="card cp-links">' + (st.bizPage ? '<a class="btn ghost full" href="../p/' + encodeURIComponent(st.bizPage) + '/">' + esc(P('cpBiz')) + '</a>' : '') +
      (paid ? '<a class="cp-find" href="../buscar/"><b>' + esc(P('cpFind')) + '</b><span class="mut sm">' + esc(P('cpFindSub')) + '</span></a><a class="link" href="../?src=orca-cliente">' + esc(P('cpReg')) + '</a>' : '') + '</section>';
  }
  function payBlock(t) {
    var d = st.doc, b = d.biz;
    var depOk = st.paid && st.paid.deposit, claimed = st.lastPago && st.lastPago.part === 'deposit';
    var pl = t.deposit > 0 && !depOk ? PdfDoc.pixPayload(d, t.deposit) : null;
    var nc = st.noContract && !st.contractDone;
    // [M2.27-3] 전에는 선금을 낸 뒤(또는 선금이 없을 때) "나머지는 납품 때" 글만 있고 QR·코드·"이미 냈어요"가 없어서, 잔금 청구 링크를 열어도 낼 곳이 없었음
    var ra = st.restAsk, restClaimed = st.lastPago && (st.lastPago.part === 'rest' || st.lastPago.part === 'all') && (!ra || st.lastPago.at > ra.at);
    var now = ra || prepay(); // [1228] 보내기 전에 모두 받기로 했으면 서명 뒤 바로 '지금 내실 금액'
    if (depOk || !(t.deposit > 0) || ra) {
      var amt = depOk ? t.balance : t.total;
      var card = pixCard({ k: restClaimed ? P('cpWait', { b: who(b) }) : now ? P('cpNow') : P('restLaterSub'), title: prepay() ? P('payNowT') : depOk ? P('restT') : P('cobTitle'), amount: amt, part: depOk ? 'rest' : 'all', claimed: restClaimed, sub: prepay() ? P('payNowSub', { b: who(b) }) : ra ? P('restAskSub', { b: who(b) }) : '', quiet: !now && !restClaimed });
      var pre = depOk ? '<section class="card"><p class="ok-big">' + esc(P('depPaidOk', { b: who(b) })) + '</p></section>' : nc ? '<section class="card"><div class="row-b"><h2>' + esc(P('noContract')) + '</h2><span class="ok-b">' + esc(P('confirmed')) + '</span></div><p class="mut sm">' + esc(P(t.deposit && !depOk ? 'noContractSub' : 'noContractSub0', { b: who(b) })) + '</p></section>' : '';
      return (now && !restClaimed ? card + pre : pre + card) + (st.schedule ? '<section class="card">' + kvs(t, true) + '</section>' : '') + (nc ? '' : contractFull(t));
    }
    return (st.schedule ? '<section class="card">' + kvs(t, true) + '</section>' : '') +
      (nc ? '<section class="card"><div class="row-b"><h2>' + esc(P('noContract')) + '</h2><span class="ok-b">' + esc(P('confirmed')) + '</span></div><p class="mut sm">' + esc(P(t.deposit && !depOk ? 'noContractSub' : 'noContractSub0', { b: who(b) })) + '</p></section>'
        : '') +
      (pl ? '<section class="card pix-q cp-now"><span class="cp-k">' + esc(claimed ? P('cpWait', { b: who(b) }) : P('cpNow')) + '</span><h2>' + esc(P('pixDeposit', { v: brl(t.deposit) })) + '</h2><img alt="QR Code Pix" src="' + PdfDoc.qrPng(pl, 440) + '"><span class="mut sm">' + esc(P('keyOf', { k: Pix.display(b.pix), b: b.name })) + '</span><textarea id="cc" readonly>' + esc(pl) + '</textarea><button type="button" class="btn full" data-a="copy">' + esc(P('copyPix')) + '</button><span class="mut sm">' + esc(P('restLater', { v: brl(t.balance) })) + '</span>' +
          (claimed ? '<p class="ok-b" style="align-self:flex-start">' + esc(P('paidWait', { b: who(b) })) + '</p>' : '<button type="button" class="btn ghost full" data-a="ipaid" data-part="deposit">' + esc(P('iPaid')) + '</button>') + '</section>'
        : '<section class="card"><p>' + esc(P('noDepositPay', { v: brl(t.total) })) + '</p></section>') +
      (nc ? '' : contractFull(t));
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
    var j = window.jspdf ? Promise.resolve() : new Promise(function (res, rej) { var s = document.createElement('script'); s.src = '../vendor/jspdf.umd.min.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    return j.then(function () { return PdfDoc.ready(L, '../'); });
  }
  function open2(blob, nm) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nm; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); }
  function download(pdf, nm) {
    var blob = pdf.output('blob'), a = document.createElement('a');
    if (/iPhone|iPad|iPod/.test(navigator.userAgent) && navigator.canShare) { var f = new File([blob], nm, { type: 'application/pdf' }); if (navigator.canShare({ files: [f] })) return navigator.share({ files: [f] }).catch(function (e) { if (e && e.name === 'AbortError') return; open2(blob, nm); }); } // [아이폰 1222] 내려받기 대신 공유 창
    a.href = URL.createObjectURL(blob); a.download = nm; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }
  function err(e, retry) { toast('err', e && e.code === 'rate' ? P('rate') : e && e.code === 'canceled' ? P('canceled') : !navigator.onLine ? P('net') : e && e.status ? P('srvErr') : P('net'), retry ? { retry: retry } : null); }
  function asDoc() { return Object.assign({}, st.doc, { lang: L }); }

  /** [M2.3-2] lista dos orçamentos recebidos neste aparelho (para comparar), busca por profissional ou número */
  function remember() {
    var d = st.doc, list = (ls(MY_KEY) || []).filter(function (x) { return x.t !== T; });
    list.unshift({ t: T, b: d.biz.name, n: d.num, v: Calc.docTotals(d).total, at: Date.now(), k: d.kind });
    ls(MY_KEY, list.slice(0, 50));
  }
  var TRASH = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"/></svg>';
  /** aviso de baixo "Tirado da lista · Desfazer", some em 5 s (mesmo jeito do app) */
  function undoBar(msg, fn) {
    var e = document.getElementById('undo'); if (e) { clearTimeout(e._h); e.remove(); }
    e = document.createElement('div'); e.id = 'undo'; e.className = 'undo'; e.innerHTML = '<span></span><button type="button"></button>';
    e.firstChild.textContent = msg; e.lastChild.textContent = P('undo');
    e.lastChild.onclick = function () { clearTimeout(e._h); e.remove(); fn(); };
    document.body.appendChild(e);
    e._h = setTimeout(function () { e.remove(); }, 5000);
  }
  function myCount() { var n = (ls(MY_KEY) || []).length; Array.prototype.forEach.call(document.querySelectorAll('.o-my[data-a=mine]'), function (x) { x.textContent = P('myQuotes', { n: n }); }); }
  /** [M2.11-3] tirar da lista: só a lista deste aparelho (localStorage). Servidor e o orçamento do profissional não mudam. */
  function mySheet() {
    var w = document.createElement('div'); w.className = 'sheet-w on';
    function list() { return ls(MY_KEY) || []; }
    function rows(q) {
      var f = Inp.fold(q || '').replace(/^#/, ''), qn = /^\d+$/.test(f) ? parseInt(f, 10) : null;
      return list().filter(function (x) { return !f || (qn != null && parseInt(x.n, 10) === qn) || Inp.fold(x.b + ' ' + x.n).indexOf(f) >= 0; }).map(function (x) {
        return '<div class="my-row"><a class="li" href="?t=' + esc(x.t) + '"><span><b>' + esc(x.b) + '</b><small>' + esc(D().kindName[x.k] || '') + ' ' + esc(D().no) + ' ' + esc(x.n) + ' · ' + esc(dshort(x.at)) + '</small></span><span>' + brl(x.v) + '</span></a>' +
          '<button type="button" class="trash" data-mydel="' + esc(x.t) + '" aria-label="' + esc(P('myDel')) + '">' + TRASH + '</button></div>';
      }).join('') || '<p class="empty">—</p>';
    }
    function foot() { return list().length ? '<div class="my-foot"><small class="mut">' + esc(P('myNote')) + '</small><button type="button" class="link red" data-myclear>' + esc(P('myClear')) + '</button></div>' : ''; }
    function redraw() { var q = w.querySelector('#mq'); w.querySelector('#ml').innerHTML = rows(q ? q.value : ''); w.querySelector('#mf').innerHTML = foot(); myCount(); }
    function put(l) { ls(MY_KEY, l); redraw(); }
    w.innerHTML = '<div class="sheet"><div class="sh-h"><b>' + esc(P('myQuotesTitle')) + '</b><button type="button" class="x" data-x>×</button></div><p class="mut sm">' + esc(P('myQuotesSub')) + '</p>' +
      '<label class="search"><input id="mq" placeholder="' + esc(P('search')) + '"></label><div class="list" id="ml">' + rows('') + '</div><div id="mf">' + foot() + '</div></div>';
    w.addEventListener('click', function (e) {
      if (e.target === w || e.target.closest('[data-x]')) { w.remove(); return lsync(); }
      var dl = e.target.closest('[data-mydel]');
      if (dl) {
        var l = list(), i = l.findIndex(function (x) { return x.t === dl.dataset.mydel; }); if (i < 0) return;
        var it = l.splice(i, 1)[0]; put(l);
        return undoBar(P('myRemoved'), function () { var l2 = list(); if (!l2.some(function (x) { return x.t === it.t; })) l2.splice(Math.min(i, l2.length), 0, it); put(l2); });
      }
      if (e.target.closest('[data-myclear]')) {
        if (!confirm(P('myClearAsk'))) return;
        var all = list(); put([]);
        undoBar(P('myRemoved'), function () { put(all); });
      }
    });
    document.body.appendChild(w); lsync();
    w.querySelector('#mq').addEventListener('input', function () { w.querySelector('#ml').innerHTML = rows(this.value); });
  }

  app.addEventListener('input', function (e) { if (e.target.id === 'nm') nameHint(); });
  app.addEventListener('change', function (e) { if (e.target.id === 'olang') { L = e.target.value; ls('orcapix.olang.' + T, L); document.documentElement.lang = D().loc || 'pt-BR'; render(); var ub = document.getElementById('upd'); if (ub) { ub.remove(); verPaint(); } } }); // [M2.29-3] 새 버전 띠도 새 언어로 // [M2.27] lang 도 바꿔야 한국어 낱말 단위 줄바꿈(M2.20)이 먹음
  app.addEventListener('click', function (e) {
    var pv = e.target.closest('[data-pv]'); if (pv) { Array.prototype.forEach.call(pv.parentNode.querySelectorAll('.chip-s'), function (x) { x.classList.toggle('on', x === pv); }); document.getElementById(pv.dataset.pv).value = pv.dataset.v; return; }
    var wt = e.target.closest('[data-want]'); if (wt) { Array.prototype.forEach.call(wt.parentNode.querySelectorAll('.chip-s'), function (x) { x.classList.toggle('on', x === wt); }); var wi = document.getElementById('want'); wi.value = Inp.moneyText(+wt.dataset.want); wi.dataset.cents = wt.dataset.want; return; }
    var qn = e.target.closest('[data-qn]'); if (qn) { var nt = document.getElementById('note'), q = D().page.quick || DOC_T.pt.page.quick; nt.value = (nt.value ? nt.value + ' ' : '') + q[+qn.dataset.qn]; qn.disabled = true; return; }
    var el = e.target.closest('[data-r],[data-a]'); if (!el) return;
    var a = el.dataset.a, r = el.dataset.r, b = st && st.doc.biz;
    if (a === 'mine') return mySheet();
    if (a === 'v2like') { el.disabled = true; return Api.reply(T, { type: 'aceito' }).then(load).then(function () { toast('ok', P('notified', { b: who(b) })); showNext(); }, function (x) { el.disabled = false; err(x); }); }
    if (a === 'v2chg') { form = { v2chg: true }; return render(); }
    if (a === 'v2back') { form = null; return render(); }
    if (a === 'v2about') { el.disabled = true; return Api.reply(T, { type: 'mudar', about: el.dataset.v }).then(function () { form = null; return load(); }).then(function () { toast('ok', P('notified', { b: who(b) })); }, function (x) { el.disabled = false; err(x); }); }
    if (a === 'v2img') return v2Image();
    if (a === 'newsgo') { // [M2.17] a novidade leva ao botão do que fazer agora
      var card = el.closest('.card'), go = card && [].slice.call(card.querySelectorAll('.btn, [data-r], .pix-q, #pad')).filter(function (x) { return !x.closest('.news-h'); })[0];
      if (go) { go.scrollIntoView({ block: 'center', behavior: 'smooth' }); go.classList.add('flash'); setTimeout(function () { go.classList.remove('flash'); }, 1600); }
      return;
    }
    if (a === 'rvStar') { rv.text = (document.getElementById('rvText') || {}).value || rv.text; rv.stars = +el.dataset.n; return render(); }
    if (a === 'rvChip') { rv.text = (document.getElementById('rvText') || {}).value || rv.text; var ci = rv.chips.indexOf(el.dataset.v); if (ci >= 0) rv.chips.splice(ci, 1); else rv.chips.push(el.dataset.v); return render(); }
    if (a === 'rvEdit') { rv = null; rv = { stars: st.review.stars, chips: st.review.chips.slice(), text: st.review.text, edit: true }; return render(); }
    if (a === 'rvSend') {
      rv.text = document.getElementById('rvText').value.trim();
      if (!rv.stars) return fieldErr('rvs', P('rvNeedStar'));
      el.disabled = true;
      return Api.review(T, { stars: rv.stars, chips: rv.chips, text: rv.text }).then(function (j) { st.review = j.review; rv = null; delete vals.rv; render(); toast('ok', P('rvSaved')); }, function (x) { el.disabled = false; err(x, function () { el.click(); }); });
    }
    if (a === 'cpush') return pushOn(el);
    if (a === 'cpushOff') return pushOff();
    if (a === 'cpushLater') { ls('orcapix.cpushNo.' + T, 1); return render(); }
    if (r === 'aceito') {
      if (!confirm(P('acceptConfirm', { v: brl(Calc.docTotals(st.doc).total) }))) return;
      Api.reply(T, { type: 'aceito' }).then(load).then(function () { toast('ok', P('notified', { b: who(b) })); }, function (x) { err(x); });
      return;
    }
    if (r) { form = { type: r }; return render(); }
    if (a === 'cancelForm') { form = null; return render(); }
    if (a === 'ln') { // [M2.9-1]
      var id = el.dataset.id, op = el.dataset.op, l0 = st.doc.lines.find(function (x) { return x.id === id; }); saveChange();
      var cur = form.qty[id] != null ? form.qty[id] : l0.qty, step = l0.qty % 1 ? 0.5 : 1;
      if (op === '+') form.qty[id] = cur + step; if (op === '-') { form.qty[id] = Math.max(0, cur - step); if (form.qty[id] === 0) form.rm[id] = true; }
      if (op === 'rm') form.rm[id] = true; if (op === 'back') { delete form.rm[id]; if (!form.qty[id]) form.qty[id] = l0.qty; }
      return render();
    }
    if (a === 'sendChange') {
      saveChange();
      var qty = {}, rmv = Object.keys(form.rm);
      st.doc.lines.forEach(function (l) { if (form.qty[l.id] != null && form.qty[l.id] !== l.qty && !form.rm[l.id]) qty[l.id] = form.qty[l.id]; });
      el.disabled = true;
      return Api.reply(T, { type: 'mudar', qty: qty, remove: rmv, want: form.want || null, note: form.note || '' }).then(function () { sent(); return load(); })
        .then(function () { toast('ok', P('changeSent', { b: who(b) })); }, function (x) { el.disabled = false; err(x); });
    }
    if (a === 'askOpen') { saveForm(); form = Object.assign(form || {}, { ask: true }); return render(); }
    if (a === 'askCancel') { form.ask = false; return render(); }
    if (a === 'cw') { form.note = (document.getElementById('note') || {}).value || form.note; form.what[el.dataset.v] = !form.what[el.dataset.v]; return render(); }
    if (a === 'askSend') {
      var wh = Object.keys(form.what || {}).filter(function (k) { return form.what[k]; }), nt = document.getElementById('note').value.trim();
      if (!wh.length && !nt) return fieldErr('what', P('needWhat'));
      el.disabled = true;
      return Api.reply(T, { type: 'contrato', what: wh, note: nt }).then(function () { form.ask = false; form.what = {}; form.note = ''; delete vals.ask; return load(); })
        .then(function () { toast('ok', P('askSent', { b: who(b) })); }, function (x) { el.disabled = false; err(x); });
    }
    if (a === 'ipaid') { // [M2.9-7] só um aviso — quem marca pago é o profissional
      el.disabled = true;
      return Api.reply(T, { type: 'pago', part: el.dataset.part || 'all' }).then(load).then(function () { toast('ok', P('paidSent', { b: who(b) })); }, function (x) { el.disabled = false; err(x); });
    }
    if (a === 'receipt') return loadJsPdf().then(function () { var dd = Object.assign(asDoc(), { kind: 'rec', rec: { amount: Calc.docTotals(st.doc).total, date: iso((st.paid && st.paid.all) || Date.now()), part: 'all' } }); download(PdfDoc.quote(dd, { feitoCom: false, bizPage: st.bizPage ? Api.SITE + '/p/' + st.bizPage + '/' : null }), PdfDoc.fileName(dd)); toast('ok', P('pdfDone')); }, function (x) { err(x); });
    if (a === 'sendCode') {
      var code = (document.getElementById('code').value || '').toUpperCase().replace(/[^A-Z0-9-]/g, '');
      if (!code) { toast('warn', P('needCode')); return document.getElementById('code').focus(); }
      el.disabled = true;
      Api.reply(T, { type: 'cupom', code: code }).then(function () { sent(); return load(); }).then(function () { toast('ok', P('gotCoupon', { b: who(b) })); }, function (x) { el.disabled = false; err(x); });
      return;
    }
    if (a === 'sendForm') {
      var want = document.getElementById('want'), rm = Array.prototype.map.call(document.querySelectorAll('.chk input:checked'), function (x) { return x.value; });
      el.disabled = true;
      Api.reply(T, { type: form.type, want: want && +want.dataset.cents ? +want.dataset.cents : null, remove: rm, note: document.getElementById('note').value }).then(function () { sent(); return load(); })
        .then(function () { toast('ok', P(want && +want.dataset.cents ? 'sentWant' : 'willAnswer', { b: who(b) })); }, function (x) { el.disabled = false; err(x); });
      return;
    }
    if (a === 'pdf') return loadJsPdf().then(function () { download(PdfDoc.quote(asDoc(), { feitoCom: false, prevLines: st.prev && verV() ? st.prev.lines : null, link: st.canceled ? null : location.href.split('#')[0], bizPage: st.bizPage ? Api.SITE + '/p/' + st.bizPage + '/' : null }), PdfDoc.fileName(st.doc)); toast('ok', P('pdfDone')); }, function (x) { err(x); });
    if (a === 'contract') return loadJsPdf().then(function () { download(PdfDoc.contract(asDoc(), st), PdfDoc.fileName(st.doc, 'contrato')); toast('ok', P('pdfDone')); }, function (x) { err(x); });
    if (a === 'dateOk') return Api.schedAnswer(T, { ok: true }).then(load).then(function () { toast('ok', P('dateOk')); }, function (x) { err(x); });
    if (a === 'showAlt') { form = { alt: true }; return render(); }
    if (a === 'dateAlt') {
      var dd = document.getElementById('ad').value; if (!dd) return toast('warn', P('pickDay'));
      return Api.schedAnswer(T, { ok: false, alt: dd + 'T' + (gm() ? '23:59' : document.getElementById('at').value || '08:00'), note: document.getElementById('an').value }).then(function () { sent(); return load(); }).then(function () { toast('ok', P('altSent', { b: who(b) })); }, function (x) { err(x); });
    }
    // [M2.7-4] antes: "Ler contrato" redesenhava a tela e apagava a assinatura desenhada; erros só num aviso de 2 s no alto
    // (CNPJ no campo de CPF, nome sem sobrenome) — parecia que a tela "voltava" para nome/CPF. Agora tudo fica e o erro aparece no campo.
    if (a === 'read') { var r0 = form && form.read != null ? form.read : early(); saveForm(); form.read = !r0; return render(); }
    if (a === 'draft') { showDraft = !showDraft; return render(); }
    if (a === 'fix') { saveForm(); var pf0 = st.schedule.prefill; form.fix = true; form.nm = pf0.name || ''; form.cpf = pf0.doc ? Inp.docText(pf0.doc) : ''; form.addr = pf0.addr || ''; form.pj = !!(pf0.doc && pf0.doc.length === 14); return render(); }
    if (a === 'doct') { saveForm(); form.pj = el.dataset.v === 'pj'; form.cpf = ''; return render(); }
    if (a === 'clear') { var c = document.getElementById('pad'); c.getContext('2d').clearRect(0, 0, c.width, c.height); padOk = false; keepSig = null; return; }
    if (a === 'sign') {
      // [M2.8-2] antes: nome preenchido pelo profissional vazio ou de uma palavra → ao tocar "Assinar" a tela trocava para o formulário
      // de nome (e a assinatura sumia). Agora nada troca de tela: o que falta aparece no próprio campo, e a assinatura fica.
      var pf = st.schedule && st.schedule.prefill, useP = pf && !(form && form.fix), sig = sigData(), ni = document.getElementById('nm');
      var nm = useP && pfName(pf) ? pfName(pf) : (ni ? ni.value.trim() : '');
      var cpf = useP ? (pf.doc || '') : document.getElementById('cpf').value.replace(/\D/g, '');
      var addr = useP ? (pf.addr || '') : document.getElementById('addr').value.trim();
      var pj = useP ? cpf.length === 14 : !!(form && form.pj);
      saveForm();
      if (nm.length < 2) return fieldErr('nm', pj ? P('needCompany') : P('needName'));
      if (useP && !document.getElementById('dok').checked) return fieldErr('ok', P('needOk'));
      if (cpf && !(pj ? cpf.length === 14 && Pix.cnpj(cpf) : cpf.length === 11 && Pix.cpf(cpf))) return fieldErr(useP ? 'ok' : 'cpf', pj ? P('badCnpj') : P('badCpf'));
      if (isOwn() && !(document.getElementById('agr') || {}).checked) return fieldErr('agr', P('needAgree'));
      if (!sig) return fieldErr('sig', P('needSign'));
      el.disabled = true;
      (function run() {
        Api.clientSign(T, { name: nm, cpf: cpf || null, addr: addr || null, sig: sig }).then(function () { sent(); padOk = false; keepSig = null; ls('orcapix.signed.' + T, st.v); return load(); })
          .then(function () { toast('ok', P('signed')); showNext(); }, function (x) { el.disabled = false; err(x, run); });
      })();
      return;
    }
    if (a === 'copy') {
      var v = document.getElementById('cc').value;
      // [iOS 1212] 복사가 막힌 브라우저(앱 안)에서는 '복사했어요' 대신 코드를 골라 두고 안내 — 전에는 실패해도 '복사했어요'
      (window.InApp ? InApp.copy(v) : Promise.resolve(false)).then(function (ok) {
        if (ok) { // [1230] 알림창 대신 단추 글을 바꿈 — 바로 아래 "Já paguei" 를 덮지 않게
          var cb = document.querySelector('[data-a=copy]'), full = P('copied'), cut = full.search(/[!！]/);
          if (cb) {
            cb.textContent = '✓ ' + (cut > 0 ? full.slice(0, cut + 1) : full);
            var hint = document.getElementById('cc_ok'); if (!hint) { hint = document.createElement('p'); hint.id = 'cc_ok'; hint.className = 'mut sm'; hint.setAttribute('role', 'status'); cb.insertAdjacentElement('afterend', hint); }
            hint.textContent = cut > 0 ? full.slice(cut + 1).trim() : '';
            clearTimeout(cb._h); cb._h = setTimeout(function () { cb.textContent = P('copyPix'); }, 3000);
          }
          return;
        }
        var cc = document.getElementById('cc'); try { cc.focus(); cc.setSelectionRange(0, v.length); } catch (x) { cc.select(); }
        var eh = document.getElementById('e_cc'); if (!eh) { eh = document.createElement('p'); eh.id = 'e_cc'; eh.className = 'err'; cc.insertAdjacentElement('afterend', eh); } eh.textContent = P('copyHold');
      });
    }
  });

  function setLang(docLang) {
    var saved = ls('orcapix.olang.' + T);
    L = saved && DOC_T[saved] ? saved : (DOC_T[docLang] ? docLang : 'pt');
    document.documentElement.lang = D().loc || 'pt-BR';
    if (L === 'ko' || L === 'zh') PdfDoc.ready(L, '../').catch(function () {});
  }
  /** [0101] 이 휴대폰이 이 문서를 만든 업체의 것이면 "열었어요"로 세지 않음(업체 앱과 같은 저장소를 봄). 연습 문서는 셈 */
  var mineP = null;
  function isMine() {
    return mineP || (mineP = Promise.race([new Promise(function (res) { res(DB.all('docs')); }).then(function (l) { return l.some(function (d) { return d.server && d.server.t === T && !d.practice; }); }), new Promise(function (res) { setTimeout(res, 1500, false); })]).catch(function () { return false; }));
  }
  function load() {
    return isMine().then(function (me) { return Api.get(T, null, me); }).then(function (j) { var f0 = !st; st = j; if (!L) setLang(j.doc.lang); if (f0) reload(); remember(); render(); }, function (e) {
      if (!L) setLang((navigator.language || 'pt').slice(0, 2));
      if (e.status === 404) app.innerHTML = langBar() + '<main class="scroll"><section class="card"><h2>' + esc(P('notFound')) + '</h2><p class="mut">' + esc(P('notFoundSub')) + '</p></section></main><footer class="o-foot"><a href="../">OrçaPix</a></footer>';
      else if (!st) app.innerHTML = '<main class="scroll"><section class="card"><h2>' + esc(P('offline')) + '</h2><p class="mut">' + esc(P('offlineSub')) + '</p><button class="btn" onclick="location.reload()">' + esc(P('retry')) + '</button></section></main>';
      throw e;
    });
  }
  if (!/^[A-Za-z0-9]{22,40}$/.test(T)) {
    setLang((navigator.language || 'pt').slice(0, 2));
    var mine = (ls(MY_KEY) || []).length;
    app.innerHTML = langBar() + '<main class="scroll"><section class="card"><h2>' + esc(mine ? P('myQuotesTitle') : P('incomplete')) + '</h2><p class="mut">' + esc(mine ? P('myQuotesSub') : P('incompleteSub')) + '</p>' + (mine ? '<button class="btn" data-a="mine">' + esc(P('myQuotes', { n: mine })) + '</button>' : '') + '</section></main>';
    return;
  }
  load().catch(function () {});
  // [M2.10-3] visitas = GA do kit (index.html); o contador próprio /v1/hit saiu
  /** [M2.7] depois de cada passo, a tela vai sozinha até o que mudou (assinou → aviso; Pix do sinal → QR) */
  function showNext() { var x = document.querySelector('.pix-q') || document.querySelector('.ok-big') || document.querySelector('.sent-line'); if (x) x.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  function waiting() { var s = stage(); if (isV2()) return !(st.paid && st.paid.all) && !!(st.lastReply && st.lastReply.ver === st.v); return st && ((s === 3 && st.signs && st.signs.client) || (s === 2 && !(st.schedule && !st.schedAns)) || !!(st.lastPago && !(st.paid && (st.paid.all || st.paid.deposit)))); }
  function poll() {
    if (!st || document.visibilityState !== 'visible' || (form && !waiting()) || document.activeElement.matches('input,textarea,select') || padOk) return;
    Api.get(T, null, true).then(function (j) { if (j.v !== st.v || JSON.stringify([j.schedule, j.schedAns, j.signs, j.canceled, j.contractDone, j.noContract, j.paid, j.doc.biz]) !== JSON.stringify([st.schedule, st.schedAns, st.signs, st.canceled, st.contractDone, st.noContract, st.paid, st.doc.biz])) { var o = st, s0 = stage(); st = j; form = null; render(); if (stage() !== s0) showNext(); ownerNews(o, j); } }).catch(function () {});
  }
  var unseen = 0, baseTitle = document.title;
  function ownerNews(o, j) {
    var b = who(j.doc.biz), m = null;
    if (j.v !== o.v) m = P('newsVersion', { b: b, v: j.v });
    else if (j.canceled && !o.canceled) m = P('canceled');
    else if (j.noContract && !o.noContract) m = P('newsNoContract', { b: b });
    else if (j.paid && (j.paid.all || j.paid.deposit) && JSON.stringify(j.paid) !== JSON.stringify(o.paid)) m = j.paid.all ? P('paidOk', { b: b }) : P('depPaidOk', { b: b });
    else if (j.schedule && o.schedule && (j.schedule.cv || 1) > (o.schedule.cv || 1)) m = P('cUpdated');
    else if (j.signs && j.signs.owner && !(o.signs && o.signs.owner)) m = P('newsOwnerSigned', { b: b });
    else if (j.schedule && j.schedule.early && !(o.schedule && o.schedule.early)) m = P('newsCt', { b: b }); // [M2.13-A4] contrato anexado depois
    else if (j.schedule && JSON.stringify(j.schedule) !== JSON.stringify(o.schedule)) m = P('newsDate', { b: b });
    if (!m) return;
    if (document.hidden) { unseen++; document.title = '(' + unseen + ') ' + baseTitle; }
    toast('news', m, { go: function () { var c = document.querySelector('.news-h') || document.querySelector('.cp-now') || document.querySelector('main .card'); if (c) c.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }); // [M2.24-6] 주황 큰 알림창 7초
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden && unseen) setTimeout(function () { unseen = 0; document.title = baseTitle; }, 4000); });
  (function tick() { setTimeout(function () { poll(); tick(); }, waiting() ? 12000 : 30000); })();
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') poll(); });
  // ---- [M2.23-2] 새 버전 띠(앱과 같은 모양): 열 때 본 sw.js 판과 지금 판이 다르면 화면 아래 큰 띠 — 누르면 새로 고침 → "새 버전 v… 로 바뀌었어요" ----
  var verBase = null, verOn = false, verAt = 0;
  function verOf() { return fetch('../sw.js', { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (x) { var m = /orcapix-v(\d+\.\d+\.\d+)-/.exec(x || ''); return m ? m[1] : null; }, function () { return null; }); }
  function verPaint() {
    if (!verOn || document.getElementById('upd')) return;
    var b = document.createElement('div'); b.id = 'upd'; b.className = 'upd-band'; b.setAttribute('role', 'status');
    b.innerHTML = '<div class="upd-t"><b>' + esc(P('updT')) + '</b><span>' + esc(P('updS')) + '</span></div><button type="button" class="upd-go">' + esc(P('updGo')) + '</button><button type="button" class="upd-x" aria-label="' + esc(P('updX')) + '">×</button>';
    b.querySelector('.upd-go').onclick = function () { this.disabled = true; this.textContent = P('updIng'); try { sessionStorage.setItem('orcapix.updTo', verOn); } catch (e) { /* nada */ } setTimeout(function () { location.reload(); }, 300); };
    b.querySelector('.upd-x').onclick = function () { b.remove(); setTimeout(verPaint, 60000); }; // 닫아도 1분 뒤(손님 페이지는 화면 이동이 없어서) 다시
    document.body.insertBefore(b, app); // [1230] 맨 위 글 흐름 안 — 아무것도 안 덮음
  }
  function verCheck() {
    if (Date.now() - verAt < 60000) return; verAt = Date.now();
    verOf().then(function (v) { if (!v) return; if (!verBase) { verBase = v; return; } if (v !== verBase) { verOn = v; verPaint(); } });
  }
  (function () { var v = null; try { v = sessionStorage.getItem('orcapix.updTo'); sessionStorage.removeItem('orcapix.updTo'); } catch (e) { /* nada */ } if (v) setTimeout(function () { toast('ok', P('updDone', { v: v })); }, 1200); })();
  verCheck(); window.__overCheck = function () { verAt = 0; verCheck(); }; // (testes)
  setInterval(function () { if (document.visibilityState === 'visible') { verAt = 0; verCheck(); } }, 600000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') verCheck(); });
})();
