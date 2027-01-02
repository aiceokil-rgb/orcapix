/* OrçaPix — web app (PWA) do profissional. Telas = docs/design/v1 (Main · Novo · PDF · Documentos · Resposta) + Clientes · Mais.
 * Tudo fica no navegador (IndexedDB). O servidor só guarda o link do cliente (apelido, itens, valores) por 90 dias. */
(function () {
  'use strict';
  if (window.DuriupKit && DuriupKit.hold) DuriupKit.hold();   // 1225 kit 1.4.19: 앱이 다 열리기 전에 누른 뒤로도 붙잡음(느린 인터넷에서 바로 나가 버리던 까닭)
  var VERSION = '1.3.27';   // sw.js 의 v·VERSION · novidades.json 맨 앞 판과 같게
  var PREMIUM_ENABLED = false;           // SPEC §6: lançamento grátis — limites, "Feito com OrçaPix" e anúncios desligados
  var HOUSE_ADS = 'https://sortemax.duriup.com.br/house-ads.json';

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var app = $('#app');
  var S = { set: {}, docs: [], clients: [], cat: null, ads: [] };
  var lang = 'pt';

  // ---------- textos ----------
  function t(k, v) {
    var cri = typeof I18N_CRI !== 'undefined' && termProf() === 'criador' && (I18N_CRI[lang] || I18N_CRI.pt);
    if (v && +v.n === 1 && ((I18N[lang] || {})[k + '_1'])) k += '_1'; // [1226] 하나일 때 글(1 item)
    var s = (cri && cri[k]) || (I18N[lang] && I18N[lang][k]) || I18N.pt[k] || k;
    if (v) Object.keys(v).forEach(function (x) { s = s.split('{' + x + '}').join(v[x]); });
    return s;
  }
  /** [M2.37-2] 손님에게 가는 글 — 화면 언어가 아니라 고른 언어 L */
  function tL(L, k, v) { var s = (I18N[L] && I18N[L][k]) || I18N.pt[k] || k; if (v) Object.keys(v).forEach(function (x) { s = s.split('{' + x + '}').join(v[x]); }); return s; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var brl = function (c) { return Pix.brl(c); };
  var money = function (c) { return Pix.brl(c).replace('R$ ', ''); };
  function ddmm(ms) { var d = new Date(ms); return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2); }
  function hhmm(ms) { return new Date(ms).toTimeString().slice(0, 5); }
  function rid(n) { var a = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789', s = '', b = crypto.getRandomValues(new Uint8Array(n)); for (var i = 0; i < n; i++) s += a[b[i] % a.length]; return s; }
  function initials(s) { var w = String(s || '').trim().split(/\s+/); return ((w[0] || '?').charAt(0) + (w[1] ? w[1].charAt(0) : '')).toUpperCase(); }
  // [M2.8-4] um só aviso para tudo: toast('ok'|'err'|'warn'|'info', texto, { go: fn (tocar abre), retry: fn ("Tentar de novo"), ms })
  // 3 s (erro 6 s), embaixo, não empilha (o mesmo texto só renova o tempo). Com o app escondido (foi ao WhatsApp) espera voltar.
  var TOAST_IC = {
    ok: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#12B886"/><path d="M6.5 12.5l3.6 3.6 7.4-7.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    err: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E03131"/><path d="M12 6.5v7M12 17.2v.3" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
    warn: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#F08C00"/><path d="M12 6.5v7M12 17.2v.3" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
    info: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1C7ED6"/><path d="M12 11v6M12 7.3v.3" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
    news: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#fff"/><path d="M8 10a4 4 0 0 1 8 0c0 4 2 5 2 5H6s2-1 2-5M10.5 18a1.6 1.6 0 0 0 3 0" fill="none" stroke="#C2410C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' // [M2.24-6] 새 소식 = 주황 큰 알림창
  };
  function toast(kind, m, opt) {
    if (!TOAST_IC[kind] || m === undefined || (m && typeof m === 'object')) { opt = m && typeof m === 'object' ? m : opt; m = kind; kind = 'info'; }
    opt = opt || {};
    if (document.hidden) { toast.later = [kind, m, opt]; return; }
    var e = $('#toast'); if (!e) return;
    clearTimeout(toast.h);
    if (!(e.classList.contains('on') && e.dataset.m === m)) {
      e.dataset.m = m; e.className = 't-' + kind + (opt.go || opt.retry ? ' act' : '');
      e.setAttribute('role', kind === 'err' ? 'alert' : 'status');
      e.innerHTML = TOAST_IC[kind] + '<span></span>' + (opt.retry ? '<button type="button">' + esc(t('retry')) + '</button>' : opt.go ? '<b class="t-go">›</b>' : '');
      e.querySelector('span').textContent = m;
      toastSwipe(e);
      e.onclick = function (ev) { if (e.dataset.swiped) return; e.classList.remove('on'); if (opt.retry && ev.target.closest('button')) opt.retry(); else if (opt.go) opt.go(); };
      void e.offsetWidth; e.classList.add('on');
    }
    toast.last = { kind: kind, m: m, at: Date.now() }; (toast.log = toast.log || []).push(toast.last); // (testes)
    toast.h = setTimeout(function () { e.classList.remove('on'); }, opt.ms || (kind === 'news' ? 7000 : kind === 'err' ? 6000 : 3000));
  }
  /** [M2.24-6] 알림창을 옆이나 아래로 밀면 닫힘 */
  function toastSwipe(e) {
    if (e.dataset.sw) return; e.dataset.sw = 1;
    var x0 = null, y0 = 0, dx = 0, dy = 0;
    e.addEventListener('pointerdown', function (ev) { x0 = ev.clientX; y0 = ev.clientY; dx = dy = 0; e.style.transition = 'none'; });
    e.addEventListener('pointermove', function (ev) { if (x0 == null) return; dx = ev.clientX - x0; dy = Math.max(0, ev.clientY - y0); e.style.transform = 'translate(calc(-50% + ' + dx + 'px),' + dy + 'px)'; e.style.opacity = String(Math.max(.2, 1 - (Math.abs(dx) + dy) / 220)); });
    var end = function () { if (x0 == null) return; x0 = null; e.style.transition = ''; e.style.transform = ''; e.style.opacity = ''; if (Math.abs(dx) > 70 || dy > 40) { e.dataset.swiped = 1; e.classList.remove('on'); setTimeout(function () { delete e.dataset.swiped; }, 50); } };
    e.addEventListener('pointerup', end); e.addEventListener('pointercancel', end);
  }

  document.addEventListener('visibilitychange', function () { if (!document.hidden && toast.later) { var l = toast.later; toast.later = null; setTimeout(function () { toast(l[0], l[1], l[2]); }, 300); } });
  /** falha de rede/servidor → aviso vermelho com o motivo e "Tentar de novo" (nunca falhar calado) */
  function fail(e, retry) {
    var c = e && (e.code || e.message);
    var m = !navigator.onLine ? t('err_offline') : c === 'rate' ? t('err_rate') : (e && e.status >= 500) ? t('err_server') : (e && e.status) ? t('err_refused') : t('err_net');
    toast('err', m, retry ? { retry: retry } : {});
  }
  function ago(ms) {
    var m = Math.round((Date.now() - ms) / 60000);
    if (m < 1) return t('ago_now'); if (m < 60) return t('ago_min', { n: m });
    var h = Math.round(m / 60); if (h < 24) return t('ago_h', { n: h });
    return t('ago_d', { n: Math.round(h / 24) });
  }
  var ICON = {
    back: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    plus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    next: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    wa: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.4 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z"/></svg>',
    share: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>',
    more: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
    home: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    docs: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
    users: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M17 11a3 3 0 1 0 0-6M22 21a6 6 0 0 0-4-5.6"/></svg>',
    dots: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>'
  };

  // ---------- dados ----------
  /** [M2.12-3] profissão do documento aberto (editar/detalhe/PDF/respostas) — só ali o criador vê Marca/Entrega */
  function termProf() {
    var h = location.hash, m;
    if (/^#\/(novo|editar)/.test(h)) return E ? E.prof : '';
    if ((m = h.match(/^#\/(?:d|doc|r|ct\/d)\/(\w+)/))) { var dd = getDoc(m[1]); return dd ? dd.prof : ''; }
    if ((m = h.match(/^#\/ct\/m\/(\w+)/))) return m[1];
    return '';
  }
  /** [M2.12-7] contagem (GA, só o id da profissão — nada pessoal) */
  function gaEv(name, prof, extra) { try { if (window.gtag) window.gtag('event', name, Object.assign({ prof: prof || '' }, extra || {})); } catch (e) { /* sem GA */ } } // [M2.15] + {step} (sem dados pessoais)
  /** [M2.34-4] 막힘 신호(내용·이름·금액 없이 화면 이름만): stuck_idle(같은 화면 60초 아무것도 안 함) · stuck_taps(누를 수 없는 곳을 2초 안에 3번) ·
   *  stuck_backforth(30초 안에 두 화면을 오가기 2번) · send_abandon(품목·금액을 넣은 새 문서를 보내지 않고 나감). 화면마다 종류당 한 번. */
  var Stuck = (function () {
    var scr = '', since = Date.now(), sent = {}, taps = [], hist = [], idleT = null;
    function name(h) { h = (h || location.hash || '#/').replace(/^#\/?/, '').split('?')[0]; var a = h.split('/'); if (!a[0]) return 'home'; if (a[0] === 'registro') return 'registro/' + (a[1] || '1'); if (a[0] === 'editar') return E && E.quick ? 'editar_quick' : 'editar'; return a[0]; }
    function ev(k) { var key = k + '|' + scr; if (sent[key]) return; sent[key] = 1; gaEv(k, S.set.prof, { screen: scr }); }
    function idle() { clearTimeout(idleT); idleT = setTimeout(function () { if (!document.hidden) ev('stuck_idle'); }, 60000); }
    function onRoute() {
      var n = name(), now = Date.now();
      if (scr === 'editar' && n !== 'editar' && E && E.isNew && !E.sentAt && E.lines && E.lines.length && totals(E).total > 0) ev('send_abandon');
      if (n === scr) return;
      hist.push({ n: n, t: now }); hist = hist.filter(function (x) { return now - x.t < 30000; });
      var h = hist.map(function (x) { return x.n; }); // A B A B A
      if (h.length >= 5 && h[h.length - 1] === h[h.length - 3] && h[h.length - 3] === h[h.length - 5] && h[h.length - 2] === h[h.length - 4]) { scr = n; ev('stuck_backforth'); }
      scr = n; since = now; taps = []; idle();
    }
    document.addEventListener('pointerdown', function (e) {
      idle();
      if (e.target.closest('button, a, input, select, textarea, label, [data-act], [role=button], .sheet-w, .dk-ov')) { taps = []; return; }
      var now = Date.now(); taps.push(now); taps = taps.filter(function (x) { return now - x < 2000; });
      if (taps.length >= 3) { taps = []; ev('stuck_taps'); }
    }, true);
    document.addEventListener('keydown', idle, true);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) idle(); });
    // [M2.34-5] 시험 모드: 주소에 ?trace=1 이면 켜짐(?trace=0 끔). 화면 이름·누른 것의 종류(data-act·클래스)만 이 기기에 남김 — 이름·금액·글은 안 남김. 왼쪽 아래 "● REC" 누르면 내려받기.
    var TR = 'orcapix.trace', TL = 'orcapix.traceLog';
    try { var tq = new URLSearchParams(location.search).get('trace'); if (tq === '1') { localStorage.setItem(TR, '1'); localStorage.setItem(TL, '[]'); } if (tq === '0') localStorage.removeItem(TR); } catch (e) { /* */ }
    function trOn() { try { return localStorage.getItem(TR) === '1'; } catch (e) { return false; } }
    function tr(x) { if (!trOn()) return; try { var l = JSON.parse(localStorage.getItem(TL) || '[]'); x.t = Date.now(); l.push(x); if (l.length > 3000) l.splice(0, l.length - 3000); localStorage.setItem(TL, JSON.stringify(l)); } catch (e) { /* */ } }
    var r0 = onRoute; onRoute = function () { r0(); tr({ s: scr }); };
    document.addEventListener('pointerdown', function (e) { if (!trOn()) return; var el = e.target.closest('[data-act],[data-l],[data-wn],[data-start],button,a') || e.target; tr({ s: scr, tap: el.getAttribute && (el.getAttribute('data-act') || el.getAttribute('data-l') || el.getAttribute('data-wn') || el.getAttribute('data-start')) || (el.tagName + '.' + String(el.className || '').split(' ')[0]), x: Math.round(e.clientX / innerWidth * 100), y: Math.round(e.clientY / innerHeight * 100) }); }, true);
    if (trOn()) setTimeout(function () {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'trace-b'; b.textContent = '● REC';
      b.onclick = function () { var bl = new Blob([localStorage.getItem(TL) || '[]'], { type: 'application/json' }), a2 = document.createElement('a'); a2.href = URL.createObjectURL(bl); a2.download = 'orcapix-trace-' + isoDay(Date.now()) + '-' + new Date().toTimeString().slice(0, 5).replace(':', '') + '.json'; document.body.appendChild(a2); a2.click(); a2.remove(); };
      document.body.appendChild(b);
    }, 1500);
    return { route: function () { onRoute(); }, name: function () { return scr; } };
  })();
  setTimeout(function () { try { Stuck.route(); } catch (e) { /* */ } }, 3000); // 처음 연 화면
  // ---- [1223] 알림 예약: 이 휴대폰에서 언제 무엇을 알릴지 셈(lembra.js) → 서버엔 링크 코드 + 시각만 ----
  /** 때가 지난 예약 → 울린 기록(한 견적 2번 제한). 서비스 워커가 남긴 기록(remLog)은 GA 로 세고 비움(이름·금액 없음) */
  function remFold() {
    var now = Date.now(), log = S.set.lembLog || {}, plan = S.set.lemb || [], past = plan.filter(function (x) { return x.at <= now; });
    if (past.length) { past.forEach(function (x) { var a = log[x.did] = log[x.did] || []; if (!a.some(function (l) { return l.k === x.k && l.at === x.at; })) a.push({ k: x.k, at: x.at }); }); Object.keys(log).forEach(function (i) { if (!getDoc(i)) delete log[i]; }); setv('lembLog', log); setv('lemb', plan.filter(function (x) { return x.at > now - 600000; })); } // 막 때가 된 것은 10분 남김 — 앱이 열려 있어도 푸시가 와서 글을 찾게
    return log;
  }
  function remStats() { DB.get('kv', 'remLog').then(function (l) { if (!l || !l.length) return; l.forEach(function (x) { gaEv(x.tap ? 'remind_open' : 'remind_show', '', { step: x.k }); }); return DB.put('kv', [], 'remLog'); }).catch(function () {}); }
  function remPlan() {
    if (!S.set.pushOn || !window.Lembra) return Promise.resolve();
    if (booted) remStats();
    var log = remFold(), now = Date.now(), list = (S.set.lemb || []).filter(function (x) { return x.at <= now && getDoc(x.did) && getDoc(x.did).server; }).concat(Lembra.plan(S.docs, totals, log, now));
    setv('lemb', list);
    var items = list.map(function (x) { var d = getDoc(x.did); return { t: d.server.t, k: d.server.k, kind: x.k, at: x.at }; }), sig = JSON.stringify(items.map(function (x) { return [x.t, x.kind, x.at]; }));
    if (sig === (S.set.lembUp || '[]') || !navigator.onLine) return Promise.resolve();
    return Api.plan(device(), items).then(function () { return setv('lembUp', sig); }, function () { /* 다음에 다시 */ });
  }
  function remSoon() { clearTimeout(remSoon.h); remSoon.h = setTimeout(remPlan, 500); }
  /** [1223] 잠금 화면에 금액 숨기기 — 알림을 켠 휴대폰에만 보임(더 보기) */
  function pushHideRow() { return S.set.pushOn ? '<label class="check big push-hide"><input type="checkbox" id="pushHide"' + (S.set.pushHide ? ' checked' : '') + '><span><b>' + esc(t('push_hide')) + '</b><small>' + esc(t('push_hide_s')) + '</small></span></label>' : ''; }
  document.addEventListener('change', function (e) { if (e.target.id === 'pushHide') { setv('pushHide', e.target.checked); toast('ok', t(e.target.checked ? 't_push_hide' : 't_push_show')); } });
  function setv(k, v) { if (k === 'biz' && S.set.bizDraft) setv('bizDraft', null); S.set[k] = v; return DB.put('kv', v, k); }
  function saveDoc(d) { try { localStorage.setItem('orcapix.temdados', '1'); } catch (e) { /* nada */ } d.updatedAt = Date.now(); var i = S.docs.findIndex(function (x) { return x.id === d.id; }); if (i < 0) S.docs.push(d); else S.docs[i] = d; remSoon(); return DB.put('docs', d); }
  function getDoc(id) { return S.docs.find(function (d) { return d.id === id; }); }
  function biz() { return S.set.biz || {}; }
  function bizReady() { var b = biz(); return !!(b.name && b.pix && b.pix.value); } // [M2.35-2] 도시는 보내기에 필요 없음(공개 페이지 등록 때 물음)
  function profOf(id) { return (S.cat && S.cat.professions.concat(S.set.customProfs || []).find(function (p) { return p.id === id; })) || null; }
  function nm(o) { return (o && o.names && (o.names[lang] || o.names.pt || o.names[Object.keys(o.names)[0]])) || ''; } // [1221] 직접 적은 직업은 적은 언어 이름만 있을 수 있음
  // [M2.2-7] Número do documento: o maior entre o contador e (maior número já usado + 1). Antes vinha só do contador,
  // que em algumas rotas não avançava (v1.0.1 só ao enviar; duplicar; backup importado) → o mesmo número de novo.
  function maxDocNum() { return S.docs.reduce(function (m, d) { return Math.max(m, parseInt(String(d.num || '').replace(/\D/g, ''), 10) || 0); }, 0); }
  function nextNum() { var n = Math.max(S.set.nextNum || 1, maxDocNum() + 1); return ('000' + n).slice(-4); }

  /** documento que vai para o servidor/PDF (sem telefone do cliente) */
  function payload(d) {
    var b = biz(), p = profOf(d.prof);
    return {
      v2: d.v2 ? true : undefined, deal: d.v2 ? Deal.copy(d.deal) : undefined, // [1229]
      mode: d.kind === 'orc' && !d.v2 && workMode(d) !== 'svc' ? workMode(d) : undefined, // [1228] 판매·주문 제작용 계약서 미리 보기
      kind: d.kind, num: d.num, createdAt: d.createdAt, validDays: d.kind === 'orc' ? d.validDays : 0,
      biz: { name: b.name, call: b.call || '', prof: p ? (p.names.pt || nm(p)) : '', city: b.city, wa: b.wa || '', docid: b.docid || '', pix: b.pix || null, logo: b.logo || null },
      client: { nick: d.client.nick },
      lang: docLang(d),
      lines: d.lines.map(function (l) { return { id: l.id, name: l.name, names: l.names, unit: l.unit, qty: l.qty, price: l.price, material: !!l.material }; }),
      discountType: d.discountType || 'amount', discount: d.discount || 0, extra: d.extra || 0,
      profId: d.prof || '', // [M2.12] Marca/Entrega e teto do sinal seguem a profissão do documento
      depositPct: d.kind === 'orc' ? (d.v2 ? d.depositPct || 0 : Math.min(d.depositPct || 0, Calc.sinalMax(d.prof))) : 0, notes: d.notes || '',
      coupon: d.coupon || null,
      ct: d.v2 ? undefined : ctOut(d), // [M2.13-B] contrato do profissional (a página do cliente mostra a minuta com ele)
      bizId: bizPub() ? bizPub().id : undefined, // [M2.18] avaliação vai para a página pública
      bizSlug: bizPub() && bizPub().published ? bizPub().slug : undefined
    };
  }
  function totals(d) { return Calc.docTotals(payload(d)); }

  /** estado do documento para filtros e cores (SPEC §3.2 fluxo) */
  function status(d) { return Steps.status(d); } // [M2.15] mesmo código, agora em steps.js (o próximo passo usa ele)
  var ICON_ED = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>'; // [M2.28-7] 수정 = 선 연필(이모지·✎ 글자 대신)
  var STATUS_COLOR = { draft: '#6B736E', sent: '#0F766E', viewed: '#0F766E', replied: '#0F766E', done: '#0E6B3E', accepted: '#0E6B3E', scheduling: '#0E6B3E', sign: '#0E6B3E', deposit: '#6B736E', working: '#0E6B3E', paid: '#0E6B3E', canceled: '#6B736E', to_receive: '#6B736E', claimed: '#B91C1C' }; // [M2.28-1] 주황(#B45309)은 기다림(선금·받을 돈)에 쓰였음 → 기다림 회색, 손님 '냈어요'(내가 확인할 일) 빨강, 보낸 것 청록
  var FILTERS = { all: null, sent: ['sent', 'viewed', 'replied'], approved: ['accepted', 'scheduling', 'sign', 'working'], receivable: ['deposit', 'working', 'to_receive', 'claimed'], paid: ['paid'] };

  // ---------- telas ----------
  // [KIL 1214] 머리줄 왼쪽 위 처음 = 앱 로고(아이콘 그림). 글자 'O' 상자 대신
  function logoImg() { return '<img class="logo" src="icons/icon-192.png" alt="OrçaPix" width="36" height="36">'; }
  function nav(active) {
    var it = [['home', '#/', ICON.home, t('tab_home')], ['docs', '#/docs', ICON.docs, t('tab_docs')], ['clients', '#/clientes', ICON.users, t('tab_clients')], ['more', '#/mais', ICON.dots, t('tab_more')]];
    return '<div class="nav-sp" aria-hidden="true"></div><nav class="nav">' + it.map(function (x) { return '<a href="' + x[1] + '"' + (x[0] === active ? ' class="on"' : '') + '>' + x[2] + (x[0] === 'home' ? '<b class="nav-n" hidden></b>' : x[0] === 'docs' ? '<b class="nav-t" hidden aria-label="' + esc(t('todo_tab')) + '">!</b>' : '') + '<span>' + esc(x[3]) + '</span></a>'; }).join('') + '</nav>';
  }
  /** [1228 KIL] 문서·답·내 업체·쿠폰·내 페이지·계약서 화면에도 아래 탭과 광고 띠(띠는 kit 가 탭 위에 그림). 쓰는 중인 화면(편집기·등록 4단계)은 보내기·다음 버튼이 가려져서 뺌 */
  function navFix() {
    var h = curHash(); if ($('#app nav.nav') || !/^#\/(d|r|doc|negocio|cupons|pagina|ct)(\/|$)/.test(h) || !$('#app main')) return;
    var f = $('#app footer.foot'), w = document.createElement('div'); w.innerHTML = nav(/^#\/(d|r|doc|ct\/d)\//.test(h) ? 'docs' : 'more');
    $('#app main').classList.add('nav-pg'); if (f) f.classList.add('up');
    while (w.firstChild) app.appendChild(w.firstChild);
    bellPaint();
  }
  // Início
  // [M2.8-3] recibo sem orçamento/contrato: um toque no Início e em Documentos
  var ICON_LOCK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
  var ICON_REC = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>';
  // [kit 1.4.9·KIL 1213] 머리줄 오른쪽 = kit 단추 (?) 도움말(처음 안내 다시 보기) · Sair(나가기) [KIL 1219, 테마·언어는 더 보기 줄] — 모든 앱 같은 모양. 옛 둥근 PT 단추 대신
  function langBtn() { return '<span id="dkHead"></span>'; }
  // 머리 칸은 한 화면에 하나(kit 는 칸 하나만 기억). 화면을 그릴 때마다(아래 MutationObserver) 빈 칸이면 다시 붙임. 첫 화면 두 곳(data-hk 없음)의 (?) = 처음 안내 다시 보기
  function headMount() { var h = $('#dkHead'); if (!h || h.childNodes.length) return; if (!kitInit()) { setTimeout(headMount, 400); return; } var k = h.getAttribute('data-hk'); try { DuriupKit.mountHead({ mount: h, help: k ? function () { helpSheet(k); } : guideReset }); } catch (e) { /* nada */ } }
  // 테마 = 밝게·어둡게 두 가지(시스템 없음). index.html 머리 스크립트가 그리기 전에 data-theme 을 붙여 둠(저장값, 없으면 처음만 폰 설정) [KIL 1213]
  function curTheme() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function applyTheme(m) {
    m = m === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', m);
    try { localStorage.setItem('orcapix.theme', m); } catch (e) { /* nada */ }
    var mt = document.querySelector('meta[name=theme-color]'); if (mt) mt.setAttribute('content', m === 'dark' ? '#0B0F0D' : '#F3F4F1');
    if (kitReady) try { DuriupKit.themeSync(); } catch (e) { /* nada */ }
  }
  function setLang(v) { lang = v; setv('lang', v); document.documentElement.lang = { pt: 'pt-BR', es: 'es', en: 'en', ko: 'ko', zh: 'zh-Hans' }[v]; route(); if (window.DuriupKit && DuriupKit.relang) DuriupKit.relang(); }
  // [kit 1.4.1·1208] 옛 아이폰 설치 팁 카드(installTip)는 지움 — 설치 띠·안내는 kit(installMount)가 맡음(신호를 두 곳에서 잡지 않게)

  // primeiro uso: escolher profissão
  function vOnboard() {
    app.innerHTML = '<header class="top">' + (curHash() === '#/prof' ? '<a class="ib" data-back href="#/" aria-label="' + esc(t('back')) + '">' + ICON.back + '</a>' : '') + '<div class="brand">' + logoImg() + '<div><b>OrçaPix</b><span>' + esc(t('tagline')) + '</span></div></div>' + langBtn() + '</header>' +
      '<main class="scroll"><h1 class="h1">' + esc(t('onb_title')) + '</h1><p class="mut">' + esc(t('onb_sub')) + '</p><div class="profs">' +
      S.cat.professions.map(function (p) { return '<button type="button" class="prof" data-prof="' + p.id + '"><span class="pi">' + profIcon(p.id) + '</span>' + esc(nm(p)) + '</button>'; }).join('') +
      '</div><p class="mut sm">' + esc(t('onb_note')) + '</p><p class="mut sm onb-cri">' + esc(t('onb_criador')) + '</p></main>';
    headMount();
  }

  // Novo / editar
  // [M2.1-4] O documento em edição (E) é salvo a cada mudança: kv 'editbuf' (cópia de trabalho) + rascunho em Documentos.
  // Antes ficava só na memória: qualquer recarga da página (puxar para atualizar, Android fechar a aba ao abrir o WhatsApp) apagava tudo.
  var E = null; // documento em edição
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function newDoc(kind) {
    return { id: rid(12), num: nextNum(), isNew: true, draft: true, kind: kind || 'orc', prof: S.set.prof, client: { nick: '', phone: '' }, lines: [], discountType: 'amount', discount: 0, extra: 0, validDays: S.set.validDays || 7, depositPct: 0, notes: S.set.notes || '', createdAt: Date.now(), history: [] };
  }
  /** [1225] 적은 것이 있나 — 손님·품목이 없어도 주소·메모·금액·사진을 적었으면 초안으로 남긴다 */
  function hasInk(d) { return !!(d.client.nick || d.lines.length || (d.notes && d.notes !== (S.set.notes || '')) || (d.os && (d.os.address || (d.os.photos || []).length)) || (d.rec && d.rec.amount)); }
  function persistE() {
    if (!E) return;
    setv('editbuf', copy(E));
    if (E.isNew && hasInk(E)) {
      if (!E.numTaken) { E.num = nextNum(); E.numTaken = true; setv('nextNum', parseInt(E.num, 10) + 1); }
      saveDoc(copy(E));
    }
  }
  function vEdit(id) {
    if (!E || (id && E.id !== id)) {
      var src = id && getDoc(id);
      E = src ? copy(src) : newDoc();
    }
    if (E.isNew && !E.numTaken) E.num = nextNum();
    if (E.isNew && !E.profChosen && !E.lines.length && !E.client.nick && profsOf().length > 1 && E.kind === 'orc') return vProfStep();
    if (E.v2) return vSimple();
    persistE();
    var d = E, tt = totals(d), p = profOf(d.prof) || profOf('outro');
    var used = {}; d.lines.forEach(function (l) { used[l.id] = 1; });
    // [M2.1-5] "Meus itens": itens que eu criei + recentes, antes dos itens padrão da profissão
    var mine = allCustom().map(function (i) { return i.id; }).reverse(); // [M2.2-12] meus itens de qualquer profissão
    var recent = (S.set.recent || {})[d.prof] || [];
    var myIds = mine.concat(recent).filter(function (x, i, a) { return a.indexOf(x) === i && !used[x]; });
    var myItems = myIds.map(function (x) { return findItem(d.prof, x); }).filter(function (i) { return i && !i.material; }).slice(0, 8);
    var defItems = p.items.filter(function (i) { return !i.material && !used[i.id] && myIds.indexOf(i.id) < 0; }).slice(0, 6);
    var chip = function (i) { var pr = (S.set.prices || {})[i.id]; return '<button type="button" class="chip-add" data-add="' + i.id + '">+ ' + esc(nm(i) || i.name) + (pr ? ' <small>' + money(pr) + '</small>' : '') + '</button>'; };
    var isEdit = !!getDoc(d.id) && !d.isNew, sentV = d.server ? d.server.v : 0;
    var depRow = d.kind !== 'orc' ? '' : '<div class="r"><span>' + esc(t('deposit')) + ' <small>(' + esc(t('max10')) + ')</small></span><span class="dchips">' + Calc.chipsFor(d.prof).map(function (pc) {
      var amt = Calc.webDeposit(Calc.compute({ lines: payload(d).lines, discountType: d.discountType, discount: d.discount, extra: d.extra || 0, coupon: d.coupon || null }) /* [M2.24-2] 선금은 할인·쿠폰 뒤 금액 */, pc, d.prof);
      return '<button type="button" data-dep="' + pc + '" class="' + (d.depositPct === pc ? 'on' : '') + '">' + pc + '%' + (d.depositPct === pc && amt ? ' · ' + brl(amt) : '') + '</button>';
    }).join('') + '</span></div>';
    app.innerHTML =
      '<header class="bar"><a class="ib" data-back href="' + (isEdit ? '#/doc/' + d.id : '#/') + '" aria-label="' + esc(t('back')) + '">' + ICON.back + '</a>' + logoImg() + '<h1>' + esc(d.quick ? t(d.qkMode === 'cob' ? 'wn_cob_t' : d.qkMode === 'rec' ? 'k_rec' : 'qk_title') : t('k_' + d.kind)) + ' <span>nº ' + esc(d.num) + '</span></h1>' +
      (d.isNew && hasInk(d) ? '<button type="button" class="pill gray" data-act="discard">' + esc(t('discard')) + '</button>' : '') + helpBtn(d.quick ? 'quick' : d.kind === 'orc' ? 'novo' : d.kind === 'cob' ? 'rec' : d.kind) + '</header>' +
      (profsOf().length > 1 ? '<div class="profbar">' + profsOf().map(function (x) { return '<button type="button" class="chip-s' + (x === d.prof ? ' on' : '') + '" data-eprof="' + x + '">' + esc(nm(profOf(x))) + '</button>'; }).join('') + '</div>' : '') +
      (d.kind === 'cob' ? '' : '<div class="seg" role="group">' + (d.kind === 'os' ? ['orc', 'os', 'rec'] : ['orc', 'rec']).map(function (k) { return '<button type="button" data-kind="' + k + '" aria-pressed="' + (d.kind === k) + '">' + esc(t('k_' + k)) + '</button>'; }).join('') + '</div>') +
      '<main class="scroll pad-b">' + guideBar() +
      (d.kind !== 'orc' ? '<p class="kind-why">' + esc(t(d.quick ? 'qk_why' : d.kind === 'os' ? 'os_why' : d.kind === 'cob' ? 'cob_why' : 'rec_why')) + '</p>' : '') +
      (d.isNew && hasInk(d) ? '<p class="saved-note">✓ ' + esc(t('draft_saved')) + '</p>' : '') +
      '<section class="card client" data-act="client">' + (d.client.nick
        ? '<span class="av">' + esc(initials(d.client.nick)) + '</span><div><b>' + esc(d.client.nick) + '</b><span>' + esc(Inp.phoneText(d.client.phone) || t('no_phone')) + '</span></div><button type="button" class="pill gray">' + esc(t('change')) + '</button>'
        : '<span class="av">+</span><div><b>' + esc(t('pick_client')) + '</b><span>' + esc(t('pick_client_sub')) + '</span></div>') + '</section>' +
      (d.kind === 'orc' && d.isNew && !d.lines.length && d.client.nick && lastFor(d) ? '<button type="button" class="link sm repeat" data-act="repeatLast">↻ ' + esc(t('repeat_last')) + '</button>' : '') +
      '<section class="card"><div class="row-b"><h2>' + esc(d.quick ? t('qk_what') : t('items')) + '</h2><button type="button" class="link sm" data-act="prof">' + esc(nm(p)) + ' ▾</button></div>' +
      d.lines.map(lineRow).join('') + // [M2.29-1] 재료 품목도 여기(전에는 접힌 추가 옵션 안 재료 칸에만 그려져 '눌러도 안 들어감'처럼 보였고, 빠른 청구엔 그 칸이 없어 아예 안 보였음)
      (d.lines.length && !S.set.itemHintDone ? '<p class="item-hint">' + esc(t('item_hint')) + '</p>' : '') +
      '<button type="button" class="add-big" data-act="allitems">+ ' + esc(t('add_item_big')) + '</button></section>' +
      (d.kind === 'orc' && d.prof === 'criador' ? '<section class="card rows">' + depRow + '</section>' : '') + // [M2.15-6] criador: só o sinal fica fora
      '<details class="opts"' + (S.set.optsOpen ? ' open' : '') + '><summary><b>' + esc(t('opts')) + '</b><small>' + esc(t('opts_sub')) + '</small></summary>' +
      '<section class="card rows">' +
      '<div class="r" data-act="discount"><span>' + esc(t('discount')) + '</span><b class="' + (d.discount ? '' : 'teal') + '">' + (d.discount ? '- ' + brl(tt.discount) + (d.discountType === 'percent' ? ' (' + String(d.discount).replace('.', ',') + '%)' : '') : d.coupon ? esc(t('coupon') + ' ' + d.coupon.code) : esc(t('add'))) + '</b></div>' +
      (d.kind === 'orc' ? '<div class="r" data-act="valid"><span>' + esc(t('validity')) + '</span><b>' + esc(t('n_days', { n: d.validDays })) + '</b></div>' : '') +
      (d.kind === 'cob' ? '' : '<div class="r col" data-act="materials"><div class="row-b"><span>' + esc(t('materials_before')) + '</span><b class="teal">' + (tt.materials ? brl(tt.materials) : esc(t('add'))) + '</b></div></div>') +
      (d.kind === 'orc' && d.prof !== 'criador' ? depRow : '') +
      '<div class="r" data-act="notes"><span>' + esc(t('notes')) + '</span><b class="' + (d.notes ? 'trunc' : 'teal') + '">' + esc(d.notes || t('add')) + '</b></div>' +
      '<div class="r" data-act="coupon"><span>' + esc(t('coupon')) + '</span><b class="' + (d.coupon ? '' : 'teal') + '">' + (d.coupon ? esc(d.coupon.code) + ' · −' + brl(tt.coupon) : esc(t('add'))) + '</b></div>' +
      '<div class="r" data-act="addPix"><span>' + esc(t('pix_key')) + '</span><b class="' + (biz().pix ? 'trunc' : 'teal') + '">' + esc(biz().pix ? t('kt_' + biz().pix.type) + ' · ' + Pix.display(biz().pix) : t('add_pix')) + '</b></div>' +
      '</section></details>' +
      (d.quick ? '' : kindCard(d)) +
      (d.quick ? '<section class="card qk-end"><div class="row-b"><span class="mut">' + esc(t('qk_amount')) + '</span><b class="big-n">' + brl(tt.total) + '</b></div>' +
        // [M2.34-1] '무엇을 할까요?' 에서 고른 길이면 그 버튼 하나만(qkMode cob|rec) — 받을 돈인데 "어떻게 받았나요"·영수증 버튼이 같이 보여 헷갈렸음
        (d.qkMode === 'cob' ? '' : '<span class="mut sm">' + esc(t(d.qkMode === 'rec' ? 'qk_how_got2' : 'qk_how_got')) + '</span><div class="chips">' + ['pix', 'dinheiro', 'cartao', 'transferencia'].map(function (k) { return '<button type="button" class="chip-s' + ((d.qkHow || 'pix') === k ? ' on' : '') + '" data-qkhow="' + k + '">' + esc(t('pay_' + k)) + '</button>'; }).join('') + '</div>') +
        (d.qkMode === 'rec' ? '' : '<button type="button" class="big-choice qk-go main" data-act="qkCob"><b>' + ICON.wa + esc(t('qk_cob')) + '</b><small>' + esc(t('qk_cob_sub')) + '</small></button>') +
        (d.qkMode === 'cob' ? '' : '<button type="button" class="big-choice qk-go main' + (d.qkMode === 'rec' ? '' : ' qk-rec2') + '" data-act="qkRec"><b>' + ICON_REC + esc(t('qk_rec')) + '</b><small>' + esc(t('qk_rec_sub')) + '</small></button>') + '</section>' : '') +
      '</main>' +
      (d.quick ? '' : '<footer class="foot"><div><span class="mut sm">' + esc(t('total')) + '</span><b class="tot">' + brl(tt.total) + '</b></div>' +
      '<span class="pv-w"><span class="pv-l" aria-hidden="true">' + esc(t('pv_l')) + '</span>' + '<button type="button" class="pill gray tb tb-ic" data-act="toPdf" aria-label="' + esc(t('preview_txt')) + '" title="' + esc(t('preview_txt')) + '"' + (d.lines.length && d.client.nick ? '' : ' aria-disabled="true"') + '>' + svgIc('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', 22) + '</button></span>' + // [M2.27-5] 위에 작은 글 "미리 보기" · [M2.26-2] 미리 보기는 눈 아이콘(보내기 버튼 글 자리)
      '<span class="snd-w">' + (d.client.nick ? '<span class="to-l">' + esc(t('ed_to', { c: d.client.nick })) + (sentV ? ' · ' + esc(t('ed_to_v', { v: sentV + 1 })) : '') + '</span>' : '') + // [M2.26-2] 이름은 버튼 밖 작은 글로
      '<button type="button" class="btn" data-act="sendNow"' + (d.lines.length ? '' : ' aria-disabled="true"') + '>' + ICON.wa + '<span class="sn">' + esc(!d.client.nick ? t('ed_send_nocli') : t('ed_send')) + '</span></button></span></footer>');
    var od = $('details.opts'); if (od) od.addEventListener('toggle', function () { setv('optsOpen', od.open); });
    footPad();
    setTimeout(function () { edHint(d, tt); }, 350);
  }
  /** [M2.26-1] 금액이 바뀔 때마다(품목 추가·수정·삭제·할인·쿠폰·선금…): 보내기 버튼(빠른 청구는 "Pix로 청구하기")이 다시 은은히 빛나고
   *  말풍선이 3초쯤 보였다 사라짐. 버튼까지 스크롤은 문서마다 첫 번째만(kv nhSeen). 칸에 입력 중이면 칸을 벗어난 뒤에.
   *  처음 연 문서는 지금 상태를 기준으로 삼고(열기만 해서는 안 빛남), 한 번도 안내 못 본 문서는 한 번 보여 줌. 움직임 줄이기면 테두리만(app.css) */
  var nhSig = {}, nhT = null;
  function edSig(d, tt) { return JSON.stringify([d.lines.map(function (l) { return [l.id, l.name, l.qty, l.price, l.unit]; }), d.discountType, d.discount, d.coupon && d.coupon.code, d.extra, d.depositPct, d.qkHow, tt.total]); }
  function edHint(d, tt) {
    if (!d || !/^#\/(novo|editar)/.test(curHash())) return;
    var sg = edSig(d, tt), seenAll = S.set.nhSeen || {};
    if (nhSig[d.id] === undefined) nhSig[d.id] = d.lines.length && !seenAll[d.id] ? '' : sg;
    if (sg === nhSig[d.id] || !d.lines.length || !(tt.total > 0) || sheetOpen() || $('.gd-w')) return;
    var bt = d.quick ? $('.qk-go.main') : $('footer.foot [data-act=sendNow]');
    if (!bt || bt.disabled) return;
    var ae = document.activeElement;
    if (ae && ae.matches && ae.matches('input,textarea') && $('#app').contains(ae)) { if (!ae.dataset.nhw) { ae.dataset.nhw = 1; ae.addEventListener('blur', function () { delete ae.dataset.nhw; setTimeout(function () { if (E) edHint(E, totals(E)); }, 300); }, { once: true }); } return; }
    nhSig[d.id] = sg;
    var first = !seenAll[d.id];
    if (first) {
      var seen = Object.assign({}, seenAll); seen[d.id] = Date.now();
      var ks = Object.keys(seen); if (ks.length > 60) ks.sort(function (a, b) { return seen[a] - seen[b]; }).slice(0, ks.length - 60).forEach(function (k) { delete seen[k]; });
      setv('nhSeen', seen);
    }
    clearTimeout(nhT); document.querySelectorAll('.nh-tip').forEach(function (x) { x.remove(); }); document.querySelectorAll('.nh-glow').forEach(function (x) { x.classList.remove('nh-glow'); });
    var tip = document.createElement('div'); tip.className = 'nh-tip' + (d.quick ? '' : ' fixed'); tip.setAttribute('role', 'status');
    tip.textContent = d.quick ? t('nh_qk') : t('nh_send');
    if (d.quick) { // [실기기 1210] 말풍선이 글 흐름 안에 있어 사라질 때(누르는 순간) 버튼이 위로 뛰어 아래 버튼('영수증만')이 눌렸음 → 떠 있는 말풍선
      var par = bt.parentNode; if (getComputedStyle(par).position === 'static') par.style.position = 'relative';
      tip.classList.add('qk'); par.appendChild(tip); tip.style.top = Math.max(0, bt.offsetTop - tip.offsetHeight - 10) + 'px'; }
    if (d.quick) { if (first) bt.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    else { document.body.appendChild(tip); var f = $('footer.foot'); tip.style.bottom = ((f ? f.offsetHeight : 80) + 10) + 'px'; }
    void bt.offsetWidth; bt.classList.add('nh-glow'); if (d.quick && !d.qkMode && $('[data-act=qkRec]')) $('[data-act=qkRec]').classList.add('nh-glow'); // [M2.34] 두 길을 같이 빛냄
    var off = function () { clearTimeout(nhT); tip.remove(); document.querySelectorAll('.nh-glow').forEach(function (x) { x.classList.remove('nh-glow'); }); document.removeEventListener('pointerdown', off, true); window.removeEventListener('hashchange', off); };
    setTimeout(function () { document.addEventListener('pointerdown', off, true); }, 600); window.addEventListener('hashchange', off); nhT = setTimeout(off, 3200);
    if (first) gaEv('next_hint', d.prof, { step: d.quick ? 'qk' : 'send' });
  }
  /** [M2.16-2] a barra fixa de baixo (total · pré-visualizar · enviar) cobria o preço do último item: o espaço embaixo
   *  do conteúdo era fixo (110px) e a barra cresceu quando o botão virou "Enviar para João". Agora = altura real da barra. */
  function footPad() {
    var f = $('footer.foot'), m = $('main.scroll'); if (!f || !m) return;
    m.style.paddingBottom = (f.offsetHeight + 24) + 'px';
  }
  if (window.visualViewport) visualViewport.addEventListener('resize', function () { footPad(); });
  window.addEventListener('resize', function () { footPad(); });
  function lineRow(l) {
    var i = E.lines.indexOf(l);
    return '<div class="line" data-i="' + i + '"><div class="ln-t" data-act="price"><span>' + esc(PdfDoc.lineName(l, lang)) + (l.material ? ' <small class="mat-t">' + esc(t('mat_tag')) + '</small>' : '') + '</span><span class="' + (l.price ? 'mut' : 'warn') + '">' + (l.price ? brl(l.price) + (l.unit !== 'un' ? ' / ' + esc(unitName(l.unit)) : '') : esc(t('set_price'))) + '</span></div>' +
      '<div class="step"><button type="button" data-q="-1" aria-label="' + esc(t('less')) + '">−</button><span class="qn">' + String(l.qty).replace('.', ',') + '</span><button type="button" data-q="1" aria-label="' + esc(t('more_q')) + '">+</button></div>' +
      '<span class="ln-a">' + money(Calc.lineAmount(l.qty, l.price)) + '</span>' +
      '<button type="button" class="ln-b" data-act="price">' + ICON_ED + esc(t('ed_btn')) + '</button>' + // [M2.28-7] 눈에 보이는 수정(줄 누르기도 그대로)
      '<button type="button" class="ln-b del" data-del="' + i + '"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"/></svg>' + esc(t('del_btn')) + '</button></div>';
  }
  function unitName(u) { var x = S.cat.units[u]; return x ? (x[lang] || x.pt) : u; }
  function allCustom() { var c = S.set.custom || {}, out = []; Object.keys(c).forEach(function (k) { out = out.concat(c[k]); }); return out; }
  function findItem(prof, id) {
    var mineAny = allCustom().find(function (i) { return i.id === id; }); if (mineAny) return mineAny;
    var p = profOf(prof), it = p && p.items.find(function (i) { return i.id === id; });
    if (it) return it;
    var c = ((S.set.custom || {})[prof] || []).find(function (i) { return i.id === id; });
    if (c) return c;
    for (var k = 0; S.cat && k < S.cat.professions.length; k++) { var f = S.cat.professions[k].items.find(function (i) { return i.id === id; }); if (f) return f; }
    return null;
  }
  function addLine(item) {
    var ex = E.lines.find(function (l) { return l.id === item.id; });
    if (ex) { ex.qty = Math.round((ex.qty + 1) * 1000) / 1000; return; }
    var names = item.names ? copy(item.names) : null;
    E.lines.push({ id: item.id, name: (names && names.pt) || item.name || nm(item), names: names, unit: item.unit || 'un', qty: 1, price: (S.set.prices || {})[item.id] || 0, material: !!item.material });
    var r = S.set.recent || {}; r[E.prof] = [item.id].concat((r[E.prof] || []).filter(function (x) { return x !== item.id; })).slice(0, 12); setv('recent', r);
    if (!E.v2 && !E.lines[E.lines.length - 1].price) setTimeout(function () { priceSheet(E.lines.length - 1); }, 60);
  }

  // PDF / ver e enviar — o papel aparece no IDIOMA DO DOCUMENTO (chips em cima); tocar num item corrige a tradução
  function vDoc(id) {
    var d = getDoc(id); if (!d) return go('#/docs');
    var L = docLang(d), K = DT(L), F = PdfDoc.fill;
    var p = Object.assign(payload(d), { lang: L }), tt = Calc.docTotals(p), st = status(d);
    var plan = PdfDoc.pixPlan(p, tt), pl = plan && biz().pix ? PdfDoc.pixPayload(p, plan.amount) : null;
    var b = p.biz, dirty = d.server && d.dirty;
    var dfmt = function (ms) { return new Date(ms).toLocaleDateString(K.loc, { day: '2-digit', month: '2-digit', year: 'numeric' }); };
    var o = d.os || {}, r = d.rec || {};
    app.innerHTML =
      '<header class="bar"><a class="ib" data-back href="#/docs" aria-label="' + esc(t('back')) + '">' + ICON.back + '</a>' + logoImg() + '<h1>' + esc(t('k_' + d.kind)) + ' <span>nº ' + esc(d.num) + '</span></h1>' + helpBtn('doc') + '<button class="ib" type="button" data-act="docmenu" aria-label="' + esc(t('menu')) + '">' + ICON.more + '</button></header>' +
      (d.sentAt ? '<a class="strip" href="#/r/' + d.id + '"><i style="background:' + STATUS_COLOR[st] + '"></i>' + esc(t('s_' + st)) + (dirty ? ' · ' + esc(t('changed_not_sent')) : '') + '<span>' + esc(t('see_history')) + ' ›</span></a>' : '') +
      (function () { if (!d.sentAt || d.canceled) return ''; var x = ns(d); return x.now ? '<div class="doc-now">' + nowCard(d, x, {}) + '</div>' : ''; })() + // [M2.34] 보낸 뒤 머무는 이 화면에 할 일이 작은 줄뿐이라 '다시 보내기'가 가장 큰 버튼이었음
      (d.langAuto ? '<p class="mut sm lang-auto pv">' + esc(t('lang_auto', { l: DT(L).name })) + '</p>' : '') + // [M2.35-2] 첫 문서는 언어 창 없이 보냄 — 여기서 바꿈
      '<div class="dlang"><span>' + esc(t('doc_lang')) + '</span>' + DLANGS.map(function (x) { return '<button type="button" class="' + (x === L ? 'on' : '') + '" data-dlang="' + x + '">' + x.toUpperCase() + '</button>'; }).join('') + '</div>' +
      '<main class="scroll pad-b"><article class="paper" lang="' + esc(K.loc) + '">' +
      '<div class="p-ttl"><h2>' + esc(K.kind[d.kind] || K.kind.orc) + '</h2><span>' + esc([K.no + ' ' + d.num, dfmt(d.createdAt), d.kind === 'orc' && d.validDays ? F(K.validUntil, { d: dfmt(d.createdAt + d.validDays * 86400000) }) : ''].filter(Boolean).join(' · ')) + '</span></div>' + // [M2.29-4] 문서 이름 맨 위 가운데 크게
      '<div class="p-top"><div class="p-biz"><span class="p-logo">' + (b.logo ? '<img src="' + esc(b.logo) + '" alt="">' : esc(initials(b.name || '?'))) + '</span><div><b>' + esc(b.name || t('your_business')) + '</b><span>' + esc([b.docid ? 'CPF/CNPJ ' + b.docid : '', Inp.phoneText(b.wa)].filter(Boolean).join(' · ')) + '</span></div></div></div>' +
      '<div class="p-cli"><span>' + esc(K.client) + '</span><b>' + esc(d.client.nick) + '</b>' + (d.client.phone ? '<span>' + esc(Inp.phoneText(d.client.phone)) + '</span>' : '') + '</div>' +
      (d.kind === 'os' && (o.date || o.address) ? '<div class="p-cli">' + (o.date ? '<span>' + esc(K.os.date) + ': ' + dfmt(new Date(o.date + 'T12:00').getTime()) + '</span>' : '') + (o.address ? '<span>' + esc(K.os.address) + ': ' + esc(o.address) + '</span>' : '') + '</div>' : '') +
      '<table class="p-tab"><thead><tr><th>' + esc(K.desc) + '</th><th>' + esc(K.qty) + '</th><th>' + esc(K.unit) + '</th><th>' + esc(K.total) + '</th></tr></thead><tbody>' +
      d.lines.map(function (l, i) { return '<tr><td><button type="button" class="ne" data-ne="' + i + '">' + (d.kind === 'os' ? '<span class="ck' + (o.checks && o.checks[l.id] ? ' on' : '') + '" aria-hidden="true"></span>' : '') + esc(PdfDoc.lineName(l, L)) + '</button>' + (l.material ? ' <small>(' + esc(K.material) + ')</small>' : '') + '</td><td>' + String(l.qty).replace('.', ',') + '</td><td>' + money(l.price) + '</td><td>' + money(Calc.lineAmount(l.qty, l.price)) + '</td></tr>'; }).join('') +
      '</tbody></table>' +
      (tt.discount ? '<div class="p-sum"><span>' + esc(K.discount) + '</span><span>- ' + brl(tt.discount) + '</span></div>' : '') +
      (tt.coupon ? '<div class="p-sum"><span>' + esc(K.coupon) + ' ' + esc(d.coupon.code) + '</span><span>- ' + brl(tt.coupon) + '</span></div>' : '') +
      '<div class="p-tot"><b>' + esc(K.TOTAL) + '</b><b>' + brl(tt.total) + '</b></div>' +
      (d.kind === 'rec' ? '<p class="p-rec">' + esc(F(K.received, { n: d.client.nick, v: brl(r.amount != null ? r.amount : tt.total) })) + ' <span class="paid">' + esc(K.paid) + '</span></p>' +
        '<div class="p-notes">' + (r.method ? '<span>' + esc(K.rec.via) + ': ' + esc(K.rec.method[r.method] || '') + '</span>' : '') + (r.date ? '<span>' + esc(K.rec.date) + ': ' + dfmt(new Date(r.date + 'T12:00').getTime()) + '</span>' : '') +
        (r.refTotal != null ? '<b>' + esc((function () { var left = Math.max(0, r.refTotal - (r.paidBefore || 0) - (r.amount != null ? r.amount : tt.total)); return left ? F(K.rec.remaining, { v: brl(left) }) : K.rec.settled; })()) + '</b>' : '') + '</div>' : '') +
      (pl ? '<div class="p-pix"><img alt="QR Code Pix" src="' + PdfDoc.qrPng(pl, 300) + '"><div><b>' + esc(K.payPix) + '</b><span>' + esc(plan.label) + ': <b>' + brl(plan.amount) + '</b></span><span>' + esc(F(K.key, { t: K.kt[b.pix.type] })) + ': ' + esc(Pix.display(b.pix)) + '</span><span class="cc">' + esc(pl.slice(0, 44)) + '…' + esc(pl.slice(-8)) + '</span></div></div>' :
        (plan && !biz().pix ? '<div class="p-pix empty"><span>' + esc(t('pix_after_setup')) + '</span><button type="button" class="btn sm" data-act="addPix">+ ' + esc(t('add_pix')) + '</button></div>' : '')) +
      '<div class="p-notes">' + (d.notes ? '<span>' + esc(d.notes) + '</span>' : '') + '<span>' + esc(K.notNF) + '</span></div>' +
      (d.kind === 'os' ? '<div class="p-photos">' + (o.photos || []).map(function (ph) { return '<span><img src="' + ph.src + '" alt=""><small>' + esc(ph.w === 'after' ? K.os.after : K.os.before) + '</small></span>'; }).join('') + '</div>' +
        '<div class="p-sign">' + (o.sig ? '<img src="' + o.sig + '" alt="">' : '') + '<span>' + esc(K.os.signDone) + (o.doneAt ? ' · ' + dfmt(o.doneAt) : '') + '</span></div>' : '') +
      (PREMIUM_ENABLED ? '<div class="p-made">Feito com OrçaPix</div>' : '') +
      (PdfDoc.PROMO ? '<a class="p-promo" href="https://orcapix.duriup.com.br/?src=pdf" target="_blank" rel="noopener"><span class="p-logo sm">O</span><span><b>' + esc(d.kind !== 'orc' && K.promo.title2 ? K.promo.title2 : K.promo.title) + '</b><small>' + esc(K.promo.btn) + '</small></span><img alt="" src="' + PdfDoc.qrPng(PdfDoc.PROMO_URL, 160) + '"></a>' : '') +
      '</article><p class="mut sm center">' + esc(t('tap_item_fix')) + '</p></main>' +
      '<footer class="foot"><button type="button" class="pill gray tb" data-act="sharePdf">' + ICON.share + esc(t('pdf_txt')) + '</button>' +
      '<button type="button" class="pill gray tb" data-act="edit"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4z"/></svg>' + esc(t('edit')) + '</button>' +
      '<button type="button" class="btn grow" data-act="send">' + ICON.wa + esc(d.sentAt && !dirty ? t('send_again') : dirty ? t('send_version', { v: (d.server.v || 1) + 1 }) : t('send_wa')) + '</button></footer>';
  }

  // Documentos
  var docFilter = 'all', docQuery = '';
  function vDocs() {
    var q = Inp.fold(docQuery.trim()), qn = /^#?\s*\d+$/.test(q) ? parseInt(q.replace(/\D/g, ''), 10) : null; // [M2.2-8] 0013, 13, #13
    var list = S.docs.filter(function (d) {
      var st = status(d), f = FILTERS[docFilter];
      if (f && f.indexOf(st) < 0) return false;
      if (qn != null && parseInt(String(d.num).replace(/\D/g, ''), 10) === qn) return true;
      return !q || Inp.fold(d.client.nick + ' ' + d.num + ' ' + Inp.phoneText(d.client.phone || '') + ' ' + (d.client.phone || '') + ' ' + d.lines.map(function (l) { return [l.name].concat(l.names ? Object.keys(l.names).map(function (k) { return l.names[k]; }) : []).join(' '); }).join(' ')).indexOf(q) >= 0; // [M2.3-2] nome, telefone, número e itens
    }).sort(function (a, b) { if (qn != null) { var x = parseInt(a.num, 10) === qn, y = parseInt(b.num, 10) === qn; if (x !== y) return x ? -1 : 1; } return (b.updatedAt || 0) - (a.updatedAt || 0); });
    var today = new Date().setHours(0, 0, 0, 0), week = today - 6 * 86400000, groups = {};
    list.forEach(function (d) { var g = d.updatedAt >= today ? 'today' : d.updatedAt >= week ? 'week' : 'older'; (groups[g] = groups[g] || []).push(d); });
    app.innerHTML = '<header class="hd"><div class="row-b"><h1>' + logoImg() + esc(t('tab_docs')) + '</h1><span class="grow"></span>' + helpBtn('docs') + '</div><label class="search">' + ICON.search + '<input id="q" value="' + esc(docQuery) + '" placeholder="' + esc(t('search_docs')) + '" aria-label="' + esc(t('search')) + '"></label>' +
      '<div class="fchips" role="group">' + Object.keys(FILTERS).map(function (k) { return '<button type="button" data-f="' + k + '" aria-pressed="' + (docFilter === k) + '">' + esc(t('f_' + k)) + '</button>'; }).join('') + '</div></header>' +
      '<main class="scroll">' + (S.docs.some(isPractice) ? '<button type="button" class="link red prac-clear" data-act="pracClear">' + esc(t('prac_clear')) + '</button>' : '') + (list.length ? ['today', 'week', 'older'].filter(function (g) { return groups[g]; }).map(function (g) {
        return '<span class="grp">' + esc(t('g_' + g)) + '</span>' + groups[g].map(docItem).join('');
      }).join('') : '<p class="empty">' + esc(S.docs.length ? t('no_match') : t('no_docs')) + '</p>') + '</main>' + nav('docs');
  }
  /** [M2.27-2] 내가 해야 할 일(빨강): 손님이 서명했고 내 서명만 남음 — 지금 카드·문서 목록·종 목록이 같이 씀 */
  function todoRed(d) { try { var n = ns(d).now; return n.who === 'me' && !!n.red; } catch (e) { return false; } }
  function todoTag(d) { return todoRed(d) ? '<span class="todo-r"><i aria-hidden="true">' + ICON_HAND + '</i>' + esc(t('todo_sign')) + '</span>' : ''; }
  function docItem(d) {
    var st = status(d), tt = totals(d), p = profOf(d.prof);
    return '<div class="doc-w' + (d.unread ? ' news' : '') + (todoRed(d) ? ' todo' : '') + '"><a class="doc" data-did="' + d.id + '" href="#/d/' + d.id + '"><div><b>' + esc(d.client.nick || '—') + (d.unread ? ' <span class="news-b still">' + esc(t('news')) + '</span>' : '') + (isPractice(d) ? ' <small class="tag prac">' + esc(t('prac_tag')) + '</small>' : '') + '</b><span>' + esc(t('k_' + d.kind)) + ' nº ' + esc(d.num) + ' · ' + esc(p ? nm(p) : '') + '</span>' + todoTag(d) + '</div>' +
      '<div class="r"><b>' + brl(tt.total) + '</b><span class="badge" style="--c:' + STATUS_COLOR[st] + '">' + esc(t('s_' + st)) + '</span></div></a>' +
      (d.lines.length && d.client.nick && st !== 'canceled' ? '<button type="button" class="wa-b" data-wadoc="' + d.id + '" aria-label="' + esc(t('send_wa')) + '">' + ICON.wa + '</button>' : '') +
      (st !== 'canceled' ? '<button type="button" class="pill gray doc-ed" data-doced="' + d.id + '">' + ICON_ED + esc(t('ed_btn')) + '</button>' : '') + '</div>'; // [M2.28-7] 눈에 보이는 수정(줄 누르기·길게 누르기도 그대로)
  }

  // Resposta / histórico do documento
  function vResp(id) {
    var d = getDoc(id); if (!d) return go('#/docs');
    var seenR = d.unread ? (d.seenAt || 0) : Date.now(); // [M2.16-3] o que chegou desde a última vez fica colorido (sem piscar) nesta vez
    if (d.unread) { d.unread = false; d.seenAt = Date.now(); DB.put('docs', d); }
    inboxRead(d.id);
    var r = d.remote || {}, tt = totals(d), st = status(d), last = r.lastReply;
    var hist = (d.history || []).slice().sort(function (a, b) { return a.at - b.at; });
    var lineById = {}; (r.doc ? r.doc.lines : d.lines).forEach(function (l) { lineById[l.id] = l; });
    var h = '<header class="bar"><a class="ib" data-back href="#/docs" aria-label="' + esc(t('back')) + '">' + ICON.back + '</a>' + logoImg() + '<div class="ttl"><h1>' + esc(t('scr_reply')) + '</h1><span>' + esc(d.client.nick) + ' · ' + esc(t('k_' + d.kind)) + ' nº ' + esc(d.num) + ' · ' + brl(tt.total) + '</span></div><a class="ib see-doc" href="#/doc/' + d.id + '" aria-label="' + esc(t('see_doc')) + '" title="' + esc(t('see_doc')) + '">' + svgIc('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>', 22) + '</a>' + helpBtn('resp') + '</header><main class="scroll pad-b">';
    if (d.sentAt && !d.canceled && !r.canceled) { var xr = ns(d); if (xr.now && xr.now.act !== 'resp') h += '<div class="doc-now">' + nowCard(d, xr, {}) + '</div>'; } // [M2.34] 답 화면에도 지금 할 일 카드(전에는 PDF·청구·새로 고침 세 버튼이 같은 무게라 무엇을 할지 몰랐음)
    h += '<section class="card hist chat">' + hist.map(function (e) { return histRow(e, seenR); }).join('') + (d.server ? '' : '<p class="mut sm">' + esc(t('not_uploaded')) + '</p>') + '</section>';
    if (r.canceled || d.canceled) h += '<section class="card"><b>' + esc(t('s_canceled')) + '</b></section>';
    else if (last && last.ver === r.v && last.type !== 'aceito') {
      var rm = (last.remove || []).map(function (x) { return lineById[x]; }).filter(Boolean);
      var qch = Object.keys(last.qty || {}).filter(function (x) { return lineById[x] && (last.remove || []).indexOf(x) < 0 && last.qty[x] !== lineById[x].qty; });
      h += '<section class="card reply' + (seenR < (last.at || 0) ? ' news' : '') + '">' + (seenR < (last.at || 0) ? '<span class="news-b still">' + ICON_DOWN + esc(t('news')) + '</span>' : '') + '<span class="tag">' + esc(t('r_' + last.type)) + '</span>' +
        (last.want ? '<div class="row-b"><span>' + esc(t('wants_value')) + '</span><b class="big-n">' + brl(last.want) + '</b></div>' : '') +
        (qch.length ? '<div class="rm"><span class="mut sm">' + esc(t('qty_changes')) + '</span>' + qch.map(function (x) { var l = lineById[x]; return '<span><b>' + esc(l.name) + '</b> · ' + esc(t('qty_from_to', { a: String(l.qty).replace('.', ','), b: String(last.qty[x]).replace('.', ',') })) + '</span>'; }).join('') + '</div>' : '') +
        (rm.length ? '<div class="rm"><span class="mut sm">' + esc(t('marked_remove')) + '</span>' + rm.map(function (l) { return '<span class="strike">' + esc(l.name) + ' · ' + money(Calc.lineAmount(l.qty, l.price)) + '</span>'; }).join('') + '</div>' : '') +
        (last.code ? '<div class="row-b"><span>' + esc(t('coupon')) + '</span><b class="cp-code">' + esc(last.code) + '</b></div>' : '') +
        (last.note ? '<p class="quote">“' + esc(last.note) + '”</p><button type="button" class="pill gray" data-trn="' + esc(last.note) + '">' + esc(t('translate')) + '</button>' : '') + '</section>';
      var quick = [];
      if (last.type === 'cupom') { var fc = findCoupon(last.code); quick.push(fc && couponValid(fc) ? '<button type="button" class="pill teal" data-quick="coupon">' + esc(t('q_coupon', { c: fc.code, v: couponText(fc) })) + '</button>' : '<span class="mut sm">' + esc(t('cp_not_found_client', { c: last.code })) + '</span>'); }
      if (rm.length || qch.length) { var after = Calc.docTotals(Object.assign(payload(d), { lines: applyChanges(payload(d).lines, last) })).total; quick.push('<button type="button" class="pill teal" data-quick="apply">' + esc(t('q_apply', { v: (d.server ? d.server.v : 1) + 1, t: brl(after) })) + '</button>', '<button type="button" class="pill gray" data-quick="adjust">' + esc(t('q_adjust')) + '</button>'); }
      if (last.want && last.want < tt.total) quick.push('<button type="button" class="pill teal" data-quick="want">' + esc(t('q_accept', { v: brl(last.want) })) + '</button>');
      quick.push('<button type="button" class="pill gray" data-quick="keep">' + esc(t('q_keep')) + '</button>');
      quick.push('<button type="button" class="pill gray" data-act="edit">' + esc(t('q_edit')) + '</button>');
      // [M2.34] 손님 답에 내가 답할 차례 — 고를 것들이 회색 작은 칩이고 '새로 고침'이 가장 큰 버튼이었음 → 큰 버튼으로(파랑 제안이 없으면 '견적 고치기'가 주 버튼)
      var hasTeal = quick.some(function (q) { return q.indexOf('pill teal') >= 0; });
      quick = quick.map(function (q) { return q.replace('class="pill teal"', 'class="btn full"').replace('class="pill gray" data-act="edit"', 'class="btn' + (hasTeal ? ' ghost' : '') + ' full" data-act="edit"').replace('class="pill gray"', 'class="btn ghost full"'); });
      var ed = quick.pop(); if (!hasTeal) quick.unshift(ed); else quick.push(ed); S.needAns = true;
      h += '<section class="card qa-card"><b>' + esc(t('quick_answer')) + '</b><div class="qa-col">' + quick.join('') + '</div></section>';
    }
    if (!r.canceled && ['accepted', 'scheduling', 'sign', 'deposit', 'working'].indexOf(st) >= 0) h = h.replace('<main class="scroll pad-b">', '<main class="scroll pad-b">' + stepsBar(d));
    if (d.kind === 'cob' && !r.canceled) h += cobBlock(d);
    if (!r.canceled && (st === 'accepted' || st === 'scheduling')) h += scheduleBlock(d);
    if (!r.canceled && (st === 'sign' || st === 'deposit' || st === 'working')) h += contractBlock(d);
    if (st === 'paid' && d.kind !== 'rec') h += '<section class="card"><b>' + esc(t('s_paid')) + '</b> · ' + brl(tt.total) + '</section>';
    if (!r.canceled && ['accepted', 'scheduling', 'sign', 'deposit', 'working'].indexOf(st) >= 0) { // [M2.7-7] o próximo passo em cima; o histórico vai para baixo
      var hs = h.indexOf('<section class="card hist">'), he = h.indexOf('</section>', hs) + 10;
      if (hs >= 0) { var hx = h.slice(hs, he); h = h.slice(0, hs) + h.slice(he) + hx; }
    }
    h += '</main><footer class="foot">' + (d.server ? '<button type="button" class="ib big" data-act="waAbout" aria-label="WhatsApp">' + ICON.wa + '</button>' : '') + /* [M2.36-1] 빈 글로 대화만 열던 아이콘 → "○○ 님, 견적서 번호 …:" + 링크 */
      (d.server && d.dirty ? '<button type="button" class="btn grow" data-act="send">' + esc(t('send_version_v', { v: (d.server.v || 1) + 1, t: brl(tt.total) })) + '</button>'
        : '<button type="button" class="' + (S.needAns ? 'pill gray grow' : 'btn grow ghost') + '" data-act="refresh">' + esc(t('refresh')) + '</button>') + '</footer>'; S.needAns = false;
    app.innerHTML = h;
  }
  /** [M2.16-3] linha do histórico: o que o CLIENTE fez (recebido) à esquerda em outra cor; o que eu fiz à direita */
  function isRecv(e) { var d = e.data || {}; return e.type === 'reply' || e.type === 'sched_ans' || e.type === 'view' || (e.type === 'sign' && d.role === 'client'); }
  function histRow(e, seen) {
    var r = isRecv(e), nw = r && e.type !== 'view' && e.at > (seen || 0);
    return '<div class="hr ' + (r ? 'recv' : 'sent') + (nw ? ' new' : '') + '"><i style="background:' + (r ? '#0E6B3E' : '#0F766E') + '"></i><span>' + esc(histText(e)) + (nw ? ' <b class="news-b still">' + esc(t('news')) + '</b>' : '') + '</span><span class="mut">' + ddmm(e.at) + ' ' + hhmm(e.at) + '</span></div>';
  }
  function histText(e) {
    var d = e.data || {};
    switch (e.type) {
      case 'sent': return t('h_sent', { v: e.ver || 1 });
      case 'version': return e.ver > 1 ? t('h_version', { v: e.ver }) : t('h_uploaded');
      case 'view': return t('h_view', { v: e.ver || 1 });
      case 'reply': return t('h_reply', { r: t('r_' + d.type) + (d.code ? ' ' + d.code : '') });
      case 'sched': return d.early ? t('h_ct_sent') : t('h_sched', { d: Contract.fmtDate(d.start) });
      case 'sched_ans': return d.ok ? t('h_sched_ok') : t('h_sched_no', { d: d.alt ? Contract.fmtDate(d.alt) : '—' });
      case 'sign': return d.role === 'client' ? t('h_sign_client', { n: d.name || '' }) : t('h_sign_owner');
      case 'cancel': return t('h_cancel');
      case 'deposit': return t('h_deposit');
      case 'paid': return t('h_paid');
      case 'nocontract': return t('h_nocontract');
      case 'contract_v': return t('h_contract_v', { v: (d && d.cv) || 2 });
      default: return e.type;
    }
  }
  function cobBlock(d) {
    var r = d.remote || {}, tt = totals(d), st = status(d);
    var h = '<section class="card"><div class="row-b"><h2>' + esc(t('k_cob')) + '</h2><span class="tag ' + (st === 'paid' ? 'ok' : 'warn') + '">' + esc(t('s_' + st)) + '</span></div><b class="big-n">' + brl(tt.total) + '</b>';
    if (st === 'paid') return h + '<p class="ok-big">✓ ' + esc(t('cob_done')) + '</p>' + (d.recId ? '<a class="btn ghost" href="#/doc/' + d.recId + '">' + esc(t('see_receipt')) + '</a>' : '') + '</section>';
    if (st === 'claimed') h += '<p class="warn-box">' + esc(t('claimed_line', { n: d.client.nick })) + '</p>';
    else h += '<p class="mut">' + esc(t('cob_wait')) + '</p>';
    h += '<button type="button" class="btn big-b" data-act="cobPaid">' + esc(t('confirm_rec')) + '</button>' +
      (st !== 'claimed' && d.client.phone && d.server ? '<button type="button" class="btn wa ghost" data-act="cobRemind">' + ICON.wa + esc(t('remind_wa')) + '</button>' : '') +
      '<p class="mut sm">' + esc(t('cob_note')) + '</p>';
    return h + '</section>';
  }
  var snKeep = {}; // [1225] 날짜 메모를 치다가 뒤로 갔다 와도 그대로
  app.addEventListener('input', function (e) { if (e.target.id === 'sn') snKeep[location.hash.split('/')[2]] = e.target.value; });
  function scheduleBlock(d) {
    var r = d.remote || {}, s = r.schedule, a = r.schedAns;
    var today = isoDay(Date.now() + 86400000); // [1225] 옛 toISOString 은 세계 표준시라 밤 21시 뒤에는 모레가 됐음
    var h = '<section class="card"><h2>' + esc(t('set_date_title')) + '</h2>';
    if (s && !a) h += '<p class="mut">' + esc(t('date_sent_wait', { d: Contract.fmtDate(s.start) })) + '</p>';
    if (a && !a.ok) h += '<p>' + esc(t('client_proposed', { d: a.alt ? Contract.fmtDate(a.alt) : '—' })) + (a.note ? ' — “' + esc(a.note) + '”' : '') + '</p>' + (a.alt ? '<button type="button" class="btn sm" data-act="acceptAlt">' + esc(t('accept_this_date')) + '</button>' : '');
    var s0 = (a && a.alt) || (s && s.start) || (today + 'T08:00');
    h += condWrap('s', d, a && a.alt && s ? Object.assign({}, s, { start: a.alt }) : s, dayChips('sd', svcDay(s0)) + timeChips('st', svcTime(s0)) +
      '<span class="mut sm">' + esc(t('duration')) + '</span><div class="chips" id="dur">' + [1, 2, 3, 5, 7, 15, 30].map(function (n) { return '<button type="button" class="chip-s' + ((s ? s.days : 1) === n ? ' on' : '') + '" data-days="' + n + '">' + esc(t('n_days', { n: n })) + '</button>'; }).join('') + '</div>') +
      '<span class="mut sm">' + esc(t('pay_how')) + '</span><div class="chips" id="pay">' + ['pix', 'dinheiro', 'cartao', 'transferencia'].map(function (k) { return '<button type="button" class="chip-s' + ((s ? s.pay : 'pix') === k ? ' on' : '') + '" data-pay="' + k + '">' + esc(t('pay_' + k)) + '</button>'; }).join('') + '</div>' +
      (d.prof === 'criador' ? publiChips('pb', s && s.publi) : '') +
      '<label class="full">' + esc(t('sched_note')) + '<input id="sn" maxlength="300" value="' + esc(snKeep[d.id] != null ? snKeep[d.id] : (s && s.note) || '') + '"></label>' +
      '<button type="button" class="btn" data-act="sendSchedule">' + esc(s ? t('send_new_date') : t('send_date')) + '</button>' + skipLink(d) + '</section>';
    return h;
  }
  /** [M2.12-5] contrato de publi: alterações incluídas, prazo de aprovação da marca, quando o resto é pago */
  function publiChips(id, pb) {
    pb = pb || {}; var rev = pb.rev != null ? pb.rev : 1, appr = pb.appr || 3, when = pb.when || 'entrega';
    var g = function (key, lab, opts, cur) { return '<span class="mut sm">' + esc(t(lab)) + '</span><div class="chips">' + opts.map(function (o) { return '<button type="button" class="chip-s' + (String(o[0]) === String(cur) ? ' on' : '') + '" data-pv="' + id + key + '" data-v="' + o[0] + '">' + esc(o[1]) + '</button>'; }).join('') + '</div><input type="hidden" id="' + id + key + '" value="' + esc(cur) + '">'; };
    return g('rev', 'pub_rev', [[0, t('pub_none')], [1, '1'], [2, '2'], [3, '3']], rev) +
      g('appr', 'pub_appr', [2, 3, 5, 7].map(function (n) { return [n, t('n_days', { n: n })]; }), appr) +
      g('when', 'pub_when', [['entrega', t('pub_entrega')], ['15', t('pub_after', { n: 15 })], ['30', t('pub_after', { n: 30 })], ['60', t('pub_after', { n: 60 })]], when);
  }
  function readPubli(id, root) { var v = function (k) { var x = (root || document).querySelector('#' + id + k); return x ? x.value : null; }; return v('rev') == null ? null : { rev: +v('rev'), appr: +v('appr'), when: v('when') }; }
  // [M2.1] dia e hora por chips (próximos 8 dias + "Outra data" no calendário)
  function isoDay(ms) { var d = new Date(ms); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function dayChips(id, cur) {
    var loc = lang === 'zh' ? 'zh-CN' : lang === 'pt' ? 'pt-BR' : lang, days = [], found = false;
    var from = id === 'osd' || id === 'rdt' ? 0 : 1; // OS e recibo: hoje também
    for (var i = from; i <= 7 + from; i++) {
      var ms = Date.now() + i * 86400000, v = isoDay(ms), wd = new Date(ms).toLocaleDateString(loc, { weekday: 'short' }).replace('.', '');
      if (v === cur) found = true;
      days.push('<button type="button" class="chip-s' + (v === cur ? ' on' : '') + '" data-pv="' + id + '" data-v="' + v + '">' + esc(i === 0 ? t('today') : i === 1 ? t('tomorrow') : wd) + ' ' + ddmm(ms) + '</button>');
    }
    return '<span class="mut sm">' + esc(t('start_day')) + '</span><div class="chips" data-group="' + id + '">' + days.join('') +
      '<label class="chip-s other' + (found ? '' : ' on') + '">' + esc(t('other_date')) + '<input type="date" id="' + id + '" value="' + esc(cur) + '" min="' + isoDay(Date.now()) + '"></label></div>';
  }
  function timeChips(id, cur) {
    var ts = ['07:00', '08:00', '09:00', '10:00', '13:00', '14:00', '15:00'], found = ts.indexOf(cur) >= 0;
    return '<span class="mut sm">' + esc(t('start_time')) + '</span><div class="chips" data-group="' + id + '">' + ts.map(function (x) { return '<button type="button" class="chip-s' + (x === cur ? ' on' : '') + '" data-pv="' + id + '" data-v="' + x + '">' + x + '</button>'; }).join('') +
      '<label class="chip-s other' + (found ? '' : ' on') + '">' + esc(t('other_time')) + '<input type="time" id="' + id + '" value="' + esc(cur) + '" step="900"></label></div>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pv]'); if (!b) return;
    var g = b.parentNode; $$('.chip-s', g).forEach(function (x) { x.classList.toggle('on', x === b); }); if ($('.due-o b', g)) $('.due-o b', g).textContent = t('other_date');
    document.getElementById(b.dataset.pv).value = b.dataset.v;
  });
  document.addEventListener('change', function (e) { if (e.target.closest && e.target.closest('label.other')) { var dl = e.target.closest('.due-o'); if (dl && e.target.value) $('b', dl).textContent = ddmm(new Date(e.target.value + 'T12:00').getTime()); var g = e.target.closest('.chips'); $$('.chip-s', g).forEach(function (x) { x.classList.toggle('on', x === e.target.closest('label')); }); } });


  // Clientes
  function vClients() {
    var list = allClients();
    app.innerHTML = '<header class="hd"><div class="row-b"><h1>' + logoImg() + esc(t('tab_clients')) + '</h1>' + helpBtn('clientes') + '</div>' +
      '<div class="row"><button type="button" class="btn grow" data-act="newClient">+ ' + esc(t('new_client')) + '</button><button type="button" class="pill gray" data-act="importClients">' + esc(t('import_short')) + '</button></div></header><main class="scroll">' +
      (list.length ? list.map(function (c) {
        return '<div class="doc cl-row" data-ck="' + esc(clientKey(c)) + '"><span class="av">' + esc(initials(c.nick)) + '</span><div class="grow"><b>' + esc(c.nick) + '</b><span>' + esc([Inp.phoneText(c.phone || ''), c.city].filter(Boolean).join(' · ') || t('no_phone')) + (c.n ? ' · ' + esc(t('client_line', { n: c.n, v: brl(c.paid) })) : '') + '</span>' +
          '</div>' + // [M2.28-7] 손님 수정·삭제(전에는 없었음)
          '<button type="button" class="wa-b" data-clwa aria-label="' + esc(t('cw_wa', { c: c.nick })) + '">' + ICON.wa + '</button>' + /* [M2.36-1] 전에는 빈 글로 대화만 열어 보낼 게 없었음 → 최근 문서 링크 / 고르기 */ '<a class="pill gray" href="#/novo?c=' + encodeURIComponent(c.nick) + '&p=' + encodeURIComponent(c.phone || '') + '">' + esc(t('new_short')) + '</a>' + '<div class="cl-acts"><button type="button" class="pill gray" data-cled>' + ICON_ED + esc(t('ed_btn')) + '</button><button type="button" class="pill gray del-t" data-cldel>' + esc(t('del_btn')) + '</button></div></div>';
      }).join('') : '<p class="empty">' + esc(t('no_clients')) + '</p>') + '</main>' + nav('clients');
  }

  // ---------- folhas (bottom sheets) ----------
  /** [아이폰 1222] 키보드가 뜨면 창을 보이는 자리(visualViewport)에 맞춤 — 확인 버튼이 키보드 뒤에 숨지 않게 */
  function sheetFit() {
    var v = window.visualViewport; if (!v) return;
    var kb = Math.abs(v.scale - 1) < 0.02 && document.documentElement.clientHeight - v.height > 120;
    [].slice.call(document.querySelectorAll('.sheet-w:not(.gd-w)')).forEach(function (w) {
      var was = w.classList.contains('kb'); if (!kb && !was) return;
      w.classList.toggle('kb', kb);
      w.style.top = kb ? v.offsetTop + 'px' : ''; w.style.bottom = kb ? 'auto' : ''; w.style.height = kb ? v.height + 'px' : '';
      w.firstChild.style.maxHeight = kb ? (v.height - 10) + 'px' : '';
      var f = document.activeElement; if (kb && f && w.contains(f) && f.scrollIntoView && w._kh !== v.height) f.scrollIntoView({ block: 'center' }); w._kh = kb ? v.height : 0; // [1225] 'nearest' 는 아래 붙은 확인 버튼에 가려진 칸을 보이는 것으로 침(회사폰에서 이름 칸이 안 보였음)
    });
  }
  if (window.visualViewport) { visualViewport.addEventListener('resize', sheetFit); visualViewport.addEventListener('scroll', sheetFit); }
  function sheet(html, onOpen) {
    closeSheet(); document.querySelectorAll('.nh-tip').forEach(function (x) { x.remove(); }); /* [1226] 말풍선이 창 위에 겹치던 것 */ if (typeof guideOff === 'function') guideOff();
    var w = document.createElement('div'); w.className = 'sheet-w'; w.innerHTML = '<div class="sheet" role="dialog" aria-modal="true">' + html + '</div>';
    w.addEventListener('click', function (e) { if (e.target === w) { typedKeep(w); closeSheet(); } });
    document.body.appendChild(w);
    requestAnimationFrame(function () { w.classList.add('on'); });
    if (onOpen) onOpen(w.firstChild);
    typedBack(w); w.addEventListener('input', function () { typedKeep(w, 'live'); });
    w.addEventListener('keydown', function (e) { // [실기기 1210] 키보드 '다음/이동' — 다음 칸, 마지막 칸이면 확인(키보드가 확인 버튼을 가림)
      if (e.key !== 'Enter' || e.defaultPrevented || !w.isConnected) return;
      var x = e.target; if (!x || x.tagName !== 'INPUT' || /^(checkbox|radio|file)$/.test(x.type) || x.closest('.search')) return;
      e.preventDefault();
      var all = [].slice.call(w.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=file]):not([hidden])')).filter(function (y) { return y.offsetParent !== null && !y.disabled && !y.closest('.search') && !y.closest('details:not([open])'); });
      var nx = all[all.indexOf(x) + 1];
      if (nx) { nx.focus(); if (nx.scrollIntoView) nx.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
      x.blur(); var ok = w.querySelector('#ok'); if (ok) ok.click();
    });
    var f = w.querySelector('input:not([type=file]),textarea'); if (f && !f.dataset.nofocus) setTimeout(function () { f.focus(); }, 120);
    return w.firstChild;
  }
  /** [1225] 창에 적던 글: 뒤로 가기나 창 밖을 눌러 닫혔으면 기억했다가 같은 창을 다시 열 때 한 번 되살림. ×·확인으로 닫으면 기억하지 않음 */
  var typed = {}; // 치는 즉시 sessionStorage 에도 — 휴대폰이 탭을 다시 열거나 새로 고쳐도 남게(회사폰 1225: 상호를 치다 새로 고치면 사라졌음)
  try { typed = JSON.parse(sessionStorage.getItem('orcapix.typed') || '{}') || {}; } catch (e) { /* nada */ }
  function typedSave() { try { sessionStorage.setItem('orcapix.typed', JSON.stringify(typed)); } catch (e) { /* nada */ } }
  function typedKey(w) { var b = w.querySelector('.sh-h b'); return b ? curHash() + '|' + b.textContent : ''; }
  function typedFields(w) { return $$('input[id],textarea[id]', w).filter(function (x) { return !/^(checkbox|radio|file|hidden)$/.test(x.type) && !x.readOnly && x.id !== 'kv' && !x.closest('.search'); }); }
  function typedBack(w) {
    var k = w._tk = typedKey(w), o = typed[k]; delete typed[k]; // 이름은 열 때 정함 — 뒤로 가기 순간에는 주소가 잠깐 다름
    typedFields(w).forEach(function (x) { x._v0 = x.value; if (o && o[x.id] && o[x.id][0] === x.value) { x.value = o[x.id][1]; x.dispatchEvent(new Event('input', { bubbles: true })); if (x.dataset.selall && document.activeElement !== x) x.dispatchEvent(new Event('blur')); /* 금액은 80,00 꼴로 */ } });
  }
  function typedKeep(w, stay) {
    var k = w._tk, o = {}, n = 0; if (!k) return; if (stay !== 'live') w._keep = true;
    typedFields(w).forEach(function (x) { if (x._v0 !== undefined && x.value !== x._v0) { o[x.id] = [x._v0, x.value]; n++; } });
    if (n) typed[k] = o; else delete typed[k];
    typedSave();
  }
  function closeSheet() { $$('.sheet-w:not(.gd-w)').forEach(function (x) { if (x._tk && !x._keep && typed[x._tk]) { delete typed[x._tk]; typedSave(); } x.remove(); }); } // [M2.15] o balão do guia não é folha
  /** [M2.8-1] confirmação na própria tela (o "voltar" do celular = Cancelar), no lugar do confirm() do navegador */
  function ask(msg, okLabel, danger) {
    return new Promise(function (res) {
      var done = false;
      sheet('<p class="ask-m">' + esc(msg).replace(/\n/g, '<br>') + '</p><div class="row"><button type="button" class="pill gray grow" id="ano">' + esc(t('cancel')) + '</button><button type="button" class="btn grow' + (danger ? ' danger' : '') + '" id="ayes">' + esc(okLabel || 'OK') + '</button></div>', function (el) {
        el.parentNode.classList.add('ask-w');
        el.addEventListener('click', function (e) { if (e.target.id === 'ayes' || e.target.id === 'ano') { done = true; var y = e.target.id === 'ayes'; closeSheet(); res(y); } });
        new MutationObserver(function (m, o) { if (!el.parentNode.parentNode) { o.disconnect(); if (!done) res(false); } }).observe(document.body, { childList: true });
      });
    });
  }
  function sheetHead(title) { return '<div class="sh-h"><b>' + esc(title) + '</b><button type="button" class="x" data-close>×</button></div>'; }

  // [M2.1-9] botão principal de cada folha: grande, largura toda, preso embaixo
  function sheetFoot(main, extra) { return '<div class="sh-f">' + (extra || '') + '<button type="button" class="btn big-b" id="ok">' + esc(main) + '</button></div>'; }

  function clientSheet() {
    var recent = allClients().slice(0, 12);
    var canPick = 'contacts' in navigator && 'ContactsManager' in window;
    sheet(sheetHead(t('client')) +
      (recent.length ? '<span class="mut sm">' + esc(t('recent_clients')) + '</span><div class="chips">' + recent.map(function (c, i) { return '<button type="button" class="chip-s" data-rc="' + i + '">' + esc(c.nick) + '</button>'; }).join('') + '</div>' : '') +
      (canPick ? '<button type="button" class="btn ghost" id="pick">' + esc(t('pick_contact')) + '</button>' : '') +
      '<label>' + esc(t('client_nick')) + '<input id="cn" maxlength="40" value="' + esc(E.client.nick) + '" placeholder="' + esc(t('client_nick_ph')) + '"' + (recent.length ? ' data-nofocus="1"' : '') + '></label>' +
      '<label>' + esc(t('client_phone')) + '<input id="cp" value="' + esc(Inp.phoneText(E.client.phone || '')) + '" placeholder="(11) 98765-4321"></label><div class="hint" id="ph"></div>' +
      '<p class="mut sm">' + esc(t('client_privacy')) + '</p>' + cdataHtml(clientRec(E.client)) + sheetFoot(t('ok')), function (el) {
      Inp.phoneMask($('#cp', el), function (v) { phoneHint($('#ph', el), v); }); cdataBind(el);
      el.addEventListener('click', function (e) {
        var rc = e.target.closest('[data-rc]'); if (rc) { var c = recent[+rc.dataset.rc], cr = clientRec(c) || {}; $('#cn').value = c.nick; $('#cp').value = Inp.phoneText(c.phone || ''); $('#crn').value = cr.realName || ''; $('#cdoc').value = cr.docId ? Inp.docText(cr.docId) : ''; $('#cad').value = cr.addr || ''; if (cr.realName || cr.docId || cr.addr) $('.cdata', el).open = true; }
        if (e.target.id === 'pick') navigator.contacts.select(['name', 'tel'], { multiple: false }).then(function (r) {
          if (!r || !r[0]) return; var c = r[0];
          if (c.name && c.name[0]) $('#cn').value = c.name[0].split(' ').slice(0, 2).join(' ');
          if (c.tel && c.tel.length) pickContactPhone(c, function (ph) { $('#cp').value = Inp.phoneText(ph); phoneHint($('#ph', el), $('#cp').value); });
        }).catch(function () {});
        if (e.target.id === 'ok') {
          var n = $('#cn').value.trim(); if (!n) return fieldErr($('#cn', el), t('cli_need'));
          var ph = $('#cp').value; if (ph && Inp.phoneProblem(ph)) { phoneHint($('#ph', el), ph); return $('#cp').focus(); }
          var cd = cdataRead(el); if (!cd) return;
          var changed = E.client.nick !== n;
          E.client = { nick: n, phone: Inp.phoneE164(ph) };
          if (E.v2 && changed) { delete E.lang; E.deal = dealFor(E); } // [1229] 손님이 바뀌면 그 손님의 지난 약속
          if (E.afterCli || E.sendAfterCli) E.askedPhone = true; // [실기기 1210] 이 창에서 번호 칸을 방금 봤음 — 보내기 때 같은 번호를 또 묻지 않음
          if (cd.realName || cd.docId || cd.addr) upsertClient(Object.assign({ nick: n, phone: E.client.phone }, cd));
          closeSheet(); vEdit(E.id); if (E.afterCli) { var qk = E.afterCli; delete E.afterCli; setTimeout(function () { quickFinish(qk); }, 120); } if (E.pvAfterCli) { delete E.pvAfterCli; setTimeout(function () { var pb = $('[data-act=toPdf]'); if (pb) pb.click(); }, 120); } if (E.sendAfterCli && E.client.nick) { delete E.sendAfterCli; setTimeout(function () { var sb = $('[data-act=sendNow]'); if (sb) sb.click(); }, 120); }
        }
      });
    });
  }
  function phoneHint(h, v) {
    var p = Inp.phoneProblem(v); h.className = 'hint' + (p ? ' bad' : '');
    h.textContent = p === 'ddd' ? t('bad_ddd') : p === 'short' ? (Inp.digits(v).length >= 10 ? '' : t('phone_short')) : p === 'bad' ? t('bad_phone') : '';
    if (p === 'short' && Inp.digits(v).length < 10) h.className = 'hint';
  }
  function priceSheet(i) {
    var l = E.lines[i]; if (!l) return;
    var step = ['un', 'vis', 'pessoa', 'cento'].indexOf(l.unit) >= 0 ? 1 : 0.5;
    var it0 = findItem(E.prof, l.id); // [실기기 1210] 한국어 화면에 포어 이름(Visita técnica)이 제목으로 나왔음
    sheet(sheetHead((it0 && nm(it0)) || l.name) +
      '<label>' + esc(t('unit_price')) + ' (R$)<input id="pv" value="' + (l.price ? money(l.price) : '') + '" placeholder="0,00" class="money"></label>' +
      '<span class="mut sm">' + esc(t('quantity')) + ' (' + esc(unitName(l.unit)) + ')</span>' +
      '<div class="qrow"><button type="button" class="qb" data-qs="-1">−</button><input id="qv" inputmode="decimal" value="' + String(l.qty).replace('.', ',') + '"><button type="button" class="qb" data-qs="1">+</button></div>' +
      '<p class="mut sm">' + esc(t('price_memory')) + '</p>' + sheetFoot(t('ok'), '<button type="button" class="pill danger-t" id="rm">' + esc(t('del_item')) + '</button>'), function (el) {
      var cents = Inp.moneyMask($('#pv', el));
      el.addEventListener('click', function (e) {
        var qs = e.target.closest('[data-qs]');
        if (qs) { var q = parseFloat(String($('#qv').value).replace(',', '.')) || 0; q = Math.max(step, Math.round((q + step * +qs.dataset.qs) * 1000) / 1000); $('#qv').value = String(q).replace('.', ','); }
        if (e.target.id === 'rm') { closeSheet(); return delLine(i); }
        if (e.target.id === 'ok') {
          var pc = cents(), q2 = parseFloat(String($('#qv').value).replace(',', '.'));
          l.price = pc; if (q2 > 0) l.qty = Math.round(q2 * 1000) / 1000;
          if (pc) { var pr = S.set.prices || {}; pr[l.id] = pc; setv('prices', pr); }
          closeSheet(); vEdit(E.id);
        }
      });
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter') $('#ok').click(); });
    });
  }
  function allItemsSheet(materialsOnly) {
    var p = profOf(E.prof), custom = ((S.set.custom || {})[E.prof] || []).slice().reverse();
    var list = custom.concat(p.items).filter(function (i) { return materialsOnly ? i.material : true; });
    function rows(q) {
      q = Inp.fold(q || '');
      return list.filter(function (i) { return !q || Inp.fold(nm(i) + ' ' + (i.names ? i.names.pt : i.name)).indexOf(q) >= 0; }).map(function (i) {
        var inDoc = E.lines.some(function (l) { return l.id === i.id; }), mine = custom.indexOf(i) >= 0;
        return '<button type="button" class="li" data-pick="' + i.id + '"><span>' + (mine ? svgIc('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>', 16) + ' ' : '') + esc(nm(i) || i.name) + (lang !== 'pt' && i.names && i.names.pt !== nm(i) ? '<small>' + esc(i.names.pt) + '</small>' : '') + '</span><span class="mut sm">' + (inDoc ? '✓ ' : '') + ((S.set.prices || {})[i.id] ? brl(S.set.prices[i.id]) : '') + '</span></button>';
      }).join('');
    }
    sheet(sheetHead(materialsOnly ? t('materials_before') : t('all_items')) + '<label class="search">' + ICON.search + '<input id="iq" placeholder="' + esc(t('search')) + '" data-nofocus="1"></label><div class="list" id="il">' + rows('') + '</div>' +
      '<div class="sh-f"><button type="button" class="btn ghost big-b" data-act2="custom">' + esc(materialsOnly ? t('other_material') : t('other_item')) + '</button></div>', function (el) {
      $('#iq', el).addEventListener('input', function () { $('#il', el).innerHTML = rows(this.value); });
      el.addEventListener('click', function (e) {
        var pk = e.target.closest('[data-pick]'); if (pk) { addLine(findItem(E.prof, pk.dataset.pick)); closeSheet(); vEdit(E.id); }
        if (e.target.closest('[data-act2=custom]')) customSheet(materialsOnly);
      });
    });
  }
  function customSheet(material, preset) {
    sheet(sheetHead(t('create_new_item')) +
      '<label>' + esc(t('item_name')) + '<input id="in" maxlength="120" value="' + esc(preset || '') + '" placeholder="' + esc(t('item_name_ph')) + '"></label>' +
      '<label>' + esc(t('unit_price')) + ' (R$)<input id="ip" placeholder="0,00"></label>' +
      '<span class="mut sm">' + esc(t('unit')) + '</span><div class="chips" id="un">' + ['un', 'm2', 'm', 'h', 'dia', 'vis', 'kg'].map(function (u, i) { return '<button type="button" class="chip-s' + (i === 0 ? ' on' : '') + '" data-u="' + u + '">' + esc(unitName(u)) + '</button>'; }).join('') + '</div>' +
      '<label class="check"><input type="checkbox" id="mt"' + (material ? ' checked' : '') + '> ' + esc(t('is_material')) + '</label>' + sheetFoot(t('add')), function (el) {
      var unit = 'un', cents = Inp.moneyMask($('#ip', el));
      el.addEventListener('click', function (e) {
        var u = e.target.closest('[data-u]'); if (u) { unit = u.dataset.u; $$('#un button', el).forEach(function (b) { b.classList.toggle('on', b === u); }); }
        if (e.target.id === 'ok') {
          var n = $('#in').value.trim(); if (!n) return $('#in').focus();
          var nms = {}; nms[lang] = n; var it = { id: 'c_' + rid(8), name: n, names: nms, unit: unit, material: $('#mt').checked };
          var c = S.set.custom || {}; c[E.prof] = (c[E.prof] || []).concat([it]); setv('custom', c); // "Meus itens" na próxima vez
          if (cents()) { var pr = S.set.prices || {}; pr[it.id] = cents(); setv('prices', pr); }
          addLine(it); closeSheet(); vEdit(E.id);
        }
      });
    });
  }
  function discountSheet() {
    var tt = totals(Object.assign({}, E, { discount: 0 }));
    sheet(sheetHead(t('discount')) + '<span class="mut sm">' + esc(t('discount_pick')) + '</span><div class="chips">' + [5, 10, 15, 20].map(function (p) {
      return '<button type="button" class="chip-s' + (E.discountType === 'percent' && E.discount === p ? ' on' : '') + '" data-dp="' + p + '">' + p + '% · ' + brl(Math.round(tt.subtotal * p / 100)) + '</button>';
    }).join('') + '</div>' +
      '<label>' + esc(t('discount_value')) + '<input id="dv" value="' + (E.discount && E.discountType === 'amount' ? money(E.discount) : '') + '" placeholder="0,00"></label>' +
      '<button type="button" class="pick-row" id="dcp"><span>' + esc(t('coupon')) + '</span><b class="' + (E.coupon ? '' : 'teal') + '">' + esc(E.coupon ? t('coupon') + ' ' + E.coupon.code : t('cp_pick')) + ' ›</b></button>' + // [M2.24-2] 할인 줄에서 쿠폰 고르기
      sheetFoot(t('ok'), E.discount ? '<button type="button" class="pill gray" id="rm">' + esc(t('remove')) + '</button>' : ''), function (el) {
      var cents = Inp.moneyMask($('#dv', el));
      el.addEventListener('click', function (e) {
        var b = e.target.closest('[data-dp]'); if (b) { E.discountType = 'percent'; E.discount = +b.dataset.dp; closeSheet(); return vEdit(E.id); }
        if (e.target.id === 'rm') { E.discount = 0; closeSheet(); vEdit(E.id); }
        if (e.target.closest('#dcp')) { if (cents()) { E.discountType = 'amount'; E.discount = cents(); } closeSheet(); return setTimeout(docCouponSheet, 0); }
        if (e.target.id === 'ok') { if (cents()) { E.discountType = 'amount'; E.discount = cents(); } closeSheet(); vEdit(E.id); }
      });
    });
  }
  function choiceSheet(title, opts, cur, cb) {
    sheet(sheetHead(title) + '<div class="list">' + opts.map(function (o) { return '<button type="button" class="li" data-v="' + esc(o[0]) + '"><span>' + esc(o[1]) + '</span><span>' + (String(o[0]) === String(cur) ? '✓' : '') + '</span></button>'; }).join('') + '</div>', function (el) {
      el.addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (b) { closeSheet(); cb(b.dataset.v); } });
    });
  }
  var NOTE_CHIPS = ['Material incluso.', 'Material por conta do cliente.', 'Garantia de 90 dias.', 'Prazo de execução: 1 dia.', 'Pagamento por Pix.', 'Visita técnica descontada se aprovar.'];
  function notesSheet() {
    sheet(sheetHead(t('notes')) + '<span class="mut sm">' + esc(t('notes_tap')) + '</span><div class="chips">' + NOTE_CHIPS.map(function (n, i) { return '<button type="button" class="chip-s" data-nc="' + i + '">+ ' + esc(n) + '</button>'; }).join('') + '</div>' +
      '<label><textarea id="nt" maxlength="1500" rows="4" placeholder="' + esc(t('notes_ph')) + '" data-nofocus="1">' + esc(E.notes || '') + '</textarea></label>' +
      '<label class="check"><input type="checkbox" id="nd"> ' + esc(t('notes_default')) + '</label>' + sheetFoot(t('ok')), function (el) {
      el.addEventListener('click', function (e) {
        var nc = e.target.closest('[data-nc]'); if (nc) { var v = $('#nt').value.trim(); $('#nt').value = (v ? v + '\n' : '') + NOTE_CHIPS[+nc.dataset.nc]; nc.disabled = true; }
        if (e.target.id === 'ok') { E.notes = $('#nt').value.trim(); if ($('#nd').checked) setv('notes', E.notes); closeSheet(); vEdit(E.id); }
      });
    });
  }
  function langSheet() {
    if (kitInit()) return DuriupKit.openLang(); // [kit 1.4.9] 언어 창 = kit(언어만, 고르면 바로 닫힘) → setLang
    choiceSheet(t('m_lang'), [['pt', 'Português'], ['es', 'Español'], ['en', 'English'], ['ko', '한국어'], ['zh', '中文']], lang, setLang);
  }
  function profSheet(cb) {
    choiceSheet(t('m_prof'), allProfs().map(function (p) { return [p.id, nm(p)]; }), S.set.prof, cb); // [M2.28-15] 직접 적은 직업도
  }

  // [M2.1-7] chave Pix: primeiro o tipo (chips), depois o campo certo para o tipo
  var KT = ['CPF', 'CNPJ', 'PHONE', 'EMAIL', 'EVP'];
  var KT_ICON = (function () {
    var i = function (d) { return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
    return { CPF: i('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'), CNPJ: i('<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3"/>'), PHONE: i('<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>'), EMAIL: i('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'), EVP: i('<path d="M7 14a4 4 0 1 1 3.5-6H21v3h-2v3h-3v-3h-5.5A4 4 0 0 1 7 14z"/>') };
  })();
  function pixSheet(cur, wa, done, opt) {
    opt = opt || {};
    var type = cur ? cur.type : 'CPF';
    function field() {
      var v = cur && cur.type === type ? Pix.display(cur) : '';
      if (type === 'PHONE') v = cur && cur.type === 'PHONE' ? Inp.phoneText(cur.value) : '';
      return '<label>' + esc(t('kt_' + type)) + '<input id="kv" value="' + esc(v) + '" placeholder="' + esc({ CPF: '000.000.000-00', CNPJ: '00.000.000/0000-00', PHONE: '(11) 91234-5678', EMAIL: 'nome@gmail.com', EVP: '123e4567-e89b-12d3-a456-426614174000' }[type]) + '"></label>' +
        '<div class="hint" id="kh"></div><div class="chips" id="ks"></div>' +
        (type === 'PHONE' && wa ? '<button type="button" class="btn ghost" id="usewa">' + esc(t('use_my_wa')) + '</button>' : '') +
        (type === 'EVP' ? '<button type="button" class="btn ghost" id="paste">' + esc(t('paste')) + '</button>' : '');
    }
    sheet(sheetHead(t('pix_key')) + (opt.why ? '<p class="nb-why">' + esc(opt.why) + '</p>' : '') + '<div class="chips kt">' + KT.map(function (k) { return '<button type="button" class="chip-s kt-' + k + (k === type ? ' on' : '') + '" data-ktype="' + k + '">' + KT_ICON[k] + esc(t('kt_' + k)) + '</button>'; }).join('') + '</div>' +
      '<div id="kf">' + field() + '</div><p class="warn-box">' + esc(t('check_pix')) + '</p>' + (cur && opt.del ? '<button type="button" class="link red" id="kdel">' + esc(t('pix_del')) + '</button>' : '') + sheetFoot(opt.ok || t('save')), function (el) {
      function bind() {
        var inp = $('#kv', el);
        if (type === 'CPF') Inp.maskWith(inp, Inp.cpfText);
        if (type === 'CNPJ') Inp.maskWith(inp, Inp.cnpjText, 'text');
        if (type === 'PHONE') Inp.phoneMask(inp);
        if (type === 'EMAIL') { inp.type = 'email'; inp.setAttribute('inputmode', 'email'); inp.setAttribute('autocapitalize', 'off'); }
        if (type === 'EVP') { inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('autocomplete', 'off'); }
        inp.addEventListener('input', check); check();
      }
      function parse() { var v = $('#kv', el).value; return (type === 'CPF' ? Pix.cpf(v) : type === 'CNPJ' ? Pix.cnpj(v) : type === 'PHONE' ? Pix.phone(v) : type === 'EMAIL' ? Pix.email(v) : Pix.evp(v)); }
      function check() {
        var v = $('#kv', el).value.trim(), h = $('#kh', el), k = parse();
        $('#ks', el).innerHTML = type === 'EMAIL' ? Inp.emailSuggest(v).map(function (s) { return '<button type="button" class="chip-s" data-sug="' + esc(s) + '">' + esc(s) + '</button>'; }).join('') : '';
        var full = { CPF: 11, CNPJ: 14, PHONE: 10 }[type], len = Inp.digits(v).length + (type === 'CNPJ' ? (v.match(/[A-Z]/gi) || []).length : 0);
        if (!v || (!k && full && len < full) || (!k && type === 'EMAIL' && !/@[^.]+\.\w{2,}$/.test(v)) || (!k && type === 'EVP' && v.length < 36)) { h.className = 'hint'; h.textContent = ''; }
        else if (!k) { h.className = 'hint bad'; h.textContent = type === 'PHONE' && Inp.phoneProblem(v) === 'ddd' ? t('bad_ddd') : t('bad_key'); }
        else { h.className = 'hint ok'; h.textContent = t('valid_key', { t: t('kt_' + k.type) + ' · ' + Pix.display(k) }); }
        return k;
      }
      bind();
      el.addEventListener('click', function (e) {
        var b = e.target.closest('[data-ktype]');
        if (b) { type = b.dataset.ktype; $$('[data-ktype]', el).forEach(function (x) { x.classList.toggle('on', x === b); }); $('#kf', el).innerHTML = field(); bind(); $('#kv', el).focus(); return; }
        var sg = e.target.closest('[data-sug]'); if (sg) { $('#kv', el).value = sg.dataset.sug; check(); return; }
        if (e.target.id === 'kdel') return ask(t('pix_del_q'), t('del_btn'), true).then(function (y) { if (y) opt.del(); else pixSheet(cur, wa, done, opt); });
        if (e.target.id === 'usewa') { $('#kv', el).value = Inp.phoneText(wa); check(); return; }
        if (e.target.id === 'paste') { (navigator.clipboard && navigator.clipboard.readText ? navigator.clipboard.readText() : Promise.reject()).then(function (x) { $('#kv', el).value = x.trim(); check(); }, function () { $('#kv', el).focus(); toast('warn', t('paste_manual')); }); return; }
        if (e.target.id === 'ok') { var k = check(); if (!k) return fieldErr($('#kf', el), t('need_pix')); done(k); }
      });
    });
  }

  // [M2.1-8] cidade: UF (pelo DDD do WhatsApp) → cidades por população, busca sem acento
  function citySheet(uf, cur, done) {
    sheet(sheetHead(t('city')) + '<span class="mut sm">' + esc(t('state')) + '</span><select id="uf" class="sel">' + Inp.UFS.map(function (u) { return '<option' + (u === uf ? ' selected' : '') + '>' + u + '</option>'; }).join('') + '</select>' +
      '<label class="search">' + ICON.search + '<input id="cq" placeholder="' + esc(t('city_search')) + '" data-nofocus="1" autocomplete="off"></label><div class="list" id="cl"><p class="empty">…</p></div>', function (el) {
      function show() {
        var q = $('#cq', el).value, list = Inp.searchCities($('#uf', el).value, q, q ? 40 : 14);
        $('#cl', el).innerHTML = (q ? '' : '<span class="mut sm">' + esc(t('big_cities')) + '</span>') + list.map(function (c) { return '<button type="button" class="li" data-city="' + esc(c) + '"><span>' + esc(c) + '</span><span>' + (c === cur ? '✓' : '') + '</span></button>'; }).join('') || '<p class="empty">' + esc(t('no_match')) + '</p>';
      }
      Inp.loadCities('').then(show, function () { $('#cl', el).innerHTML = '<p class="empty">' + esc(t('net_error')) + '</p>'; });
      $('#cq', el).addEventListener('input', show); $('#uf', el).addEventListener('change', show);
      el.addEventListener('click', function (e) { var c = e.target.closest('[data-city]'); if (c) done(c.dataset.city, $('#uf', el).value); });
    });
  }

  /** dados do negócio — só na primeira vez que for enviar (SPEC §2). Pix e cidade abrem as próprias folhas e voltam aqui. */
  var B = null;
  function bizSheet(after, keep) {
    if (!keep || !B) B = copy(S.set.bizDraft || biz()); // [1225] 저장 전에 닫히거나 다시 열려도 적던 상호·Pix 키·로고를 이어 씀
    var b = B, askCity = !after || !!b.city; // [M2.35-2] 보내는 길에서는 도시·동네를 묻지 않음
    sheet(sheetHead(t('your_data')) + '<p class="mut sm">' + esc(t('your_data_sub')) + '</p>' +
      '<div class="logo-row"><span class="p-logo lg" id="lg">' + (b.logo ? '<img src="' + esc(b.logo) + '" alt="">' : esc(initials(b.name || 'O'))) + '</span><div><button type="button" class="pill gray" id="lgb">' + esc(b.logo ? t('change_logo') : t('add_logo')) + '</button>' + (b.logo ? ' <button type="button" class="pill gray" id="lgx">' + esc(t('remove')) + '</button>' : '') + '<p class="mut sm">' + esc(t('logo_note')) + '</p></div><input type="file" id="lgf" accept="image/*" hidden></div>' +
      '<label>' + esc(t('biz_name2')) + '<input id="bn" maxlength="60" value="' + esc(b.name || '') + '" placeholder="' + esc(t('biz_name_ph')) + '" data-nofocus="1"></label>' + callField('bcall', b.call) +
      '<label>' + esc(t('biz_wa')) + '<input id="bw" value="' + esc(Inp.phoneText(b.wa || '')) + '" placeholder="(11) 91234-5678"></label><div class="hint" id="wh"></div>' +
      '<div class="pick-row" id="bk"><span>' + esc(t('pix_key')) + '</span><b class="' + (b.pix ? '' : 'teal') + '">' + esc(b.pix ? t('kt_' + b.pix.type) + ' · ' + Pix.display(b.pix) : t('add_pix')) + ' ›</b></div>' +
      (askCity ? '<div class="pick-row" id="bc"><span>' + esc(t('city')) + '</span><b class="' + (b.city ? '' : 'teal') + '">' + esc(b.city ? b.city + (b.uf ? ' — ' + b.uf : '') : t('pick_city')) + ' ›</b></div>' +
      hoodBlock('bzHood') : '') + // [M2.24-1] 처음 정보 창에도 동네 칸(전에는 #/pagina·등록 3단계에만 있었음)
      '<label>' + esc(t('docid')) + '<input id="bd" maxlength="18" value="' + esc(b.docid || '') + '"></label>' +
      sheetFoot(t('save')), function (el) {
      Inp.phoneMask($('#bw', el), function (v) { phoneHint($('#wh', el), v); });
      Inp.maskWith($('#bd', el), Inp.docText);
      function hold() { keep2(); setv('bizDraft', b); }
      el.addEventListener('input', hold);
      function keep2() { b.name = $('#bn', el).value.trim(); b.call = $('#bcall', el).value.trim(); b.wa = Inp.phoneE164($('#bw', el).value) || $('#bw', el).value; b.docid = $('#bd', el).value.trim(); }
      $('#lgf', el).addEventListener('change', function () { var f = this.files[0]; if (f) cropLogo(f, function (url) { b.logo = url; setv('bizDraft', b); $('#lg', el).innerHTML = '<img src="' + url + '" alt="">'; }); });
      hoodWire('bzHood', function () { return { uf: b.uf, city: b.city }; }, null,
        function (ct, uf) { b.city = ct; b.uf = uf; hoodCity(ct, uf); cityLabel('.sheet #bc', ct, uf); });
      el.addEventListener('click', function (e) {
        if (e.target.closest('[data-close]')) setv('bizDraft', null);
        if (e.target.id === 'lgb') $('#lgf', el).click();
        if (e.target.id === 'lgx') { b.logo = null; hold(); $('#lg', el).textContent = initials($('#bn', el).value || 'O'); }
        if (e.target.closest('#bk')) { keep2(); return pixSheet(b.pix, b.wa, function (k) { b.pix = k; setv('bizDraft', b); bizSheet(after, true); }); }
        if (e.target.closest('#bc')) { keep2(); return citySheet(b.uf || Inp.ufOfPhone(b.wa) || 'SP', b.city, function (c, uf) { b.city = c; b.uf = uf; hoodCity(c, uf); setv('bizDraft', b); bizSheet(after, true); }); }
        if (e.target.id === 'ok') {
          keep2();
          // [실기기 1210] 빠진 칸을 한 번에 모두 빨간 글로(전에는 하나 고치면 다음 것이 나와 '저장'을 세 번 눌렀음), 맨 위 빠진 칸으로 스크롤
          var miss = [];
          if (!b.pix) miss.push([el.querySelector('#bk'), t('need_pix')]);
          if (!b.name) miss.push([$('#bn', el), t('need_name')]); // [M2.34] 전에는 칸에 커서만 가고 글이 없어 '저장'이 안 되는 줄 몰랐음
          if (miss.length) { miss.forEach(function (m) { fieldErr(m[0], m[1]); }); return; }
          var hd0 = pubDraft(); if (hoodFlush('bzHood', hd0)) { setv('pubDraft', hd0); hoodSync(); }
          setv('biz', b).then(function () { B = null; closeSheet(); afterBiz(); if (after) after(); else route(); });
        }
      });
    });
  }
  /** [M2.34-1] 보내기·PDF 전에 모자란 내 정보만 묻는다: 상호·도시가 있으면 Pix 키 창 하나(이유 한 줄 + "저장하고 보내기"), 아니면 처음 정보 창. 끝나면 하던 일 계속. */
  function needBiz(after) {
    var b = biz();
    gaEv('need_biz', S.set.prof, { what: b.name ? 'pix' : 'biz' });
    if (b.name) return pixSheet(b.pix, b.wa, function (k) {
      setv('biz', Object.assign({}, biz(), { pix: k })).then(function () { closeSheet(); afterBiz(); toast('ok', t('pix_saved')); after(); });
    }, { why: t('need_pix_why'), ok: t('save_send') });
    bizSheet(after);
  }
  /** [M2.1-1·2] só a chave Pix, direto do documento */
  function addPixFlow(d) {
    var b = biz();
    pixSheet(b.pix, b.wa, function (k) {
      setv('biz', Object.assign({}, b, { pix: k })).then(function () { closeSheet(); afterBiz(); toast('ok', t('pix_saved')); route(); });
    });
  }
  /** documentos já enviados recebem os dados novos do negócio no link (mesma versão — itens e valores não mudam) */
  function afterBiz() {
    var b = payload({ kind: 'orc', client: { nick: '' }, lines: [] }).biz;
    S.docs.filter(function (d) { return d.server && !d.gone && !d.canceled && d.kind !== 'rec'; }).forEach(function (d) {
      if (d.remote && d.remote.doc && JSON.stringify(d.remote.doc.biz) === JSON.stringify(b)) return;
      Api.updateBiz(d.server.t, d.server.k, b).catch(function () {});
    });
  }
  /** logo: quadrado central 256px, fundo branco (JPEG pequeno, cabe no servidor) */
  function cropLogo(file, cb) {
    var img = new Image(), url = URL.createObjectURL(file);
    img.onload = function () {
      var s = Math.min(img.width, img.height), c = document.createElement('canvas'); c.width = c.height = 256;
      var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
      g.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 256, 256);
      URL.revokeObjectURL(url); cb(c.toDataURL('image/jpeg', 0.82));
    };
    img.onerror = function () { toast('err', t('logo_error')); };
    img.src = url;
  }

  // ---------- enviar ----------
  /** [iOS 1212] 앱 안 브라우저(QR 앱·인스타·페북 등 WKWebView)는 window.open 을 무시하거나 null 을 준다 → 같은 탭으로.
   *  저장(IndexedDB)이 끝나도록 잠깐 뒤에 넘김. 홈 화면 앱(standalone)·사파리·크롬은 옛 방식(새 창). */
  var IN_APP = (function () {
    var u = navigator.userAgent || '';
    try { if (navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches)) return false; } catch (e) { /* nada */ }
    var ios = /iPhone|iPad|iPod/.test(u) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (ios) return !/Safari\//.test(u) || /GSA\/|FBAN|FBAV|FB_IAB|Instagram|Line\/|OPiOS|KAKAOTALK|musical_ly|TikTok/.test(u);
    return /Android/i.test(u) && /; wv\)|FBAN|FBAV|FB_IAB|Instagram|Line\/|KAKAOTALK|musical_ly|TikTok/.test(u);
  })();
  var IS_IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var IOS_HOME = IS_IOS && navigator.standalone === true; // 홈 화면에 추가한 앱
  /** [아이폰 1222] 웹 알림은 iOS 16.4 부터 — 그 전 아이폰에 "홈 화면에 추가하세요" 는 틀린 말 */
  function iosNoPushText() { var m = /OS (\d+)_(\d+)/.exec(navigator.userAgent), v = m ? +m[1] + m[2] / 100 : 99; return t(v < 16.04 ? 'push_ios_old' : IS_IOS && !IOS_HOME ? 'push_ios_hint' : 'push_unsupported'); }
  /* [0101] 안드로이드의 WhatsApp 은 새 창을 미리 열지 않음(누른 기운을 새 창이 써 버려 앱이 안 열림). keep = WhatsApp 이 아닌 주소 */
  function preOpen(keep) { return IN_APP || (window.WA && WA.on && !keep) ? null : window.open('', '_blank'); }
  function outOpen(u, w) {
    if (!u) return;
    if (window.WA && WA.intent(u) !== u) { if (w && !w.closed) w.close(); WA.open(u, waStuck); return; }
    if (w && !w.closed) { try { w.location.href = u; return; } catch (e) { /* abaixo */ } }
    if (!IN_APP) { var x = null; try { x = window.open(u, '_blank'); } catch (e) { /* nada */ } if (x) return; }
    setTimeout(function () { location.href = u; }, IN_APP ? 400 : 0);
  }
  /** [0101] WhatsApp 이 저절로 안 열렸을 때(올리느라 오래 걸림 등) — 손으로 한 번 누르면 열림 */
  function waStuck(href) {
    sheet(sheetHead(t('wa_open_t')) + '<a class="btn big-b" id="waGo" href="' + esc(href) + '">' + esc(t('wa_open_b')) + '</a>', function (el) {
      el.addEventListener('click', function (e) { if (e.target.closest('#waGo')) setTimeout(closeSheet, 500); });
    });
  }
  /** [iOS 1212] 복사: clipboard → 아이폰용 선택 복사 → 둘 다 안 되면 글을 띄워 길게 눌러 복사 */
  function copyText(v) {
    var tryOld = function () {
      var ta = document.createElement('textarea'); ta.value = v; ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px'; document.body.appendChild(ta);
      ta.contentEditable = 'true'; ta.readOnly = false; ta.focus();
      try { var r = document.createRange(); r.selectNodeContents(ta); var sl = getSelection(); sl.removeAllRanges(); sl.addRange(r); } catch (e) { /* nada */ }
      ta.setSelectionRange(0, v.length); var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } ta.remove();
      if (!ok) throw new Error('copy');
    };
    var p = navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(v) : Promise.reject(new Error('no clipboard'));
    return p.catch(function () { tryOld(); }).catch(function () { copyBox(v); return new Promise(function () {}); }); // 실패면 글 상자만(‘복사했어요’ 알림 없음)
  }
  function copyBox(v) {
    sheet('<h3>' + esc(t('cpy_t')) + '</h3><p class="mut sm">' + esc(t('cpy_s')) + '</p><textarea id="cpyv" readonly rows="3" style="width:100%;font-size:16px">' + esc(v) + '</textarea><button class="btn ghost" id="ok">' + esc(t('cpy_close')) + '</button>', function (el) {
      var ta = $('#cpyv', el); setTimeout(function () { try { ta.focus(); ta.setSelectionRange(0, v.length); } catch (e) { /* nada */ } }, 200);
      el.addEventListener('click', function (e) { if (e.target.id === 'ok') closeSheet(); });
    });
  }
  function waLink(phone, text) {
    var p = Pix.phone(phone || ''), n = p ? p.value.slice(1) : '';
    return 'https://wa.me/' + n + (text ? '?text=' + encodeURIComponent(text) : '');
  }
  function device() { if (!S.set.device) setv('device', rid(24)); return S.set.device; }
  function addHist(d, type, data, ver, at) {
    d.history = d.history || [];
    var e = { type: type, at: at || Date.now(), ver: ver || (d.server ? d.server.v : 1), data: data || null };
    if (!d.history.some(function (x) { return x.type === e.type && x.at === e.at; })) d.history.push(e);
  }
  /** sobe (ou atualiza) o link do cliente. Sem internet: segue sem link */
  function upload(d) {
    var p = payload(d);
    if (d.server && d.gone) { delete d.server; d.gone = false; } // [0102] 지운 견적을 되돌렸거나 서버에서 사라진 링크 — 죽은 주소를 다시 보내지 않고 새 링크
    if (d.server && !d.dirty) return Promise.resolve(d.server);
    var job = d.server ? Api.update(d.server.t, d.server.k, p).then(function (r) { d.server.v = r.v; return d.server; })
      : Api.create(p, device()).then(function (r) { d.server = { t: r.token, k: r.ownerKey, v: r.v, exp: r.expiresAt }; return d.server; });
    return job.then(function (s) { d.dirty = false; return saveDoc(d).then(function () { return s; }); });
  }
  /** mensagem do WhatsApp no idioma do documento */
  function message(d, link, withCt) {
    var L = docLang(d), K = DT(L, d), F = PdfDoc.fill, p = Object.assign(payload(d), { lang: L }), tt = Calc.docTotals(p);
    var s2 = '', first = link && withCt && K.msg.firstCt ? K.msg.firstCt : link && K.msg.first ? (K.msg.first[d.kind] || K.msg.first.orc) : '';
    if (first) s2 = first + '\n' + link + '\n\n'; // [M2.6] o link é o principal: 1ª linha
    s2 += F(K.msg.send, { n: d.client.nick, k: (K.msg.kinds && K.msg.kinds[d.kind]) || K.kindName[d.kind], num: d.num, v: d.server && d.server.v > 1 && d.viewedV ? F(K.msg.ver, { v: d.server.v }) : '' /* [M2.36-2] 손님이 앞 판을 연 적이 있을 때만 'N차' */, biz: p.biz.name, t: brl(tt.total) });
    if (link) { if (!first) s2 += '\n\n' + K.msg.link + '\n' + link; }
    else {
      s2 += '\n\n' + d.lines.map(function (l) { return '• ' + PdfDoc.lineName(l, L) + ' — ' + String(l.qty).replace('.', ',') + ' × ' + brl(l.price); }).join('\n');
      var plan = PdfDoc.pixPlan(p, tt), pl = plan && PdfDoc.pixPayload(p, plan.amount);
      if (pl) s2 += '\n\n' + F(K.msg.pixCopy, { l: plan.label, v: brl(plan.amount) }) + '\n' + pl + '\n\n' + K.msg.pcNote; // [M2.14-2] só sem internet
    }
    return s2;
  }
  function msgT(d, key, v) { var g = goodsOf(d) && window.DocGoods ? DocGoods(docLang(d)).m[key] : null; return PdfDoc.fill(g || DT(docLang(d), d).msg[key], v); }
  function goodsOf(d) { return Steps.goods(d); }
  /** [1228 KIL] 여러 번 오가도 어느 것이 최신인지: 맨 위에 굵게 "[몇 번째] 무엇", 그 아래 문서 번호·시각, 두 번째부터 "번호가 가장 큰 것이 최신". 받는 사람 언어로. */
  function stamp(d, hk, body) {
    var L = docLang(d), D = DT(L, d), K = D.msg, n = (d.waN != null ? d.waN : (d.history || []).filter(function (e) { return e.type === 'sent'; }).length) + 1, now = Date.now();
    d.waN = n; DB.put('docs', d);
    return '*[' + n + '] ' + ((K.hd || {})[hk] || (K.hd || {}).about || '') + '*\n' + (D.kindName[d.kind] || '') + ' ' + D.no + ' ' + d.num + ' · ' + ddmm(now) + ' ' + hhmm(now) + (n > 1 ? '\n' + PdfDoc.fill(K.hN, { n: n }) : '') + '\n\n' + body;
  }
  /** WhatsApp 주소 하나로: 머리줄 + 글 + 링크 */
  function waDoc(d, hk, body, noLink) { return waLink(d.client.phone, stamp(d, hk, body + (noLink || !d.server ? '' : '\n' + Api.link(d.server.t)))); }
  /** 서명·계약 없이 뒤 알림 글: 낼 선금이 없으면 '선금' 이라는 말을 쓰지 않음 */
  function tellBody(d, k) { var dep = totals(d).deposit > 0 && !d.paidDeposit; return msgT(d, { sign: dep ? 'tellSign' : 'tellSign0', skip: dep ? 'tellSkip' : 'tellSkip0', paid: 'tellPaid' }[k] || 'tellSign', { n: d.client.nick }); }
  function send(d, ready) {
    if (!bizReady()) return needBiz(function () { send(getDoc(d.id) || d); }); // [M2.34-1] 긴 '내 업체' 화면으로 보내지 않음
    if (!d.client.phone && !d.askedPhone) { d.askedPhone = true; return phoneAsk(d, function (dd) { send(dd); }); }
    if (!ready && (d.v2 || firstSend(d))) return setDocLang(d, docLang(d)).then(function () { d.langAuto = !d.v2; // [1229] 새 문서는 언어 창 없음(더 정하기에서)
      return saveDoc(d); }).then(function () { send(d, true); }); // [M2.35-2] 첫 문서는 언어 창 없이(기본 포어) — 보낸 뒤 미리 보기에서 바꿈
    if (!ready) return docLangSheet(d, function (dd) { send(dd, true); }); // [M2.3-1] idioma + [M2.6] PDF opcional
    var withPdf = !!S.set.sendPdf;
    var w = withPdf ? null : preOpen(); // abre já (iPhone bloqueia janela aberta depois de esperar a rede)
    var btn = $('[data-act=send]'); if (btn) { btn.disabled = true; btn.textContent = t('sending'); }
    var first = !d.sentAt;
    var withCt = d.ctSendNow; d.ctSendNow = null;
    upload(d).then(function (s) { return withCt ? ctSchedule(d, withCt).then(function () { return s; }) : s; }).then(function (s) { return Api.link(s.t); }, function (e) { if (navigator.onLine) fail(e); else toast('warn', t('send_offline')); return null; }).then(function (link) {
      var text = stamp(d, withCt && link ? 'ct' : d.kind === 'orc' && d.server && d.server.v > 1 ? 'ver' : d.kind, message(d, link, withCt && link)), url = waLink(d.client.phone, text);
      if (withCt && link) sync(true); // [M2.13-A] traz o estado com o contrato (Respostas → assinaturas)
      if (withPdf) sendWithPdf(d, text, url); // [M2.6] só quando o dono liga "Enviar também o PDF"
      else outOpen(url, w);
      d.sentAt = d.sentAt || Date.now(); d.sentLast = Date.now(); delete d.chaseOff; addHist(d, 'sent', null, d.server ? d.server.v : 1);
      if (first) { countCouponUse(d); if (!isPractice(d)) gaEv('doc_sent', d.prof); bizInvite(d.kind === 'orc' ? 'sent' : 'sentDoc'); } // [실기기 1210] Pix 청구·영수증인데 '첫 견적을 보냈어요' 라고 했음 [M2.18] convite depois do 1º envio
      return saveDoc(d).then(function () {
        if (first && 'PushManager' in window && !S.set.pushOn && !S.set.pushCard) setv('pushCard', 'show'); // [M2.8-5] cartão "Quer ser avisado…?"
        route();
        var v = d.server && d.server.v > 1 ? d.server.v : 0;
        toast('ok', t(v ? 't_sent_v' : 't_sent', { k: t('k_' + d.kind), n: d.num, c: d.client.nick, v: v }));
      });
    });
  }
  /** [M2.6] PDF junto: compartilhar arquivo + mensagem (Web Share); sem isso, baixa o PDF e abre o WhatsApp */
  function sendWithPdf(d, text, url) {
    var f = pdfBlob(d), file = new File([f.blob], f.name, { type: 'application/pdf' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) return navigator.share({ files: [file], text: text }).catch(function (e) { if (!e || e.name !== 'AbortError') outOpen(url); }); // [아이폰 1222] 공유가 막히면(누른 지 오래됨) 메시지 + 링크로
    saveBlob(f.blob, f.name); toast('ok', t('t_pdf_saved', { f: f.name }));
    outOpen(url);
  }
  function saveBlob(blob, name) {
    // [아이폰 1222] 아이폰은 내려받기 대신 낯선 미리 보기 화면만 뜸 → 공유 창("파일에 저장"). true = 저장·보냄, false = 닫음
    var f = null; try { f = new File([blob], name, { type: blob.type || 'application/octet-stream' }); } catch (e) { /* nada */ }
    if (IS_IOS && f && navigator.canShare && navigator.canShare({ files: [f] })) return navigator.share({ files: [f] }).then(function () { return true; }, function () { return false; });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.parentNode.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    return Promise.resolve(true);
  }
  function pdfBlob(d, kind) {
    var p = payload(d);
    var pdf = kind === 'contract' ? PdfDoc.contract(p, d.remote) : PdfDoc.quote(p, { clientPhone: d.client.phone, feitoCom: PREMIUM_ENABLED, link: d.server && !d.canceled ? Api.link(d.server.t) : null, bizPage: bizPub() && bizPub().published ? Api.pubLink(bizPub().slug) + '/' : null });
    return { blob: pdf.output('blob'), name: PdfDoc.fileName(p, kind === 'contract' ? 'contrato' : null) };
  }
  function sharePdf(d, kind) {
    if (!bizReady()) return needBiz(function () { sharePdf(getDoc(d.id) || d, kind); });
    if (!window.jspdf || !PdfDoc.__fontOk) { return PdfDoc.ready(docLang(d)).then(function () { PdfDoc.__fontOk = true; sharePdf(d, kind); }, function () { PdfDoc.__fontOk = true; sharePdf(d, kind); }); }
    PdfDoc.__fontOk = false;
    var f = pdfBlob(d, kind), file = new File([f.blob], f.name, { type: 'application/pdf' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: f.name, text: d.server ? Api.link(d.server.t) : undefined }).then(function () { toast('ok', t('t_pdf_shared')); }, function () {});
    } else {
      toast('ok', t('t_pdf_saved', { f: f.name }));
      var a = document.createElement('a'); a.href = URL.createObjectURL(f.blob); a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    }
  }

  // ---------- sincronizar respostas ----------
  // [M2.9-2] antes: se uma busca travasse na rede do celular, "syncing" ficava ligado e todo toque em "Atualizar" era ignorado
  // calado (e sem resposta nova também não aparecia nada). Agora a busca tem tempo-limite (api.js) e o botão diz o resultado.
  var syncing = false, syncAt = 0, lastNews = 0;
  // [0101] 확인에 실패하면 옛 상태를 사실처럼 보이지 않기(마지막 확인 시각 + 다시 보기), 바뀐 것은 알림이 먼저 적었어도 다시 그리기
  var syncFail = false, syncAgain = false, paintDue = false, fastFrom = Date.now(), fastHash = '';
  var STATE_SCREEN = /^(#\/?)?$|^#\/(d|r|docs)/;
  function syncFailed() { var was = syncFail; syncFail = true; if (!was && STATE_SCREEN.test(location.hash)) rerenderSoft(); }
  function staleLine() {
    if (!syncFail) return '';
    var at = S.set.syncOk, x = at ? new Date(at) : null, loc = document.documentElement.lang || 'pt-BR';
    var when = !x ? '' : x.toDateString() === new Date().toDateString() ? x.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit', hour12: false }) : x.toLocaleString(loc, { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
    return '<div class="stale" role="status"><span>' + esc(when ? t('sync_stale', { t: when }) : t('sync_never')) + '</span><button type="button" class="pill gray" data-act="refresh">' + esc(t('sync_again')) + '</button></div>';
  }
  function refreshNow(btn) {
    if (btn) { btn.classList.add('spin'); btn.disabled = true; }
    syncing = false;
    sync('manual').then(function () {
      toast(lastNews ? 'ok' : 'info', lastNews ? t(lastNews === 1 ? 't_news1' : 't_newsN', { n: lastNews }) : t('t_news0'));
    }, function (e) { fail(e, function () { refreshNow(); }); }).then(function () { var b = $('[data-act=refresh]'); if (b) { b.classList.remove('spin'); b.disabled = false; } });
  }
  function syncSoon() { if (Date.now() - syncAt > 2000) sync('live'); } // ao abrir documento / resposta
  function sync(quiet) {
    var has = S.docs.some(function (d) { return d.server && !d.gone; });
    if (!navigator.onLine) { if (has) syncFailed(); return quiet === 'manual' ? Promise.reject({ code: 'offline' }) : Promise.resolve(); }
    if (syncing && Date.now() - syncAt < 20000) { if (quiet === false) syncAgain = true; return Promise.resolve(); } // 알림이 온 순간 확인 중이었으면 끝나고 한 번 더
    syncAt = Date.now(); lastNews = 0;
    var items = S.docs.filter(function (d) { return d.server && !d.gone && (!d.server.exp || d.server.exp > Date.now()); }).map(function (d) { return { t: d.server.t, k: d.server.k, since: d.lastEventAt || 0 }; });
    if (!items.length) { syncFail = false; return Promise.resolve(); }
    syncing = true;
    var job = Api.sync(items).then(function (r) {
      var news = [], changed = 0, wasFail = syncFail;
      syncFail = false; setv('syncOk', Date.now());
      r.docs.forEach(function (x) {
        var d = S.docs.find(function (y) { return y.server && y.server.t === x.t; }); if (!d) return;
        if (d.revive) { delete d.revive; if (x.gone || (x.state && x.state.canceled)) { delete d.server; delete d.remote; delete d.sentAt; delete d.viewedV; delete d.lastEventAt; d.gone = false; changed++; saveDoc(d); return; } saveDoc(d); } // [0102] 되돌린 견적의 취소된 링크 → 안 보낸 견적으로(다시 보내면 새 링크)
        if (x.gone) { d.gone = true; changed++; saveDoc(d); return; }
        if (x.events.length || JSON.stringify(d.remote) !== JSON.stringify(x.state)) changed++; // 알림(서비스 워커)이 먼저 적은 소식은 news 에 안 잡힘
        d.remote = x.state;
        x.events.forEach(function (e) {
          addHist(d, e.type, e.data, e.ver, e.at);
          d.lastEventAt = Math.max(d.lastEventAt || 0, e.at);
          if (e.type === 'view') d.viewedV = Math.max(d.viewedV || 0, e.ver);
          if (((e.type === 'reply' && e.data && e.data.type === 'aceito') || (e.type === 'sign' && e.data && e.data.role === 'client' && e.data.early)) && !d.gaApproved) { d.gaApproved = true; gaEv('doc_approved', d.prof); } // [M2.13-A] assinar o contrato junto = aprovar
          if (d.practice && !d.gaPracDone && (e.type === 'reply' || e.type === 'sign')) { d.gaPracDone = true; gaEv('practice_finish', d.prof); }
          if (OrcaEv.isNews(e)) { if (e.type !== 'view') d.unread = true; if (inboxAdd(d, e)) news.push({ d: d, e: e }); }
        });
        saveDoc(d);
      });
      if (news.length) inboxSave();
      // [M2.8-4] app aberto: a novidade aparece embaixo; tocar abre o documento
      // o mais importante primeiro (assinatura > resposta > data > abriu), depois o mais novo
      var PRI = { sign: 4, reply: 3, sched_ans: 2, view: 1 };
      news.sort(function (a, b) { return (PRI[a.e.type] || 0) - (PRI[b.e.type] || 0) || a.e.at - b.e.at; });
      if (news.length && quiet !== true && quiet !== 'manual') { var nw = news[news.length - 1]; toast('news', evText(nw.d, nw.e), { go: function () { go('#/d/' + nw.d.id); } }); } // [M2.24-6] 주황 큰 알림창 7초, 누르면 그 문서
      lastNews = news.length; remSoon();
      if (news.length || quiet === false || quiet === undefined || quiet === 'manual' || ((changed || wasFail || paintDue) && STATE_SCREEN.test(location.hash))) rerenderSoft(); else bellPaint();
    });
    job.then(function () { syncing = false; if (syncAgain) { syncAgain = false; sync('live'); } }, function () { syncing = false; syncAgain = false; syncFailed(); });
    return quiet === 'manual' ? job : job.catch(function () {});
  }
  function rerenderSoft() { if (!$('.sheet-w') && !/^#\/(novo|editar)/.test(location.hash) && !document.activeElement.matches('input,textarea')) { paintDue = false; route(window.scrollY); } else { paintDue = true; bellPaint(); } } // mesma posição da rolagem

  // ---------- [M2.8-5] sino (avisos), número no ícone do app ----------
  // Lista no aparelho (kv "inbox"): { id, did, type, data, at, read }. O service worker também grava aqui quando chega
  // uma notificação com o app fechado — o app não repete o aviso do que já está na lista.
  function inbox() { return S.set.inbox || []; }
  function evText(d, e) { return OrcaEv.text(lang, e, { nick: d.client.nick, num: d.num, kind: d.kind }, e.type === 'sign' && d.remote && d.remote.signs && d.remote.signs.owner && d.remote.signs.client); }
  function inboxAdd(d, e) {
    var id = d.id + ':' + e.type + ':' + e.at, l = inbox();
    if (l.some(function (x) { return x.id === id; }) || (S.set.inboxGone || []).indexOf(id) >= 0) return false;
    l.unshift({ id: id, did: d.id, type: e.type, data: e.data || null, at: e.at, read: false });
    S.set.inbox = l.slice(0, 100); return true;
  }
  function inboxSave() { return setv('inbox', inbox()).then(bellPaint); }
  /** [M2.11-2] apagar avisos (só a linha do sino; documento e respostas ficam). Os ids apagados vão para kv inboxGone
   *  para a próxima busca (app ou service worker) não trazer o mesmo aviso de volta. */
  function inboxDel(ids) {
    var l = inbox(), gone = (S.set.inboxGone || []).slice(), out = [];
    S.set.inbox = l.filter(function (x, i) { if (ids.indexOf(x.id) < 0) return true; out.push({ x: x, i: i }); return false; });
    ids.forEach(function (id) { if (gone.indexOf(id) < 0) gone.unshift(id); });
    setv('inboxGone', gone.slice(0, 300)); inboxSave();
    return out;
  }
  function inboxBack(out) {
    var l = inbox(), back = out.map(function (o) { return o.x.id; });
    out.forEach(function (o) { if (!l.some(function (x) { return x.id === o.x.id; })) l.splice(Math.min(o.i, l.length), 0, o.x); });
    S.set.inbox = l; setv('inboxGone', (S.set.inboxGone || []).filter(function (id) { return back.indexOf(id) < 0; })); inboxSave();
  }
  function unreadN() { return inbox().filter(function (x) { return !x.read && getDoc(x.did); }).length; }
  function inboxRead(did) {
    var ch = false; inbox().forEach(function (x) { if (!x.read && (!did || x.did === did)) { x.read = true; ch = true; } });
    if (ch) inboxSave();
  }
  function bellPaint() {
    var n = unreadN(), txt = n > 99 ? '99+' : String(n);
    $$('.bell-n,.nav-n').forEach(function (x) { x.textContent = txt; x.hidden = !n; });
    var todo = S.docs.some(function (d) { return !d.isNew && todoRed(d); }); $$('.nav-t').forEach(function (x) { x.hidden = !todo; }); // [M2.28-2] 서명하고 보낼 일 = 문서 탭 빨간 "!"
    var b = $('.bell'); if (b) b.setAttribute('aria-label', t('avisos') + (n ? ' (' + n + ')' : ''));
    try { if (navigator.setAppBadge) (n ? navigator.setAppBadge(n) : navigator.clearAppBadge()).catch(function () {}); } catch (e) { /* sem Badging API */ }
  }
  /** [M2.27-4] 화면 위 막대: 뒤로(왼쪽) · 화면 이름(가운데 크게) · 버튼들(오른쪽). 양쪽을 같은 폭으로 둬야 이름이 정말 가운데 */
  // [kit 1.5] ‹ › 는 kit 가 아래 띠 위 왼쪽에 띄움(탭 없는 화면에서는 kit 가 숨기고 머리줄의 앱 ‹ 를 씀). 버린 견적으로는 앞으로 못 감만 앱이 표시
  function fwdMark() { if (KN()) document.body.classList.toggle('fwd-off', fwdDead()); }
  function barFix() {
    $$('header.bar, header.hd > .row-b').forEach(function (hd) {
      var ttl = hd.querySelector(':scope > h1, :scope > .ttl'); if (!ttl) return;
      var l = hd.querySelector(':scope > .bar-l'), r = hd.querySelector(':scope > .bar-r'), past = false;
      if (!l) { l = document.createElement('div'); l.className = 'bar-l'; hd.insertBefore(l, hd.firstChild); }
      if (!r) { r = document.createElement('div'); r.className = 'bar-r'; hd.appendChild(r); }
      Array.prototype.slice.call(hd.children).forEach(function (c) { if (c === l || c === r) return; if (c === ttl) { past = true; return; } (past ? r : l).appendChild(c); });
      hd.classList.add('bar-c');
      var side = Math.max(l.scrollWidth, r.scrollWidth, 36); hd.style.setProperty('--side', side + 'px');
      var th = ttl.querySelector('h1') || ttl; th.style.whiteSpace = 'nowrap'; // 좁아진 칸에서 재면 글자 하나 폭이 나옴 → 한 줄로 펴서 잼
      var rg = document.createRange(), tn = th.firstChild && th.firstChild.nodeType === 3 ? th.firstChild : th; rg.selectNodeContents(tn); var tw = Math.min(rg.getBoundingClientRect().width, 170); th.style.whiteSpace = '';
      var cs = getComputedStyle(hd), cw = hd.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), wide = side * 2 + tw + 6 > cw; // 한쪽 버튼이 넓으면: 뒤로가 있으면 한 줄(이름은 남은 칸 가운데), 없으면 이름 위 줄 가운데·버튼 아래 줄
      var one = wide && !l.children.length && tw + r.scrollWidth + 12 <= cw; // [kit 1.4.9] 뒤로 없고 이름 + 버튼이 한 줄에 들어가면: 이름 왼쪽·버튼 오른쪽 한 줄(두 줄로 쌓지 않음)
      hd.classList.toggle('bar-a', wide && !!l.children.length); hd.classList.toggle('bar-n', one); hd.classList.toggle('bar-s', wide && !l.children.length && !one);
      hd.classList.remove('bar-2'); if (hd.matches('header.bar') || th.scrollWidth > th.clientWidth + 1) hd.classList.add('bar-2'); // [KIL 1214] 하위 화면: 첫 줄 = < 로고 … 단추(고정 머리줄), 제목은 늘 그 아래 둘째 줄. 탭 화면은 잘릴 때만
    });
    fwdMark();
  }
  if (window.MutationObserver) new MutationObserver(function () { navFix(); requestAnimationFrame(barFix); }).observe(app, { childList: true }); // 화면을 route 밖에서 다시 그려도(편집기 등) 막대 정렬
  if (window.MutationObserver) new MutationObserver(function () { if ($('#dkHead:empty')) headMount(); }).observe(app, { childList: true, subtree: true }); // [kit 1.4.9] 머리 칸이 새로 그려지면 kit 단추 붙임 // 화면을 route 밖에서 다시 그려도(편집기 등) 막대 정렬
  /** sino no canto de cima à direita de toda tela (posto depois de desenhar a tela) */
  function bellMount() {
    var hd = app.querySelector('header'); if (!hd || hd.querySelector('.bell') || !S.set.prof) return;
    var tg = hd.classList.contains('hd') ? (hd.querySelector('.row-b') || hd) : hd.classList.contains('top') ? (hd.lastElementChild || hd) : hd;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'bell'; b.dataset.act = 'bell';
    b.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.6 1.8H4.4z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M10 20.3a2.2 2.2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg><b class="bell-n" hidden></b>';
    if (tg === hd && hd.classList.contains('top')) hd.appendChild(b); else (tg.querySelector(':scope > .bar-r') || tg).appendChild(b);
    bellPaint(); barFix();
  }
  function bellBody() {
    var l = inbox().filter(function (x) { return getDoc(x.did); }).slice(0, 50), num = {}, top = {};
    inbox().slice().sort(function (a, b) { return a.at - b.at; }).forEach(function (x) { num[x.id] = top[x.did] = (top[x.did] || 0) + 1; }); // [1228] 문서마다 몇 번째 소식인지·최신인지
    return sheetHead(t('avisos')) + (l.length ? '<div class="av-top"><button type="button" class="link" id="allread">' + esc(t('mark_all_read')) + '</button><button type="button" class="link red" id="avclear">' + esc(t('av_clear_all')) + '</button></div><div class="list">' + l.map(function (x) {
      var d = getDoc(x.did);
      return '<div class="av-row"><button type="button" class="li av-i' + (x.read ? '' : ' new') + '" data-av="' + esc(x.id) + '"><span><b>' + esc(evText(d, x)) + '</b><small>' + esc(t('k_' + d.kind) + ' nº ' + d.num + ' · ' + ago(x.at)) + '</small>' + (top[x.did] > 1 ? '<small class="av-n' + (num[x.id] === top[x.did] ? ' last' : '') + '">' + esc(t('av_n', { n: num[x.id] }) + (num[x.id] === top[x.did] ? ' · ' + t('av_last') : '')) + '</small>' : '') + (x.type === 'sign' ? todoTag(d) : '') + '</span>' + (x.read ? '' : '<i class="dot"></i>') + '</button>' +
        '<button type="button" class="trash" data-avdel="' + esc(x.id) + '" aria-label="' + esc(t('av_del')) + '"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"/></svg></button></div>';
    }).join('') + '</div>' : '<p class="empty">' + esc(t('no_avisos')) + '</p>') + pushRow();
  }
  function bellSheet() {
    sheet(bellBody(), function (el) {
      function redraw() { if (el.isConnected) el.innerHTML = bellBody(); }
      el.addEventListener('click', function (e) {
        var dl = e.target.closest('[data-avdel]');
        if (dl) { var out = inboxDel([dl.dataset.avdel]); redraw(); undoToast(t('av_removed'), t('undo'), function () { inboxBack(out); redraw(); }); return; }
        var a = e.target.closest('[data-av]');
        if (a) { var x = inbox().find(function (y) { return y.id === a.dataset.av; }); closeSheet(); if (x) { inboxRead(x.did); go('#/r/' + x.did); } return; }
        // [M2.11-1] a folha fica no <body>, fora do "app": os botões da linha de avisos precisam ser tratados aqui
        var b = e.target.closest('[data-act]');
        if (b && b.dataset.act === 'pushTest') return pushTest(b);
        if (b && b.dataset.act === 'pushOn') return pushOn();
        if (e.target.id === 'allread') { inboxRead(); closeSheet(); toast('ok', t('t_all_read')); return; }
        if (e.target.id === 'avclear') {
          ask(t('av_clear_ask'), t('av_clear_all'), true).then(function (y) {
            if (!y) return;
            var out = inboxDel(inbox().map(function (x) { return x.id; }));
            undoToast(t('av_cleared'), t('undo'), function () { inboxBack(out); });
          });
        }
      });
    });
  }
  /** linha "Avisos desligados — ativar" (sino, Mais, Meu negócio) */
  function pushRow() {
    if (!('PushManager' in window)) return '<p class="mut sm push-row">' + esc(iosNoPushText()) + '</p>';
    if (S.set.pushOn && typeof Notification !== 'undefined' && Notification.permission === 'granted') return '<div class="push-row on"><span>' + esc(t('push_on_row')) + '</span><button type="button" class="pill gray" data-act="pushTest">' + esc(t('push_test')) + '</button></div>';
    return '<div class="push-row"><span>' + esc(t('push_off_row')) + '</span><button type="button" class="pill" data-act="pushOn">' + esc(t('push_activate')) + '</button></div>';
  }
  /** cartão grande depois do 1º envio: "Quer ser avisado quando o cliente responder?" (o pedido do navegador só depois do toque) */
  function pushCard() {
    if (S.set.pushCard !== 'show' || S.set.pushOn || !('PushManager' in window)) return '';
    return '<section class="card push-card soft"><b>' + esc(t('push_card_t')) + '</b><p class="mut sm">' + esc(t('push_sub')) + '</p><div class="row"><button type="button" class="pill gray" data-act="pushLater">' + esc(t('not_now')) + '</button><button type="button" class="btn ghost grow" data-act="pushOn">' + esc(t('push_activate')) + '</button></div></section>';
  }

  // ---------- notificações ----------
  function b64u(s) { var p = '='.repeat((4 - s.length % 4) % 4), b = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function pushOn() {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) return toast('warn', iosNoPushText());
    Notification.requestPermission().then(function (p) {
      if (p !== 'granted') { setv('pushCard', 'no'); route(); toast('warn', t('push_denied')); return; }
      return Promise.all([navigator.serviceWorker.ready, Api.pushKey()]).then(function (x) {
        if (!x[1].key) throw new Error('nokey');
        return x[0].pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(x[1].key) });
      }).then(function (sub) { return Api.pushSub(device(), sub.toJSON()); }).then(function () { setv('pushOn', true); setv('pushCard', 'done'); remSoon(); route(); toast('ok', t('push_ok')); });
    }).catch(function (e) { fail(e, pushOn); });
  }
  /** [M2.8-5] "Testar aviso": o servidor manda um aviso para este celular agora (mostra se o caminho todo funciona) */
  // [M2.11-1] uma função só para sino, Mais e Meu negócio: botão vira "Enviando…" e volta; falha diz o motivo
  function pushTest(btn) {
    if (btn && btn.disabled) return;
    var old = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = t('sending'); }
    function end() { if (btn) { btn.disabled = false; btn.textContent = old; } }
    function again() { pushTest(btn && btn.isConnected ? btn : null); }
    setv('ptestAt', Date.now()); // o service worker mostra "Aviso de teste" em vez de "Novidade"
    Api.pushTest(device()).then(function (r) {
      end();
      if (r.ok) return toast('ok', t('push_test_sent'));
      var s = r.status, why = s === 'no_sub' || s === 404 || s === 410 ? t('push_why_sub') : s === 'no_key' || s >= 500 ? t('push_why_srv') : t('push_why_other', { s: s || '?' });
      toast('err', t('push_test_bad2') + ' ' + why, { retry: again });
    }, function (e) { end(); if (e && e.code === 'rate') return toast('err', t('push_test_bad2') + ' ' + t('push_why_rate')); fail(e, again); });
  }

  // ---------- assinatura (dedo) ----------
  function initPad(c) {
    if (!c) return;
    var g = c.getContext('2d'), down = false, last = null; c.dataset.empty = '1';
    g.lineWidth = 3.2; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#0B0F0D';
    function pt(e) { var r = c.getBoundingClientRect(), p = e.touches ? e.touches[0] : e; return { x: (p.clientX - r.left) * c.width / r.width, y: (p.clientY - r.top) * c.height / r.height }; }
    function start(e) { down = true; last = pt(e); e.preventDefault(); }
    function move(e) { if (!down) return; var p = pt(e); g.beginPath(); g.moveTo(last.x, last.y); g.lineTo(p.x, p.y); g.stroke(); last = p; c.dataset.empty = ''; e.preventDefault(); }
    function end() { down = false; }
    c.addEventListener('pointerdown', start); c.addEventListener('pointermove', move); window.addEventListener('pointerup', end);
  }
  function padData(c) {
    if (!c || c.dataset.empty) return null;
    var o = document.createElement('canvas'); o.width = 360; o.height = 120;
    o.getContext('2d').drawImage(c, 0, 0, 360, 120);
    return o.toDataURL('image/png');
  }

  // ======================= M2.2 (KIL 폰 테스트 2차, 1128) =======================

  // [M2.2-1] Meu negócio: cada campo salva sozinho na hora (só o que mudou). Antes, tudo ficava na folha até "Salvar":
  // ao escolher a foto do logo o Android pode recarregar a aba, e o que estava digitado na folha se perdia.
  function setBiz(patch) {
    var nb = Object.assign({}, biz(), patch);
    return setv('biz', nb).then(function () { flashSaved(); afterBiz(); if (/^#\/(registro|pagina)/.test(curHash())) return; /* [M2.21·M2.22 #/pagina 도] 등록 단계에선 '저장됨' 알림이 다음 버튼을 가림 → 안 띄움 */ toast('ok', t('logo' in patch ? (patch.logo ? 't_logo' : 't_logo_off') : 'saved')); });
  }
  function flashSaved() { var e = $('#savedTag'); if (e) { e.classList.add('on'); clearTimeout(flashSaved.h); flashSaved.h = setTimeout(function () { e.classList.remove('on'); }, 1400); } }
  function profsOf() { var p = S.set.profs && S.set.profs.length ? S.set.profs : (S.set.prof ? [S.set.prof] : []); return p.filter(profOf); }

  var pendingSend = null; // documento esperando os dados do negócio para enviar
  function vBiz() {
    var b = biz(), profs = profsOf(), cps = (S.set.coupons || []);
    var h = '<header class="bar"><a class="ib" data-back href="' + (pendingSend ? '#/doc/' + pendingSend : '#/') + '" aria-label="' + esc(t('back')) + '">' + ICON.back + '</a>' + logoImg() + '<h1>' + esc(t('m_business')) + '</h1><span class="saved-tag" id="savedTag">✓ ' + esc(t('saved')) + '</span>' + helpBtn('negocio') + '</header>' +
      '<main class="scroll pad-b">' +
      (pendingSend ? '<p class="warn-box">' + esc(t('biz_needed')) + '</p>' : '') +
      '<section class="card"><div class="logo-row"><button type="button" class="p-logo lg" id="lgb" aria-label="' + esc(t('add_logo')) + '">' + (b.logo ? '<img src="' + esc(b.logo) + '" alt="">' : esc(initials(b.name || 'O'))) + '</button><div><button type="button" class="pill gray" id="lgb2">' + esc(b.logo ? t('change_logo') : t('add_logo')) + '</button>' + (b.logo ? ' <button type="button" class="pill gray" id="lgx">' + esc(t('remove')) + '</button>' : '') + '<p class="mut sm">' + esc(t('logo_note')) + '</p></div><input type="file" id="lgf" accept="image/*" hidden></div>' +
      '<label>' + esc(t('biz_name2')) + '<input id="bn" maxlength="60" value="' + esc(b.name || '') + '" placeholder="' + esc(t('biz_name_ph')) + '"></label>' + callField('bcall', b.call) +
      '<label>' + esc(t('biz_wa')) + '<input id="bw" value="' + esc(Inp.phoneText(b.wa || '')) + '" placeholder="(11) 91234-5678"></label><div class="hint" id="wh"></div>' +
      '<div class="pick-row" id="bk"><span>' + esc(t('pix_key')) + '</span><b class="' + (b.pix ? '' : 'teal') + '">' + esc(b.pix ? t('kt_' + b.pix.type) + ' · ' + Pix.display(b.pix) : t('add_pix')) + ' ›</b></div>' +
      '<div class="pick-row" id="bc"><span>' + esc(t('city')) + '</span><b class="' + (b.city ? '' : 'teal') + '">' + esc(b.city ? b.city + (b.uf ? ' — ' + b.uf : '') : t('pick_city')) + ' ›</b></div>' +
      hoodBlock('nbHood') + // [M2.24-1] 내 업체(프로필 고치기)에도 동네 칸
      '<label>' + esc(t('docid')) + '<input id="bd" maxlength="18" value="' + esc(b.docid || '') + '"></label></section>' +
      '<section class="card"><h2>' + esc(t('my_profs')) + '</h2><p class="mut sm">' + esc(t('my_profs_sub')) + '</p>' +
      profs.map(function (x) { var p = profOf(x); return '<div class="prof-row"><span class="pi">' + profIcon(x) + '</span><b>' + esc(nm(p)) + '</b><span class="mut sm">' + esc(p.items.length ? t('n_items', { n: p.items.length }) : t('my_items_only')) + '</span>' + (profs.length > 1 ? '<button type="button" class="x" data-rmprof="' + x + '" aria-label="' + esc(t('remove')) + '">×</button>' : '') + '</div>'; }).join('') +
      '<button type="button" class="btn ghost" data-act="addProf">+ ' + esc(t('add')) + '</button></section>' +
      sigCard() +
      pubCard() +
      '<section class="card"><a class="pick-row" href="#/cupons"><span>' + esc(t('coupons')) + '</span><b class="teal">' + esc(cps.length ? t('cp_n', { n: cps.filter(couponValid).length }) : t('new_coupon')) + ' ›</b></a></section>' + // [M2.24-2] 쿠폰은 자기 화면(#/cupons)
      '<section class="card rows">' +
      '<div class="r r-push">' + pushRow() + '</div>' +
      '<div class="r" data-more="backup"><span>' + esc(t('m_backup')) + '</span><b class="mut">' + esc(t('m_backup_sub')) + ' ›</b></div>' +
      '<div class="r" data-more="restore"><span>' + esc(t('m_restore')) + '</span><b class="mut">' + esc(t('m_restore_sub')) + ' ›</b></div>' +
      '<div class="r r-wipe" data-more="wipe"><span class="del-t">' + esc(t('m_wipe')) + '</span><b class="mut">' + esc(t('m_wipe_sub')) + ' ›</b></div></section>' + // [M2.30-1] 모든 자료 지우기(두 번 묻기, 백업 권유)
      '<p class="mut sm center">' + esc(t('m_device_note')) + '</p><input type="file" id="restoreFile" accept="application/json,.json" hidden></main>' +
      (pendingSend ? '<footer class="foot"><button type="button" class="btn grow big-b" data-act="continueSend"' + (bizReady() ? '' : ' disabled') + '>' + ICON.wa + esc(t('continue_send')) + '</button></footer>' : '');
    app.innerHTML = h;
    var bn = $('#bn'), bw = $('#bw'), bd = $('#bd');
    var deb = function (fn) { var h2; return function () { clearTimeout(h2); h2 = setTimeout(fn, 500); }; };
    bn.addEventListener('input', deb(function () { setBiz({ name: bn.value.trim() }).then(refreshSendBtn); }));
    var bc = $('#bcall'); bc.addEventListener('input', deb(function () { setBiz({ call: bc.value.trim() }).then(function () { flashSaved(); hoodSync(); }); })); // [M2.25-3]
    $('#bcall').addEventListener('change', function () { setTimeout(afterBiz, 700); }); // 보낸 문서의 손님 화면도(칸을 벗어날 때 한 번)
    if (S.callGo) { S.callGo = 0; setTimeout(function () { var c = $('#bcall'); if (c) { c.scrollIntoView({ block: 'center' }); c.focus(); } }, 200); }
    Inp.phoneMask(bw, function (v) { phoneHint($('#wh'), v); });
    bw.addEventListener('input', deb(function () { var e = Inp.phoneE164(bw.value); if (e || !bw.value) setBiz({ wa: e }); }));
    Inp.maskWith(bd, Inp.docText);
    bd.addEventListener('input', deb(function () { setBiz({ docid: bd.value.trim() }); }));
    $('#lgf').addEventListener('change', function () { var f = this.files[0]; if (f) cropLogo(f, function (url) { setBiz({ logo: url }).then(function () { $('#lgb').innerHTML = '<img src="' + url + '" alt="">'; }); }); });
    hoodWire('nbHood', function () { var bb = biz(); return { uf: bb.uf, city: bb.city }; }, function (v) { hoodSave(v); flashSaved(); },
      function (ct, uf) { hoodCity(ct, uf); setBiz({ city: ct, uf: uf }); cityLabel('#bc', ct, uf); });
  }
  function refreshSendBtn() { var b = $('[data-act=continueSend]'); if (b) b.disabled = !bizReady(); }
  app.addEventListener('click', function (e) {
    if (!/^#\/negocio/.test(location.hash)) return;
    var b = biz();
    if (e.target.closest('#lgb,#lgb2')) return $('#lgf').click();
    if (e.target.closest('#lgx')) return setBiz({ logo: null }).then(route);
    if (e.target.closest('#bk')) return pixSheet(b.pix, b.wa, function (k) { setBiz({ pix: k }).then(function () { closeSheet(); route(); }); }, { del: function () { setBiz({ pix: null }).then(function () { closeSheet(); route(); }); } });
    if (e.target.closest('#bc')) return citySheet(b.uf || Inp.ufOfPhone(b.wa) || 'SP', b.city, function (c, uf) { hoodCity(c, uf); setBiz({ city: c, uf: uf }).then(function () { closeSheet(); route(); }); });
    var cc = e.target.closest('[data-cpcopy]'); if (cc) return copyText(cc.dataset.cpcopy).then(function () { toast('ok', t('copied') + ' · ' + cc.dataset.cpcopy); });
    if (e.target.closest('[data-act=addProf]')) return addProfSheet(function (id) { addProf(id); route(); });
    var rp = e.target.closest('[data-rmprof]'); if (rp) { var ps2 = profsOf().filter(function (x) { return x !== rp.dataset.rmprof; }); setv('profs', ps2); if (ps2.indexOf(S.set.prof) < 0) setv('prof', ps2[0]); return route(); }
    var bp = e.target.closest('[data-bprof]');
    if (bp) {
      var ps = profsOf().slice(), i = ps.indexOf(bp.dataset.bprof);
      if (i >= 0) { if (ps.length > 1) ps.splice(i, 1); } else ps.push(bp.dataset.bprof);
      setv('profs', ps); if (ps.indexOf(S.set.prof) < 0) setv('prof', ps[0]); flashSaved();
      return bp.classList.toggle('on', ps.indexOf(bp.dataset.bprof) >= 0);
    }
    var cp = e.target.closest('[data-cp]'); if (cp) return couponSheet((S.set.coupons || []).find(function (c) { return c.id === cp.dataset.cp; }));
    if (e.target.closest('[data-act=newCoupon]')) return couponSheet(null);
    if (e.target.closest('[data-act=continueSend]')) { var d = getDoc(pendingSend); pendingSend = null; if (d) { go('#/doc/' + d.id); setTimeout(function () { send(getDoc(d.id)); }, 80); } }
  });

  // [M2.2-5] cupons
  function couponText(c) { return c.type === 'percent' ? '−' + String(c.value).replace('.', ',') + '%' : '−' + brl(c.value); }
  function couponValid(c) { return !(c.until && c.until < isoDay(Date.now())) && !(c.max && (c.used || 0) >= c.max) && !c.off; }
  /** [M2.24-2] 쿠폰 공유 글: 이름·할인·코드 + 내 공개 페이지 링크(?src=orca-cupom&c=코드 — 받은 손님이 견적 요청 때 코드가 같이 감) */
  function couponLink(c) { var bp = bizPub(); return bp && bp.published ? Api.pubLink(bp.slug) + '/?src=orca-cupom&c=' + encodeURIComponent(c.code) : ''; }
  function couponMsg(c, L) { // [M2.37-2] 손님 언어(기본 포어) — 전에는 업체 화면 언어로 갔음
    L = L || S.set.cpLang || 'pt';
    var l = couponLink(c), b = biz().name || 'OrçaPix';
    return tL(L, 'cp_share2', { n: c.name || tL(L, 'coupon'), b: b, v: couponText(c), c: c.code }) + (c.min ? '\n' + tL(L, 'cp_min_s', { v: brl(c.min) }) : '') + (c.until ? '\n' + tL(L, 'cp_until', { d: c.until.split('-').reverse().slice(0, 2).join('/') }) : '') + (l ? '\n' + tL(L, 'cp_share_l') + '\n' + l : '');
  }
  /** [M2.37-2] 쿠폰 보내기: 처음 한 번은 창 없이 포어 + 작은 글(다른 언어로 다시), 그다음부터 언어 고르기 */
  function couponWa(c, L) { gaEv('coupon_share', S.set.prof); var u = 'https://wa.me/?text=' + encodeURIComponent(couponMsg(c, L)); outOpen(u); toast('ok', t('t_wa_ready')); }
  function couponSend(c) {
    if (!S.set.cpLangAsked) { setv('cpLangAsked', true); setv('cpLangNote', c.id); couponWa(c, 'pt'); return route(window.scrollY); }
    cpLangSheet(c);
  }
  function cpLangSheet(c) {
    var cur = S.set.cpLang || 'pt';
    sheet(sheetHead(t('cp_send')) + '<b class="sh-sub">' + esc(t('cp_lang_t')) + '</b><p class="mut sm">' + esc(t('cp_lang_sub')) + '</p><div class="lang-chips">' + DLANGS.map(function (l) {
      return '<button type="button" class="lchip' + (l === cur ? ' on' : '') + '" data-dl="' + l + '"><b>' + l.toUpperCase() + '</b><span>' + esc(DT(l).name) + '</span></button>';
    }).join('') + '</div>' + sheetFoot(t('send_wa')), function (el) {
      el.addEventListener('click', function (e) {
        var b = e.target.closest('[data-dl]'); if (b) { cur = b.dataset.dl; $$('[data-dl]', el).forEach(function (x) { x.classList.toggle('on', x === b); }); return; }
        if (e.target.id === 'ok') { setv('cpLang', cur); setv('cpLangNote', c.id); closeSheet(); couponWa(c, cur); route(window.scrollY); }
      });
    });
  }
  function couponRow(c) {
    var ok = couponValid(c);
    return '<div class="cp-row' + (ok ? '' : ' off') + '"><div class="cp-main" data-cp="' + c.id + '"><div class="row-b"><b class="cp-code">' + esc(c.code) + '</b><b class="cp-v">' + esc(couponText(c)) + '</b></div>' + (c.name ? '<span>' + esc(c.name) + '</span>' : '') +
      '<span class="mut sm">' + esc(couponState(c)) + (c.min ? ' · ' + esc(t('cp_min_s', { v: brl(c.min) })) : '') + '</span></div>' +
      '<div class="row"><button type="button" class="pill gray" data-cp="' + c.id + '">' + ICON_ED + esc(t('ed_btn')) + '</button><button type="button" class="pill gray" data-cptog="' + c.id + '">' + esc(c.off ? t('cp_on') : t('cp_off_b')) + '</button><button type="button" class="pill gray" data-cpcopy="' + esc(c.code) + '">' + esc(t('copy_code')) + '</button>' +
      (ok ? '<button type="button" class="pill teal" data-cpwa="' + c.id + '">' + ICON.wa + esc(t('cp_send')) + '</button>' : '') + '<button type="button" class="pill gray del-t" data-cpdel="' + c.id + '">' + esc(t('del_btn')) + '</button></div>' +
      (S.set.cpLangNote === c.id ? '<p class="mut sm lang-auto">' + esc(t('cp_lang_auto', { l: DT(S.set.cpLang || 'pt').name })) + ' <button type="button" class="link" data-cplang="' + c.id + '">' + esc(t('cp_lang_go')) + '</button></p>' : '') + '</div>'; // [M2.37-2]
  }
  /** [M2.24-2] 쿠폰 화면 — Mais·내 업체에서 들어옴 */
  function vCoupons() {
    var cps = S.set.coupons || [], bp = bizPub();
    app.innerHTML = '<header class="bar"><a class="ib" data-back href="#/negocio" aria-label="' + esc(t('back')) + '">' + ICON.back + '</a>' + logoImg() + '<h1>' + esc(t('coupons')) + '</h1></header><main class="scroll pad-b cp-scr">' +
      '<p class="mut">' + esc(t('cp_intro')) + '</p><button type="button" class="btn big-b" data-act="newCoupon">+ ' + esc(t('new_coupon')) + '</button>' +
      (cps.length ? '<section class="card">' + cps.map(couponRow).join('') + '</section>' : '<p class="mut sm center">' + esc(t('no_coupons')) + '</p>') +
      (bp && bp.published ? '' : '<p class="mut sm">' + esc(t('cp_nopage')) + ' <a class="link" href="#/pagina">' + esc(t('bz_card_reg')) + '</a></p>') + '</main>';
  }
  app.addEventListener('click', function (e) {
    if (!/^#\/cupons/.test(location.hash)) return;
    var cp = e.target.closest('[data-cp]'); if (cp) return couponSheet((S.set.coupons || []).find(function (c) { return c.id === cp.dataset.cp; }));
    if (e.target.closest('[data-act=newCoupon]')) return couponSheet(null);
    var cd = e.target.closest('[data-cpdel]'); if (cd) { var cx = (S.set.coupons || []).find(function (c) { return c.id === cd.dataset.cpdel; }); return ask(t('cp_del_confirm'), t('del_btn'), true).then(function (y) { if (y && cx) setv('coupons', (S.set.coupons || []).filter(function (z) { return z.id !== cx.id; })).then(function () { route(); toast('ok', t('t_cp_del', { c: cx.code })); }); }); }
    var tg = e.target.closest('[data-cptog]'); if (tg) { var list = (S.set.coupons || []).map(function (c) { return c.id === tg.dataset.cptog ? Object.assign({}, c, { off: !c.off }) : c; }); return setv('coupons', list).then(function () { route(window.scrollY); toast('ok', t('t_bz_saved')); }); }
    var cc = e.target.closest('[data-cpcopy]'); if (cc) return copyText(cc.dataset.cpcopy).then(function () { toast('ok', t('copied') + ' · ' + cc.dataset.cpcopy); });
    var cw = e.target.closest('[data-cpwa]'), cl = e.target.closest('[data-cplang]'), ci = cw ? cw.dataset.cpwa : cl ? cl.dataset.cplang : null, cx2 = ci && (S.set.coupons || []).find(function (c) { return c.id === ci; });
    if (cw && cx2) return couponSend(cx2);
    if (cl && cx2) return cpLangSheet(cx2);
  });
  function couponState(c) {
    if (c.off) return t('cp_off');
    if (c.until && c.until < isoDay(Date.now())) return t('cp_expired');
    return (c.until ? t('cp_until', { d: c.until.split('-').reverse().slice(0, 2).join('/') }) : t('cp_no_limit')) + ' · ' + (c.max ? t('cp_uses', { u: c.used || 0, m: c.max }) : t('cp_used', { u: c.used || 0 }));
  }
  function newCode() { var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '', b = crypto.getRandomValues(new Uint8Array(4)); for (var i = 0; i < 4; i++) s += a[b[i] % a.length]; return 'ORCA' + s; }
  function couponSheet(c) {
    var x = c ? copy(c) : { id: rid(8), name: '', code: newCode(), type: 'percent', value: 10, until: isoDay(Date.now() + 30 * 86400000), max: 0, used: 0, min: 0 };
    function body() {
      return sheetHead(c ? t('coupon') : t('new_coupon')) +
        '<label>' + esc(t('cp_name')) + '<input id="cn" maxlength="30" value="' + esc(x.name || '') + '" placeholder="' + esc(t('cp_name_ph')) + '" data-nofocus="1"></label>' +
        '<label>' + esc(t('cp_code')) + '<input id="cc" maxlength="20" value="' + esc(x.code) + '" autocapitalize="characters" data-nofocus="1"></label>' +
        '<div class="seg in-sheet">' + ['percent', 'amount'].map(function (k) { return '<button type="button" data-cpt="' + k + '" aria-pressed="' + (x.type === k) + '">' + (k === 'percent' ? '%' : 'R$') + '</button>'; }).join('') + '</div>' +
        (x.type === 'percent' ? '<div class="chips">' + [5, 10, 15, 20, 25].map(function (v) { return '<button type="button" class="chip-s' + (x.value === v ? ' on' : '') + '" data-cpv="' + v + '">' + v + '%</button>'; }).join('') + '</div>'
          : '<label>' + esc(t('cp_value')) + '<input id="cv" value="' + (x.value ? money(x.value) : '') + '" placeholder="0,00"></label>') +
        '<span class="mut sm">' + esc(t('cp_valid')) + '</span><div class="chips">' + [[7, '7 ' + t('days')], [15, '15 ' + t('days')], [30, '30 ' + t('days')], [0, t('cp_no_limit')]].map(function (o) {
          var v = o[0] ? isoDay(Date.now() + o[0] * 86400000) : ''; return '<button type="button" class="chip-s' + (x.until === v ? ' on' : '') + '" data-cpu="' + v + '">' + esc(o[1]) + '</button>';
        }).join('') + '</div>' +
        '<span class="mut sm">' + esc(t('cp_max')) + '</span><div class="chips">' + [1, 5, 10, 0].map(function (n) { return '<button type="button" class="chip-s' + (x.max === n ? ' on' : '') + '" data-cpm="' + n + '">' + esc(n === 1 ? t('cp_once') : n ? String(n) : t('cp_unlimited')) + '</button>'; }).join('') + '</div>' +
        '<label>' + esc(t('cp_min')) + '<input id="cmin" inputmode="numeric" value="' + (x.min ? money(x.min) : '') + '" placeholder="' + esc(t('cp_min_ph')) + '"></label>' +
        (c ? '<label class="check"><input type="checkbox" id="coff"' + (x.off ? ' checked' : '') + '> ' + esc(t('cp_disable')) + '</label>' : '') +
        sheetFoot(t('save'), c ? '<button type="button" class="pill gray del-t" id="cdel">' + esc(t('del_btn')) + '</button>' : '');
    }
    function open() {
      sheet(body(), function (el) {
        var cv = $('#cv', el), cents = cv ? Inp.moneyMask(cv) : null, minC = Inp.moneyMask($('#cmin', el));
        el.addEventListener('click', function (e) {
          var k;
          x.code = $('#cc', el).value.toUpperCase().replace(/[^A-Z0-9-]/g, '') || x.code;
          x.name = $('#cn', el).value.trim(); x.min = minC() || 0;
          if (cents) x.value = cents();
          if ((k = e.target.closest('[data-cpt]'))) { x.type = k.dataset.cpt; x.value = x.type === 'percent' ? 10 : 0; return open(); }
          if ((k = e.target.closest('[data-cpv]'))) { x.value = +k.dataset.cpv; return open(); }
          if ((k = e.target.closest('[data-cpu]'))) { x.until = k.dataset.cpu; return open(); }
          if ((k = e.target.closest('[data-cpm]'))) { x.max = +k.dataset.cpm; return open(); }
          if (e.target.id === 'cdel') { ask(t('cp_del_confirm'), t('del_btn'), true).then(function (y) { if (y) setv('coupons', (S.set.coupons || []).filter(function (z) { return z.id !== x.id; })).then(function () { route(); toast('ok', t('t_cp_del', { c: x.code })); }); }); return; }
          if (e.target.id === 'ok') {
            if (!x.code) return fieldErr($('#cc', el), t('cp_need'));
            if (!(x.value > 0)) { var vb = $('#cv', el) || el.querySelector('[data-cpv]'); return fieldErr(vb && vb.id ? vb : vb && vb.parentNode, t('cp_need')); }
            if ($('#coff', el)) x.off = $('#coff', el).checked;
            var list = (S.set.coupons || []).filter(function (y) { return y.id !== x.id; });
            if (list.some(function (y) { return y.code === x.code; })) return fieldErr($('#cc', el), t('cp_dup'));
            list.unshift(x); setv('coupons', list).then(function () { closeSheet(); route(); toast('ok', t('t_cp_saved', { c: x.code })); });
          }
        });
      });
    }
    open();
  }
  function findCoupon(code) { code = String(code || '').toUpperCase().replace(/[^A-Z0-9-]/g, ''); return (S.set.coupons || []).find(function (c) { return c.code === code; }); }
  /** folha "Cupom" do orçamento: meus cupons ou o código que o cliente passou */
  function docCouponSheet() {
    var base = (function () { var t0 = totals(Object.assign({}, E, { coupon: null })); return t0.subtotal - t0.discount; })();
    var list = (S.set.coupons || []).filter(couponValid);
    sheet(sheetHead(t('coupon')) +
      (list.length ? '<span class="mut sm">' + esc(t('my_coupons')) + '</span><div class="chips">' + list.map(function (c) { return '<button type="button" class="chip-s' + (E.coupon && E.coupon.code === c.code ? ' on' : '') + '" data-usecp="' + c.id + '">' + esc(c.code) + ' · ' + esc(couponText(c)) + '</button>'; }).join('') + '</div>' : '<p class="mut sm">' + esc(t('no_coupons')) + '</p>') +
      '<label>' + esc(t('cp_client_code')) + '<input id="ccode" maxlength="20" autocapitalize="characters" placeholder="EX.: ORCA7K2M" data-nofocus="1"></label><div class="hint" id="cch"></div>' +
      sheetFoot(t('apply'), E.coupon ? '<button type="button" class="pill gray" id="crm">' + esc(t('remove')) + '</button>' : ''), function (el) {
      function use(c) {
        if (c.min && base < c.min) { var hh = $('#cch', el); hh.className = 'hint bad'; hh.textContent = t('cp_min_no', { v: brl(c.min) }); return; } // [M2.24-2] 최소 금액
        E.coupon = { code: c.code, type: c.type, value: c.value }; if (c.name) E.coupon.name = c.name; closeSheet(); vEdit(E.id); toast('ok', t('cp_applied', { c: c.code }));
      }
      el.addEventListener('click', function (e) {
        var u = e.target.closest('[data-usecp]'); if (u) return use((S.set.coupons || []).find(function (c) { return c.id === u.dataset.usecp; }));
        if (e.target.id === 'crm') { E.coupon = null; closeSheet(); return vEdit(E.id); }
        if (e.target.id === 'ok') {
          var v = $('#ccode', el).value; if (!v.trim()) return closeSheet();
          var c = findCoupon(v), h = $('#cch', el);
          if (!c) { h.className = 'hint bad'; h.textContent = t('cp_not_found'); return; }
          if (!couponValid(c)) { h.className = 'hint bad'; h.textContent = couponState(c); return; }
          use(c);
        }
      });
    });
  }
  function countCouponUse(d) {
    if (!d.coupon || d.couponCounted) return;
    var list = (S.set.coupons || []).map(function (c) { return c.code === d.coupon.code ? Object.assign({}, c, { used: (c.used || 0) + 1 }) : c; });
    d.couponCounted = true; setv('coupons', list);
  }

  // [M2.2-6] validade: 3 · 7 · 15 · 30 dias · outra data
  function validSheet() {
    sheet(sheetHead(t('validity')) + '<div class="chips">' + [3, 7, 15, 30].map(function (n) { return '<button type="button" class="chip-s' + (E.validDays === n ? ' on' : '') + '" data-vd="' + n + '">' + esc(t('n_days', { n: n })) + '</button>'; }).join('') +
      '<label class="chip-s other' + ([3, 7, 15, 30].indexOf(E.validDays) < 0 ? ' on' : '') + '">' + esc(t('other_date')) + '<input type="date" id="vdate" min="' + isoDay(Date.now() + 86400000) + '" value="' + isoDay((E.createdAt || Date.now()) + E.validDays * 86400000) + '"></label></div>' + sheetFoot(t('ok')), function (el) {
      function set(n) { E.validDays = Math.max(1, Math.min(365, n)); setv('validDays', E.validDays); closeSheet(); vEdit(E.id); }
      el.addEventListener('click', function (e) { var b = e.target.closest('[data-vd]'); if (b) set(+b.dataset.vd); if (e.target.id === 'ok') { var v = $('#vdate', el).value; if (v) set(Math.round((new Date(v + 'T12:00').getTime() - new Date(isoDay(E.createdAt || Date.now()) + 'T12:00').getTime()) / 86400000)); else closeSheet(); } });
    });
  }

  // [M2.2-2] enviar de qualquer lugar — sem número do cliente, pergunta (ou deixa escolher no WhatsApp)
  function phoneAsk(d, then) {
    var canPick = 'contacts' in navigator && 'ContactsManager' in window;
    sheet(sheetHead(t('client_wa_q', { n: d.client.nick })) + '<label>' + esc(t('client_phone')) + '<input id="pa" placeholder="(11) 98765-4321"></label><div class="hint" id="pah"></div>' +
      (canPick ? '<button type="button" class="btn ghost" id="pick">' + esc(t('pick_contact')) + '</button>' : '') +
      sheetFoot(t('send_wa'), '<button type="button" class="pill gray" id="nonum">' + esc(t('send_no_number')) + '</button>'), function (el) {
      Inp.phoneMask($('#pa', el), function (v) { phoneHint($('#pah', el), v); });
      el.addEventListener('click', function (e) {
        if (e.target.id === 'pick') navigator.contacts.select(['tel'], { multiple: false }).then(function (r) { if (r && r[0]) pickContactPhone(r[0], function (ph) { $('#pa', el).value = Inp.phoneText(ph); phoneHint($('#pah', el), $('#pa', el).value); }); }).catch(function () {});
        if (e.target.id === 'nonum') { closeSheet(); then(d); }
        if (e.target.id === 'ok') { var pv0 = $('#pa', el).value.replace(/\D/g, ''); if (!pv0) { closeSheet(); return then(d); } /* [M2.34] 칸이 '(선택)' 인데 비우고 큰 버튼을 누르면 아무 일도 없었음 → 번호 없이 WhatsApp 에서 고르기 */ var p = Inp.phoneE164($('#pa', el).value); if (!p) { fieldErr($('#pa', el), t('client_wa_bad')); return $('#pa', el).focus(); } d.client.phone = p; saveDoc(d).then(function () { closeSheet(); then(d); }); }
      });
    });
  }

  // [M2.2-10·11] clientes salvos (sem orçamento), importar do celular, .vcf ou planilha
  function allClients() {
    var by = {};
    function key(c) { return Inp.phoneE164(c.phone || '') || ('n:' + Inp.fold(c.nick)); }
    S.clients.forEach(function (c) { by[key(c)] = Object.assign({ n: 0, paid: 0, last: c.createdAt || 0 }, c); });
    var gone = S.set.clientsGone || {};
    S.docs.forEach(function (d) {
      if (!d.client || !d.client.nick) return;
      var k = key(d.client); if (!by[k] && gone[k] && gone[k] >= (d.createdAt || 0)) return; // [M2.28-7] 삭제한 손님은 그 뒤 새 문서가 생기기 전엔 안 보임
      var c = by[k] = by[k] || { nick: d.client.nick, phone: d.client.phone, n: 0, paid: 0, last: 0 };
      c.n++; if (d.paidAll) c.paid += totals(d).total; c.last = Math.max(c.last, d.updatedAt || 0);
    });
    return Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return b.last - a.last; });
  }
  function saveClients(list) {
    // junta pelo telefone (ou nome, se não tem telefone)
    var by = {}, added = 0, merged = 0;
    S.clients.forEach(function (c) { by[Inp.phoneE164(c.phone || '') || 'n:' + Inp.fold(c.nick)] = c; });
    list.forEach(function (c) {
      var k = Inp.phoneE164(c.phone || '') || 'n:' + Inp.fold(c.nick);
      if (by[k]) { Object.keys(c).forEach(function (f) { if (c[f] && !by[k][f]) by[k][f] = c[f]; }); merged++; }
      else { by[k] = Object.assign({ id: rid(10), createdAt: Date.now() }, c); added++; }
    });
    S.clients = Object.keys(by).map(function (k) { return by[k]; });
    return DB.clear('clients').then(function () { return Promise.all(S.clients.map(function (c) { return DB.put('clients', c); })); }).then(function () { return { added: added, merged: merged }; });
  }
  function newClientSheet(cur, editKey) {
    var c = cur ? copy(cur) : { nick: '', phone: '', city: '', uf: '' };
    sheet(sheetHead(t(editKey ? 'cl_edit_t' : 'new_client')) + '<label>' + esc(t('client_nick')) + '<input id="nc" maxlength="40" value="' + esc(c.nick) + '" placeholder="' + esc(t('client_nick_ph')) + '"></label>' +
      '<label>' + esc(t('client_phone')) + '<input id="np" value="' + esc(Inp.phoneText(c.phone || '')) + '" placeholder="(11) 98765-4321"></label><div class="hint" id="nph"></div>' +
      '<div class="pick-row" id="ncity"><span>' + esc(t('city')) + '</span><b class="' + (c.city ? '' : 'teal') + '">' + esc(c.city ? c.city + ' — ' + c.uf : t('pick_city')) + ' ›</b></div>' + cdataHtml(c) + sheetFoot(t('save')), function (el) {
      Inp.phoneMask($('#np', el), function (v) { phoneHint($('#nph', el), v); }); cdataBind(el);
      el.addEventListener('click', function (e) {
        c.nick = $('#nc', el).value.trim(); c.phone = Inp.phoneE164($('#np', el).value) || '';
        c.realName = $('#crn', el).value.trim(); c.addr = $('#cad', el).value.trim(); c.docId = ($('#cdoc', el).value || '').replace(/\D/g, '');
        if (e.target.closest('#ncity')) return citySheet(c.uf || Inp.ufOfPhone(c.phone) || biz().uf || 'SP', c.city, function (ci, uf) { c.city = ci; c.uf = uf; newClientSheet(c, editKey); });
        if (e.target.id === 'ok') {
          if (!c.nick) return $('#nc', el).focus();
          if ($('#np', el).value && !c.phone) { phoneHint($('#nph', el), $('#np', el).value); return $('#np', el).focus(); }
          if (!cdataRead(el)) return;
          (editKey ? clientReplace(editKey, c) : saveClients([c])).then(function () { closeSheet(); toast('ok', t('client_saved')); route(); });
        }
      });
    });
  }
  /** [M2.28-7] 손님 수정: 그 손님 기록을 바꿈(이름·전화가 바뀌면 옛 이름은 목록에서 빠짐 — 보낸 문서는 그대로) */
  function clientReplace(oldKey, c) {
    var rec = S.clients.find(function (x) { return clientKey(x) === oldKey; });
    ['n', 'paid', 'last'].forEach(function (f) { delete c[f]; });
    if (rec) Object.assign(rec, c); else { rec = Object.assign({ id: rid(10), createdAt: Date.now() }, c); S.clients.push(rec); }
    var jobs = [DB.put('clients', rec)];
    if (clientKey(rec) !== oldKey) { var g = Object.assign({}, S.set.clientsGone); g[oldKey] = Date.now(); jobs.push(setv('clientsGone', g)); }
    return Promise.all(jobs);
  }
  function clientDelete(key) {
    var rec = S.clients.find(function (x) { return clientKey(x) === key; });
    S.clients = S.clients.filter(function (x) { return x !== rec; });
    var g = Object.assign({}, S.set.clientsGone); g[key] = Date.now();
    return Promise.all([rec && rec.id ? DB.del('clients', rec.id) : null, setv('clientsGone', g)]);
  }
  app.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cled],[data-cldel],[data-clwa]'); if (!b) return;
    var k = b.closest('[data-ck]').dataset.ck, c = allClients().find(function (x) { return clientKey(x) === k; }); if (!c) return;
    if (b.hasAttribute('data-clwa')) return clientWa(c);
    if (b.hasAttribute('data-cled')) return newClientSheet(Object.assign({}, clientRec(c) || {}, { nick: c.nick, phone: c.phone || '', city: c.city || '', uf: c.uf || '' }), k);
    ask(t('cl_del_q', { n: c.nick }), t('del_btn'), true).then(function (y) { if (y) clientDelete(k).then(function () { route(); toast('ok', t('t_cl_del', { n: c.nick })); }); });
  });
  /** [M2.36-1] 고객 탭 WhatsApp: 이 손님에게 보낸 가장 최근 문서(링크 있음)가 있으면 그 문서 보내기 길 그대로,
   *  없으면 고르기(견적 만들기 / Pix 로 돈 받기 / 인사만). 번호가 없거나 못 읽으면 WhatsApp 안에서 받는 사람을 고름 */
  function clientWa(c) {
    var k = clientKey(c), last = S.docs.filter(function (d) { return d.client && d.client.nick && clientKey(d.client) === k && d.server && !d.canceled && !d.gone && !isPractice(d) && d.lines.length; })
      .sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); })[0];
    if (last) { gaEv('client_wa', S.set.prof, { step: 'doc' }); return send(last); }
    sheet(sheetHead(t('cw_t', { c: c.nick })) + '<p class="mut sm">' + esc(t('cw_sub', { c: c.nick })) + '</p>' +
      '<button type="button" class="big-choice" id="cwOrc"><b>' + esc(t('cw_orc')) + '</b><small>' + esc(t('cw_orc_s')) + '</small></button>' +
      '<button type="button" class="link" id="cwHi">' + esc(t('cw_hi')) + '</button>', function (el) {
      el.addEventListener('click', function (e) {
        var cli = { nick: c.nick, phone: c.phone || '' };
        if (e.target.closest('#cwOrc')) { closeSheet(); gaEv('client_wa', S.set.prof, { step: 'orc' }); return go('#/novo?c=' + encodeURIComponent(cli.nick) + '&p=' + encodeURIComponent(cli.phone)); }
        if (e.target.closest('#cwCob')) { closeSheet(); gaEv('client_wa', S.set.prof, { step: 'cob' }); return startQuick('cob', cli); }
        if (e.target.closest('#cwHi')) {
          var L = (S.set.clientLang || {})[k] || 'pt', b = biz(), who = b.call && b.name && b.call !== b.name ? b.call + ' (' + b.name + ')' : (b.call || b.name || '');
          var txt = PdfDoc.fill(DT(L, null).msg.hello, { n: c.nick, b: who });
          closeSheet(); gaEv('client_wa', S.set.prof, { step: 'hi' });
          outOpen(waLink(c.phone, txt));
        }
      });
    });
  }
  function importSheet() {
    var canPick = 'contacts' in navigator && 'ContactsManager' in window;
    sheet(sheetHead(t('import_title')) + '<p class="mut sm">' + esc(t('import_sub')) + '</p>' +
      '<button type="button" class="imp" id="impC"' + (canPick ? '' : ' disabled') + '><b>1 · ' + esc(t('import_contacts')) + '</b><span>' + esc(canPick ? t('import_contacts_sub') : t('import_contacts_no')) + '</span></button>' +
      '<button type="button" class="imp" id="impV"><b>2 · ' + esc(t('import_vcf')) + '</b><span>' + esc(t('import_vcf_sub')) + '</span></button>' +
      '<button type="button" class="imp" id="impS"><b>3 · ' + esc(t('import_csv')) + '</b><span>' + esc(t('import_csv_sub')) + '</span></button>' +
      '<button type="button" class="link" id="impT">' + esc(t('import_template')) + '</button>' +
      '<input type="file" id="fv" accept=".vcf,text/vcard,text/x-vcard" hidden><input type="file" id="fs" accept=".csv,text/csv,text/plain" hidden>', function (el) {
      function done(r, skipped) { closeSheet(); toast('ok', t('import_done', { a: r.added, m: r.merged, s: skipped || 0 })); route(); }
      el.addEventListener('click', function (e) {
        if (e.target.closest('#impC')) navigator.contacts.select(['name', 'tel'], { multiple: true }).then(function (rs) {
          var list = [], skip = 0;
          (rs || []).forEach(function (r) { var n = r.name && r.name[0], p = Inp.contactPhones(r.tel)[0]; if (n) list.push({ nick: n, phone: p || '' }); else skip++; });
          return saveClients(list).then(function (r) { done(r, skip); });
        }).catch(function (x) { if (x && x.name !== 'AbortError' && x.name !== 'InvalidStateError') toast('err', t('import_fail')); });
        if (e.target.closest('#impV')) $('#fv', el).click();
        if (e.target.closest('#impS')) $('#fs', el).click();
        if (e.target.id === 'impT') {
          saveBlob(new Blob(['﻿nome;telefone;cidade;uf\nJoão Pereira;(11) 98765-4321;São Paulo;SP\n'], { type: 'text/csv' }), 'orcapix-clientes-modelo.csv');
        }
      });
      $('#fv', el).addEventListener('change', function () { var f = this.files[0]; if (f) f.text().then(function (x) { var r = parseVcf(x); return saveClients(r.list).then(function (s) { done(s, r.skip); }); }); });
      $('#fs', el).addEventListener('change', function () { var f = this.files[0]; if (f) f.text().then(function (x) { var r = parseCsv(x); return saveClients(r.list).then(function (s) { done(s, r.skip); }); }); });
    });
  }
  /** .vcf (contatos exportados do celular) → [{nick, phone}] */
  function parseVcf(txt) {
    var list = [], skip = 0;
    txt.replace(/\r?\n[ \t]/g, '').split(/BEGIN:VCARD/i).slice(1).forEach(function (card) {
      var fn = (card.match(/^FN[^:]*:(.*)$/im) || [])[1], n = (card.match(/^N[^:]*:(.*)$/im) || [])[1];
      var name = (fn || (n ? n.split(';').slice(0, 2).reverse().join(' ') : '')).replace(/\\,/g, ',').trim();
      var tels = (card.match(/^TEL[^:]*:(.*)$/gim) || []).map(function (l) { return Inp.phoneE164(l.split(':').pop()); }).filter(Boolean);
      if (name) list.push({ nick: name, phone: tels[0] || '' }); else skip++;
    });
    return { list: list, skip: skip };
  }
  /** planilha (CSV com ; ou ,) — acha as colunas pelo nome */
  function parseCsv(txt) {
    var lines = txt.replace(/^﻿/, '').split(/\r?\n/).filter(function (l) { return l.trim(); });
    if (!lines.length) return { list: [], skip: 0 };
    var sep = (lines[0].match(/;/g) || []).length >= (lines[0].match(/,/g) || []).length ? ';' : ',';
    function cells(l) { var out = [], cur = '', q = false; for (var i = 0; i < l.length; i++) { var ch = l[i]; if (ch === '"') { if (q && l[i + 1] === '"') { cur += '"'; i++; } else q = !q; } else if (ch === sep && !q) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out.map(function (x) { return x.trim(); }); }
    var head = cells(lines[0]).map(Inp.fold), col = { nick: -1, phone: -1, city: -1, uf: -1 };
    head.forEach(function (h, i) {
      if (col.nick < 0 && /^(nome|name|cliente|client|nombre|contato|apelido)/.test(h)) col.nick = i;
      else if (col.phone < 0 && /(telefone|celular|whats|phone|fone|tel|movil|numero)/.test(h)) col.phone = i;
      else if (col.city < 0 && /(cidade|city|ciudad|municipio)/.test(h)) col.city = i;
      else if (col.uf < 0 && /^(uf|estado|state)$/.test(h)) col.uf = i;
    });
    var start = 1;
    if (col.nick < 0) { col.nick = 0; col.phone = 1; start = 0; } // sem cabeçalho: nome;telefone
    var list = [], skip = 0;
    lines.slice(start).forEach(function (l) {
      var c = cells(l), nick = c[col.nick] || '', raw = col.phone >= 0 ? c[col.phone] || '' : '', ph = raw ? Inp.phoneE164(raw) : '';
      if (!nick || (raw && !ph)) { skip++; return; }
      list.push({ nick: nick.slice(0, 40), phone: ph, city: col.city >= 0 ? c[col.city] || '' : '', uf: col.uf >= 0 ? (c[col.uf] || '').toUpperCase().slice(0, 2) : '' });
    });
    return { list: list, skip: skip };
  }

  // [M2.2-13] "?" — ajuda curta por tela (texto em i18n-ajuda.js, lista em docs/notes/ajuda-textos.md)
  // [kit 1.4.9·본부 1213] 화면마다 머리 오른쪽 = kit 세 단추 (?)·테마·언어 한 칸. (?) 는 이 화면 도움말(helpSheet(k)) — 옛 ? 단추는 kit (?) 로 합침
  function helpBtn(k) { return '<span id="dkHead" data-hk="' + k + '"></span>'; }
  function helpSheet(k) {
    var h = (HELP[lang] && HELP[lang][k]) || HELP.pt[k]; if (!h) return;
    var seen = S.set.helpSeen || {}; seen[k] = 1; setv('helpSeen', seen);
    $$('[data-help="' + k + '"]').forEach(function (b) { b.classList.remove('pulse'); });
    sheet(sheetHead(h.title) + '<div class="help-art">' + (HELP_ART[k] || '') + '</div><ul class="help-list">' + h.lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' + sheetFoot(t('ok')), function (el) { el.addEventListener('click', function (e) { if (e.target.id === 'ok') closeSheet(); }); });
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-help]'); if (b) helpSheet(b.dataset.help); });
  var HELP_ART = (function () {
    var box = function (inner) { return '<svg viewBox="0 0 240 120" width="240" height="120" aria-hidden="true"><rect x="70" y="6" width="100" height="108" rx="14" fill="#fff" stroke="#DDE1DA"/>' + inner + '</svg>'; };
    var bar = function (y, w, c) { return '<rect x="82" y="' + y + '" width="' + w + '" height="8" rx="4" fill="' + (c || '#ECEEEA') + '"/>'; };
    return {
      home: box(bar(18, 50) + '<text x="82" y="46" font-size="16" font-weight="700" fill="#0B0F0D">R$</text>' + bar(56, 76) + bar(70, 60) + '<rect x="120" y="88" width="44" height="18" rx="9" fill="#0F766E"/><text x="142" y="101" font-size="12" fill="#fff" text-anchor="middle">+</text>'),
      novo: box(bar(18, 40) + '<rect x="82" y="34" width="76" height="14" rx="7" fill="#E6F4F1"/>' + '<rect x="82" y="54" width="76" height="14" rx="7" fill="#E6F4F1"/>' + '<rect x="82" y="76" width="34" height="12" rx="6" fill="none" stroke="#B8BEB9" stroke-dasharray="3 2"/><rect x="120" y="76" width="38" height="12" rx="6" fill="none" stroke="#B8BEB9" stroke-dasharray="3 2"/><rect x="82" y="94" width="76" height="14" rx="7" fill="#0F766E"/>'),
      doc: box(bar(16, 76) + bar(30, 60) + bar(44, 70) + '<rect x="82" y="62" width="30" height="30" fill="#0B0F0D"/><rect x="88" y="68" width="18" height="18" fill="#fff"/><rect x="93" y="73" width="8" height="8" fill="#0B0F0D"/>' + bar(66, 38) + bar(78, 30) + '<circle cx="190" cy="96" r="16" fill="#25D366"/><path d="M183 96l5 5 9-10" stroke="#fff" stroke-width="3" fill="none"/>'),
      docs: box('<rect x="82" y="16" width="76" height="12" rx="6" fill="#F3F4F1"/><text x="88" y="26" font-size="9" fill="#5B635E">#13</text>' + bar(38, 76) + bar(56, 76) + bar(74, 76) + '<rect x="132" y="92" width="26" height="10" rx="5" fill="#1D4ED8"/>'),
      resp: box('<rect x="82" y="16" width="56" height="16" rx="8" fill="#FFF1DB"/><text x="88" y="28" font-size="9" fill="#8A4B00">Achei caro</text>' + bar(42, 70) + '<rect x="82" y="62" width="60" height="14" rx="7" fill="#E6F4F1"/><rect x="82" y="82" width="76" height="20" rx="10" fill="#0F766E"/>'),
      clientes: box('<circle cx="92" cy="26" r="9" fill="#E6F4F1"/>' + bar(22, 50) + '<circle cx="92" cy="52" r="9" fill="#E6F4F1"/>' + bar(48, 50) + '<rect x="82" y="80" width="76" height="20" rx="10" fill="#0F766E"/><text x="120" y="94" font-size="10" fill="#fff" text-anchor="middle">+ Novo</text>'),
      mais: box(bar(18, 76) + bar(36, 76) + bar(54, 76) + bar(72, 76) + bar(90, 76)),
      negocio: box('<rect x="82" y="16" width="24" height="24" rx="6" fill="#0F766E"/>' + bar(22, 44) + bar(48, 76) + '<rect x="82" y="64" width="34" height="12" rx="6" fill="#DBEAFE"/><rect x="120" y="64" width="38" height="12" rx="6" fill="#DCFCE7"/>' + '<rect x="82" y="84" width="76" height="20" rx="6" fill="#F3F4F1" stroke="#0F766E" stroke-dasharray="3 2"/><text x="120" y="98" font-size="9" fill="#0F766E" text-anchor="middle">CUPOM</text>')
    };
  })();

  // ======================= M2.3 (1128) =======================
  var DLANGS = ['pt', 'en', 'es', 'ko', 'zh'];
  function DT(l, d) { return window.DocT ? DocT(l, d ? d.prof : termProf()) : (DOC_T[l] || DOC_T.pt); }
  function clientKey(c) { return Inp.phoneE164((c && c.phone) || '') || 'n:' + Inp.fold((c && c.nick) || ''); }
  /** idioma do documento: o escolhido, senão o último usado com esse cliente, senão português */
  function docLang(d) { return d.lang || (S.set.clientLang || {})[clientKey(d.client)] || 'pt'; }

  // [M2.3-1] tradução no aparelho (Chrome Translator API). Sem ela: null (e o app pergunta o nome em português).
  var trCache = {};
  function translate(text, from, to) {
    if (!text || from === to) return Promise.resolve(text);
    var T2 = self.Translator; if (!T2 || !T2.create) return Promise.resolve(null);
    var k = from + '>' + to;
    // só usa se o modelo já está no aparelho ('available'); se precisa baixar, não espera — pergunta o nome (ou usa o português)
    var job = (trCache[k] || (trCache[k] = T2.availability({ sourceLanguage: from, targetLanguage: to }).then(function (a) { return a === 'available' ? T2.create({ sourceLanguage: from, targetLanguage: to }) : null; }).catch(function () { return null; })))
      .then(function (tr) { return tr ? tr.translate(text) : null; }).catch(function () { return null; });
    return Promise.race([job, new Promise(function (r) { setTimeout(function () { r(null); }, 4000); })]);
  }
  function detectLang(text) {
    var LD = self.LanguageDetector; if (!LD || !LD.create) return Promise.resolve(null);
    var job = (LD.availability ? LD.availability() : Promise.resolve('available')).then(function (a) { return a === 'available' ? LD.create() : null; }).then(function (d) { return d ? d.detect(text) : null; }).then(function (r) { return r && r[0] && r[0].detectedLanguage; }).catch(function () { return null; });
    return Promise.race([job, new Promise(function (r) { setTimeout(function () { r(null); }, 3000); })]);
  }
  /** garante o nome de cada item no idioma L: catálogo já tem; meus itens → tradutor do Chrome; sem tradutor e L=pt → pergunta uma vez */
  function ensureNames(d, L) {
    var miss = d.lines.filter(function (l) { return !(l.names && l.names[L]); });
    if (!miss.length) return Promise.resolve(true);
    return miss.reduce(function (p, l) {
      return p.then(function () {
        var src = l.names || {}, from = Object.keys(src)[0] || lang, txt = src[from] || l.name;
        return translate(txt, from, L).then(function (tx) { if (tx) { l.names = Object.assign({}, l.names, (function () { var o = {}; o[L] = tx; return o; })()); saveItemName(l.id, L, tx); } });
      });
    }, Promise.resolve()).then(function () {
      var still = d.lines.filter(function (l) { return !(l.names && l.names[L]); });
      if (!still.length || L !== 'pt') return true; // outros idiomas: usa o português (ou o nome escrito)
      return new Promise(function (res) { askPtNames(d, still, res); });
    });
  }
  function saveItemName(id, L, name) {
    var c = S.set.custom || {}, ch = false;
    Object.keys(c).forEach(function (k) { c[k].forEach(function (i) { if (i.id === id) { i.names = Object.assign({}, i.names); i.names[L] = name; ch = true; } }); });
    if (ch) setv('custom', c);
  }
  function askPtNames(d, list, done) {
    sheet(sheetHead(t('pt_names')) + '<p class="mut sm">' + esc(t('pt_names_sub')) + '</p>' + list.map(function (l, i) {
      return '<label>' + esc(l.name) + '<input data-ptn="' + i + '" maxlength="120" value="' + esc((l.names && l.names.pt) || l.name || '') + '"></label>';
    }).join('') + sheetFoot(t('ok')), function (el) {
      el.addEventListener('click', function (e) {
        if (e.target.id !== 'ok') return;
        $$('[data-ptn]', el).forEach(function (inp) { var l = list[+inp.dataset.ptn], v = inp.value.trim() || l.name; l.names = Object.assign({}, l.names, { pt: v }); saveItemName(l.id, 'pt', v); });
        closeSheet(); done(true);
      });
    });
  }
  /** escolher o idioma do documento logo antes de enviar */
  function docLangSheet(d, done) {
    var cur = docLang(d), canCt = ctCanFirst(d), ctOn = canCt && ctFirstDefault(d);
    // [1228 KIL] 계약서는 고르기: 간편 계산서(금액 + Pix QR) / 견적서 / 견적서 + 계약서. 직업마다 마지막 고른 것을 기억
    var early0 = !!(d.remote && d.remote.schedule), canM = !d.practice && !early0 && (canCt || d.wasOrc) && ['draft', 'sent', 'viewed', 'to_receive'].indexOf(status(d)) >= 0;
    var sm = d.kind === 'cob' ? 'bill' : (S.set.sendMode || {})[d.prof] || (ctOn ? 'ct' : 'quote'); if (canM) { ctOn = sm === 'ct'; canCt = true; }
    var smB = function (k) { return '<button type="button" class="sm-b" data-sm="' + k + '" aria-pressed="' + (k === sm) + '"><i aria-hidden="true"></i><span><b>' + esc(t('sm_' + k + '_t')) + '</b><small>' + esc(t('sm_' + k + '_b')) + '</small></span></button>'; };
    sheet(sheetHead(t('send_title')) + (canM ? '<b class="sh-sub">' + esc(t('sm_t')) + '</b><div class="sm-col">' + ['bill', 'quote', 'ct'].map(smB).join('') + '</div><div id="ctc"' + (ctOn ? '' : ' hidden') + '>' + ctCondsHtml(d) + '</div>' : '') + '<b class="sh-sub">' + esc(t('doc_lang')) + '</b><p class="mut sm">' + esc(t('doc_lang_sub', { n: d.client.nick })) + '</p><div class="lang-chips">' + DLANGS.map(function (l) {
      return '<button type="button" class="lchip' + (l === cur ? ' on' : '') + '" data-dl="' + l + '"><b>' + l.toUpperCase() + '</b><span>' + esc(DT(l).name) + '</span></button>';
    }).join('') + '</div>' +
      '<label class="check big send-pdf"><input type="checkbox" id="spdf"' + (S.set.sendPdf ? ' checked' : '') + '><span><b>' + esc(t('send_pdf_too')) + '</b><small>' + esc(t('send_pdf_sub')) + '</small></span></label>' +
      (canCt && !canM ? '<label class="check big send-pdf send-ct"><input type="checkbox" id="sct"' + (ctOn ? ' checked' : '') + '><span><b>' + esc(t('ct_send')) + '</b><small>' + esc(t('ct_send_sub')) + '</small></span></label><div id="ctc"' + (ctOn ? '' : ' hidden') + '>' + ctCondsHtml(d) + '</div>' : '') +
      sheetFoot(t('send_wa')), function (el) {
      var sc = $('#sct', el); if (sc) sc.addEventListener('change', function () { $('#ctc', el).hidden = !sc.checked; });
      el.addEventListener('click', function (e) {
        var b = e.target.closest('[data-dl]'); if (b) { cur = b.dataset.dl; $$('[data-dl]', el).forEach(function (x) { x.classList.toggle('on', x === b); }); return; }
        var mb = e.target.closest('[data-sm]'); if (mb) { sm = mb.dataset.sm; $$('[data-sm]', el).forEach(function (x) { x.setAttribute('aria-pressed', x === mb); }); $('#ctc', el).hidden = sm !== 'ct'; return; }
        var g = e.target.closest('[data-ctgo]'); if (g) { if (canM ? sm === 'ct' : sc && sc.checked) ctCondsRead(el, d); saveDoc(d); return go('#/ct/d/' + d.id); }
        if (e.target.id === 'ok') {
          // [M2.13-A] "Enviar com contrato": lembra a escolha por profissão; as condições vão junto no mesmo link
          d.ctSendNow = null;
          if (sc) { var fm = Object.assign({}, S.set.ctFirst); fm[d.prof] = sc.checked; setv('ctFirst', fm); }
          if (sc && sc.checked) { var cd = ctCondsRead(el, d); if (!cd) return toast('warn', t('pick_date')); d.ctSendNow = cd; }
          if (canM) {
            if (sm === 'ct') { var cm = ctCondsRead(el, d); if (!cm) return fieldErr($('#qsd', el) || $('#ctc', el), t('pick_date')); }
            var om = Object.assign({}, S.set.sendMode); om[d.prof] = sm; setv('sendMode', om); gaEv('send_mode', d.prof, { step: sm });
            if (sm === 'bill' && d.kind === 'orc') { d.kind = 'cob'; d.wasOrc = { dep: d.depositPct || 0 }; d.depositPct = 0; if (d.server) d.dirty = true; }
            else if (sm !== 'bill' && d.kind === 'cob') { d.kind = 'orc'; d.depositPct = (d.wasOrc || {}).dep || 0; delete d.wasOrc; if (d.server) d.dirty = true; }
            d.ctSendNow = sm === 'ct' ? cm : null;
          }
          setv('sendPdf', $('#spdf', el).checked); closeSheet(); setDocLang(d, cur).then(function () { done(d); });
        }
      });
    });
  }
  /** [M2.35-2] 이 휴대폰에서 처음 보내는 문서(계약서를 같이 보낼 수 없는 것) — 언어 창을 건너뜀 */
  function firstSend(d) { return !d.sentAt && !ctCanFirst(d) && !S.docs.some(function (x) { return x.sentAt; }); }
  function setDocLang(d, L) {
    delete d.langAuto;
    if (d.lang !== L && d.server) d.dirty = true;
    d.lang = L; d.langOk = true;
    var cl = S.set.clientLang || {}; cl[clientKey(d.client)] = L; setv('clientLang', cl);
    return ensureNames(d, L).then(function () { return ctPrepare(d, L); }).then(function () { return Promise.all([saveDoc(d), PdfDoc.ready(L).catch(function () {})]); });
  }
  /** nome do item no preview: tocar para corrigir a tradução */
  function nameEditSheet(d, i, L) {
    var l = d.lines[i];
    sheet(sheetHead(t('item_name') + ' · ' + L.toUpperCase()) + '<label>' + esc(PdfDoc.lineName(l, lang)) + '<input id="ne" maxlength="120" value="' + esc(PdfDoc.lineName(l, L)) + '"></label>' + sheetFoot(t('save')), function (el) {
      el.addEventListener('click', function (e) {
        if (e.target.id !== 'ok') return;
        var v = $('#ne', el).value.trim(); if (!v) return;
        l.names = Object.assign({}, l.names); l.names[L] = v; if (d.server) d.dirty = true; saveItemName(l.id, L, v);
        saveDoc(d).then(function () { closeSheet(); route(); });
      });
    });
  }
  /** [M2.3-1] recado do cliente: original + traduzir (Chrome) ou link do Google Tradutor */
  function translateNote(btn, text) {
    btn.disabled = true;
    detectLang(text).then(function (from) { return translate(text, from || 'pt', lang); }).then(function (tx) {
      if (tx) { btn.outerHTML = '<p class="quote tr">' + esc(tx) + '</p>'; }
      else { outOpen('https://translate.google.com/?sl=auto&tl=' + (lang === 'zh' ? 'zh-CN' : lang) + '&op=translate&text=' + encodeURIComponent(text)); btn.disabled = false; }
    });
  }

  // [M2.3-6] contato com vários números: escolher (celular em cima)
  function pickContactPhone(r, cb) {
    var list = Inp.contactPhones((r && r.tel) || []);
    if (!list.length) return toast('warn', t('no_br_phone'));
    if (list.length === 1) return cb(list[0]);
    var w = document.createElement('div'); w.className = 'sheet-w on pick-ph';
    w.innerHTML = '<div class="sheet"><div class="sh-h"><b>' + esc(t('pick_number')) + '</b><button type="button" class="x" data-x>×</button></div><div class="list">' + list.map(function (p) {
      return '<button type="button" class="li" data-ph="' + p + '"><span>' + esc(Inp.phoneText(p)) + '</span><span class="mut sm">' + esc(p.length === 14 ? t('mobile') : t('landline')) + '</span></button>';
    }).join('') + '</div></div>';
    w.addEventListener('click', function (e) { var b = e.target.closest('[data-ph]'); if (b) { w.remove(); cb(b.dataset.ph); } else if (e.target === w || e.target.closest('[data-x]')) w.remove(); });
    document.body.appendChild(w);
  }

  // [M2.3-4] profissões: lista com + / −, "Outro" cria uma profissão com nome
  function allProfs() { return S.cat.professions.concat(S.set.customProfs || []); }
  /** [1221] 등록 1단계 칩: 직접 적은 직업을 '기타' 앞에(전에는 골라도 칩이 안 보였음) */
  function regProfs() { var a = S.cat.professions.filter(function (p) { return p.id !== 'outro'; }), o = S.cat.professions.filter(function (p) { return p.id === 'outro'; }); return a.concat(S.set.customProfs || [], o); }
  function addProfSheet(done) {
    var mine = profsOf();
    sheet(sheetHead(t('add_prof')) + '<div class="chips">' + S.cat.professions.filter(function (p) { return p.id !== 'outro' && mine.indexOf(p.id) < 0; }).map(function (p) { return '<button type="button" class="chip-s" data-ap="' + p.id + '">' + esc(nm(p)) + '</button>'; }).join('') +
      '<button type="button" class="chip-o" data-ap="outro">+ ' + esc(t('other_prof')) + '</button></div>', function (el) {
      el.addEventListener('click', function (e) { var b = e.target.closest('[data-ap]'); if (!b) return; if (b.dataset.ap === 'outro') return otherProfSheet(done); closeSheet(); done(b.dataset.ap); });
    });
  }
  function otherProfSheet(done) {
    sheet(sheetHead(t('other_prof')) + '<label>' + esc(t('prof_name')) + '<input id="pn" maxlength="40" placeholder="' + esc(t('prof_name_ph')) + '"></label><div class="chips" id="psug"></div>' + sheetFoot(t('add')), function (el) {
      var inp = $('#pn', el);
      inp.addEventListener('input', function () {
        var q = Inp.fold(inp.value.trim());
        $('#psug', el).innerHTML = q.length < 2 ? '' : '<span class="mut sm">' + esc(t('similar')) + '</span>' + S.cat.professions.filter(function (p) { return p.id !== 'outro' && Object.keys(p.names).some(function (k) { return Inp.fold(p.names[k]).indexOf(q) >= 0; }); }).slice(0, 4).map(function (p) { return '<button type="button" class="chip-s" data-ap="' + p.id + '">' + esc(nm(p)) + '</button>'; }).join('');
      });
      el.addEventListener('click', function (e) {
        var b = e.target.closest('[data-ap]'); if (b) { closeSheet(); return done(b.dataset.ap); }
        if (e.target.id === 'ok') {
          var n = inp.value.trim(); if (!n) return inp.focus();
          var names = {}; ['pt', 'en', 'es', 'ko', 'zh'].forEach(function (L) { names[L] = n; }); // [1221] 적은 이름을 5개 언어 모두에 — 손님 언어 문서·공개 페이지에서 빈칸이 되던 것
          var p = { id: 'cp_' + rid(6), names: names, items: [], custom: true };
          setv('customProfs', (S.set.customProfs || []).concat([p])).then(function () { closeSheet(); done(p.id); });
        }
      });
    });
  }
  function addProf(id) {
    gaEv('prof_select', id);
    var ps = profsOf().filter(function (x) { return x !== id; }).concat([id]);
    setv('profs', ps); if (!S.set.prof) setv('prof', id);
    var p = profOf(id); toast('ok', t(p && p.items.length ? 'prof_added' : 'prof_added_empty', { p: nm(p) }));
  }
  /** novo orçamento com 2+ profissões: primeiro escolhe a profissão */
  function vProfStep() {
    app.innerHTML = '<header class="bar"><a class="ib" data-back href="#/" aria-label="' + esc(t('back')) + '">' + ICON.back + '</a>' + logoImg() + '<h1>' + esc(t('new_quote')) + '</h1>' + helpBtn('novo') + '</header><main class="scroll"><h2 class="h1">' + esc(t('which_prof')) + '</h2><div class="profs big">' +
      profsOf().map(function (x) { return '<button type="button" class="prof" data-pstep="' + x + '"><span class="pi">' + profIcon(x) + '</span>' + esc(nm(profOf(x))) + '</button>'; }).join('') + '</div></main>';
  }

  // [M2.3-5] Ordem de serviço e Recibo
  function initKind(d, src) {
    if (d.kind === 'os' && !d.os) {
      var sch = src && src.remote && src.remote.schedule, cr = src ? clientRec(src.client) : null;
      d.os = { date: sch && sch.start ? sch.start.slice(0, 10) : isoDay(Date.now()), address: (cr && cr.addr) || '', checks: {}, photos: [] };
    }
    if (d.kind === 'rec' && !d.rec) {
      var tt = src ? totals(src) : null, paidBefore = src && src.paidDeposit ? tt.deposit : 0;
      d.rec = { what: src ? (paidBefore ? 'restante' : (tt.deposit ? 'sinal' : 'total')) : 'total', method: 'pix', date: isoDay(Date.now()), amount: null, ref: src ? src.num : '', refTotal: src ? tt.total : null, paidBefore: paidBefore };
      if (src) d.rec.amount = d.rec.what === 'sinal' ? tt.deposit : tt.total - paidBefore;
    }
    if (d.kind === 'os' || d.kind === 'rec' || d.kind === 'cob') d.depositPct = 0;
  }
  function startFrom(src, k) {
    var n = copy(src); n.id = rid(12); n.num = nextNum(); n.createdAt = Date.now(); n.history = []; n.kind = k; n.from = src.id;
    ['server', 'remote', 'sentAt', 'dirty', 'unread', 'viewedV', 'lastEventAt', 'paidAll', 'paidDeposit', 'canceled', 'gone', 'saved', 'numTaken', 'os', 'rec', 'langOk', 'couponCounted', 'v2', 'deal'].forEach(function (x) { delete n[x]; });
    n.isNew = true; n.draft = true; initKind(n, src);
    E = n; go('#/editar/' + n.id);
  }
  /** cartão extra no editor para OS / Recibo */
  function kindCard(d) {
    if (d.kind === 'os') {
      var o = d.os || {};
      return '<section class="card"><h2>' + esc(t('os_exec')) + '</h2>' + dayChips('osd', o.date || isoDay(Date.now())) +
        '<label>' + esc(t('os_address')) + '<input id="osa" maxlength="160" value="' + esc(o.address || '') + '" placeholder="' + esc(t('optional')) + '"></label>' +
        (d.lines.length ? '<span class="mut sm">' + esc(t('os_checklist')) + '</span>' + d.lines.map(function (l) { return '<label class="check big"><input type="checkbox" data-chk="' + esc(l.id) + '"' + (o.checks && o.checks[l.id] ? ' checked' : '') + '> ' + esc(PdfDoc.lineName(l, lang)) + '</label>'; }).join('') : '') +
        '<span class="mut sm">' + esc(t('os_photos')) + '</span><div class="photos">' + (o.photos || []).map(function (p, i) { return '<span class="ph"><img src="' + p.src + '" alt=""><small>' + esc(t(p.w === 'after' ? 'after' : 'before')) + '</small><button type="button" class="x" data-rmph="' + i + '">×</button></span>'; }).join('') +
        ((o.photos || []).length < 4 ? '<button type="button" class="ph-add" data-addph="before">+ ' + esc(t('before')) + '</button><button type="button" class="ph-add" data-addph="after">+ ' + esc(t('after')) + '</button>' : '') + '</div><input type="file" id="phf" accept="image/*" capture="environment" hidden>' +
        (o.doneAt ? '<p class="ok-line">✓ ' + esc(t('os_done', { d: ddmm(o.doneAt) })) + '</p>' : '<button type="button" class="btn ghost" data-act="osSign">' + esc(t('os_finish')) + '</button>') + '</section>';
    }
    if (d.kind === 'rec') {
      var r = d.rec || {}, tt = totals(d);
      return '<section class="card"><h2>' + esc(t('rec_payment')) + '</h2>' +
        (r.ref ? '<p class="mut sm">' + esc(t('rec_ref', { n: r.ref, v: brl(r.refTotal || 0) })) + (r.paidBefore ? ' · ' + esc(t('rec_paid_before', { v: brl(r.paidBefore) })) : '') + '</p>' : '') +
        '<span class="mut sm">' + esc(t('rec_what')) + '</span><div class="chips">' + ['sinal', 'restante', 'total'].map(function (k) { return '<button type="button" class="chip-s' + (r.what === k ? ' on' : '') + '" data-rw="' + k + '">' + esc(DT(lang).rec.what[k]) + '</button>'; }).join('') + '</div>' +
        '<label>' + esc(t('rec_amount')) + '<input id="ram" value="' + money(r.amount != null ? r.amount : tt.total) + '"></label>' +
        '<span class="mut sm">' + esc(t('rec_method')) + '</span><div class="chips">' + ['pix', 'dinheiro', 'cartao', 'transferencia'].map(function (k) { return '<button type="button" class="chip-s' + (r.method === k ? ' on' : '') + '" data-rm="' + k + '">' + esc(t('pay_' + k)) + '</button>'; }).join('') + '</div>' +
        dayChips('rdt', r.date || isoDay(Date.now())) +
        (r.refTotal != null ? '<p class="mut">' + esc(Math.max(0, r.refTotal - (r.paidBefore || 0) - (r.amount != null ? r.amount : tt.total)) > 0 ? t('rec_left', { v: brl(Math.max(0, r.refTotal - (r.paidBefore || 0) - (r.amount != null ? r.amount : tt.total))) }) : t('rec_settled')) + '</p>' : '') + '</section>';
    }
    return '';
  }
  function bindKindCard() {
    if (!E) return;
    var osa = $('#osa'); if (osa) osa.addEventListener('input', function () { if (!E || !E.os) return; E.os.address = osa.value.trim(); persistE(); }); // [1225] change 는 칸을 벗어나야 와서 치다가 뒤로 가면 사라졌음
    var ram = $('#ram'); if (ram) { var cents = Inp.moneyMask(ram); ram.addEventListener('input', function () { if (!E || !E.rec) return; E.rec.amount = cents(); persistE(); }); ram.addEventListener('change', function () { if (!E || !E.rec || !ram.isConnected) return; E.rec.amount = cents(); vEdit(E.id); }); }
    ['osd', 'rdt'].forEach(function (id) { var i = $('#' + id); if (i) i.addEventListener('change', function () { if (id === 'osd') E.os.date = i.value; else E.rec.date = i.value; persistE(); }); });
  }
  app.addEventListener('click', function (e) {
    if (!E || !/^#\/(novo|editar)/.test(location.hash)) return;
    var b;
    if ((b = e.target.closest('[data-chk]'))) { E.os.checks = E.os.checks || {}; E.os.checks[b.dataset.chk] = b.checked; return persistE(); }
    if ((b = e.target.closest('[data-rw]'))) { E.rec.what = b.dataset.rw; var tt = totals(E), r = E.rec; E.rec.amount = r.refTotal != null ? (r.what === 'sinal' ? Calc.docTotals(payload(getDoc(E.from) || E)).deposit : r.what === 'restante' ? r.refTotal - (r.paidBefore || 0) : r.refTotal) : tt.total; return vEdit(E.id); }
    if ((b = e.target.closest('[data-rm]'))) { E.rec.method = b.dataset.rm; return vEdit(E.id); }
    if ((b = e.target.closest('[data-pv="osd"],[data-pv="rdt"]'))) { setTimeout(function () { if (E.os) E.os.date = $('#osd').value; if (E.rec) E.rec.date = $('#rdt').value; persistE(); }, 0); return; }
    if ((b = e.target.closest('[data-addph]'))) { var f = $('#phf'); f.onchange = function () { var x = f.files[0]; if (x) cropPhoto(x, function (src) { E.os.photos = (E.os.photos || []).concat([{ w: b.dataset.addph, src: src }]); vEdit(E.id); }); }; return f.click(); }
    if ((b = e.target.closest('[data-rmph]'))) { E.os.photos.splice(+b.dataset.rmph, 1); return vEdit(E.id); }
    if (e.target.closest('[data-act=osSign]')) return osSignSheet();
  });
  /** foto da OS: lado maior 640px, JPEG (fica só no aparelho e no PDF) */
  function cropPhoto(file, cb) {
    var img = new Image(), url = URL.createObjectURL(file);
    img.onload = function () {
      var s = Math.min(1, 640 / Math.max(img.width, img.height)), c = document.createElement('canvas'), side = Math.min(img.width, img.height);
      c.width = c.height = Math.round(side * s);
      c.getContext('2d').drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); cb(c.toDataURL('image/jpeg', 0.78));
    };
    img.src = url;
  }
  function osSignSheet() {
    sheet(sheetHead(t('os_finish')) + '<p class="mut sm">' + esc(t('os_sign_sub', { n: E.client.nick })) + '</p><canvas class="pad" id="opad" width="600" height="200"></canvas>' +
      sheetFoot(t('os_confirm'), '<button type="button" class="pill gray" id="oclr">' + esc(t('clear')) + '</button>'), function (el) {
      initPad($('#opad', el));
      el.addEventListener('click', function (e) {
        if (e.target.id === 'oclr') { var c = $('#opad', el); c.getContext('2d').clearRect(0, 0, c.width, c.height); c.dataset.empty = '1'; }
        if (e.target.id === 'ok') { var s = padData($('#opad', el)); if (!s) return toast('warn', t('sign_first')); E.os.sig = s; E.os.doneAt = Date.now(); closeSheet(); vEdit(E.id); toast('ok', t('os_done', { d: ddmm(Date.now()) })); }
      });
    });
  }

  // [M2.3-7·8] Mais igual ao SorteMax (Fale conosco → indicar com QR → avisos → e-mail → formulário → nossos canais → faixa),
  // com o atalho Meu negócio em cima. Opinião por WhatsApp/e-mail = kit comum (duriup-kit.js: número único da Duriup).
  /** [M2.3-7] Mais = SorteMax — desenhado por mais.js (um arquivo, uma função, para trocar pelo modelo comum depois) */
  // [M2.4] Mais = kit comum 1.1.0 (AppDev/_comum/웹부품 README "Mais 탭 틀"): mesmas 9 partes e ordem em todos os apps da Duriup.
  // O OrçaPix só passa o que é dele: nome, endereço, convite, versão e o atalho "Meu negócio" (+ idioma e apps).
  var kitReady = false;
  // [kit 1.4.1·1208] 설치 띠 자리: 화면을 다시 그려도 kit 가 쥔 div 하나를 그대로 옮겨 붙임(지금·처음 화면 맨 위)
  var DK_IN = null, DK_SLOT = '<div id="dkSlot"></div>';
  function dkPlace() { var sl = $('#dkSlot'); if (sl && DK_IN) sl.parentNode.replaceChild(DK_IN, sl); }
  /** [iOS 1212] 앱 안 브라우저: kit 의 새 창 링크(Duriup 다른 앱·채널·소개 등 target=_blank)는 아무 일도 안 일어남 → 같은 탭.
   *  kit 의 '주소 복사'·'초대 메시지 복사'는 아이폰 앱 안에서 복사가 안 됨 → 앱의 copyText(실패하면 글 상자). kit 원본은 안 고침. */
  function inAppWire() {
    if (!IN_APP || inAppWire.on) return; inAppWire.on = true;
    document.addEventListener('click', function (e) {
      var c = e.target.closest && e.target.closest('[data-dk-copy],[data-dk-m-scopy]'); if (!c) return;
      e.preventDefault(); e.stopImmediatePropagation();
      var u; try { u = new URL(location.href); u.searchParams.delete('dkenv'); u.searchParams.delete('dkinst'); u = u.toString(); } catch (x) { u = location.href; }
      var v = c.hasAttribute('data-dk-copy') ? u : ((I18N[lang] && I18N[lang].share_text) || I18N.pt.share_text) + '\nhttps://orcapix.duriup.com.br/';
      copyText(v).then(function () { toast('ok', t('cpy_ok')); });
    }, true);
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented) return;
      var a = e.target.closest && e.target.closest('a[target=_blank]'); if (!a) return;
      var h = a.getAttribute('href') || ''; if (!/^(https?:|mailto:|tel:)/.test(h)) return;
      e.preventDefault(); outOpen(a.href);
    });
  }
  var KIT_MAIS = { lang: { set: setLang }, theme: { get: curTheme, set: applyTheme }, guide: guideReset };
  /** [kit 1.7.4] 이 브라우저에 적어 둔 것이 있나 — 있으면 크롬으로 안 따라간다고 알리고, 초대 링크(dk-antes)로 막지 않음 */
  function hasData() {
    var y = S.docs.length > 0 || S.clients.length > 0 || !!biz().name || !!S.set.pubDraft || !!S.set.bizPub;
    try { if (y) localStorage.setItem('orcapix.temdados', '1'); } catch (e) { /* nada */ }
    return y;
  }
  function kitInit() {
    inAppWire();
    if (kitReady || !window.DuriupKit) return kitReady;
    if (!DK_IN) { DK_IN = document.createElement('div'); DK_IN.id = 'dkInstall'; }
    // [M2.10] kit 1.3.0: stats:true (GA do kit, ID GA_DEFAULT — o app não tem ID próprio). Sem 'nav': as telas/etapas do app
    // continuam com o voltar do app (pilha, rolagem, rascunho); o kit só fecha as janelas dele.
    try { DuriupKit.init({ app: 'orcapix', appName: 'OrçaPix', lang: function () { return lang; }, houseUrl: HOUSE_ADS, email: 'contato@duriup.com.br', temDados: hasData, copia: { label: function (n, l) { return ({ pt: n + ' orçamentos e clientes', es: n + ' presupuestos y clientes', en: n + ' quotes and clients', ko: '견적·손님 ' + n + '개', zh: '报价和客户 ' + n + ' 条' })[l] || String(n); } }, fbMount: null, storePrefix: 'op_dk_', stats: true, installMount: DK_IN, icon: 'icons/icon-192.png', appStart: 'source=pwa', nav: { home: '#/', hist: true, tab: curHash(), showTab: showHash },
      tabs: 'nav.nav', dockHide: function () { return !!document.querySelector('.sheet-w'); }, // 앱 창·처음 안내 말풍선이 떠 있으면 띠 숨김(탭 없는 화면은 kit 가 알아서)
      updates: { notes: 'novidades.json', busy: function () { return /^#\/(novo|editar|registro)/.test(location.hash) || !!document.querySelector('.sheet-w, footer.foot, .wl-cards'); } } }); kitReady = true; } catch (e) {}
    // [kit 1.4.9] 머리 단추(mountHead)는 mountMais 의 lang·theme 을 보므로 시작 때 한 번 넘겨 둠(더 보기 칸은 아직 없음 — vMore 가 다시 부름)
    if (kitReady) try { DuriupKit.mountMais(KIT_MAIS); } catch (e) { /* nada */ }
    return kitReady;
  }
  function vMore() {
    app.innerHTML = '<header class="hd"><div class="row-b"><h1>' + logoImg() + esc(t('tab_more')) + '</h1>' + helpBtn('mais') + '</div></header><main class="scroll"><section class="card">' + pushRow() + pushHideRow() + '</section><div id="dkMais"></div></main>' + nav('more');
    if (!kitInit()) { setTimeout(function () { if (/^#\/mais/.test(location.hash) && window.DuriupKit) vMore(); }, 400); return; }
    var L5 = function (k) { var o = {}; ['pt', 'es', 'en', 'ko', 'zh'].forEach(function (l) { o[l] = (I18N[l] && I18N[l][k]) || I18N.pt[k]; }); return o; };
    DuriupKit.mountMais({
      mount: '#dkMais',
      shareUrl: 'https://orcapix.duriup.com.br/',
      shareQr: PdfDoc.qrPng('https://orcapix.duriup.com.br/?utm_source=qr', 300),
      shareText: function (l) { return ((I18N[l] && I18N[l].share_text) || I18N.pt.share_text) + '\nhttps://orcapix.duriup.com.br/'; },
      shareTitle: 'OrçaPix',
      notifyUrl: Api.BASE + '/v1/notify', notifyKey: 'op_notify',
      // [kit 1.4·1208] 줄 목록 틀(모든 앱 같음): 언어·사용법·다른 앱·설치 줄은 kit 가 그림 → settings 에는 OrçaPix 고유 줄만
      lang: KIT_MAIS.lang, theme: KIT_MAIS.theme, // [kit 1.4.9] 언어 줄 = kit 언어 창, 테마 줄 = kit 스위치(밝게·어둡게) [KIL 1213]
      settings: [
        { icon: ' ', label: L5('m_business'), sub: biz().name ? { pt: biz().name, es: biz().name, en: biz().name, ko: biz().name, zh: biz().name } : L5('m_business_sub'), onClick: function () { go('#/negocio'); } },
        { icon: ' ', label: L5('coupons'), sub: L5('m_coupons_sub'), onClick: function () { go('#/cupons'); } } // [M2.24]
      ],
      data: { backup: function () { moreAct('backup'); }, restore: function () { moreAct('restore'); }, wipe: function () { moreAct('wipe'); } },
      guide: guideReset, aboutUrl: 'https://duriup.com.br/apps/orcapix/?src=orca-sobre', // [M2.32] 소개 페이지(kit 의 "Sobre o app" 줄, 새 탭)
      version: VERSION, privacyUrl: 'privacidade/', toast: function (m) { toast(m); }
    });
    // [M2.14-1] o kit escreve o ícone como texto; aqui só trocamos o lugar do ícone das 3 linhas do OrçaPix por SVG (kit original igual)
    // [kit 1.4] 줄 목록에서는 [data-dk-l=setN] (1.4.5). kit 가 설치 상태가 바뀔 때 더 보기를 다시 그리므로 그때마다 다시 바꿈
    var maisIc = function () { ['_biz', '_cp'].forEach(function (k, i) { var ic = document.querySelector('#dkMais [data-dk-l="set' + i + '"] .dk-m-ic'); if (ic && !ic.querySelector('svg')) ic.innerHTML = svgIc(PROF_PATH[k], 24); }); };
    maisIc(); var mo = $('#dkMais'); if (mo && window.MutationObserver) new MutationObserver(maisIc).observe(mo, { childList: true, subtree: true });
  }

  // ======================= M2.5 (1128) =======================
  // [M2.5-1·5] Voltar = sempre a tela/etapa anterior. Pilha própria de telas; folha aberta → voltar só fecha a folha;
  // posição da rolagem volta junto. O app abre sempre com Início embaixo na pilha, então sair só acontece no Início.
  // [KIL 1225 · kit 1.4.19] 뒤로 가기는 kit 가 맡음(nav.hist): 본 화면(#/…)을 kit 가 차례로 적어 두고, 뒤로 = 바로 전 화면, 첫 화면에서는 "한 번 더 누르면 나가요".
  // 앱은 history 에 칸을 쌓지 않는다 — 주소는 replaceState 로만 바꾼다. 앱 창(.sheet-w)은 뜨고 사라질 때 kit 에 알림(아래 MutationObserver).
  function KN() { return window.DuriupKit && DuriupKit.hist && DuriupKit.hist() ? DuriupKit : null; }
  function curHash() { return location.hash || '#/'; }
  function sheetOpen() { return document.querySelector('.sheet-w:not(.gd-w)') || kitOv(); }
  // [M2.10-2] janelas do kit (.dk-ov) são do kit: o app não as remove à mão
  function closeAnySheet() { closeSheet(); }
  function kitOv() { return $$('.dk-ov').filter(function (x) { return x.parentNode === document.body; })[0] || null; }
  var layOld = [];
  new MutationObserver(function () {
    var k = KN(), ls = $$('.sheet-w').filter(function (x) { return x.parentNode === document.body; }); if (!k) return;
    layOld.forEach(function (x) { if (ls.indexOf(x) < 0) k.layerOff(x); });
    ls.forEach(function (x) { if (layOld.indexOf(x) < 0) k.layer(x, function () { typedKeep(x); x.remove(); }); });
    layOld = ls;
  }).observe(document.body, { childList: true });
  function leaving(oldH, h) {
    try { Stuck.route(); } catch (er) { /* */ }
    var em = oldH.match(/^#\/editar\/(\w+)/), dd = em && !/^#\/editar\//.test(h) && getDoc(em[1]);
    if (dd && dd.isNew && hasInk(dd)) toast('ok', t('t_draft', { n: dd.num })); // [M2.8-4]
  }
  // [1226] 버리거나 지운 문서 — 뒤로·앞으로에서 건너뜀(전에는 버린 견적 자리에 빈 새 견적이 열렸음)
  function dead(h) {
    var m = h.match(/^#\/(d|doc|r|editar|ct\/d)\/(\w+)/); if (!m || getDoc(m[2])) return false;
    return !(m[1] === 'editar' && E && E.id === m[2]);
  }
  var fwdOff = false, navI = 0; // fwdOff = 앞으로 갈 곳이 버린 화면뿐
  function fwdDead() { var s = KN() && KN().navState(); return fwdOff || !!s && s.i < s.st.length - 1 && s.st.slice(s.i + 1).every(dead); }
  /** 문서를 버리거나 지운 뒤: 쌓인 화면 가운데 h 로 되돌아감. 없으면 새로 감 */
  function backTo(h) {
    closeAnySheet(); var k = KN(), s = k && k.navState(), j = s ? s.st.slice(0, s.i).lastIndexOf(h) : -1;
    if (j < 0 || s.open) return go(h);
    fwdOff = true; skipQ = true; for (var n = s.i - j; n > 0; n--) { if (n === 1) skipQ = false; k.back(); }
  }
  var skipQ = false;
  function showHash(h) {
    if (skipQ) return; // backTo 가 지나가는 화면은 안 그림
    var k = KN(), s = k && k.navState(), fw = s && s.i > navI; if (s) navI = s.i;
    if (s && fw && fwdOff) { setTimeout(k.back, 0); return; }
    if (dead(h)) {
      if (s && fw && s.i < s.st.length - 1 && !s.st.slice(s.i + 1).every(dead)) { setTimeout(k.forward, 0); return; }
      if (s && s.i > 0) { navI = s.i; setTimeout(k.back, 0); return; }
      if (k) k.navReplace('#/'); h = '#/';
    }
    var o = curHash(); history.replaceState(history.state, '', h); leaving(o, h); route(0); } // kit 가 부름(뒤로·앞으로). 굴린 자리는 kit 가 되살림
  function navInit() {
    try { history.scrollRestoration = 'manual'; } catch (e) { /* [M2.8] */ }
    if (!location.hash) history.replaceState(history.state, '', '#/');
    var k = KN(); if (k) { k.navReplace(curHash(), '#/'); navI = k.navState().i; } // 링크로 다른 화면에서 시작해도 밑에 첫 화면
  }
  window.addEventListener('hashchange', function (e) { // 주소를 손으로 바꿨을 때만 옴
    var h = curHash(), k = KN(), st = k && history.state && history.state.dkG !== undefined ? k.navState() : null;
    if (st) { if (st.st[st.i] !== h) history.replaceState(history.state, '', st.st[st.i]); return; } // kit 가 뒤로 가기를 잡으며 기록 칸을 오간 것(아이폰) — 주소만 지금 화면에 맞춤
    closeAnySheet(); var ov = kitOv(); if (ov) ov.click(); /* [1225] 의견 창을 연 채 휴대폰 알림을 누르면 창이 새 화면을 덮던 것 — 창 바깥을 누른 것과 같게 kit 이 닫음 */ leaving('#' + (e.oldURL.split('#')[1] || '/'), h); if (k) navTo(k, h); route(0);
  });
  document.addEventListener('click', function (e) {
    var bk = e.target.closest('a[data-back]'), k = KN();
    if (bk) { e.preventDefault(); if (k && k.navState().i > 0) k.back(); else go(bk.getAttribute('href')); return; }
    var a = e.target.closest('a[href^="#/"]'); if (a) { e.preventDefault(); if (a.getAttribute('href') === curHash()) closeAnySheet(); else go(a.getAttribute('href')); }
  }, true);

  /** aviso de baixo com botão (ex.: "Item removido · Desfazer"), some em 5 s */
  function undoToast(msg, label, fn, after) {
    var e = $('#undo'); if (e) { clearTimeout(e._h); if (e._after) e._after(); e.remove(); }
    e = document.createElement('div'); e.id = 'undo'; e.className = 'undo'; e.innerHTML = '<span></span><button type="button"></button>';
    e.firstChild.textContent = msg; e.lastChild.textContent = label;
    e._after = after || null;
    e.lastChild.onclick = function () { clearTimeout(e._h); e._after = null; e.remove(); fn(); };
    document.body.appendChild(e);
    e._h = setTimeout(function () { if (e._after) e._after(); e.remove(); }, 5000);
  }

  // [M2.5-3] apagar item: lixeira na linha ou − no 1 → some e dá para desfazer
  function delLine(i) {
    var l = E.lines[i]; if (!l) return;
    E.lines.splice(i, 1); vEdit(E.id);
    undoToast(t('item_removed'), t('undo'), function () { E.lines.splice(i, 0, l); vEdit(E.id); });
  }

  // [M2.5-2] "+ Adicionar item": busca → Meus itens → itens da profissão → criar item novo
  function addItemSheet(materialsOnly) {
    var p = profOf(E.prof) || { items: [] }, mine = allCustom().slice().reverse();
    var recentIds = (S.set.recent || {})[E.prof] || [];
    var mineIds = {}; mine.forEach(function (i) { mineIds[i.id] = 1; });
    var myList = mine.concat(recentIds.map(function (x) { return findItem(E.prof, x); }).filter(function (i) { return i && !mineIds[i.id]; }));
    var base = p.items.filter(function (i) { return !mineIds[i.id] && recentIds.indexOf(i.id) < 0; });
    var flt = function (i) { return materialsOnly ? i.material : true; };
    function row(i) {
      var inDoc = E.lines.some(function (l) { return l.id === i.id; }), pr = (S.set.prices || {})[i.id];
      return '<button type="button" class="li" data-pick="' + i.id + '"><span>' + esc(nm(i) || i.name) + (lang !== 'pt' && i.names && i.names.pt && i.names.pt !== nm(i) ? '<small>' + esc(i.names.pt) + '</small>' : '') + '</span><span class="mut sm">' + (inDoc ? '✓ ' : '') + (pr ? brl(pr) : '') + '</span></button>';
    }
    function body(q) {
      var f = Inp.fold(q || '').trim(), m = function (i) { return !f || Inp.fold((nm(i) || '') + ' ' + (i.names ? Object.keys(i.names).map(function (k) { return i.names[k]; }).join(' ') : i.name)).indexOf(f) >= 0; };
      var a = myList.filter(flt).filter(m), b2 = base.filter(flt).filter(m);
      var exact = f && a.concat(b2).some(function (i) { return Inp.fold(nm(i) || i.name) === f; });
      return (f && !exact ? '<button type="button" class="li create" data-create="1"><span>+ ' + esc(t('create_q', { q: q.trim() })) + '</span><span>›</span></button>' : '') +
        (a.length ? '<span class="grp">' + esc(t('my_items')) + '</span>' + a.map(row).join('') : '') +
        (b2.length ? '<span class="grp">' + esc(t('items_of', { p: nm(p) || '' })) + '</span>' + b2.map(row).join('') : '') +
        (!a.length && !b2.length && !f ? '<p class="empty">' + esc(t('no_items_yet')) + '</p>' : '');
    }
    sheet(sheetHead(materialsOnly ? t('materials_before') : t('add_item_big')) + '<label class="search">' + ICON.search + '<input id="iq" placeholder="' + esc(t('search_item')) + '" autocomplete="off" data-nofocus="1"></label><div class="list tall" id="il">' + body('') + '</div>' +
      '<div class="sh-f"><button type="button" class="btn ghost big-b" data-create="0">+ ' + esc(t('create_new_item')) + '</button></div>', function (el) {
      var q = $('#iq', el);
      q.addEventListener('input', function () { $('#il', el).innerHTML = body(q.value); });
      el.addEventListener('click', function (e) {
        var pk = e.target.closest('[data-pick]'); if (pk) { addLine(findItem(E.prof, pk.dataset.pick)); closeSheet(); return vEdit(E.id); }
        var cr = e.target.closest('[data-create]'); if (cr) return customSheet(materialsOnly, cr.dataset.create === '1' ? q.value.trim() : '');
      });
    });
  }

  // Início: rascunho em andamento sempre à vista
  function draftBar() {
    var dr = S.docs.filter(function (d) { return d.isNew && hasInk(d); }).sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); })[0];
    if (!dr) return '';
    return '<a class="draft-bar" href="#/editar/' + dr.id + '"><span class="dr-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg></span><span><b>' + esc(t('continue_draft', { n: dr.num })) + '</b><small>' + esc([dr.client.nick, brl(totals(dr).total)].filter(Boolean).join(' · ')) + '</small></span><span>›</span></a>';
  }

  // [M2.5-6] detalhe do documento: resumo + ações grandes
  function docAction(d, k) {
    if (!d) return;
    if (k === 'edit') { E = copy(d); return go('#/editar/' + d.id); }
    if (k === 'send') return send(d);
    if (k === 'pdf') return go('#/doc/' + d.id);
    if (k === 'ct') return go('#/ct/d/' + d.id); // [M2.13-B2]
    if (k === 'ctsend') return ctSendSheet(d); // [M2.13-A4]
    if (k === 'os' || k === 'rec') return startFrom(d, k);
    if (k === 'dup') {
      var n = copy(d); n.id = rid(12); n.num = nextNum(); n.createdAt = Date.now(); n.history = []; n.client = { nick: '', phone: '' };
      ['server', 'remote', 'sentAt', 'dirty', 'unread', 'viewedV', 'lastEventAt', 'paidAll', 'paidDeposit', 'canceled', 'gone', 'saved', 'numTaken', 'langOk', 'couponCounted', 'askedPhone'].forEach(function (x) { delete n[x]; });
      if (n.kind === 'orc' || n.kind === 'cob') { n.kind = 'orc'; n.v2 = true; n.deal = Deal.copy(n.deal); delete n.ct; delete n.ctPdf; } // [1229] 복제는 새 문서 = 계약서 없음
      n.isNew = true; n.draft = true; E = n; go('#/editar/' + n.id); return toast('ok', t('t_dup', { n: n.num }));
    }
    if (k === 'del') {
      var sent = !!d.server && !d.canceled;
      return ask(t('d_delete_confirm', { n: d.num }) + (sent ? '\n\n' + t('d_delete_sent') : ''), t('delete'), true).then(function (y) { if (y) delDoc(d, sent); });
    }
  }
  function delDoc(d, sent) {
    {
      var keep = copy(d);
      DB.del('docs', d.id).then(function () {
        S.docs = S.docs.filter(function (x) { return x.id !== d.id; });
        if (E && E.id === d.id) { E = null; setv('editbuf', null); }
        if (/^#\/(d|doc|r|editar)\//.test(curHash())) backTo('#/docs'); else route();
        undoToast(t('doc_deleted', { n: keep.num }), t('undo'), function () { saveDoc(keep).then(route); }, function () { if (sent) Api.cancel(keep.server.t, keep.server.k).catch(function () {}); });
      });
    }
  }
  app.addEventListener('click', function (e) { var b = e.target.closest('[data-dact]'); if (b) docAction(getDoc(curHash().split('/')[2]), b.dataset.dact); var de = e.target.closest('[data-doced]'); if (de) docAction(getDoc(de.dataset.doced), 'edit'); });
  // lista: segurar o dedo num documento = as mesmas ações
  (function () {
    var tm = null, sx = 0, sy = 0, fired = false;
    app.addEventListener('pointerdown', function (e) { var a = e.target.closest('.doc[data-did]'); if (!a) return; fired = false; sx = e.clientX; sy = e.clientY; tm = setTimeout(function () { fired = true; longMenu(getDoc(a.dataset.did)); }, 600); });
    ['pointerup', 'pointercancel'].forEach(function (ev) { app.addEventListener(ev, function () { clearTimeout(tm); }); });
    app.addEventListener('pointermove', function (e) { if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 10) clearTimeout(tm); });
    app.addEventListener('click', function (e) { if (fired && e.target.closest('.doc[data-did]')) { e.preventDefault(); e.stopPropagation(); fired = false; } }, true);
    app.addEventListener('contextmenu', function (e) { var a = e.target.closest('.doc[data-did]'); if (a) { e.preventDefault(); clearTimeout(tm); fired = true; longMenu(getDoc(a.dataset.did)); } });
  })();
  function longMenu(d) {
    if (!d) return;
    var st = status(d), appr = d.kind === 'orc' && ['accepted', 'scheduling', 'sign', 'deposit', 'working', 'paid'].indexOf(st) >= 0;
    var opts = [['edit', t('d_edit')]];
    if (d.lines.length && d.client.nick) opts.push(['send', d.sentAt ? t('send_again') : t('send_wa')]);
    opts.push(['pdf', t('d_view_pdf')], ['dup', t('duplicate')]);
    if (appr) opts.push(['rec', t('make_rec')]);
    opts.push(['del', t('d_delete')]);
    choiceSheet(d.client.nick + ' · nº ' + d.num, opts, '', function (v) { docAction(d, v); });
  }

  // ======================= M2.7 (1129) =======================
  var APPROVED = ['accepted', 'scheduling', 'sign', 'deposit', 'working', 'paid'];
  // [M2.14-1] ícones de profissão em traço (24×24, traço 2, pontas redondas) — antes eram emoji (cada aparelho desenha diferente)
  var PROF_PATH = { envio: '<path d="M21 3 10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>', impressao: '<path d="M4 3h16M4 3v18h16V3"/><path d="M12 3v4l-1.5 2h3L12 7"/><path d="M8 18h8M9 15h6M10 12h4"/>', '_cp': '<path d="M3 9V6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a3 3 0 0 0 0 6v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a3 3 0 0 0 0-6z"/><path d="M9 15l6-6M9.5 9.5h.01M14.5 14.5h.01"/>', '_guide': '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17v.5"/>', eletricista: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', encanador: '<path d="M3 8h9a4 4 0 0 1 4 4v2"/><path d="M3 5v6"/><path d="M8 8V5h3"/><path d="M16 18v.5M14 21v.5M18 21v.5"/>', pintor: '<rect x="3" y="3" width="14" height="6" rx="1.5"/><path d="M17 6h3v5h-8v3"/><rect x="10" y="14" width="4" height="7" rx="1"/>', pedreiro: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 10h18M3 15h18M9 5v5M15 10v5M9 15v4"/>', ar_condicionado: '<path d="M12 2v20M3.5 7l17 10M3.5 17l17-10"/><path d="m9 4 3 2 3-2M9 20l3-2 3 2"/>', eletrodomesticos: '<path d="M9 2v5M15 2v5"/><path d="M6 7h12v4a6 6 0 0 1-12 0z"/><path d="M12 17v5"/>', celular: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18.5h2"/><path d="m10 7 3 3-2 2 3 3"/>', jardinagem: '<path d="M12 21v-8"/><path d="M12 13c0-4 3-7 8-7 0 5-3 7-8 7z"/><path d="M12 15c0-3-2-5-6-5 0 4 2 5 6 5z"/>', limpeza: '<path d="M9 8h5l2 4v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-8z"/><path d="M10 8V5h4v3M14 5h3l2 2"/>', mudanca: '<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>', cabeleireiro: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 8.1 20 20M8.1 15.9 20 4"/>', manicure: '<rect x="7" y="10" width="10" height="11" rx="2"/><path d="M10 10V7h4v3M11 7V3h2v4"/>', cilios: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', bolos_doces: '<path d="M4 21h16v-8H4z"/><path d="M4 16c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 4 0"/><path d="M12 13V9M12 6v.5"/>', marmitas: '<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7c0-1.5 1-2 1-3M12 7c0-1.5 1-2 1-3M16 7c0-1.5 1-2 1-3"/>', fotografia: '<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13.5" r="3.5"/>', eventos: '<path d="M12 2a5 5 0 0 1 5 5c0 3.5-3 7-5 7s-5-3.5-5-7a5 5 0 0 1 5-5z"/><path d="m11 16 1-2 1 2zM12 16c0 2-2 3-1 6"/>', aulas: '<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>', design: '<path d="m12 19 7-7 3 3-7 7z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18z"/><path d="m2 2 7.6 7.6"/><circle cx="11" cy="11" r="2"/>', criador: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 9.2v5.6l4.6-2.8z" fill="currentColor" stroke="none"/><path d="M11 18.5h2"/>', '_': '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V5h8v3M3 13h18"/>', '_biz': '<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 11v9h14v-9M10 20v-5h4v5"/>', '_lang': '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>', '_apps': '<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>' };
  function svgIc(d, sz) { return '<svg class="pi-svg" width="' + (sz || 22) + '" height="' + (sz || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  function profIcon(id) { return svgIc(PROF_PATH[id] || PROF_PATH._); }

  // [M2.7-9] 2+ profissões: "+ Novo orçamento" abre a escolha ali mesmo (sem trocar de tela). Voltar/tocar fora fecha.
  function profPop() {
    closeAnySheet();
    var w = document.createElement('div'); w.className = 'sheet-w pop-w';
    w.innerHTML = '<div class="pop" role="dialog" aria-label="' + esc(t('which_prof_q')) + '"><b class="pop-t">' + esc(t('which_prof_q')) + '</b><div class="pop-chips">' +
      profsOf().map(function (x) { return '<button type="button" class="pop-chip" data-np="' + esc(x) + '"><span class="pi">' + profIcon(x) + '</span><span>' + esc(nm(profOf(x))) + '</span></button>'; }).join('') + '</div></div>';
    // passo no histórico: automático (camada) — o "voltar" do celular só fecha a escolha
    w.addEventListener('click', function (e) {
      var c = e.target.closest('[data-np]');
      if (c) { w.remove(); return go('#/novo?prof=' + c.dataset.np); }
      if (e.target === w) w.remove();
    });
    document.body.appendChild(w);
  }

  // [M2.7-1] último orçamento deste cliente (só quando ele pede)
  function lastFor(d) {
    var k = clientKey(d.client);
    return S.docs.filter(function (x) { return x.id !== d.id && x.kind === 'orc' && !x.isNew && x.lines.length && x.client && clientKey(x.client) === k; })
      .sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); })[0] || null;
  }
  // [M2.7-6] dados do cliente para o contrato (só no aparelho até fechar o contrato)
  function clientRec(c) {
    var k = clientKey(c || {});
    return S.clients.find(function (x) { return clientKey(x) === k; }) || null;
  }
  function upsertClient(c) {
    var rec = clientRec(c);
    if (rec) Object.keys(c).forEach(function (f) { if (c[f] != null && c[f] !== '') rec[f] = c[f]; });
    else { rec = Object.assign({ id: rid(10), createdAt: Date.now() }, c); S.clients.push(rec); }
    return DB.put('clients', rec);
  }
  function docOk(v) { var d = String(v || '').replace(/\D/g, ''); return !d || (d.length === 11 && Pix.cpf(d)) || (d.length === 14 && Pix.cnpj(d)); }
  // [1229 KIL] 개인 번호(CPF)·실명·주소 칸을 없앰. 저장돼 있던 것은 그대로 남는다
  function cdataHtml() { return ''; }
  function cdataRead() { return {}; }
  function cdataBind(el) { var i = $('#cdoc', el); if (i) Inp.maskWith(i, Inp.docText); }

  // [M2.7-3] Ordem de serviço / Recibo: primeiro o propósito, nunca os dados do último orçamento sozinhos
  function approvedQuotes() {
    return S.docs.filter(function (d) { return d.kind === 'orc' && !d.isNew && !d.canceled && APPROVED.indexOf(status(d)) >= 0; })
      .sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
  }
  function quoteRow(d) {
    var sig = d.remote && d.remote.contractDone;
    return '<button type="button" class="li" data-from="' + d.id + '"><span>' + esc(d.client.nick) + '<small>' + esc(t('k_orc')) + ' nº ' + esc(d.num) + ' · ' + ddmm(d.createdAt) + (sig ? ' · ✓ ' + esc(t('signed_mark')) : '') + '</small></span><span>' + brl(totals(d).total) + '</span></button>';
  }
  /** [M2.9-7] dois caminhos: dinheiro já entrou (recibo PAGO) / ainda não (Cobrança Pix: QR para o cliente pagar) */
  function recChoice() {
    sheet(sheetHead(t('rc_title')) +
      '<button type="button" class="big-choice" id="rcYes"><b>' + esc(t('rc_yes')) + '</b><small>' + esc(t('rc_yes_sub')) + '</small></button>' +
      '<button type="button" class="big-choice" id="rcNo"><b>' + esc(t('rc_no')) + '</b><small>' + esc(t('rc_no_sub')) + '</small></button>', function (el) {
      el.addEventListener('click', function (e) {
        if (e.target.closest('#rcYes')) { closeSheet(); toast('ok', t('t_quick_rec')); return startBlank('rec'); }
        if (e.target.closest('#rcNo')) { closeSheet(); toast('ok', t('t_new_cob')); return startBlank('cob'); }
      });
    });
  }
  /** [M2.17] "Cobrar sem orçamento": primeiro cliente · o que fez · valor; no fim escolhe "Cobrar por Pix" (cob) ou "Só mandar o recibo" (rec) */
  function startQuick(mode, cli) { if (mode !== 'rec') return go('#/novo' + (cli && cli.nick ? '?c=' + encodeURIComponent(cli.nick) + '&p=' + encodeURIComponent(cli.phone || '') : '')); var n = newDoc('cob'); if (cli && cli.nick) n.client = { nick: cli.nick, phone: cli.phone || '' }; n.quick = true; n.profChosen = true; if (mode) n.qkMode = mode; initKind(n); E = n; go('#/editar/' + n.id); }
  function quickFinish(kind) {
    if (!E || !E.quick) return;
    if (!E.lines.length || !totals(E).total) return fieldErr($('.add-big'), t('qk_need_amt'));
    if (!E.client.nick) { delete E.pvAfterCli; E.afterCli = kind; return clientSheet(); } // [실기기 1210] 빨간 글 대신 손님 창 → 확인하면 이어서 보냄
    var amt = totals(E).total, how = E.qkHow || 'pix';
    E.kind = kind; delete E.quick; delete E.qkHow; delete E.qkMode;
    if (kind === 'rec') { initKind(E); E.rec.amount = amt; E.rec.method = how; }
    var fin = finishEdit(); if (!fin) return;
    toast('ok', t(kind === 'rec' ? 't_qk_rec' : 't_qk_cob'));
    saveDoc(fin).then(function () { go('#/doc/' + fin.id); setTimeout(function () { send(getDoc(fin.id)); }, 60); });
  }
  function startBlank(k) {
    var n = newDoc(k); n.profChosen = true; initKind(n); E = n;
    go('#/editar/' + n.id);
  }
  function kindSheet(k) {
    var appr = approvedQuotes();
    if (k === 'os') {
      sheet(sheetHead(t('os_pick_title')) + '<p class="mut sm">' + esc(t('os_why')) + '</p>' +
        (appr.length ? '<div class="list">' + appr.map(quoteRow).join('') + '</div>'
          : '<p class="warn-box">' + esc(t('os_none')) + '</p><button type="button" class="btn ghost" id="mkq">' + esc(t('create_quote')) + '</button>') +
        '<div class="sh-f"><button type="button" class="btn ghost big-b" id="quick">' + esc(t('os_quick')) + '</button></div>', function (el) {
        el.addEventListener('click', function (e) {
          var f = e.target.closest('[data-from]'); if (f) { closeSheet(); return startFrom(getDoc(f.dataset.from), 'os'); }
          if (e.target.closest('#quick')) { closeSheet(); return startBlank('os'); }
          if (e.target.closest('#mkq')) { closeSheet(); if (!E || E.kind !== 'orc') go('#/novo'); }
        });
      });
      return;
    }
    sheet(sheetHead(t('k_rec')) + '<p class="mut sm">' + esc(t('rec_why')) + '</p>' +
      '<button type="button" class="big-choice rc-cob" id="rcob"><b>' + esc(t('rc_cob_t')) + '</b><small>' + esc(t('rc_cob_b')) + '</small></button>' + // [M2.34-1] 영수증 = 이미 받은 돈. 받을 돈이면 Pix 로
      '<button type="button" class="big-choice" id="rfrom"><b>' + esc(t('rec_from')) + '</b><small>' + esc(t('rec_from_sub')) + '</small></button>' +
      '<button type="button" class="big-choice" id="rloose"><b>' + esc(t('rec_loose')) + '</b><small>' + esc(t('rec_loose_sub')) + '</small></button>', function (el) {
      el.addEventListener('click', function (e) {
        if (e.target.closest('#rloose')) { closeSheet(); return startBlank('rec'); }
        if (e.target.closest('#rcob')) { closeSheet(); gaEv('what_next', S.set.prof, { k: 'cob', where: 'rec_tab' }); return startQuick('cob'); }
        if (e.target.closest('#rfrom')) return recPickSheet();
      });
    });
  }
  function recPickSheet() {
    var list = S.docs.filter(function (d) { return d.kind === 'orc' && !d.isNew && !d.canceled && (d.sentAt || APPROVED.indexOf(status(d)) >= 0) && status(d) !== 'paid'; })
      .sort(function (a, b) { return (APPROVED.indexOf(status(b)) >= 0) - (APPROVED.indexOf(status(a)) >= 0) || (b.updatedAt || 0) - (a.updatedAt || 0); });
    sheet(sheetHead(t('rec_pick')) + (list.length ? '<div class="list">' + list.map(quoteRow).join('') + '</div>' : '<p class="warn-box">' + esc(t('rec_none')) + '</p>'), function (el) {
      el.addEventListener('click', function (e) { var f = e.target.closest('[data-from]'); if (f) { closeSheet(); startFrom(getDoc(f.dataset.from), 'rec'); } });
    });
  }

  // [M2.7-7·8] contrato do lado do profissional: 4 passos, assinatura salva, próximo passo sempre à vista
  var drawSig = false;
  function stepsBar(d) {
    var r = d.remote || {}, st = status(d);
    var noDep = !totals(d).deposit && !d.paidDeposit; // [1228] 선금 없는 견적에 '✓ 선금' 칸이 나오던 것
    if (r.schedule && r.schedule.early && !r.noContract) { // [M2.13-A] orçamento + contrato → assinaturas → sinal
      var dn = [true, !!r.contractDone, !!d.paidDeposit || (!!r.contractDone && !totals(d).deposit)], cu = dn.indexOf(false);
      return '<ol class="steps">' + ['step_qc', 'step_signs', 'step_deposit'].slice(0, noDep ? 2 : 3).map(function (k, i) { return '<li class="' + (dn[i] ? 'done' : i === cu ? 'on' : '') + '"><span></span>' + (dn[i] ? '✓ ' : '') + esc(t(k)) + '</li>'; }).join('') + '</ol>';
    }
    var nc = !!r.noContract, done = [true, !!(r.schedAns && r.schedAns.ok) || nc, !!r.contractDone || nc, !!d.paidDeposit || ((r.contractDone || nc) && !totals(d).deposit)];
    var cur = done.indexOf(false);
    return '<ol class="steps">' + ['step_quote', 'step_date', 'step_contract', 'step_deposit'].slice(0, noDep ? 3 : 4).map(function (k, i) {
      if (nc && i === 2) return '<li class="skip"><span></span>' + esc(t('no_contract')) + '</li>';
      return '<li class="' + (done[i] ? 'done' : i === cur ? 'on' : '') + '"><span></span>' + (done[i] ? '✓ ' : '') + esc(t(k)) + '</li>';
    }).join('') + '</ol>';
  }
  function contractBlock(d) {
    var r = d.remote || {}, sg = r.signs || {}, tt = totals(d), both = !!r.contractDone, my = S.set.ownerSig, nc = !!r.noContract && !both;
    var h = '<section class="card"><div class="row-b"><h2>' + esc(nc ? t('no_contract') : t('contract')) + '</h2>' + (nc ? '' : '<button type="button" class="link" data-act="readContract">' + esc(t('read_contract')) + '</button>') + '</div>' +
      (r.schedule ? '<p class="mut">' + esc(r.schedule.mode ? t('date_due', { d: Contract.fmtDate(r.schedule.start) }) + ' · ' + t('dlv_' + (r.schedule.dlv || 'ship')) : t('date_agreed', { d: Contract.fmtDate(r.schedule.start), n: r.schedule.days })) + '</p>' : '');
    var rc = Steps.restClaimed(d), rv = brl(d.paidDeposit ? tt.balance : tt.total);
    if (both || nc) {
      h += nc ? '<p class="mut sm">' + esc(t('no_contract_sub')) + '</p>' : '<p class="ok-big">✓ ' + esc(t('both_signed')) + '</p>';
      if (rc) h += '<p class="warn-box">' + esc(t('claimed_rest_line', { n: d.client.nick, v: rv })) + '</p><button type="button" class="btn big-b" data-act="allPaid">' + esc(t('ns_got_btn', { v: rv })) + '</button>'; // [1228] 이미 냈다고 했는데 청구 버튼이 크게 남아 있었음
      if (!rc && !d.paidDeposit && tt.deposit > 0 && r.lastPago) h += '<p class="warn-box">' + esc(t('claimed_dep_line', { n: d.client.nick, v: brl(tt.deposit) })) + '</p>';
      if (!rc && !d.paidDeposit && tt.deposit > 0) h += '<button type="button" class="btn wa big-b" data-act="chargeDeposit">' + ICON.wa + esc(t('send_deposit', { v: brl(tt.deposit) })) + '</button><button type="button" class="pill gray" data-act="depositPaid">' + esc(t('mark_received')) + '</button>';
      if (!nc) h += '<button type="button" class="btn ghost big-b" data-act="contractPdf">' + esc(t('see_contract_pdf')) + '</button>';
      if (!rc) h += '<div class="row"><button type="button" class="btn ghost grow" data-act="chargeRest">' + esc(t('charge_rest', { v: brl(d.paidDeposit ? tt.balance : tt.total) })) + '</button><button type="button" class="pill gray" data-act="allPaid">' + esc(t('mark_paid')) + '</button></div>';
      return h + (nc ? '' : ctNewVer()) + '</section>' + (nc ? '' : contractFull(d));
    }
    h += contractReqBox(d) + '<div class="signs"><div class="' + (sg.client ? 'ok' : '') + '">' + (sg.client ? '✓ ' + esc(t('client_signed', { n: sg.client.name })) : esc(t('client_not_signed'))) + '</div>' +
      '<div class="' + (sg.owner ? 'ok' : '') + '">' + (sg.owner ? '✓ ' + esc(t('you_signed')) : esc(t('you_not_signed'))) + '</div></div>';
    if (sg.owner) {
      h += '<p class="wait-line">' + esc(t('wait_client_sign')) + '</p><button type="button" class="btn wa big-b" data-act="remindSign">' + ICON.wa + esc(t('remind_wa')) + '</button>';
    } else if (my && !drawSig) {
      h += '<div class="sig-prev"><img src="' + esc(my) + '" alt="' + esc(t('my_sig')) + '"></div><button type="button" class="btn big-b" data-act="signSaved">' + esc(t('sign_saved_btn')) + '</button>' +
        '<button type="button" class="pill gray" data-act="signDraw">' + esc(t('sign_other')) + '</button>';
    } else {
      h += '<span class="mut sm">' + esc(t('sign_here')) + '</span><canvas class="pad" id="pad" width="600" height="200"></canvas>' +
        '<label class="check big"><input type="checkbox" id="savesig" checked> ' + esc(t('save_sig_next')) + '</label>' +
        '<div class="row"><button type="button" class="pill gray" data-act="clearPad">' + esc(t('clear')) + '</button><button type="button" class="btn grow" data-act="ownerSign">' + esc(t('sign_contract')) + '</button></div>';
    }
    return h + (sg.client || sg.owner ? ctNewVer() : '<button type="button" class="pill gray" data-act="editContract">' + esc(t('edit_contract')) + '</button>') + skipLink(d) + '</section>';
  }
  /** [M2.27-1] 서명한 계약서는 본문을 못 고침 — 꼭 바꿔야 하면 "새 판 만들기"(양쪽 다시 서명)만, 더 보기 안에 작게 */
  function ctNewVer() { return '<details class="ct-more"><summary>' + esc(t('ct_more')) + '</summary><p class="mut sm">' + esc(t('ct_locked')) + '</p><button type="button" class="link" data-act="editContract">' + esc(t('ct_newver')) + '</button></details>'; }
  /** [M2.9-4] pedido de alteração do cliente (chips + nota), se veio depois da última versão */
  function contractReqBox(d) {
    var r = d.remote || {}, q = r.contractReq;
    if (!q || !r.schedule || q.at < (r.schedule.at || 0)) return '';
    return '<div class="warn-box req-box"><b>' + esc(t('creq_title', { n: d.client.nick })) + '</b>' + ((q.what || []).length ? '<span>' + esc(q.what.map(function (w) { return t('cw_' + w); }).join(' · ')) + '</span>' : '') + (q.note ? '<span>“' + esc(q.note) + '”</span>' : '') + '</div>';
  }
  /** [M2.9-5] contrato inteiro na tela, com assinaturas, nomes e horas (o PDF continua no botão de cima) */
  function contractFull(d) {
    var r = d.remote || {}, sg = r.signs || {};
    if (!r.contractDone || !r.doc) return '';
    var parts = Contract.build({ doc: r.doc, totals: Calc.docTotals(r.doc), schedule: r.schedule, brl: brl, clientName: sg.client && sg.client.name, clientCpf: sg.client && sg.client.cpf, clientAddr: sg.client && sg.client.addr, version: r.v, lang: lang });
    var sig = function (x, who) { return x ? '<div class="sig-box">' + (x.sig ? '<img src="' + esc(x.sig) + '" alt="">' : '') + '<b>' + esc(who) + ' · ' + esc(x.name || '') + '</b><span>' + esc(t('signed_at', { d: ddmm(x.at) + ' ' + hhmm(x.at) })) + '</span></div>' : ''; };
    var K = DT(lang, d).contract;
    return '<section class="card contract-full"><h2>' + esc(t('contract_full')) + '</h2><div class="contract">' + parts.map(function (x) { return '<h3>' + esc(x.h) + '</h3>' + x.p.map(function (y) { return '<p>' + esc(y) + '</p>'; }).join(''); }).join('') + '</div>' +
      '<div class="sig-row">' + sig(sg.client, K.client_l) + sig(sg.owner && Object.assign({}, sg.owner, { name: sg.owner.name || biz().name }), K.contractor_l) + '</div></section>';
  }
  /** [M2.9-4] "Editar contrato": data, prazo, pagamento, combinado a mais → nova versão (as assinaturas caem) */
  function contractEdit(d) {
    var r = d.remote || {}, s0 = r.schedule || {}, signed = r.signs && (r.signs.client || r.signs.owner);
    sheet(sheetHead(signed ? t('ct_newver_t') : t('edit_contract')) + contractReqBox(d) +
      condWrap('c', d, s0, dayChips('ced', svcDay(s0.start)) + timeChips('cet', svcTime(s0.start)) +
      '<span class="mut sm">' + esc(t('duration')) + '</span><div class="chips">' + [1, 2, 3, 5, 7, 15, 30].map(function (n) { return '<button type="button" class="chip-s' + ((s0.days || 1) === n ? ' on' : '') + '" data-pv="cedays" data-v="' + n + '">' + esc(t('n_days', { n: n })) + '</button>'; }).join('') + '</div><input type="hidden" id="cedays" value="' + (s0.days || 1) + '">') +
      '<span class="mut sm">' + esc(t('pay_how')) + '</span><div class="chips">' + ['pix', 'dinheiro', 'cartao', 'transferencia'].map(function (k) { return '<button type="button" class="chip-s' + ((s0.pay || 'pix') === k ? ' on' : '') + '" data-pv="cepay" data-v="' + k + '">' + esc(t('pay_' + k)) + '</button>'; }).join('') + '</div><input type="hidden" id="cepay" value="' + esc(s0.pay || 'pix') + '">' +
      (d.prof === 'criador' ? publiChips('cpb', s0.publi) : '') +
      '<label class="full">' + esc(t('extra_terms')) + '<textarea id="ceterms" maxlength="600" rows="3" placeholder="' + esc(t('extra_terms_ph')) + '">' + esc(s0.terms || '') + '</textarea></label>' +
      '<div class="row-b ct-which"><span class="mut sm">' + esc(t('ct_which', { x: t('ct_k_' + ctKind(d)) })) + '</span><button type="button" class="link" data-ctgo="' + d.id + '">' + esc(t('ct_edit_doc')) + ' ›</button></div>' +
      (signed ? '<p class="warn-box">' + esc(t('edit_unsign')) + '</p>' : '') +
      sheetFoot(t('send_contract_v')), function (el) {
      el.addEventListener('click', function (e) {
        if (e.target.closest('[data-ctgo]')) return go('#/ct/d/' + d.id);
        if (e.target.id !== 'ok') return;
        var gd = condGoods('c', el, d), st0 = gd ? gd.start : $('#ced', el).value + 'T' + ($('#cet', el).value || '08:00');
        if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(st0)) return toast('warn', t('pick_date'));
        var body = { start: st0, days: +$('#cedays', el).value || 1, pay: $('#cepay', el).value || 'pix', terms: $('#ceterms', el).value.trim(), mode: gd ? gd.mode : 'svc' };
        if (gd) Object.assign(body, gd);
        if (d.prof === 'criador') body.publi = readPubli('cpb', el);
        body.ct = ctOut(d) || null; // [M2.13-B2]
        var go2 = function () {
          var w = preOpen();
          (function run() {
            ctPrepare(d, docLang(d)).then(function () { body.ct = ctOut(d) || null; return ctUploadPdf(d); }).then(function () { return Api.contract(d.server.t, d.server.k, body); }).then(function (res) {
              d.remote = res.state; addHist(d, 'contract_v', { cv: res.state.schedule.cv }); return saveDoc(d);
            }).then(function () {
              closeSheet(); route();
              var u = waDoc(d, 'ctNew', msgT(d, 'contractNew', { n: d.client.nick }));
              outOpen(u, w);
              toast('ok', t('t_contract_v', { v: d.remote.schedule.cv, c: d.client.nick }));
            }, function (er) { if (w) w.close(); fail(er, run); });
          })();
        };
        if (signed) ask(t('edit_unsign_q'), t('send_contract_v'), true).then(function (y) { if (y) go2(); }); else go2();
      });
    });
  }
  // [M2.8-3] trabalho pequeno: sem contrato, direto ao Pix do sinal / recibo (o cliente vê "Sem contrato"). Padrão continua com contrato.
  function skipLink(d) {
    var r = d.remote || {};
    if (r.contractDone || r.noContract || (r.signs && (r.signs.client || r.signs.owner))) return '';
    return '<button type="button" class="link skip-c" data-act="skipContract">' + esc(t('skip_contract')) + '</button>';
  }
  function skipContract(d) {
    ask(t('skip_contract_q'), t('skip_contract_ok')).then(function (y) {
      if (!y) return;
      (function run() {
        Api.skipContract(d.server.t, d.server.k).then(function (res) { d.remote = res.state; addHist(d, 'nocontract'); tellSet(d, 'skip'); return saveDoc(d); })
          .then(function () { route(); toast('ok', t('t_skipped')); }, function (e) { fail(e, run); });
      })();
    });
  }
  function ownerSign(d, saved) {
    var sig = saved ? S.set.ownerSig : padData($('#pad'));
    if (!sig) return $('#pad') ? fieldErr($('#pad'), t('sign_first')) : toast('warn', t('sign_first')); // [M2.34] 빈 서명 칸 → 그 칸 아래 빨간 글(토스트는 금방 사라져 무엇이 빠졌는지 몰랐음)
    if (!saved && $('#savesig') && $('#savesig').checked) setv('ownerSig', sig);
    var btn = $('[data-act=ownerSign],[data-act=signSaved]'); if (btn) btn.disabled = true;
    Api.ownerSign(d.server.t, d.server.k, sig).then(function (res) {
      if (res && res.state) d.remote = res.state;
      addHist(d, 'sign', { role: 'owner' }, d.server.v);
      drawSig = false; tellSet(d, 'sign');
      return saveDoc(d).then(function () { toast('ok', t('signed_ok')); route(); sync(true); signedSend(d); });
    }, function (e) { if (btn) btn.disabled = false; (e.code === 'no_schedule' ? toast('warn', t('need_date_first')) : fail(e)); });
  }
  /** [M2.27-2] 서명 끝 → 같은 흐름으로 "손님에게 보내기"(WhatsApp: 서명했다는 글 + 링크). 닫아도 알리기 카드는 2일 남음 */
  function signedSend(d) {
    if (!d.server || !d.client.phone) return toast('ok', t('signed_ok'));
    sheet('<div class="sg-done"><h2>' + esc(t('sg_done_t')) + '</h2><p class="mut">' + esc(t('sg_done_b', { c: d.client.nick })) + '</p>' +
      '<button type="button" class="btn wa big-b" id="sgSend">' + ICON.wa + esc(t('ed_send')) + '</button><button type="button" class="link" id="sgLater">' + esc(t('sg_later')) + '</button></div>', function (el) {
      el.addEventListener('click', function (e) {
        if (e.target.closest('#sgSend')) {
          outOpen(waDoc(d, 'signed', tellBody(d, 'sign')));
          delete d.tell; closeSheet(); toast('ok', t('t_wa_ready')); saveDoc(d).then(function () { route(window.scrollY); });
        } else if (e.target.closest('#sgLater')) closeSheet();
      });
    });
  }
  function remindSign(d) {
    outOpen(waDoc(d, 'remSign', msgT(d, 'remind', { n: d.client.nick, num: d.num })));
  }
  function sigSheet() {
    sheet(sheetHead(t('my_sig')) + '<p class="mut sm">' + esc(t('my_sig_sub')) + '</p><canvas class="pad" id="spad" width="600" height="200"></canvas>' +
      sheetFoot(t('save'), '<button type="button" class="pill gray" id="sclr">' + esc(t('clear')) + '</button>'), function (el) {
      initPad($('#spad', el));
      el.addEventListener('click', function (e) {
        if (e.target.id === 'sclr') { var c = $('#spad', el); c.getContext('2d').clearRect(0, 0, c.width, c.height); c.dataset.empty = '1'; }
        if (e.target.id === 'ok') { var s = padData($('#spad', el)); if (!s) return toast('warn', t('sign_first')); setv('ownerSig', s).then(function () { closeSheet(); toast('ok', t('sig_saved')); route(); }); }
      });
    });
  }
  function sigCard() {
    var my = S.set.ownerSig;
    return '<section class="card"><h2>' + esc(t('my_sig')) + '</h2><p class="mut sm">' + esc(t('my_sig_sub')) + '</p>' +
      (my ? '<div class="sig-prev"><img src="' + esc(my) + '" alt=""></div>' : '') +
      '<button type="button" class="btn ghost" data-act="sigDraw">' + esc(my ? t('my_sig_redraw') : t('my_sig_draw')) + '</button></section>';
  }


  // ---------- [M2.13] contrato do profissional: "Meu modelo de contrato" (por profissão), contrato deste orçamento, contrato junto ----------
  // ct = { mode: 'model', items: [{k, on, h?, p?, lang?, tr?}] } (cláusulas OrçaPix + "x_…" novas) ou { mode: 'own', own: { text | pdf, lang } }.
  // Onde fica: modelo → kv ctModel[profissão]; só este orçamento → doc.ct (+ doc.ctPdf = o PDF, só no aparelho até subir).
  function ctModelOf(prof) { return (S.set.ctModel || {})[prof] || null; }
  function ctFor(d) { return d.ct || ctModelOf(d.prof) || null; }
  function ctKind(d) { var c = ctFor(d); if (!c) return 'default'; if (c.mode === 'own') return c.own && c.own.pdf ? 'pdf' : 'own'; return d.ct ? 'doc' : 'model'; }
  function ctOut(d) { var c = ctFor(d); return d.kind === 'orc' && c ? copy(c) : undefined; } // vai no payload e no contrato (o servidor limpa)
  function ctGet(mode, id) { if (mode === 'm') return copy(ctModelOf(id) || Contract.defaultCt(id)); var d = getDoc(id); return copy(ctFor(d) || Contract.defaultCt(d.prof)); }
  function ctSet(mode, id, c) {
    if (mode === 'm') { var all = Object.assign({}, S.set.ctModel); if (c) all[id] = c; else delete all[id]; return setv('ctModel', all); }
    var d = getDoc(id); if (c) d.ct = c; else { delete d.ct; delete d.ctPdf; delete d.ctPdfUp; }
    return saveDoc(d);
  }
  function ctSample(mode, id) {
    var d = mode === 'd' ? getDoc(id) : null, prof = d ? d.prof : id;
    var doc = d ? payload(d) : { num: '—', profId: prof, biz: { name: biz().name || '' }, lines: [], notes: '' };
    return { doc: doc, totals: d ? totals(d) : { total: 0, deposit: 0, balance: 0, materials: 0 }, schedule: d && d.remote && d.remote.schedule ? d.remote.schedule : null, brl: brl, lang: lang, clientName: d ? d.client.nick : '' };
  }
  /** cláusulas na ordem da tela (as do modelo OrçaPix que faltam entram no fim, ligadas) */
  function ctNorm(c, prof) {
    if (c.mode !== 'model' && !c.items) c.items = Contract.defaultCt(prof).items;
    var keys = Contract.KEYS[Contract.tpl(prof)];
    keys.forEach(function (k) { if (!c.items.some(function (it) { return it.k === k; })) c.items.push({ k: k, on: true }); });
    c.items = c.items.filter(function (it) { return keys.indexOf(it.k) >= 0 || /^x_/.test(it.k); });
    return c;
  }
  function kb(n) { return n >= 1048576 ? (n / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
  /** textos que o profissional escreveu → idioma do documento (tradutor do Chrome, como os itens no M2.3). Sem tradutor: vai o original com aviso */
  function ctPrepare(d, L) {
    var c = ctFor(d); if (!c || c.mode !== 'model') return Promise.resolve();
    var its = (c.items || []).filter(function (it) { return (it.h != null || it.p != null) && (it.lang || lang) !== L && !(it.tr && it.tr[L]); });
    if (!its.length) return Promise.resolve();
    return its.reduce(function (p, it) {
      return p.then(function () {
        var from = it.lang || lang;
        return Promise.all([translate(it.h || '', from, L), translate(it.p || '', from, L)]).then(function (r) { if (r[1]) { it.tr = Object.assign({}, it.tr); it.tr[L] = { h: r[0] || it.h || '', p: r[1] }; } });
      });
    }, Promise.resolve()).then(function () { return d.ct ? saveDoc(d) : setv('ctModel', Object.assign({}, S.set.ctModel)); });
  }
  function ctUploadPdf(d) {
    if (!d.ctPdf || d.ctPdfUp || !d.server || !(d.ct && d.ct.mode === 'own')) return Promise.resolve();
    return Api.file(d.server.t, d.server.k, d.ctPdf, d.ct.own && d.ct.own.pdf && d.ct.own.pdf.name).then(function () { d.ctPdfUp = true; return saveDoc(d); });
  }
  // ---- [1228 KIL] 일의 종류: 가서 해 주는 일(svc)·주문받아 만드는 일(make)·있는 물건 파는 일(sale). 물건이면 "시작일·시간·기간" 대신 "언제까지 보내요" ----
  var MODE_OF = { bolos_doces: 'make', marmitas: 'make', impressao: 'make', design: 'make', envio: 'sale' };
  function workMode(d) { if (d.prof === 'criador') return 'svc'; var s = (d.remote && d.remote.schedule) || d.ctConds; return s && s.start ? s.mode || 'svc' : (S.set.workMode || {})[d.prof] || MODE_OF[d.prof] || 'svc'; }
  function svcDay(st) { var p = String(st || '').split('T'); return p[0] && p[1] !== '23:59' ? p[0] : isoDay(Date.now() + 86400000); }
  function svcTime(st) { var p = String(st || '').split('T'); return p[1] && p[1] !== '23:59' ? p[1] : '08:00'; }
  var MD_IC = { svc: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8 6.2 21l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>', make: '<path d="M12 3v3M5 21h14M7 21l1-6h8l1 6"/><path d="M8 15V9h8v6"/><path d="M10 9V6h4v3"/>', sale: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>' };
  /** p = 칸 이름 앞 글자(s·c·q). svc 칸은 svcHtml 그대로, 물건 칸은 여기서 */
  function condWrap(p, d, s, svcHtml) {
    if (d.prof === 'criador') return svcHtml;
    var m = s && s.start ? s.mode || 'svc' : workMode(d), g = s && s.mode ? s : {}, dd = g.start ? g.start.split('T')[0] : isoDay(Date.now() + (m === 'sale' ? 3 : 7) * 86400000), found = false;
    var loc = lang === 'zh' ? 'zh-CN' : lang === 'pt' ? 'pt-BR' : lang;
    var ch = function (id, opts, cur) { return '<div class="chips">' + opts.map(function (o) { return '<button type="button" class="chip-s' + (o[0] === cur ? ' on' : '') + '" data-pv="' + p + id + '" data-v="' + o[0] + '">' + esc(o[1]) + '</button>'; }).join('') + '</div><input type="hidden" id="' + p + id + '" value="' + esc(cur) + '">'; };
    var days = [3, 7, 10, 15, 30].map(function (n) { var ms = Date.now() + n * 86400000, v = isoDay(ms); if (v === dd) found = true; return '<button type="button" class="chip-s due' + (v === dd ? ' on' : '') + '" data-pv="' + p + 'dd" data-v="' + v + '"><b>' + ddmm(ms) + '</b><small>' + esc(new Date(ms).toLocaleDateString(loc, { weekday: 'short' }).replace('.', '') + ' · ' + t('gd_in', { n: n })) + '</small></button>'; }).join('');
    return '<div class="cd" data-m="' + m + '"><span class="mut sm">' + esc(t('md_t')) + '</span><div class="md-row">' + ['svc', 'make', 'sale'].map(function (k) { return '<button type="button" class="md-b" data-md="' + k + '" aria-pressed="' + (k === m) + '">' + svgIc(MD_IC[k], 22) + '<span>' + esc(t('md_' + k)) + '</span></button>'; }).join('') + '</div>' +
      '<div class="cd-sv">' + svcHtml + '</div><div class="cd-gd"><b class="sh-sub">' + esc(t('gd_due')) + '</b><div class="chips due-row" data-group="' + p + 'dd">' + days +
      '<label class="chip-s other due-o' + (found ? '' : ' on') + '"><b>' + esc(found ? t('other_date') : ddmm(new Date(dd + 'T12:00').getTime())) + '</b><input type="date" aria-label="' + esc(t('other_date')) + '" id="' + p + 'dd" value="' + dd + '" min="' + isoDay(Date.now()) + '"></label></div>' +
      '<span class="mut sm">' + esc(t('dlv_t')) + '</span>' + ch('dlv', ['ship', 'hand', 'pick'].map(function (k) { return [k, t('dlv_' + k)]; }), g.dlv || 'ship') +
      '<span class="mut sm">' + esc(t('pw_t')) + '</span>' + ch('pw', ['pre', 'end'].map(function (k) { return [k, t('pw_' + k)]; }), g.pw || (m === 'sale' ? 'pre' : 'end')) + '</div></div>';
  }
  /** 물건이면 {mode, start, days, dlv, pw}, 가서 하는 일이면 null. 고른 종류는 직업마다 기억 */
  function condGoods(p, root, d) {
    var w = (root || document).querySelector('.cd'), m = w ? w.dataset.m : 'svc', v = function (id) { return (root || document).querySelector('#' + p + id).value; };
    if (w) { var o = Object.assign({}, S.set.workMode); o[d.prof] = m; setv('workMode', o); }
    return m === 'svc' ? null : { mode: m, start: v('dd') + 'T23:59', days: 1, dlv: v('dlv'), pw: v('pw') };
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-md]'); if (!b) return; var w = b.closest('.cd'), m = b.dataset.md; w.dataset.m = m;
    $$('[data-md]', w).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    var pw = $('.cd-gd [data-v=' + (m === 'sale' ? 'pre' : 'end') + ']', w); if (pw && m !== 'svc') pw.click();
  });
  /** condições do contrato (ficam no mesmo lugar do "Propor data"): dia/hora, duração, pagamento do resto, chips de publi */
  function ctCondsHtml(d) {
    var s = (d.remote && d.remote.schedule) || d.ctConds || {}, cri = d.prof === 'criador', day = (s.start || '').split('T');
    var d0 = day[0] && day[0] >= isoDay(Date.now()) ? day[0] : isoDay(Date.now() + (cri ? 7 : 1) * 86400000);
    var chips = function (id, opts, cur) { return '<div class="chips">' + opts.map(function (o) { return '<button type="button" class="chip-s' + (String(o[0]) === String(cur) ? ' on' : '') + '" data-pv="' + id + '" data-v="' + o[0] + '">' + esc(o[1]) + '</button>'; }).join('') + '</div><input type="hidden" id="' + id + '" value="' + esc(cur) + '">'; };
    return '<div class="ct-conds"><b class="sh-sub">' + esc(t('ct_conds')) + '</b>' + condWrap('q', d, s, dayChips('qsd', d0) + timeChips('qst', day[1] && day[1] !== '23:59' ? day[1] : (cri ? '10:00' : '08:00')) +
      (cri ? '' : '<span class="mut sm">' + esc(t('duration')) + '</span>' + chips('qdays', [1, 2, 3, 5, 7, 15, 30].map(function (n) { return [n, t('n_days', { n: n })]; }), s.days || 1))) +
      '<span class="mut sm">' + esc(t('pay_how')) + '</span>' + chips('qpay', ['pix', 'dinheiro', 'cartao', 'transferencia'].map(function (k) { return [k, t('pay_' + k)]; }), s.pay || 'pix') +
      (cri ? publiChips('qpb', s.publi) : '') +
      '<div class="row-b ct-which"><span class="mut sm">' + esc(t('ct_which', { x: t('ct_k_' + ctKind(d)) })) + '</span><button type="button" class="link" data-ctgo="' + d.id + '">' + esc(t('ct_edit_doc')) + ' ›</button></div></div>';
  }
  function ctCondsRead(el, d) {
    var gd = condGoods('q', el, d), start = gd ? gd.start : $('#qsd', el).value + 'T' + ($('#qst', el).value || '08:00');
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(start)) return null;
    var o = { start: start, days: +(($('#qdays', el) || {}).value) || 1, pay: $('#qpay', el).value || 'pix' };
    if (gd) Object.assign(o, gd);
    if (d.prof === 'criador') o.publi = readPubli('qpb', el);
    d.ctConds = o; return o;
  }
  function ctFirstDefault(d) { var r = d.remote || {}; if (r.schedule && r.schedule.early) return true; var m = S.set.ctFirst || {}; return m[d.prof] != null ? !!m[d.prof] : d.prof === 'criador'; }
  function ctCanFirst(d) { var r = d.remote || {}; return d.kind === 'orc' && !r.contractDone && !r.noContract && !(r.schedule && !r.schedule.early); }
  /** manda (ou manda de novo) o contrato junto: o mesmo link passa a mostrar o contrato para ler e assinar */
  function ctSchedule(d, conds) {
    var cr = clientRec(d.client), s = Object.assign({}, conds, { early: true, ct: ctOut(d) });
    if (cr && (cr.realName || cr.docId || cr.addr)) s.prefill = { name: cr.realName || '', doc: cr.docId || '', addr: cr.addr || '' };
    return ctUploadPdf(d).then(function () { return Api.schedule(d.server.t, d.server.k, s); });
  }
  /** "Enviar contrato" num orçamento já enviado (sem contrato) */
  function ctSendSheet(d) {
    sheet(sheetHead(t('ct_send_btn')) + '<p class="mut sm">' + esc(t('ct_detail_sub')) + '</p>' + ctCondsHtml(d) + sheetFoot(t('ct_send_btn')), function (el) {
      el.addEventListener('click', function (e) {
        if (e.target.id !== 'ok') return;
        var conds = ctCondsRead(el, d); if (!conds) return toast('warn', t('pick_date'));
        var w = preOpen();
        (function run() {
          ctPrepare(d, docLang(d)).then(function () { return upload(d); }).then(function () { return ctSchedule(d, conds); }).then(function () {
            closeSheet();
            var u = waDoc(d, 'ct', msgT(d, 'ctReady', { n: d.client.nick, num: d.num }));
            outOpen(u, w);
            return sync(true);
          }).then(function () { route(); toast('ok', t('t_ct_sent', { c: d.client.nick })); }, function (er) { if (w) w.close(); fail(er, run); });
        })();
      });
    });
  }
  /** nova versão do contrato com as cláusulas atuais (assinaturas caem) */
  function ctSendNew(d) {
    var r = d.remote || {}, signed = r.signs && (r.signs.client || r.signs.owner);
    var go2 = function () {
      var w = preOpen();
      (function run() {
        ctPrepare(d, docLang(d)).then(function () { return ctUploadPdf(d); }).then(function () { return Api.contract(d.server.t, d.server.k, { ct: ctOut(d) || null }); }).then(function (res) {
          d.remote = res.state; addHist(d, 'contract_v', { cv: res.state.schedule.cv }); return saveDoc(d);
        }).then(function () {
          var u = waDoc(d, 'ctNew', msgT(d, 'contractNew', { n: d.client.nick }));
          outOpen(u, w);
          toast('ok', t('t_contract_v', { v: d.remote.schedule.cv, c: d.client.nick })); go('#/r/' + d.id);
        }, function (er) { if (w) w.close(); fail(er, run); });
      })();
    };
    if (signed) ask(t('edit_unsign_q'), t('send_contract_v'), true).then(function (y) { if (y) go2(); }); else go2();
  }
  /** tela do editor: #/ct/m/<profissão> (meu modelo) ou #/ct/d/<id> (só este orçamento) */
  function vCt(mode, id) {
    var d = mode === 'd' ? getDoc(id) : null; if (mode === 'd' && !d) return go('#/docs');
    if (mode === 'm' && !profOf(id)) return go('#/negocio');
    var prof = d ? d.prof : id, c = ctNorm(ctGet(mode, id), prof), own = c.mode === 'own', r = d ? d.remote || {} : {};
    var X = Contract.parts(Object.assign(ctSample(mode, id), { ct: { mode: 'model', items: c.items } }));
    var profs = profsOf(), ow = c.own || {};
    var h = '<header class="bar"><a class="ib" data-back href="' + (d ? '#/d/' + id : '#/negocio') + '" aria-label="' + esc(t('back')) + '">' + ICON.back + '</a>' + logoImg() + '<h1>' + esc(d ? t('ct_edit_doc') : t('ct_model')) + (d ? ' <span>nº ' + esc(d.num) + '</span>' : '') + '</h1></header><main class="scroll pad-b ct-scr">';
    if (!d && profs.length > 1) h += '<div class="chips">' + profs.map(function (x) { return '<a class="chip-s' + (x === id ? ' on' : '') + '" href="#/ct/m/' + x + '">' + esc(nm(profOf(x))) + '</a>'; }).join('') + '</div>';
    h += '<p class="mut sm">' + esc(d ? t('ct_doc_sub') : t('ct_model_sub')) + '</p>' +
      '<div class="seg"><button type="button" aria-pressed="' + !own + '" data-ctmode="model">' + esc(t('ct_mode_cl')) + '</button><button type="button" aria-pressed="' + own + '" data-ctmode="own">' + esc(t('ct_mode_own')) + '</button></div>' +
      '<div class="ct-fixed">' + ICON_LOCK + '<span>' + esc(t('ct_fixed')) + '</span></div>';
    if (own) {
      h += '<section class="card"><p class="mut sm">' + esc(t('ct_own_sub')) + '</p>';
      if (ow.pdf) h += '<div class="row-b ct-pdf-row"><span>' + esc(t('ct_pdf_file', { f: ow.pdf.name, s: kb(ow.pdf.size) })) + '</span><button type="button" class="pill gray" data-ctpdfrm>' + esc(t('ct_pdf_rm')) + '</button></div>';
      else h += '<label class="full">' + esc(t('ct_paste')) + '<textarea id="ctown" rows="12" maxlength="20000">' + esc(ow.text || '') + '</textarea></label>';
      h += d ? (ow.pdf ? '' : '<label class="btn ghost file-b">' + esc(t('ct_pdf')) + '<input type="file" id="ctpdf" accept="application/pdf,.pdf" hidden></label><p class="err" id="e_ctpdf"></p>') : '<p class="mut sm">' + esc(t('ct_pdf_doc_only')) + '</p>';
      h += '</section>';
    } else {
      h += X.clauses.map(function (cl, i) {
        return '<div class="ct-card' + (cl.on ? '' : ' off') + '"><div class="row-b"><b>' + esc(cl.h) + (cl.edited ? ' <small class="tag">' + esc(t('ct_tag_edit')) + '</small>' : !cl.base ? ' <small class="tag">' + esc(t('ct_tag_new')) + '</small>' : '') + '</b>' +
          '<label class="sw" aria-label="' + esc(cl.h) + '"><input type="checkbox" data-cton="' + i + '"' + (cl.on ? ' checked' : '') + '><span></span></label></div>' +
          '<p class="mut sm clamp">' + esc(cl.p.join(' ')) + '</p>' + (cl.important && !cl.on ? '<p class="warn-line">' + esc(t('ct_incomplete')) + '</p>' : '') +
          '<div class="row"><button type="button" class="pill gray" data-ctedit="' + i + '">' + esc(t('ct_edit_text')) + '</button><span class="grow"></span>' +
          '<button type="button" class="ib sm" data-ctmv="-1" data-ci="' + i + '" aria-label="' + esc(t('ct_up')) + '"' + (i ? '' : ' disabled') + '>↑</button><button type="button" class="ib sm" data-ctmv="1" data-ci="' + i + '" aria-label="' + esc(t('ct_down')) + '"' + (i < X.clauses.length - 1 ? '' : ' disabled') + '>↓</button></div></div>';
      }).join('') + '<button type="button" class="btn ghost big-b" data-ctadd>' + esc(t('ct_add')) + '</button>';
    }
    h += '<div class="ct-acts"><button type="button" class="btn ghost big-b" data-ctprev>' + esc(t('ct_preview')) + '</button>' +
      (d && r.schedule && d.server ? '<button type="button" class="btn big-b" data-ctnew>' + esc(t('ct_send_new')) + '</button>' : '') +
      (d ? (d.ct ? '<button type="button" class="link" data-ctreset>' + esc(t('ct_reset_doc')) + '</button>' : '') : (ctModelOf(id) ? '<button type="button" class="link red" data-ctreset>' + esc(t('ct_restore')) + '</button>' : '')) + '</div></main>';
    app.innerHTML = h;
    var main = $('.ct-scr'), save = function (keepScroll) { var y = window.scrollY; return ctSet(mode, id, c).then(function () { vCt(mode, id); window.scrollTo(0, keepScroll === false ? 0 : y); }); };
    var ta = $('#ctown');
    if (ta) { var hd; ta.addEventListener('input', function () { clearTimeout(hd); hd = setTimeout(function () { c.own = { text: ta.value, lang: lang }; ctSet(mode, id, c); detectLang(ta.value.slice(0, 400)).then(function (l) { if (l && DLANGS.indexOf(l) >= 0 && l !== c.own.lang) { c.own.lang = l; ctSet(mode, id, c); } }); }, 400); }); }
    var fi = $('#ctpdf');
    if (fi) fi.addEventListener('change', function () {
      var f = fi.files[0]; if (!f) return;
      if (!/pdf$/i.test(f.type) && !/\.pdf$/i.test(f.name)) return fieldErr($('#e_ctpdf').previousElementSibling, t('ct_pdf_bad'));
      if (f.size > 1048576) return fieldErr($('#e_ctpdf').previousElementSibling, t('ct_pdf_big', { s: kb(f.size) }));
      var rd = new FileReader();
      rd.onload = function () { d.ctPdf = String(rd.result).replace(/^data:[^;,]*/, 'data:application/pdf'); d.ctPdfUp = false; c.own = { pdf: { name: f.name.slice(0, 80), size: f.size }, lang: lang }; save(); };
      rd.readAsDataURL(f);
    });
    main.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ctmode],[data-ctedit],[data-ctmv],[data-ctadd],[data-ctprev],[data-ctreset],[data-ctnew],[data-ctpdfrm]');
      if (!b) return;
      if (b.dataset.ctmode) { if ((b.dataset.ctmode === 'own') === own) return; c.mode = b.dataset.ctmode; if (c.mode === 'own') c.own = c.own || { text: '', lang: lang }; return save(false); }
      if (b.dataset.ctedit != null) return ctEditSheet(mode, id, c, +b.dataset.ctedit, X.clauses[+b.dataset.ctedit], save);
      if (b.dataset.ctmv) { var i = +b.dataset.ci, j = i + +b.dataset.ctmv, it = c.items[i]; c.items[i] = c.items[j]; c.items[j] = it; return save(); }
      if (b.hasAttribute('data-ctadd')) return ctAddSheet(c, save);
      if (b.hasAttribute('data-ctpdfrm')) { delete d.ctPdf; delete d.ctPdfUp; c.own = { text: '', lang: lang }; return save(); }
      if (b.hasAttribute('data-ctprev')) {
        var parts = Contract.build(Object.assign(ctSample(mode, id), { ct: c }));
        return sheet(sheetHead(t('ct_preview')) + '<div class="contract">' + parts.map(function (s) { return '<h3>' + esc(s.h) + '</h3>' + s.p.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join(''); }).join('') + '</div>');
      }
      if (b.hasAttribute('data-ctnew')) return ctSendNew(d);
      if (b.hasAttribute('data-ctreset')) return ask(d ? t('ct_reset_doc_q') : t('ct_restore_q'), d ? t('ct_reset_doc') : t('ct_restore'), !d).then(function (y) {
        if (!y) return; ctSet(mode, id, null).then(function () { vCt(mode, id); toast('ok', d ? t('t_ct_saved') : t('ct_restored')); });
      });
    });
    main.addEventListener('change', function (e) { var x = e.target.closest('[data-cton]'); if (!x) return; c.items[+x.dataset.cton].on = x.checked; save(); });
  }
  /** "Editar texto": título + texto; cláusula OrçaPix pode voltar ao texto original, cláusula nova pode ser excluída.
   *  Orçamento em outro idioma: mostra também a tradução (que é o que o cliente lê) para corrigir. */
  function ctEditSheet(mode, id, c, i, cl, save) {
    var it = c.items[i], d = mode === 'd' ? getDoc(id) : null, L = d ? docLang(d) : null, from = it.lang || lang, trL = L && L !== from ? L : null, tr = trL && it.tr && it.tr[trL];
    sheet(sheetHead(t('ct_edit_text')) + '<label>' + esc(t('ct_h')) + '<input id="cth" maxlength="120" value="' + esc(cl.h) + '"></label>' +
      '<label class="full">' + esc(t('ct_p')) + '<textarea id="ctp" rows="7" maxlength="3000">' + esc(it.p != null ? it.p : cl.p.join('\n')) + '</textarea></label><p class="err" id="e_ctp"></p>' +
      (trL ? '<div class="ct-tr"><b class="sh-sub">' + esc(t('ct_tr', { l: trL.toUpperCase() })) + '</b><input id="cttrh" maxlength="120" value="' + esc(tr ? tr.h : '') + '"><textarea id="cttrp" rows="5" maxlength="3000">' + esc(tr ? tr.p : '') + '</textarea><p class="mut sm" id="cttrn"></p></div>' : '') +
      sheetFoot(t('save'), cl.edited ? '<button type="button" class="pill gray" id="ctorig">' + esc(t('ct_back_orig')) + '</button>' : !cl.base ? '<button type="button" class="pill gray red" id="ctdel">' + esc(t('ct_del')) + '</button>' : ''), function (el) {
      if (trL && !tr) translate($('#ctp', el).value, from, trL).then(function (x) { if (x) { $('#cttrp', el).value = x; translate($('#cth', el).value, from, trL).then(function (y) { if (y) $('#cttrh', el).value = y; }); } else $('#cttrn', el).textContent = t('ct_tr_none'); });
      el.addEventListener('click', function (e) {
        if (e.target.id === 'ctorig') { delete it.h; delete it.p; delete it.tr; delete it.lang; closeSheet(); return save(); }
        if (e.target.id === 'ctdel') return ask(t('ct_del_q', { h: cl.h }), t('delete'), true).then(function (y) { if (y) { c.items.splice(i, 1); closeSheet(); save(); } });
        if (e.target.id !== 'ok') return;
        var h = $('#cth', el).value.trim(), p = $('#ctp', el).value.trim();
        if (!h || !p) return fieldErr($('#ctp', el), t('ct_need_text'));
        var origTxt = cl.base && !cl.edited && h === cl.h && p === cl.p.join('\n');
        if (!origTxt) {
          it.h = h; it.p = p; it.lang = it.lang || lang;
          var th = trL && $('#cttrh', el).value.trim(), tp = trL && $('#cttrp', el).value.trim();
          it.tr = {}; if (tp) it.tr[trL] = { h: th || h, p: tp };
        }
        closeSheet(); save();
      });
    });
  }
  /** "+ Adicionar cláusula": sugestões (Garantia, Cancelamento, Multa por atraso…) enchem título e texto, que dá para mudar */
  function ctAddSheet(c, save) {
    var sug = t('ct_sug_list'); if (!Array.isArray(sug)) sug = I18N.pt.ct_sug_list;
    var sugLang = lang === 'ko' || lang === 'zh' ? 'pt' : lang; // ko/zh: exemplo em português (o cliente é do Brasil); o nome do chip leva a tradução
    sheet(sheetHead(t('ct_add')) + '<span class="mut sm">' + esc(t('ct_sug')) + '</span><div class="chips">' + sug.map(function (s, i) { return '<button type="button" class="chip-s" data-sg="' + i + '">' + esc(s[1]) + '</button>'; }).join('') + '</div>' +
      '<label>' + esc(t('ct_h')) + '<input id="cth" maxlength="120"></label><label class="full">' + esc(t('ct_p')) + '<textarea id="ctp" rows="7" maxlength="3000"></textarea></label><p class="err" id="e_ctp"></p>' + sheetFoot(t('add')), function (el) {
      var fromSug = null;
      el.addEventListener('click', function (e) {
        var g = e.target.closest('[data-sg]');
        if (g) { var s = sug[+g.dataset.sg]; $$('[data-sg]', el).forEach(function (x) { x.classList.toggle('on', x === g); }); $('#cth', el).value = s[1].replace(/\s*[（(][^)）]*[)）]\s*$/, ''); $('#ctp', el).value = s[2]; fromSug = sugLang; return; }
        if (e.target.id !== 'ok') return;
        var h = $('#cth', el).value.trim(), p = $('#ctp', el).value.trim();
        if (!h || !p) return fieldErr($('#ctp', el), t('ct_need_text'));
        var put = function (L2) { c.items.push({ k: 'x_' + rid(6).toLowerCase().replace(/[^a-z0-9]/g, 'a'), on: true, h: h, p: p, lang: L2 }); closeSheet(); save(); };
        if (fromSug) return put(fromSug);
        detectLang(p.slice(0, 400)).then(function (l) { put(l && DLANGS.indexOf(l) >= 0 ? l : lang); });
      });
    });
  }


  // ======================= M2.15 (1204) "fácil de usar" v2 =======================
  // Uma regra em todas as telas: UM botão grande com o próximo passo (verbo + quem). Na vez do cliente, só "Agora é a vez de…"
  // + "Lembrar de novo". Quem decide o passo é Steps.nextStep (steps.js) — Início, detalhe e avisos usam o mesmo.
  function ns(d) { return Steps.nextStep(d, totals(d)); }
  function nsT(k, v) {
    if (!k) return '';
    var o = {}; Object.keys(v || {}).forEach(function (x) { o[x] = x === 'h' ? OrcaEv.hm(lang, v[x]) : x === 'v' ? brl(v[x]) : x === 'r' ? t('r_' + v[x]) : v[x]; });
    return t(k, o);
  }
  /** cartão "Agora é sua vez / a vez do cliente": título, 2 linhas, um botão grande e (se houver) uma alternativa pequena */
  var lastWho = {}; // [M2.16-1] de quem era a vez na última vez que desenhei (para "acabou de virar minha vez")
  function nowCard(d, x, opt) {
    var n = x.now, me = n.who === 'me', cls = me ? 'me' : n.who === 'client' ? 'cli' : n.who === 'done' ? 'end all' : 'end'; // [M2.29-2] 끝 = 초록
    if (me && lastWho[d.id] && lastWho[d.id] !== 'me') cls += ' arrive'; lastWho[d.id] = n.who;
    if (d.unread && opt && opt.news) cls += ' news';
    var tipK = me && { resp: 'reply', deal: 'deal', depositPaid: 'dep' }[n.act];
    var tip = opt && opt.tips && tipK && !(S.set.tips || {})[tipK] ? '<div class="ns-tip"><span>' + esc(t('tip_' + tipK)) + '</span><button type="button" class="link" data-tipok="' + tipK + '">' + esc(t('tip_ok')) + '</button></div>' : '';
    if (me && n.red) cls += ' urgent'; // [M2.27-2] 손님이 서명함 → 내가 서명하고 보낼 차례 = 빨강
    return '<section class="ns-card ' + cls + '">' + (me && n.red ? '<div class="ns-urg" role="note"><span class="ns-arr" aria-hidden="true">' + ICON_HAND + '</span><b>' + esc(t('ns_urg')) + '</b></div>' : '') + '<span class="ns-k">' + (n.who === 'done' ? ICON_OK + ' ' : '') + esc(t(me ? 'ns_me' : n.who === 'client' ? 'ns_client' : n.who === 'done' ? 'ns_nothing' : 'ns_end')) + '</span>' +
      (d.unread && opt && opt.news ? '<button type="button" class="news-b' + (opt.seen ? ' still' : '') + '" data-newsgo="' + d.id + '">' + ICON_DOWN + esc(t('news')) + '</button>' : '') +
      '<h2>' + esc(nsT(n.title, n.v)) + '</h2>' + (n.who === 'client' && d.server ? staleLine() : '') + (n.body ? '<p>' + esc(nsT(n.body, n.v)) + '</p>' : '') + tip +
      (me && n.btn ? '<span class="ns-here" aria-hidden="true">' + esc(t('here')) + ICON_DOWN + '</span>' : '') + // [M2.20] 버튼 바로 위에서 ↓ 로 가리킴(KIL 1205)
      (n.btn ? '<button type="button" class="btn big-b ns-go" data-ns="' + n.act + '" data-nid="' + d.id + '">' + esc(nsT(n.btn, n.v)) + '</button>' : '') +
      (n.alt ? '<button type="button" class="' + (n.btn ? 'link ns-alt' : 'pill gray ns-alt') + '" data-ns="' + n.altAct + '" data-nid="' + d.id + '">' + esc(nsT(n.alt, n.v)) + '</button>' : '') + '</section>';
  }
  /** botão grande → a função que já existia para isso (nada novo por trás) */
  /** [M2.16-4b] cartão "Avisar João pelo WhatsApp" (2 dias) — depois de assinar, pular contrato ou confirmar dinheiro */
  function tellSet(d, k) { d.tell = { k: k, at: Date.now() }; }
  function tellCard(d, big) {
    var tl = d.tell, r = d.remote || {};
    if (!tl || Date.now() - tl.at > 2 * 86400000 || !d.server || !d.client.phone) return '';
    var push = !!r.clientPush;
    return '<div class="tell' + (push ? ' small' : '') + '">' + (push || !big ? '' : '<p>' + esc(t('wa_tell_sub', { c: d.client.nick })) + '</p>') +
      '<button type="button" class="' + (push || !big ? 'link tell-go' : 'btn wa big-b tell-go') + '" data-tell="' + d.id + '">' + (push || !big ? '' : ICON.wa) + esc(push ? t('wa_tell_push') : t('wa_tell')) + '</button>' +
      (big ? '<button type="button" class="link tell-x" data-tellx="' + d.id + '">' + esc(t('wa_tell_close')) + '</button>' : '') + '</div>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tell]'), x = e.target.closest('[data-tellx]');
    if (!b && !x) return;
    var d = getDoc((b || x).dataset.tell || (b || x).dataset.tellx); if (!d) return;
    if (b) { var k = d.tell.k; outOpen(waDoc(d, { sign: 'signed', skip: 'noct', paid: 'paid' }[k] || 'signed', tellBody(d, k))); toast('ok', t('t_wa_ready')); }
    delete d.tell; saveDoc(d).then(function () { route(window.scrollY); });
  });
  function nsAct(d, act) {
    if (!d || !act) return;
    gaEv('step_action', d.prof, { step: ns(d).now.k });
    if (act === 'send') return send(d);
    if (act === 'edit') { E = copy(d); return go('#/editar/' + d.id); }
    if (act === 'resp') return go('#/r/' + d.id);
    if (act === 'deal') return ctSendSheet(d);
    if (act === 'skip') return skipContract(d);
    if (act === 'sign') { if (S.set.ownerSig) return ownerSign(d, true); if (location.hash === '#/r/' + d.id && $('#pad')) { var pd = $('#pad'); if (padData(pd)) return ownerSign(d); pd.scrollIntoView({ block: 'center', behavior: 'smooth' }); pd.classList.remove('flash'); void pd.offsetWidth; pd.classList.add('flash'); return; } return go('#/r/' + d.id); } // [M2.34] 답 화면에서 누르면 같은 주소라 아무 일도 없었음 → 서명 칸으로
    if (act === 'remindSign') return remindSign(d);
    // [1223] "다시 알리기" = 처음 글을 또 보내지 않고 "보셨어요?" 글 + 링크. 날짜를 기다리는 중이면 날짜 글
    if (act === 'nudge') {
      if (!d.server) return send(d);
      var ch = Steps.chase(d); if (ch) gaEv('chase_send', d.prof, { step: ch });
      outOpen(waDoc(d, 'remind', msgT(d, status(d) === 'scheduling' ? 'nudgeDate' : 'nudge', { n: d.client.nick })));
      d.chasedAt = Date.now(); remSoon(); toast('ok', t('t_wa_ready')); return DB.put('docs', d).then(function () { route(window.scrollY); });
    }
    if (act === 'chaseOff') { // "Já resolvi" — 이 견적은 더 챙기지 않음(5초 되돌리기)
      var i0 = d.id; d.chaseOff = Date.now(); remSoon(); gaEv('chase_done', d.prof);
      return DB.put('docs', d).then(function () {
        route(window.scrollY);
        undoToast(t('t_ch_off', { c: d.client.nick }), t('undo'), function () { var x = getDoc(i0); if (!x) return; delete x.chaseOff; remSoon(); DB.put('docs', x).then(function () { route(window.scrollY); }); });
      });
    }
    if (act === 'chargeDeposit') return charge(d, 'deposit');
    if (act === 'chargeRest') return charge(d, 'rest');
    if (act === 'depositPaid') return confirmPaid(d, 'deposit');
    if (act === 'allPaid' || act === 'cobPaid') return confirmPaid(d, 'all');
    if (act === 'mkRec') return startFrom(d, 'rec'); // [M2.29-2]
    if (act === 'seeRec') return go('#/d/' + d.recId);
    if (act === 'shipped' || act === 'shipDone') { // [1228] 돈을 먼저 받은 물건 — 보냄
      if (act === 'shipped') outOpen(waDoc(d, 'ship', msgT(d, 'tellShip', { n: d.client.nick })));
      d.shippedAt = Date.now(); delete d.tell; remSoon(); return saveDoc(d).then(function () { route(window.scrollY); toast('ok', t(act === 'shipped' ? 't_wa_ready' : 't_shipped')); });
    }
    if (act === 'cobRemind') { outOpen(waDoc(d, 'remPay', msgT(d, 'cobRemind', { n: d.client.nick, v: brl(totals(d).total) }))); return toast('ok', t('t_wa_ready')); }
  }
  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-newsgo]'); // [M2.17] "Novidade" responde ao toque: leva ao que chegou
    if (g) { e.preventDefault(); var id = g.dataset.newsgo; if (curHash() === '#/d/' + id) { var t0 = $('.vs.now .ns-go') || $('.vs.now .ns-card'); if (t0) t0.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; } return go('#/r/' + id); }
    var b = e.target.closest('[data-ns]'); if (b) { e.preventDefault(); return nsAct(getDoc(b.dataset.nid), b.dataset.ns); }
    var k = e.target.closest('[data-tipok]'); if (k) { var tp = Object.assign({}, S.set.tips); tp[k.dataset.tipok] = 1; setv('tips', tp); var c = k.closest('.ns-tip'); if (c) c.remove(); }
  });
  var ICON_HAND = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var ICON_DOWN = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>';
  var ICON_LEFT = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  var NS_PRI = { cobPaid: 1, depositPaid: 1, allPaid: 1, resp: 2, sign: 3, deal: 4, chargeRest: 5, nudge: 6, send: 7, edit: 8 };
  function isPractice(d) { return !!d.practice; }

  // ---- Início = "Agora" ----
  /** [M2.25-3] 이미 쓰던 업체: 부르는 이름이 비어 있으면 한 번 안내 */
  function callTip() {
    var b = biz(); if (!b.name || b.call || S.set.callTip) return '';
    return '<section class="card call-tip tb-row"><div class="tb-t"><b>' + esc(t('call_tip_t')) + '</b><span>' + esc(t('call_tip_b', { b: b.name })) + '</span></div><div class="row"><button type="button" class="btn ghost" data-calltip="go">' + esc(t('call_tip_go')) + '</button><button type="button" class="link" data-calltip="x">' + esc(t('tip_ok')) + '</button></div></section>';
  }
  app.addEventListener('click', function (e) { var c = e.target.closest('[data-calltip]'); if (!c) return; setv('callTip', true); if (c.dataset.calltip === 'go') { S.callGo = 1; go('#/negocio'); } else route(window.scrollY); });
  function vHome() {
    if (!S.set.prof) return vWelcome();
    var b = biz(), now = new Date(), m0 = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    var real = S.docs.filter(function (d) { return !isPractice(d); });
    var month = real.filter(function (d) { return (d.sentAt || d.createdAt) >= m0 && d.kind !== 'rec'; }), sent = month.filter(function (d) { return d.sentAt; });
    var appr = sent.filter(function (d) { return ['accepted', 'scheduling', 'sign', 'deposit', 'working', 'paid'].indexOf(status(d)) >= 0; });
    var recv = 0, toRecv = 0, toRecvN = 0;
    real.forEach(function (d) {
      if (d.kind === 'rec') return;
      var st = status(d), tt = totals(d);
      if (d.paidAll && (d.paidAt || 0) >= m0) recv += tt.total; else if (d.paidDeposit && (d.paidDepositAt || 0) >= m0) recv += tt.deposit;
      if (['accepted', 'scheduling', 'sign', 'deposit', 'working', 'to_receive', 'claimed'].indexOf(st) >= 0) { toRecv += tt.total - (d.paidDeposit ? tt.deposit : 0); toRecvN++; }
    });
    var mine = [], wait = [];
    S.docs.forEach(function (d) {
      if (d.isNew || d.gone) return; // rascunho pela metade: cartão próprio em cima
      var x = ns(d); if (x.now.who === 'me') mine.push({ d: d, x: x }); else if (x.now.who === 'client') wait.push({ d: d, x: x });
    });
    mine.sort(function (a, c) { return (NS_PRI[a.x.now.act] || 9) - (NS_PRI[c.x.now.act] || 9) || (c.d.updatedAt || 0) - (a.d.updatedAt || 0); });
    var nCh = 0; mine = mine.filter(function (m) { if (!m.x.now.chase || ++nCh <= 3) return true; wait.push(m); return false; }); // [1223] 답 없는 견적 카드는 3장까지, 나머지는 기다림 줄
    wait.sort(function (a, c) { return (c.d.updatedAt || 0) - (a.d.updatedAt || 0); });
    wait.forEach(function (m) { lastWho[m.d.id] = m.x.now.who; }); // [M2.16-1] para saber quando vira "minha vez"
    var dr = S.docs.filter(function (d) { return d.isNew && hasInk(d); }).sort(function (a, c) { return (c.updatedAt || 0) - (a.updatedAt || 0); })[0];
    var nMine = mine.length + (dr ? 1 : 0);
    var head = function (d) { return '<div class="row-b hm-h"><b>' + esc(d.client.nick || '—') + ' · ' + brl(totals(d).total) + (isPractice(d) ? ' <small class="tag prac">' + esc(t('prac_tag')) + '</small>' : '') + '</b><span class="mut sm">' + esc(t('k_' + d.kind)) + ' nº ' + esc(d.num) + ' · ' + esc(ago(d.updatedAt || d.createdAt)) + '</span></div>'; };
    var newBtn = profsOf().length > 1 ? '<button type="button" class="fab hm-new" data-act="newq">' + ICON.plus + esc(t('v2_new')) + '</button>' : '<a class="fab hm-new" href="#/novo">' + ICON.plus + esc(t('v2_new')) + '</a>';
    app.innerHTML =
      '<header class="top"><div class="brand hm-brand">' + logoImg() + '<div><span>' + esc(b.name ? t('hm_hello', { b: b.name }) : t('tagline')) + '</span><b>' + esc(t('hm_title')) + '</b></div></div>' +
      '<div class="top-r">' + logoImg() + '<a class="ib" data-back href="#/docs?find" aria-label="' + esc(t('search')) + '">' + ICON.search + '</a>' + helpBtn('home') +
      '<a class="biz-av" href="#/negocio" aria-label="' + esc(t('m_business')) + '">' + (b.logo ? '<img src="' + esc(b.logo) + '" alt="">' : b.name ? esc(initials(b.name)) : svgIc(PROF_PATH._biz, 22)) + '</a></div></header>' +
      '<main class="scroll hm">' + DK_SLOT + (S.docs.some(function (d) { return d.server && !d.gone; }) ? staleLine() : '') +
      (nMine ? '<span class="hm-sec me">' + esc(t('hm_mine', { n: nMine })) + '</span>' : '') +
      (dr ? '<article class="hm-card me draft-bar" data-dr="' + dr.id + '"><div class="row-b hm-h"><b>' + esc(t('hm_draft_t')) + '</b><span class="mut sm">nº ' + esc(dr.num) + '</span></div><p>' + esc(t('hm_draft_b', { c: dr.client.nick || t('hm_draft_nocli'), n: dr.lines.length })) + '</p><a class="btn big-b" href="#/editar/' + dr.id + '">' + esc(t('hm_draft_btn')) + '</a></article>' : '') +
      mine.map(function (m) { return '<article class="hm-card me' + (m.d.unread ? ' news' : '') + '" data-hd="' + m.d.id + '">' + head(m.d) + nowCard(m.d, m.x, { news: true }) + tellCard(m.d) + '</article>'; }).join('') +
      pushCard() + // [M2.35-3] 알림 켜기는 내 차례 카드 아래(전에는 맨 위라 내 차례보다 먼저 눈에 띔)
      callTip() + // [M2.25-3] 내 차례 카드 아래(급한 것을 밀지 않게)
      (wait.length ? '<span class="hm-sec">' + esc(t('hm_wait', { n: wait.length })) + '</span>' + wait.map(function (m) {
        var n = m.x.now;
        return '<article class="hm-row' + (m.d.unread ? ' news' : '') + '">' + tellCard(m.d) + '<span class="hm-clock" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span>' +
          '<a class="hm-row-t" href="#/d/' + m.d.id + '"><b>' + esc(m.d.client.nick) + ' · ' + brl(totals(m.d).total) + (isPractice(m.d) ? ' <small class="tag prac">' + esc(t('prac_tag')) + '</small>' : '') + '</b><span>' + esc(nsT(n.chase ? n.title : n.body, n.v)) + '</span></a>' +
          (n.alt ? '<button type="button" class="pill gray" data-ns="' + (n.chase ? n.act : n.altAct) + '" data-nid="' + m.d.id + '">' + esc(nsT(n.chase ? n.btn : n.alt, n.v)) + '</button>' : '') + '</article>';
      }).join('') : '') +
      (!nMine && !wait.length ? '<p class="hm-empty">' + esc(t('hm_empty')) + '</p>' : '') +
      (againList().length ? '<span class="hm-sec">' + esc(t('v2_again')) + '</span>' + againList().map(function (a) { return '<article class="hm-row v2-again"><span class="hm-row-t"><b>' + esc(a.client.nick) + '</b><span>' + esc(PdfDoc.lineName(a.lines[0], lang)) + ' · ' + brl(totals(a).total) + '</span></span><button type="button" class="pill teal" data-again="' + a.id + '">' + esc(t('v2_again_btn')) + '</button></article>'; }).join('') : '') +
      '<div class="hm-acts">' + newBtn + '</div>' +
      '<details class="card hm-sum"><summary>' + esc(t('hm_summary', { v: brl(toRecv) })) + '</summary>' +
      '<div class="stats"><div><span>' + esc(t('st_sent')) + '</span><b>' + sent.length + '</b></div><div><span>' + esc(t('st_approved')) + '</span><b>' + appr.length + (sent.length ? ' <i>' + Math.round(appr.length * 100 / sent.length) + '%</i>' : '') + '</b></div><div><span>' + esc(t('st_received')) + '</span><b>' + brl(recv) + '</b></div></div>' +
      '<span class="mut sm">' + esc(t('n_docs', { n: toRecvN })) + '</span></details>' +
      '</main>' + nav('home');
    dkPlace();
    var drc = $('.hm-card[data-dr]'); if (drc) drc.addEventListener('click', function (e) { if (!e.target.closest('a,button')) go('#/editar/' + drc.dataset.dr); }); // cartão inteiro = continuar
    $$('.hm-card[data-hd] .ns-card').forEach(function (c) { c.addEventListener('click', function (e) { if (!e.target.closest('button,a')) go('#/d/' + c.closest('[data-hd]').dataset.hd); }); });
  }

  // ---- Documento = barra de passos + o próximo passo ----
  function vDetail(id) {
    var d = getDoc(id); if (!d) return go('#/docs');
    if (d.v2) return vDetailV2(d);
    var st = status(d), tt = totals(d), r = d.remote || {}, x = ns(d), p = profOf(d.prof);
    var appr = d.kind === 'orc' && ['accepted', 'scheduling', 'sign', 'deposit', 'working', 'paid'].indexOf(st) >= 0;
    if (d.gaStep !== x.now.k) { d.gaStep = x.now.k; DB.put('docs', d); gaEv('step_view', d.prof, { step: x.now.k }); } // updatedAt 그대로(열어 보기만 해도 목록 맨 위로 가지 않게)
    var amt = { dep: tt.deposit, rest: d.paidDeposit ? tt.balance : tt.total, cob_ok: tt.total };
    var hist = (d.history || []).slice().sort(function (a, b) { return b.at - a.at; }).slice(0, 8);
    var wasNew = !!d.unread, seen0 = d.seenAt || 0; // [M2.16-3] abriu = lido: a cor fica nesta vez, o pisca para
    if (wasNew) { d.unread = false; d.seenAt = Date.now(); DB.put('docs', d); inboxRead(d.id); }
    var steps = x.steps.map(function (s, i) {
      var lab = esc(t(s.k === 'rest' && d.prof !== 'criador' && !totals(d).deposit && !d.paidDeposit ? 'sl_all' : 'sl_' + s.k)) + (amt[s.k] && s.s !== 'done' ? ' · ' + brl(amt[s.k]) : '');
      if (s.s === 'done') return '<li class="vs done"><span class="vs-n">' + ICON_OK + '</span><a class="vs-t" href="#/r/' + d.id + '">' + lab + '</a></li>';
      if (s.s === 'now') return '<li class="vs now"><span class="vs-n">' + (i + 1) + '</span>' + nowCard(Object.assign({}, d, { unread: wasNew }), x, { tips: true, news: true, seen: true }) + '</li>';
      return '<li class="vs todo"><span class="vs-n">' + (i + 1) + '</span><span class="vs-t">' + lab + '</span></li>';
    }).join('');
    app.innerHTML = '<header class="bar"><a class="ib" data-back href="#/docs" aria-label="' + esc(t('back')) + '">' + ICON.back + '</a>' + logoImg() + '<div class="ttl"><h1>' + esc(t('k_' + d.kind)) + '</h1><span>' + esc((d.client.nick || '—') + ' · ' + brl(tt.total)) + ' · nº ' + esc(d.num) + (p ? ' · ' + esc(nm(p)) : '') + (isPractice(d) ? ' · ' + esc(t('prac_tag')) : '') + '</span></div>' + helpBtn('docs') + '</header><main class="scroll pad-b">' +
      tellCard(d, true) +
      (x.steps.length ? '<ol class="vsteps' + (wasNew ? ' seen-now' : '') + '" aria-label="' + esc(t('d_history')) + '">' + steps +
        (x.now.who === 'done' ? '<li class="vs now fin"><span class="vs-n">' + ICON_OK + '</span>' + nowCard(d, x, {}) + '</li>' : '') + // [M2.29-2] 다 끝나면 "지금" 칸이 없어 아무 카드도 안 보였음
        '</ol>' : nowCard(d, x, { tips: true })) +
      '<div class="dt-foot"><a class="pill gray" href="#/doc/' + d.id + '">' + esc(t('dt_view', { k: t('k_' + d.kind) })) + '</a></div>' +
      (d.langAuto ? '<p class="mut sm lang-auto">' + esc(t('lang_auto', { l: DT(docLang(d)).name })) + ' <a class="link" href="#/doc/' + d.id + '">' + esc(t('lang_auto_go')) + '</a></p>' : '') + // [M2.35-2]
      '<details class="dt-more"' + (S.set.dtMoreOpen ? ' open' : '') + '><summary class="pill gray">' + esc(t('dt_more')) + '</summary>' +
      '<section class="card det-top"><div class="row-b"><span class="badge" style="--c:' + STATUS_COLOR[st] + '">' + esc(t('s_' + st)) + '</span><span class="mut sm">' + ddmm(d.createdAt) + '/' + new Date(d.createdAt).getFullYear() + '</span></div>' +
      (d.kind === 'orc' && d.validDays ? '<span class="mut sm">' + esc(t('validity')) + ': ' + esc(t('n_days', { n: d.validDays })) + '</span>' : '') + '</section>' +
      '<section class="card"><h2>' + esc(t('d_items')) + '</h2>' + d.lines.slice(0, 8).map(function (l) { return '<div class="row-b sm-row"><span>' + esc(PdfDoc.lineName(l, lang)) + (l.qty !== 1 ? ' × ' + String(l.qty).replace('.', ',') : '') + '</span><span>' + money(Calc.lineAmount(l.qty, l.price)) + '</span></div>'; }).join('') + (d.lines.length > 8 ? '<span class="mut sm">+' + (d.lines.length - 8) + '</span>' : '') + (!d.lines.length ? '<span class="mut sm">—</span>' : '') + '</section>' +
      (hist.length ? '<section class="card hist"><h2>' + esc(t('d_history')) + '</h2>' + hist.map(function (e) { return histRow(e, seen0); }).join('') +
        (d.sentAt ? '<a class="link" href="#/r/' + d.id + '">' + esc(t('d_responses')) + ' ›</a>' : '') + '</section>' : '') +
      contractFull(d) +
      '<section class="det-acts">' +
      '<button type="button" class="btn ghost big-b" data-dact="edit">' + esc(d.server ? t('d_edit_v', { v: (d.server.v || 1) + 1 }) : t('d_edit')) + '</button>' +
      (d.lines.length && d.client.nick ? '<button type="button" class="btn ghost wa big-b" data-dact="send">' + ICON.wa + esc(d.sentAt ? t('send_again') : t('send_wa')) + '</button>' : '') +
      '<button type="button" class="btn ghost big-b" data-dact="pdf">' + esc(t('d_view_pdf')) + '</button>' +
      (d.kind === 'orc' && d.server && d.sentAt && !d.canceled && !r.canceled && !r.schedule && !r.contractDone && !r.noContract ? '<button type="button" class="btn ghost big-b" data-dact="ctsend">' + esc(t('ct_send_btn')) + '</button>' : '') +
      (d.kind === 'orc' && !r.contractDone && !r.noContract ? '<button type="button" class="btn ghost big-b" data-dact="ct">' + esc(t('ct_edit_doc')) + ' <small class="mut">· ' + esc(t('ct_k_' + ctKind(d))) + '</small></button>' : '') +
      (appr ? '<div class="row"><button type="button" class="btn ghost grow" data-dact="rec">' + esc(t('make_rec')) + '</button></div>' : '') +
      '<button type="button" class="btn ghost big-b" data-dact="dup">' + esc(t('duplicate')) + '</button>' +
      '<button type="button" class="btn danger big-b" data-dact="del">' + esc(t('d_delete')) + '</button></section></details></main>';
    var dm = $('.dt-more'); if (dm) dm.addEventListener('toggle', function () { setv('dtMoreOpen', dm.open); });
    if (wasNew) app.querySelectorAll('.ok-big').forEach(function (o) { var c = o.closest('.card'); if (c) c.classList.add('news'); }); // [M2.24-3] 손님이 보낸 것(서명 끝·입금 알림)으로 생긴 확인 줄도 이번 화면은 주황
  }
  var ICON_OK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';

  // ---- Guia da primeira proposta: 4 passos, só o botão do passo aceso, balão com "Entendi"/"Pular o guia" ----
  // O balão é uma camada (.sheet-w.gd-w): o "voltar" do celular fecha só ele (M2.8). closeSheet() comum não mexe nele.
  var gdEl = null, gdOurs = false;
  function guideOn() {
    if (S.set.guideDone || !E || E.v2 || E.kind !== 'orc' || !E.isNew || !/^#\/editar\//.test(curHash())) return false;
    return !S.docs.some(function (d) { return d.sentAt && !isPractice(d); });
  }
  function guideStep() { return !E.client.nick ? 1 : !E.lines.length ? 2 : !(S.set.gdAck || {})[3] ? 3 : 4; }
  function guideBar() {
    if (!guideOn()) return '';
    var n = guideStep(), L = t('gd_steps'); if (!Array.isArray(L)) L = I18N.pt.gd_steps;
    return '<ol class="gd-bar" aria-label="' + esc(t('gd_of', { n: n })) + '">' + L.map(function (s, i) { return '<li class="' + (i + 1 < n ? 'done' : i + 1 === n ? 'on' : '') + '"><span></span>' + (i + 1) + ' ' + esc(s) + (i + 1 < n ? ' ✓' : '') + '</li>'; }).join('') + '</ol>';
  }
  function guideOff() { $$('.gd-hi').forEach(function (x) { x.classList.remove('gd-hi'); }); if (gdEl && gdEl.parentNode) { gdOurs = true; gdEl.remove(); } gdEl = null; }
  function guideTick() {
    if (gdEl && !gdEl.parentNode && !gdOurs) { var ak = Object.assign({}, S.set.gdAck); ak[gdEl.dataset.n] = 1; setv('gdAck', ak); } // fechado com "voltar" = visto
    gdOurs = false;
    if (!guideOn() || $('.sheet-w:not(.gd-w)')) return guideOff();
    var n = guideStep(), ack = (S.set.gdAck || {})[n];
    var tg = $({ 1: '[data-act=client]', 2: '.add-big', 3: '.foot .tot', 4: '[data-act=sendNow]' }[n]);
    $$('.gd-hi').forEach(function (x) { if (x !== tg) x.classList.remove('gd-hi'); });
    if (!tg) return guideOff();
    tg.classList.add('gd-hi');
    if (ack && n !== 4) { if (gdEl && gdEl.parentNode) { gdOurs = true; gdEl.remove(); gdEl = null; } return; }
    if (gdEl && gdEl.parentNode && gdEl.dataset.n === String(n)) return gdPlace(tg);
    if (gdEl && gdEl.parentNode) { gdOurs = true; gdEl.remove(); }
    var w = document.createElement('div'); w.className = 'sheet-w gd-w'; w.dataset.n = n;
    w.innerHTML = '<div class="gd-b" role="dialog" aria-live="polite"><span class="gd-of">' + esc(t('gd_of', { n: n })) + '</span><p>' + esc(t('gd_' + n, { c: E.client.nick || '' })) + '</p>' +
      (n === 4 ? '<button type="button" class="btn ghost gd-prac">' + esc(t('gd_practice')) + '<small>' + esc(t('gd_practice_sub')) + '</small></button>' : '') +
      '<div class="row-b"><button type="button" class="link gd-skip">' + esc(t('gd_skip')) + '</button><button type="button" class="btn gd-ok">' + esc(t('gd_ok')) + '</button></div>' + (n === 2 ? '<p class="gd-note">' + esc(t('gd_practice_tip')) + '</p>' : '') + '</div>';
    w.addEventListener('click', function (e) {
      if (e.target.closest('.gd-ok')) { var ak = Object.assign({}, S.set.gdAck); ak[n] = 1; setv('gdAck', ak).then(function () { if (n === 3) vEdit(E.id); else guideOff(); if (n === 3) guideTick(); }); }
      if (e.target.closest('.gd-skip')) { gaEv('guide_skip', E.prof, { step: 'g' + n }); setv('guideDone', true).then(function () { guideOff(); if (E) vEdit(E.id); }); }
      if (e.target.closest('.gd-prac')) practiceStart();
    });
    document.body.appendChild(w); gdEl = w;
    try { tg.scrollIntoView({ block: 'center' }); } catch (e) { tg.scrollIntoView(); }
    gdPlace(tg);
  }
  function gdPlace(tg) {
    var b = gdEl && gdEl.firstChild; if (!b) return;
    var r = tg.getBoundingClientRect(), h = b.offsetHeight || 160, below = r.bottom + 14 + h < innerHeight - 8;
    b.style.top = Math.max(8, below ? r.bottom + 14 : r.top - 14 - h) + 'px'; b.classList.toggle('up', !below);
  }
  window.addEventListener('scroll', function () { var tg = $('.gd-hi'); if (tg && gdEl) gdPlace(tg); }, { passive: true });
  /** modo treino: este orçamento vira "treino" (não entra nas contas) e a tela do cliente abre neste celular */
  function practiceStart() {
    var d = E; if (!d.client.nick || !d.lines.length) return;
    sheet(sheetHead(t('gd_practice')) + '<p class="mut sm">' + esc(t('gd_practice_sub')) + '</p><button type="button" class="btn big-b" id="pOpen">' + esc(t('prac_open')) + '</button>' +
      (biz().wa ? '<button type="button" class="btn ghost wa big-b" id="pWa">' + ICON.wa + esc(t('prac_wa')) + '</button>' : ''), function (el) {
      el.addEventListener('click', function (e) {
        var o = e.target.closest('#pOpen'), wa = e.target.closest('#pWa'); if (!o && !wa) return;
        var w = preOpen(!wa);
        var dd = finishEdit(); if (!dd) return; dd.practice = true; gaEv('practice_start', dd.prof);
        saveDoc(dd).then(function () { return upload(dd); }).then(function (s) {
          var link = Api.link(s.t); dd.sentAt = dd.sentAt || Date.now(); dd.sentLast = Date.now(); delete dd.chaseOff; addHist(dd, 'sent', null, s.v);
          var u = wa ? waLink(biz().wa, message(dd, link)) : link;
          outOpen(u, w);
          return setv('guideDone', true).then(function () { return saveDoc(dd); });
        }).then(function () { closeSheet(); guideOff(); go('#/d/' + dd.id); toast('ok', t('prac_done'), { ms: 6000 }); }, function (er) { if (w) w.close(); fail(er); });
      });
    });
  }
  function practiceClear() {
    var list = S.docs.filter(isPractice);
    ask(t('prac_clear_q', { n: list.length }), t('delete'), true).then(function (y) {
      if (!y) return;
      Promise.all(list.map(function (d) { if (d.server) Api.cancel(d.server.t, d.server.k).catch(function () {}); return DB.del('docs', d.id); })).then(function () {
        S.docs = S.docs.filter(function (d) { return !isPractice(d); }); route(); toast('ok', t('doc_deleted', { n: list.length }));
      });
    });
  }
  function guideReset() { Promise.all([setv('guideDone', false), setv('gdAck', {}), setv('tips', {})]).then(function () { toast('ok', t('t_guide_reset')); }); }


  // ======================= M2.18 (1205) registro do profissional =======================
  // Página pública /p/<nome> só com o consentimento do profissional. Aqui: convite (1 vez), tela "Cadastrar meu negócio",
  // cartão em Meu negócio (endereço, copiar, Instagram, mudar, tirar do ar, convidar colegas). No aparelho: kv bizPub {id, key, slug…}.
  function bizPub() { return S.set.bizPub || null; }
  function pubDraft() {
    var b = biz(), d = Object.assign({ city: b.city || '', uf: b.uf || '', hoods: [], bio: '', profs: profsOf().slice(0, 3) }, S.set.pubDraft || {});
    return d;
  }
  function pubData(d) {
    var b = biz(), ps = (d.profs && d.profs.length ? d.profs : profsOf()).map(function (x) { var p = profOf(x); return p ? { id: x, names: p.names || {} } : null; }).filter(Boolean);
    return { name: b.name, logo: b.logo || null, profs: ps, profName: ps[0] ? (ps[0].names.pt || nm(ps[0]) || ps[0].id) : '', uf: d.uf, city: d.city, hoods: d.hoods, bio: d.bio, wa: b.wa || '', items: (d.works || []).slice(0, 8), // [1228 KIL] 판 품목으로 저절로 채우지 않음 — 업체가 직접 적은 것만
      lang: lang, call: b.call || '', addr: d.addr && d.addr.show ? { rua: d.addr.rua, num: d.addr.num, comp: d.addr.comp, show: true } : null }; // [M2.25] 거리·번지는 켰을 때만
  }
  /** [1228 KIL] 자주 하는 일: 업체가 직접 고르거나 적음(8개까지). 판 품목과 따로. 손님이 보는 글이라 직업 품목은 포어로 들어감 */
  function worksHtml() {
    var w = pubDraft().works || [];
    return '<section class="card" id="wkCard"><b>' + esc(t('wk_t')) + '</b><span class="mut sm">' + esc(t('wk_b')) + '</span>' + (w.length ? '<div class="wk-l">' + w.map(function (x, i) { return '<span class="wk-i"><span>' + esc(x) + '</span><button type="button" data-wkx="' + i + '" aria-label="' + esc(t('remove')) + ' ' + esc(x) + '">×</button></span>'; }).join('') + '</div>' : '') +
      (w.length < 8 ? '<div class="pick-row" data-wkpick><span>' + esc(t('wk_pick')) + '</span><b class="teal">' + esc(t('wk_go')) + ' ›</b></div><div class="wk-add"><input id="wkIn" maxlength="50" placeholder="' + esc(t('wk_ph')) + '" aria-label="' + esc(t('wk_t')) + '"><button type="button" class="pill teal" data-wkadd>' + esc(t('add')) + '</button></div>' : '<span class="mut sm">' + esc(t('wk_max')) + '</span>') + '</section>';
  }
  function worksSet(w) { var c = $('#wkCard'); setv('pubDraft', Object.assign(pubDraft(), { works: w.slice(0, 8) })); if (c) c.outerHTML = worksHtml(); if (bizPub()) hoodSync(); }
  function worksAdd(v) { v = String(v || '').trim().slice(0, 50); var w = (pubDraft().works || []).slice(); if (v && !w.some(function (x) { return Inp.fold(x) === Inp.fold(v); })) w.push(v); return w; }
  document.addEventListener('click', function (e) {
    var x = e.target.closest('[data-wkx]'); if (x) { var w = (pubDraft().works || []).slice(); w.splice(+x.dataset.wkx, 1); return worksSet(w); }
    if (e.target.closest('[data-wkadd]')) { var i = $('#wkIn'); if (!i.value.trim()) return fieldErr(i, t('wk_need')); worksSet(worksAdd(i.value)); return; }
    if (e.target.closest('[data-wkpick]')) {
      var ps = (pubDraft().profs || []).length ? pubDraft().profs : profsOf(), its = [];
      ps.forEach(function (id) { var p = profOf(id); if (p) (p.items || []).forEach(function (it) { if (!it.material) its.push(it); }); }); allCustom().forEach(function (it) { its.push(it); });
      var on = function (it) { return (pubDraft().works || []).indexOf(PdfDoc.lineName(it, 'pt').slice(0, 50)) >= 0; };
      sheet(sheetHead(t('wk_t')) + '<p class="mut sm">' + esc(t('wk_sheet')) + '</p><div class="list wk-sh">' + its.map(function (it, k) { var pt = PdfDoc.lineName(it, 'pt'), me = PdfDoc.lineName(it, lang); return '<button type="button" class="li" data-wki="' + k + '" aria-pressed="' + on(it) + '"><span><b>' + esc(me) + '</b>' + (me !== pt ? '<small>' + esc(pt) + '</small>' : '') + '</span><i class="wk-ck" aria-hidden="true">' + ICON_OK + '</i></button>'; }).join('') + '</div>' + sheetFoot(t('ok')), function (el) {
        el.addEventListener('click', function (ev) {
          if (ev.target.id === 'ok') return closeSheet();
          var b = ev.target.closest('[data-wki]'); if (!b) return; var it = its[+b.dataset.wki], pt = PdfDoc.lineName(it, 'pt').slice(0, 50), w2 = (pubDraft().works || []).slice(), at = w2.indexOf(pt);
          if (at >= 0) w2.splice(at, 1); else { if (w2.length >= 8) return toast('warn', t('wk_max')); w2.push(pt); }
          worksSet(w2); b.setAttribute('aria-pressed', at < 0);
        });
      });
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.id === 'wkIn') { e.preventDefault(); if (e.target.value.trim()) worksSet(worksAdd(e.target.value)); } });
  /** convite: depois do 1º orçamento enviado ou do 1º pagamento confirmado — o que vier primeiro, uma vez só */
  function bizInvite(kind) {
    if (bizPub() || S.set.bizAsked) return;
    setv('bizAsked', kind);
    var b = biz(), p = profOf(S.set.prof), pn = p ? nm(p) : '';
    var cri = S.set.prof === 'criador', bn = b.name || t('bz_me');
    var li = function (ic, txt) { return '<li><span class="bzi">' + ic + '</span><span>' + txt + '</span></li>'; };
    setTimeout(function () {
      sheet('<div class="bz-inv"><span class="bz-k">' + esc(t(kind === 'paid' ? 'bz_inv_k_paid' : kind === 'sentDoc' ? 'bz_inv_k_doc' : 'bz_inv_k_sent')) + '</span><h2>' + esc(!b.name ? t('bz_inv_t0') : cri ? (I18N_CRI[lang] || I18N_CRI.pt).bz_inv_t.replace('{b}', b.name) : t('bz_inv_t', { b: b.name })) + '</h2><ul class="bz-ul">' + // [M2.22] 상호가 없으면 이름 없는 글(", 손님이…" 로 시작하지 않게)
        li(svgIc('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', 20), esc(cri ? t('bz_inv_1_cri', { b: bn }) : t('bz_inv_1', { p: pn, b: bn }))) +
        li(svgIc('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>', 20), esc(t('bz_inv_2'))) +
        li(svgIc('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>', 20), esc(t('bz_inv_3'))) + '</ul><p class="mut sm">' + esc(t('bz_inv_note')) + '</p>' +
        '<button type="button" class="btn big-b" id="bzGo">' + esc(t('bz_inv_go')) + '</button><button type="button" class="link" id="bzLater">' + esc(t('bz_inv_later')) + '</button></div>', function (el) {
        el.addEventListener('click', function (e) { if (e.target.closest('#bzGo')) { closeSheet(); regFrom = 'prompt'; go('#/pagina'); } if (e.target.closest('#bzLater')) closeSheet(); });
      });
    }, 3300); // "보냈어요" 알림(3초)이 큰 버튼을 가리지 않게 그 뒤에
  }
  function inviteLink() { var bp = bizPub(); return 'https://orcapix.duriup.com.br/?src=orca-convite' + (bp ? '&ref=' + bp.id : ''); }
  function invite() { gaEv('invite_click', S.set.prof); outOpen('https://wa.me/?text=' + encodeURIComponent(t('bz_invite_msg', { l: inviteLink() }))); }
  /** tela "Cadastrar meu negócio" (#/pagina) — tudo já preenchido; o profissional só confere. Cada mudança fica salva (kv pubDraft). */
  var founderCache = null;
  function vPub() {
    var b = biz(), bp = bizPub(), d = pubDraft(), fi = founderCache, pre = bp ? {} : regPre();
    if (!bp) regStart(regFrom || 'biz'); // [M2.21] {from}
    if (!fi) Api.founder().then(function (x) { founderCache = x; if (curHash() === '#/pagina') vPub(); }).catch(function () {});
    var chip = function (x) { var p = profOf(x); return '<button type="button" class="chip-s' + (d.profs.indexOf(x) >= 0 ? ' on' : '') + '" data-pubprof="' + x + '">' + esc(p ? nm(p) : x) + '</button>'; };
    var h = '<header class="bar"><a class="ib" data-back href="#/negocio" aria-label="' + esc(t('back')) + '">' + ICON.back + '</a>' + logoImg() + '<h1>' + esc(t('bz_reg_t')) + '</h1></header><main class="scroll pad-b pub-reg">' +
      (bp ? '' : regAnyPre(pre) ? '' : '<p class="rg-new">' + esc(t('rg_new')) + '</p>') + // [M2.22] "확인만 하세요" 는 실제로 채운 칸에만(칸마다 filledHint)
      '<section class="card"><div class="row" style="align-items:center;gap:12px"><span class="p-logo lg" id="pubLg">' + (b.logo ? '<img src="' + esc(b.logo) + '" alt="">' : esc(initials(b.name || '?'))) + '</span>' +
      (pre.logo || pre.name ? '<span class="mut sm">' + esc(t('bz_reg_logo')) + '</span>' : '<span class="mut sm">' + esc(t('rg_logo_auto')) + '</span>') + '</div>' +
      '<label>' + esc(t('biz_name2')) + '<input id="pubName" maxlength="60" value="' + esc(b.name || '') + '" placeholder="' + esc(t('biz_name_ph')) + '"></label>' + filledHint(pre.name && b.name) + callField('pubCall', b.call) +
      '<span class="mut sm">' + esc(t('bz_reg_profs')) + '</span><div class="chips">' + profsOf().map(chip).join('') + '</div>' + filledHint(pre.profs) + '</section>' +
      '<section class="card"><label>' + esc(t('biz_wa')) + '<input id="pubWa" inputmode="tel" autocomplete="tel-national" value="' + esc(Inp.phoneText(b.wa || '')) + '" placeholder="(11) 91234-5678"></label><div class="hint" id="pubWh"></div>' + filledHint(pre.wa && b.wa) + '<span class="mut sm">' + esc(t('rg_q4_b')) + '</span></section>' +
      '<section class="card"><span class="mut sm">' + esc(t('bz_reg_area')) + '</span>' +
      '<div class="pick-row" id="pubCity"><span>' + esc(t('city')) + '</span><b class="' + (d.city ? '' : 'teal') + '">' + esc(d.city ? d.city + (d.uf ? ' — ' + d.uf : '') : t('bz_reg_city')) + ' ›</b></div>' + filledHint(pre.city && d.city) +
      '<span class="mut sm hd-lbl">' + esc(t('hd_lbl2')) + '</span>' + hoodField('hoodIn', d.hoods) +
      '<label class="full">' + esc(t('bz_reg_bio')) + '<input id="pubBio" maxlength="140" value="' + esc(d.bio) + '" placeholder="' + esc(t('bz_reg_bio_ph')) + '"></label></section>' + worksHtml() +
      (bp && bp.founder ? '<section class="card fd on">' + founderNo(bp) + '<b>' + esc(t('bz_fd_you', { y: bp.founderYear, d: bp.founderDiscount || 50 })) + '</b></section>'
        : fi ? (fi.open ? '<section class="card fd"><b>' + esc(founderText(fi)) + '</b><span class="mut sm">' + esc(t('bz_fd_b', { d: fi.discount })) + '</span></section>' : '<p class="mut sm fd-end">' + esc(t('bz_fd_closed')) + '</p>') : '') +
      '<section class="card pub-yn"><b>' + esc(t('bz_pub_y')) + '</b><span class="mut sm">' + esc(t('bz_pub_y_b')) + '</span><b>' + esc(t('bz_pub_n')) + '</b><span class="mut sm">' + esc(t('bz_pub_n_b')) + '</span></section>' +
      '<button type="button" class="btn big-b" data-act="pubSave">' + esc(bp ? t('bz_save') : t('bz_reg_go')) + '</button>' +
      '<button type="button" class="btn ghost wa big-b" data-act="pubInvite">' + ICON.wa + esc(t('bz_invite')) + '</button>' +
      '<p class="mut sm center">' + esc(t('bz_reg_note')) + '</p></main>';
    app.innerHTML = h;
    var save = function (patch) { setv('pubDraft', Object.assign(pubDraft(), patch)); };
    $('#pubBio').addEventListener('input', function () { save({ bio: this.value }); });
    // [M2.22] 상호·WhatsApp 칸(옛 화면엔 칸이 없어 "먼저 내 업체에 WhatsApp 을 넣으세요"만 나왔음). 내 업체와 같은 자료(setBiz)
    var deb = function (fn) { var h2; return function () { clearTimeout(h2); h2 = setTimeout(fn, 400); }; };
    $('.pub-reg').addEventListener('input', function () { this.querySelectorAll('.err').forEach(function (x) { x.remove(); }); });
    var pn = $('#pubName'), pc2 = $('#pubCall'); pn.addEventListener('input', deb(function () { var v = pn.value.trim(); if (v.length >= 2) setBiz({ name: v }); var lg = $('#pubLg'); if (lg && !biz().logo) lg.textContent = initials(v || '?'); }));
    pc2.addEventListener('input', deb(function () { setBiz({ call: pc2.value.trim() }); })); // [M2.25-3]
    var pw = $('#pubWa'); Inp.phoneMask(pw, function (v) { phoneHint($('#pubWh'), v); }); pw.addEventListener('input', deb(function () { var e = Inp.phoneE164(pw.value); if (e) setBiz({ wa: e }); }));
    hoodWire('hoodIn', function () { var dd = pubDraft(); return { uf: dd.uf, city: dd.city }; }, function (v) { save({ hoods: v }); },
      function (ct, uf) { save({ city: ct, uf: uf }); cityLabel('#pubCity', ct, uf); });
    $('.pub-reg').addEventListener('click', function (e) {
      var c = e.target.closest('#pubCity'); if (c) return citySheet(d.uf || b.uf || Inp.ufOfPhone(b.wa) || 'SP', d.city, function (ct, uf) { save({ city: ct, uf: uf }); closeSheet(); vPub(); });
      var pp = e.target.closest('[data-pubprof]'); if (pp) { var d2 = pubDraft(), i = d2.profs.indexOf(pp.dataset.pubprof); if (i >= 0) { if (d2.profs.length > 1) d2.profs.splice(i, 1); } else d2.profs.push(pp.dataset.pubprof); save({ profs: d2.profs }); return vPub(); }
    });
  }
  function pubSave(btn) {
    var b = biz(), d = pubDraft(), bp = bizPub();
    var ni = $('#pubName'), nv = ni ? ni.value.trim() : b.name || '';
    if (nv.length < 2) return fieldErr(ni || btn, t('rg_need_name'));
    var wi = $('#pubWa'), wv = wi ? Inp.phoneE164(wi.value) : b.wa;
    if (!wv) return fieldErr(wi || btn, t('bz_need_wa2'));
    if (!d.city) return fieldErr($('#pubCity'), t('bz_need_city'));
    if (hoodFlush('hoodIn', d)) setv('pubDraft', d);
    btn.disabled = true;
    if (nv !== b.name || wv !== b.wa) { setBiz({ name: nv, wa: wv }); b = biz(); }
    if ($('#wkIn') && $('#wkIn').value.trim()) { d.works = worksAdd($('#wkIn').value); setv('pubDraft', d); } // 적어 놓고 '추가'를 안 눌러도 들어감
    var data = pubData(d);
    (bp ? Api.bizSave(bp.id, bp.key, { data: data }) : Api.bizCreate(data, S.set.refBy)).then(function (r) {
      var nb = bp ? Object.assign({}, bp, { slug: r.slug, published: r.published, founder: r.founder, founderYear: r.founderYear, founderDiscount: r.founderDiscount, slugChanged: r.slugChanged, invites: r.invites })
        : { id: r.id, key: r.key, slug: r.slug, published: true, founder: r.founder, founderYear: r.founderYear, founderNo: r.founderNo, founderDiscount: r.founderDiscount, slugChanged: false, invites: 0 };
      if (!bp) gaEv('register_finish', S.set.prof, { from: regFrom || 'biz' });
      return setv('bizPub', nb).then(function () {
        toast('ok', t(bp ? 't_bz_saved' : 't_bz_reg'));
        // [M2.23-4] 처음 등록이면 4단계와 같은 끝 화면(미리 보기 + "○번째 창립 업체예요"). 전에는 내 업체로 가면서 공개 페이지를 새 탭으로 열어
        // 업체가 본 것은 공개 페이지의 "창립 업체 2026" 뿐이었음(○번째는 본인 화면에만 있음)
        if (!bp) { setv('bizAsked', 'reg'); return go('#/registro/5'); }
        go('#/negocio');
      });
    }, function (e) { btn.disabled = false; fail(e, function () { pubSave(btn); }); });
  }
  /** cartão em Meu negócio */
  function pubCard() {
    var bp = bizPub();
    if (!bp) return '<section class="card pub-card"><h2>' + esc(t('bz_card_t')) + '</h2><p class="mut sm">' + esc(t('bz_card_none')) + '</p><a class="btn big-b" href="#/pagina">' + esc(t('bz_card_reg')) + '</a></section>';
    var url = Api.pubLink(bp.slug);
    return '<section class="card pub-card"><div class="row-b"><h2>' + esc(t('bz_card_t')) + '</h2>' + (bp.published ? '' : '<span class="tag">' + esc(t('bz_off_note')) + '</span>') + '</div>' +
      founderNo(bp) + (bp.founder ? '<span class="fd-b">' + esc(t('bz_fd_you', { y: bp.founderYear, d: bp.founderDiscount || 50 })) + '</span>' : '') +
      '<span class="mut sm">' + esc(t('bz_addr')) + '</span><div class="pub-url"><b>' + esc(url.replace('https://', '')) + '</b></div>' +
      '<div class="row"><button type="button" class="btn grow" data-act="pubCopy">' + esc(t('bz_copy')) + '</button><a class="btn ghost grow" href="' + esc(url) + '/" target="_blank" rel="noopener">' + esc(t('bz_view')) + '</a></div>' +
      shareBox(bp) +
      '<div class="row"><a class="pill gray" href="#/pagina">' + esc(t('bz_edit')) + '</a><button type="button" class="pill gray" data-act="pubToggle">' + esc(bp.published ? t('bz_off') : t('bz_on')) + '</button>' + (bp.slugChanged ? '' : '<button type="button" class="pill gray" data-act="pubSlug">' + esc(t('bz_slug')) + '</button>') + '</div>' +
      '<button type="button" class="btn ghost wa" data-act="pubInvite">' + ICON.wa + esc(t('bz_invite')) + '</button>' + (bp.invites ? '<span class="mut sm">' + esc(t('bz_invites', { n: bp.invites })) + '</span>' : '') + '</section>';
  }
  /** [M2.25-5] 인스타·WhatsApp Business 프로필에 내 페이지 링크 넣기 — 복사 + 앱 열기 + 남는 안내 + 3단계 그림 */
  function shareBox(bp) {
    if (!S.srcAsk) { S.srcAsk = 1; Api.bizGet(bp.id, bp.key).then(function (g) { if (g && g.srcCounts) return setv('bizPub', Object.assign({}, bizPub(), { srcCounts: g.srcCounts })).then(function () { var el = $('#igCnt'); if (el) el.outerHTML = srcCnt(); }); }).catch(function () {}); }
    var ph = function (inner) { return '<svg class="ig-pic" viewBox="0 0 64 96" aria-hidden="true"><rect x="4" y="2" width="56" height="92" rx="9" fill="none" stroke="currentColor" stroke-width="2.5"/>' + inner + '</svg>'; };
    var pics = [
      ph('<circle cx="32" cy="24" r="9" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="14" y="40" width="36" height="9" rx="4.5" fill="currentColor"/><path d="M14 60h36M14 70h24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>'),
      ph('<path d="M14 20h36M14 32h36" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" opacity=".45"/><rect x="11" y="42" width="42" height="13" rx="4" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M18 48.5h22" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M45 45.5v6M42 48.5h6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>'),
      ph('<rect x="11" y="24" width="42" height="13" rx="4" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M17 30.5h26" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><rect x="14" y="62" width="36" height="12" rx="6" fill="currentColor"/><path d="M26 68l4 4 8-8" stroke="var(--card,#fff)" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')];
    return '<section class="ig-box"><b class="ig-h">' + esc(t('ig_h')) + '</b>' +
      '<button type="button" class="btn ig-go" data-act="pubInsta">' + svgIc('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5v.01"/>', 20) + esc(t('ig_go')) + '</button>' +
      '<p class="ig-done" id="igDone" hidden></p>' +
      '<ol class="ig-pics">' + pics.map(function (x, k) { return '<li>' + x + '<span><b>' + (k + 1) + '</b> ' + esc(t('ig_s' + (k + 1))) + '</span></li>'; }).join('') + '</ol>' +
      srcCnt() +
      '<button type="button" class="btn ghost wa ig-wb" data-act="pubWabiz">' + ICON.wa + esc(t('wb_go')) + '</button>' +
      '<p class="ig-done" id="wbDone" hidden></p></section>';
  }
  function srcCnt() {
    var c = (bizPub() || {}).srcCounts || {}, n = c['orca-insta'] || 0, w = c['orca-wabiz'] || 0;
    return '<span id="igCnt" class="mut sm ig-cnt">' + (n || w ? esc([n ? t('ig_cnt', { n: n }) : '', w ? t('wb_cnt', { n: w }) : ''].filter(Boolean).join(' · ')) : '') + '</span>';
  }
  function pubShare(kind) {
    var bp = bizPub(), url = Api.pubLink(bp.slug) + '/?src=' + (kind === 'insta' ? 'orca-insta' : 'orca-wabiz');
    var box = $(kind === 'insta' ? '#igDone' : '#wbDone');
    return copyText(url).then(function () {
      if (box) { box.hidden = false; box.textContent = t(kind === 'insta' ? 'ig_done' : 'wb_done'); }
      gaEv(kind === 'insta' ? 'share_insta' : 'share_wabiz', S.set.prof);
      if (kind === 'insta') outOpen('https://www.instagram.com/accounts/edit/');
      else if (/Android/i.test(navigator.userAgent)) location.href = 'intent://send#Intent;scheme=whatsapp;package=com.whatsapp.w4b;end'; // 앱이 없으면 아무 일 없음 — 안내 글은 남음
    });
  }
  function pubToggle() {
    var bp = bizPub(), on = !bp.published;
    var run = function () { Api.bizSave(bp.id, bp.key, { published: on }).then(function (r) { return setv('bizPub', Object.assign({}, bp, { published: r.published })); }).then(function () { route(window.scrollY); toast('ok', t('t_bz_saved')); }, function (e) { fail(e, run); }); };
    if (on) return run();
    ask(t('bz_off_q'), t('bz_off'), true).then(function (y) { if (y) run(); });
  }
  function pubSlugSheet() {
    var bp = bizPub();
    sheet(sheetHead(t('bz_slug')) + '<label>' + esc(t('bz_slug_ph')) + '<input id="slugIn" maxlength="40" value="' + esc(bp.slug) + '" autocapitalize="none"></label>' + sheetFoot(t('bz_slug_go')), function (el) {
      el.addEventListener('click', function (e) {
        if (e.target.id !== 'ok') return;
        var v = $('#slugIn', el).value.trim();
        Api.bizSave(bp.id, bp.key, { slug: v }).then(function (r) { return setv('bizPub', Object.assign({}, bp, { slug: r.slug, slugChanged: r.slugChanged })); }).then(function () { closeSheet(); route(); toast('ok', t('t_bz_saved')); },
          function (er) { fieldErr($('#slugIn', el), er.code === 'slug_taken' ? t('bz_slug_taken') : er.code === 'slug_once' ? t('bz_slug_once') : t('net_error')); });
      });
    });
  }

  // ======================= M2.21 (1205) 들어온 길에 맞는 첫 화면 =======================
  // 등록하려고 들어옴(손님 페이지·공개 페이지·업체 찾기의 "내 업체 등록", 동료 초대, #/pagina) → 등록부터(#/registro/1~4 → 끝).
  // 그냥 처음 엶 → "지금" 자리에 두 카드(견적 보내기 / 내 업체 등록하기). 이미 등록했으면 등록 링크로 와도 내 업체(#/negocio).
  var REG_SRC = ['orca-cliente', 'orca-convite', 'orca-perfil', 'orca-buscar'];
  var regFrom = null; // register_start{from}: link | home | prompt | biz
  function regStart(from) {
    if (bizPub() || S.set.regStarted) return;
    setv('regStarted', true); gaEv('register_start', S.set.prof, { from: from || regFrom || 'biz' });
  }
  /** 처음 열 때 한 번: 주소의 ?src·?go·#/pagina 를 보고 갈 곳을 정함(주소의 ?… 는 지워 새로고침해도 다시 안 함) */
  function entryRoute() {
    // [kit 1.4.3·1208] ?src 는 kit DuriupKit.src()(이 탭에서 처음 들어온 값, kit 가 주소에서 지운 뒤에도 같음). ?go 는 kit 가 안 지우므로 주소에서 읽음
    var q; try { q = new URLSearchParams(location.search); } catch (e) { q = new URLSearchParams(''); }
    var src = ''; try { src = (window.DuriupKit && DuriupKit.src && DuriupKit.src()) || ''; } catch (e) { /* nada */ }
    var h = location.hash || '', first = !h || h === '#' || h === '#/';
    var seen = ''; try { seen = sessionStorage.getItem('orcapix.entry') || ''; } catch (e) { /* nada */ }
    var srcNew = src && seen !== src; // 같은 탭 새로 고침: GA entry 는 다시 안 보냄
    // src 꼬리표로 길을 정하는 건 첫 화면일 때만(새로 고침해도 같은 첫 화면, 쓰던 화면에서 새로 고치면 그 화면 그대로)
    var goReg = q.get('go') === 'reg' || (REG_SRC.indexOf(src) >= 0 && (first || srcNew)) || h.indexOf('#/pagina') === 0;
    if (srcNew) { gaEv('entry', S.set.prof, { src: src }); if (!S.set.entrySrc) setv('entrySrc', src); try { sessionStorage.setItem('orcapix.entry', src); } catch (e) { /* nada */ } }
    if (location.search) history.replaceState(history.state, '', location.pathname + (location.hash || '')); // ?go·?ref 같은 앱 꼬리표도 지워 새로고침해도 다시 안 함
    // [0101] ?go=novo = 글에서 온 사람은 견적부터(처음이면 직업 한 번만 누름). ?src 는 위에서 이미 셈
    if (q.get('go') === 'novo' && first) { history.replaceState(history.state, '', location.pathname + (S.set.prof ? '#/novo' : '#/prof')); return; }
    if (!goReg) return;
    regFrom = 'link';
    var to = bizPub() ? '#/negocio' : S.set.prof ? '#/pagina' : '#/registro/1';
    history.replaceState(history.state, '', location.pathname + to);
  }
  /** 처음 연 사람(직업도 안 고름): 두 카드 */
  /** [M2.34-1] 무엇을 할까요? — 견적(손님이 승낙한 뒤 일) / 바로 Pix 로 받기(QR 링크) / 영수증만(이미 받은 돈). 처음 쓰는 사람이 '돈 받기'를 하려다 견적 길로 들어가지 않게. */
  function whatNext(where) {
    var c = function (k, ic, tt, sub) { return '<button type="button" class="wl-card wn-' + k + '" data-wn="' + k + '" data-wnw="' + where + '"><span class="wl-ic">' + svgIc(ic, 26) + '</span><span class="wl-tx"><b>' + esc(t(tt)) + '</b><span>' + esc(t(sub)) + '</span></span><span class="wl-go" aria-hidden="true">›</span></button>'; };
    return '<div class="wl-cards wn">' +
      c('orc', '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>', 'wn_orc_t', 'wn_orc_b') +
      c('rec', '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="m9 10 2 2 4-4"/>', 'wn_rec_t', 'wn_rec_b') + '</div>';
  }
  function whatGo(k, where) {
    gaEv('what_next', S.set.prof, { k: k, where: where });
    if (!S.set.prof) { profNext = k; return go('#/prof'); } // 직업부터(품목 목록) → 고른 뒤 이 길로
    if (k === 'cob' || k === 'rec') return startQuick(k);
    go('#/novo');
  }
  var profNext = null;
  function vWelcome() {
    var card = function (k, ic, tt, sub) { return '<button type="button" class="wl-card" data-start="' + k + '"><span class="wl-ic">' + svgIc(ic, 26) + '</span><span class="wl-tx"><b>' + esc(tt) + '</b><span>' + esc(sub) + '</span></span><span class="wl-go" aria-hidden="true">›</span></button>'; };
    app.innerHTML = '<header class="top"><div class="brand">' + logoImg() + '<div><b>OrçaPix</b><span>' + esc(t('tagline')) + '</span></div></div>' + langBtn() + '</header>' +
      '<main class="scroll">' + DK_SLOT + '<h1 class="h1">' + esc(t('wl_title')) + '</h1><p class="mut">' + esc(t('wl_sub')) + '</p><div class="wl-cards">' +
      card('quote', '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>', t('wl_q_t'), t('wl_q_b')) +
      card('reg', '<path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h6v6"/>', t('wl_r_t'), t('wl_r_b')) +
      '</div><p class="mut sm">' + esc(t('onb_note')) + '</p>' + (IOS_HOME ? '<section class="card ios-mv"><b>' + esc(t('ios_mv_t')) + '</b><p class="mut sm">' + esc(t('ios_mv_b')) + '</p><button type="button" class="btn ghost" data-more="restore">' + esc(t('ios_mv_btn')) + '</button></section>' : '') + '</main>'; // [아이폰 1222] 홈 화면 앱은 사파리와 자료가 따로
    dkPlace(); headMount();
  }
  // ---- 등록 4단계 ----
  var REG_STEPS = ['rg_s1', 'rg_s2', 'rg_s3', 'rg_s4'];
  function regBar(n) {
    return '<ol class="rg-bar">' + REG_STEPS.map(function (k, i) { var c = i + 1 < n ? 'done' : i + 1 === n ? 'now' : ''; return '<li class="' + c + '"><span>' + (i + 1 < n ? '✓' : i + 1) + '</span>' + esc(t(k)) + '</li>'; }).join('') + '</ol>';
  }
  /** [M2.22] 등록을 처음 열 때 내 업체에 이미 있던 것(이것만 "채워 뒀어요"). 등록 중에 넣은 것은 채운 게 아님 → 처음 한 번 kv regPre 로 고정 */
  function regPre() {
    if (S.set.regPre) return S.set.regPre;
    var b = biz(), r = { name: !!b.name, wa: !!b.wa, city: !!b.city, profs: !!S.set.prof, logo: !!b.logo };
    setv('regPre', r); return r;
  }
  function regAnyPre(r) { return r.name || r.wa || r.city || r.profs || r.logo; }
  function filledHint(on) { return on ? '<span class="rg-filled">' + svgIc('<path d="M20 6 9 17l-5-5"/>', 14) + esc(t('rg_filled')) + '</span>' : ''; }
  /** [M2.22] 창립 업체 칸 글: 숫자는 서버가 left 를 줄 때만(창립 업체 FOUNDER.showCountAfter 곳 이상) */
  // ---- [M2.23-3] 동네 칸: 두세 글자 → 후보(도시 파일 data/bairros/UF/도시.json = IBGE 2022 바이후·IBGE 지구·OSM + 같은 도시 다른 업체가 넣은 동네),
  // 고르면 칩, 목록에 없으면 "+ '…' 추가", 옆에 "CEP 로 찾기"(ViaCEP — 이 앱의 바깥 호출은 이것 하나, 실패하면 그냥 직접 입력). 공식 이름 우선.
  function hoodSlug(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function hoodKey(s) { return hoodSlug(s).replace(/-/g, ''); }
  var hoodCache = {};
  function hoodList(uf, city) {
    if (!uf || !city) return Promise.resolve([]);
    var k = uf + '/' + hoodSlug(city);
    if (hoodCache[k]) return hoodCache[k];
    var file = tfetch('data/bairros/' + k + '.json', {}, 8000).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { return (j && j.n) || []; }, function () { return []; });
    var peers = Api.hoods(uf, city).then(function (j) { return (j && j.n) || []; }, function () { return []; });
    return (hoodCache[k] = Promise.all([file, peers]).then(function (x) {
      var seen = {}, out = [];
      x[0].concat(x[1]).forEach(function (n) { var kk = hoodKey(n); if (kk && !seen[kk]) { seen[kk] = 1; out.push(n); } });
      return out;
    }));
  }
  // [M2.25-1] 동네 칸 = 보통 글자 칸(전에는 고르면 칸 위 칩). 후보를 누르거나 Enter/다음 → 칸 안에 글자로 들어가고 다음 칸으로.
  // 여러 동네는 "+ 동네 더 넣기"로 칸을 하나 더. 지우고 다시 쓸 수 있음. 바뀔 때마다 save(동네 목록)
  function hoodField(id, hoods) {
    var hs = hoods.length ? hoods : [''], a = (S.set.pubDraft || {}).addr || null;
    return '<div class="hood-list" id="' + id + 'L">' + hs.map(function (x, i) { return hoodRow(id, i, x); }).join('') + '</div>' +
      '<div class="hd-acts"><button type="button" class="link hd-more" id="' + id + 'M"' + (hs.length >= 6 ? ' hidden' : '') + '>' + esc(t('hd_more')) + '</button>' +
      '<button type="button" class="hd-cep-b" id="' + id + 'C">' + svgIc('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>', 16) + esc(t('hd_cep')) + '</button></div>' +
      '<div id="' + id + 'Z">' + (a && a.rua ? hoodAddrHtml(id, a) : '') + '</div>';
  }
  function hoodRow(id, i, v) {
    return '<div class="hood-box"><input' + (i ? '' : ' id="' + id + '"') + ' class="hd-in" data-hi="' + i + '" maxlength="40" autocomplete="off" enterkeyhint="next" value="' + esc(v || '') + '" placeholder="' + esc(t(i ? 'hd_ph2' : 'hd_ph')) + '"><div class="hd-sug"></div></div>';
  }
  /** CEP 로 찾은 주소: 거리(고칠 수 있음)·동네·도시 + 번지·보충(선택) + 공개 페이지에 거리·번지 보이기(기본 끔) */
  function hoodAddrHtml(id, a) {
    return '<div class="hd-addr"><label>' + esc(t('ad_rua')) + '<input id="' + id + 'Ar" maxlength="80" value="' + esc(a.rua || '') + '"></label>' +
      '<div class="hd-where" id="' + id + 'Aw">' + esc([a.bairro, a.city ? a.city + (a.uf ? ' — ' + a.uf : '') : ''].filter(Boolean).join(' · ')) + (a.cep ? ' <span class="mut sm">CEP ' + esc(a.cep) + '</span>' : '') + '</div>' +
      '<div class="row hd-opt"><label>' + esc(t('ad_num')) + ' <small>' + esc(t('opt')) + '</small><input id="' + id + 'An" maxlength="12" inputmode="text" value="' + esc(a.num || '') + '"></label>' +
      '<label class="grow">' + esc(t('ad_comp')) + ' <small>' + esc(t('opt')) + '</small><input id="' + id + 'Ac" maxlength="40" value="' + esc(a.comp || '') + '"></label></div>' +
      '<p class="mut sm">' + esc(t('ad_note')) + '</p>' +
      '<label class="check"><input type="checkbox" id="' + id + 'As"' + (a.show ? ' checked' : '') + '> ' + esc(t('ad_show')) + '</label></div>';
  }
  function hoodSave(a) { var d = pubDraft(); d.hoods = a; setv('pubDraft', d); hoodSync(); }
  function hoodAddrSave(a) { var d = pubDraft(); d.addr = a; setv('pubDraft', d); hoodSync(); }
  function hoodVals(id) {
    var L0 = $('#' + id + 'L'); if (!L0) return null;
    var seen = {}, out = [];
    L0.querySelectorAll('.hd-in').forEach(function (i) { var v = i.value.trim().replace(/\s+/g, ' '); var k = hoodKey(v); if (v.length >= 2 && !seen[k]) { seen[k] = 1; out.push(v); } });
    return out.slice(0, 6);
  }
  /** 칸에 친 채로 "다음"·"등록"을 누를 때: 칸의 글을 그대로 목록으로(공식 이름이 있으면 그것으로) */
  function hoodFlush(id, d) {
    var v = hoodVals(id); if (!v) return false;
    d.hoods = v.map(function (x) { return (S.hoodNow || []).filter(function (n) { return hoodKey(n) === hoodKey(x); })[0] || x; }); return true;
  }
  /** 다음 칸으로(같은 화면·창 안에서 이 칸 다음의 글자 칸). 없으면 키보드를 닫음 */
  function focusNext(el) {
    var root = el.closest('.sheet') || $('#app'), all = [].slice.call(root.querySelectorAll('input:not([type=checkbox]):not([type=file]):not([hidden]), textarea')).filter(function (x) { return x.offsetParent !== null && !x.disabled; });
    var n = all[all.indexOf(el) + 1];
    if (n) { n.focus(); if (n.scrollIntoView) n.scrollIntoView({ block: 'center', behavior: 'smooth' }); } else el.blur();
  }
  function hoodWire(id, where, save, setCity) {
    var L0 = $('#' + id + 'L'); if (!L0) return;
    save = save || hoodSave;
    var list = [];
    var official = function (v) { return list.filter(function (n) { return hoodKey(n) === hoodKey(v); })[0] || v; };
    var load = function (w) { return hoodList(w.uf, w.city).then(function (l) { list = S.hoodNow = l; var ae = document.activeElement; if (ae && ae.classList.contains('hd-in') && L0.contains(ae)) paint(ae); return l; }); }; // 목록이 늦게 오면 치던 칸에 후보를 다시 그림
    load(where());
    var T0 = null, keep = function () { clearTimeout(T0); T0 = setTimeout(function () { var v = hoodVals(id); if (v) save(v); }, 300); };
    var paint = function (inp) {
      var box = inp.parentNode.querySelector('.hd-sug'), raw = inp.value.trim(), q = hoodKey(raw);
      if (q.length < 2 || document.activeElement !== inp) { box.innerHTML = ''; return; }
      if (!where().city && !list.length) { box.innerHTML = '<small class="hd-src hd-nocity">' + esc(t('hd_nocity')) + '</small>'; return; } // [M2.24-1]
      var have = [].slice.call(L0.querySelectorAll('.hd-in')).filter(function (x) { return x !== inp; }).map(function (x) { return hoodKey(x.value); });
      var m = list.map(function (n) {
        var k = hoodKey(n); if (have.indexOf(k) >= 0 || k === q) return null;
        var r = k.indexOf(q) === 0 ? 0 : hoodSlug(n).split('-').some(function (wd) { return wd.indexOf(q) === 0; }) ? 1 : k.indexOf(q) >= 0 ? 2 : 9;
        return r < 9 ? { n: n, r: r } : null;
      }).filter(Boolean).sort(function (a, b) { return a.r - b.r || a.n.length - b.n.length || a.n.localeCompare(b.n, 'pt'); }).slice(0, 6);
      box.innerHTML = m.map(function (x) { return '<button type="button" class="hd-o" data-hdo="' + esc(x.n) + '">' + esc(x.n) + '</button>'; }).join('') +
        (m.length ? '<small class="hd-src">IBGE 2022 · © OpenStreetMap</small>' : ''); // 동네 목록 출처(OSM 은 ODbL — 출처 표시 필요)
    };
    var pick = function (inp, v) { inp.value = v; inp.parentNode.querySelector('.hd-sug').innerHTML = ''; var vv = hoodVals(id); if (vv) save(vv); focusNext(inp); };
    var wireIn = function (inp) {
      inp.addEventListener('input', function () { paint(inp); keep(); });
      inp.addEventListener('focus', function () { paint(inp); });
      inp.addEventListener('blur', function () { setTimeout(function () { var b = inp.parentNode.querySelector('.hd-sug'); if (b && document.activeElement !== inp) b.innerHTML = ''; }, 200); var o = official(inp.value.trim()); if (inp.value.trim() && o !== inp.value.trim()) inp.value = o; keep(); });
      inp.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter') return; e.preventDefault();
        var f = inp.parentNode.querySelector('.hd-o'), v0 = inp.value.trim(), ex = list.some(function (n) { return hoodKey(n) === hoodKey(v0); }); pick(inp, !ex && f && hoodKey(v0).length >= 2 ? f.dataset.hdo : official(v0)); // 이름을 다 쳤으면 그 이름 그대로
      });
      var box = inp.parentNode.querySelector('.hd-sug');
      box.addEventListener('pointerdown', function (e) { e.preventDefault(); }); // 누르는 동안 칸에서 손이 떨어져 키보드가 닫히지 않게
      box.addEventListener('click', function (e) { var o = e.target.closest('[data-hdo]'); if (o) pick(inp, o.dataset.hdo); });
    };
    L0.querySelectorAll('.hd-in').forEach(wireIn);
    var mb = $('#' + id + 'M');
    mb.addEventListener('click', function () {
      var n = L0.querySelectorAll('.hd-in').length; if (n >= 6) return;
      L0.insertAdjacentHTML('beforeend', hoodRow(id, n, '')); var ni = L0.lastElementChild.querySelector('.hd-in'); wireIn(ni); ni.focus();
      if (n + 1 >= 6) mb.hidden = true;
    });
    // CEP 로 찾기 [M2.25-2] 결과(거리·동네·도시·UF)가 칸에 남음. 전에는 동네를 칩으로 넣자마자 화면을 다시 그려 CEP 칸·결과가 지워졌음
    var cb = $('#' + id + 'C'), zb = $('#' + id + 'Z');
    var wireAddr = function (a) {
      var g = function (k) { return $('#' + id + k); };
      var put = function () { a.rua = g('Ar').value.trim(); a.num = g('An').value.trim(); a.comp = g('Ac').value.trim(); a.show = g('As').checked; hoodAddrSave(a); };
      ['Ar', 'An', 'Ac'].forEach(function (k) { g(k).addEventListener('input', put); g(k).addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); focusNext(this); } }); });
      g('As').addEventListener('change', put);
    };
    var a0 = (S.set.pubDraft || {}).addr; if (a0 && a0.rua && $('#' + id + 'Ar')) wireAddr(Object.assign({}, a0));
    cb.addEventListener('click', function () {
      cb.hidden = true;
      zb.innerHTML = '<label class="hd-cep">' + esc(t('hd_cep_l')) + '<input id="' + id + 'Zi" inputmode="numeric" maxlength="9" autocomplete="postal-code" placeholder="00000-000"></label><div class="hint" id="' + id + 'Zh"></div><div id="' + id + 'Za"></div>';
      var zi = $('#' + id + 'Zi'), zh = $('#' + id + 'Zh'); zi.focus();
      zi.addEventListener('input', function () {
        var dg = zi.value.replace(/\D/g, '').slice(0, 8); zi.value = dg.length > 5 ? dg.slice(0, 5) + '-' + dg.slice(5) : dg; zh.textContent = ''; zh.className = 'hint';
        if (dg.length !== 8) return;
        zh.textContent = t('hd_cep_wait');
        var bad = function () { zh.className = 'hint bad'; zh.textContent = t('hd_cep_no2'); var f = L0.querySelector('.hd-in'); if (f) f.focus(); };
        tfetch('https://viacep.com.br/ws/' + dg + '/json/', {}, 8000).then(function (r) { return r.ok ? r.json() : { erro: true }; }).then(function (j) {
          if (!j || j.erro) return bad();
          var w = where();
          if (w.city && hoodKey(w.city) !== hoodKey(j.localidade)) { zh.className = 'hint bad'; zh.textContent = t('hd_cep_other', { c: j.localidade + ' — ' + j.uf }); return; }
          if (!w.city && setCity) setCity(j.localidade, j.uf);
          zh.textContent = '';
          load({ uf: j.uf, city: j.localidade }).then(function () {
            gaEv('hood_cep', S.set.prof);
            if (j.bairro) { var ins = [].slice.call(L0.querySelectorAll('.hd-in')), bn = official(j.bairro); if (!ins.some(function (x) { return hoodKey(x.value) === hoodKey(bn); })) { var e0 = ins.filter(function (x) { return !x.value.trim(); })[0] || ins[0]; e0.value = bn; } var vv = hoodVals(id); if (vv) save(vv); }
            var a = { cep: dg.slice(0, 5) + '-' + dg.slice(5), rua: j.logradouro || '', bairro: j.bairro ? official(j.bairro) : '', city: j.localidade, uf: j.uf, num: '', comp: '', show: false };
            hoodAddrSave(a);
            $('#' + id + 'Za').innerHTML = hoodAddrHtml(id, a); wireAddr(a);
            var an = $('#' + id + (a.rua ? 'An' : 'Ar')); if (an) an.focus();
          });
        }, bad);
      });
    });
  }
  // [M2.24-1] 내 업체·처음 정보 창의 동네 칸 — 자료는 등록과 같은 kv pubDraft.hoods. 등록한 업체면 공개 페이지에도 바로 반영(hoodSync)
  /** [M2.25-3] 부르는 이름(비면 상호). 손님 WhatsApp 첫인사·공개 페이지 "담당"·손님 화면 머리·손님 쪽 알림 글에 씀 */
  function callField(id, v) { return '<label>' + esc(t('call_l')) + '<input id="' + id + '" maxlength="40" value="' + esc(v || '') + '" placeholder="' + esc(t('call_ph')) + '" autocomplete="nickname"></label><span class="mut sm call-h">' + esc(t('call_h')) + '</span>'; }
  function hoodBlock(id) { return '<span class="mut sm hd-lbl">' + esc(t('hd_lbl')) + '</span>' + hoodField(id, pubDraft().hoods); }
  function hoodCity(ct, uf) { var dd = pubDraft(); if (dd.city !== ct) { dd.city = ct; dd.uf = uf; setv('pubDraft', dd); } }
  /** 도시 줄 글만 바꿈(화면을 다시 그리면 쓰던 칸이 지워져서) */
  function cityLabel(sel, ct, uf) { var e = $(sel + ' b'); if (e) { e.textContent = ct + (uf ? ' — ' + uf : '') + ' ›'; e.className = ''; } }
  var hoodSyncT = null;
  function hoodSync() {
    var bp = bizPub(); if (!bp) return;
    clearTimeout(hoodSyncT); hoodSyncT = setTimeout(function () { Api.bizSave(bp.id, bp.key, { data: pubData(pubDraft()) }).catch(function (e) { fail(e, hoodSync); }); }, 1200);
  }
  function founderText(fi) { return t('bz_fd_t2', { max: fi.max }) + (fi.left != null ? ' · ' + t('bz_fd_left', { left: fi.left }) : ''); }
  function founderNo(bp) {
    if (!bp || !bp.founder) return '';
    if (bp.founderNo == null && !S.fdNoAsk) { S.fdNoAsk = 1; Api.bizGet(bp.id, bp.key).then(function (g) { if (g && g.founderNo) setv('bizPub', Object.assign({}, bizPub(), { founderNo: g.founderNo })).then(function () { if (/^#\/(negocio|registro\/5)/.test(curHash())) route(window.scrollY); }); }).catch(function () {}); } // 예전에 등록한 업체: 한 번 물어 둠
    var bn = biz().name;
    return bp.founderNo ? '<b class="fd-no">' + esc(bn ? t('bz_fd_no2', { b: bn, p: koTopic(bn), n: bp.founderNo }) : t('bz_fd_no', { n: bp.founderNo })) + '</b>' : '';
  }
  /** 한국어 은/는 (받침 있으면 은). 라틴 글자는 끝이 모음이면 는 */
  function koTopic(w) {
    var c = String(w || '').trim().slice(-1), k = c.charCodeAt(0) - 0xAC00;
    if (k >= 0 && k < 11172) return k % 28 ? '은' : '는';
    // [1221] 숫자는 한국어로 읽은 끝소리(0 영·1 일·3 삼·6 육·7 칠·8 팔 → 은), 숫자 뒤·대문자 약자의 글자는 글자 이름(L 엘·M 엠·N 엔·R 알 → 은, D 디 → 는)
    var s = String(w || '').trim();
    if (/[0-9]$/.test(c)) return /[013678]$/.test(c) ? '은' : '는';
    var last = (s.match(/[A-Za-zÀ-ÿ]+$/) || [''])[0];
    if (/[0-9]$/.test(s.slice(0, s.length - last.length)) || (last.length <= 3 && last === last.toUpperCase() && /[A-Z]/.test(last))) return /[LMNR]$/i.test(last) ? '은' : '는';
    return /([bklmnp]|ng)$/i.test(last) ? '은' : '는'; // 낱말: Duriup(업)·Shop(숍)·Lab(랩) → 은, Silva·Bake·Pix·Elétrica → 는
  }
  function regFounder() {
    var fi = founderCache;
    if (!fi) { Api.founder().then(function (x) { founderCache = x; var el = $('#rgFd'); if (el) el.outerHTML = regFounder(); }).catch(function () {}); return '<div id="rgFd"></div>'; }
    return fi.open ? '<p id="rgFd" class="rg-fd">' + esc(founderText(fi)) + '</p>' : '<p id="rgFd" class="mut sm fd-end">' + esc(t('bz_fd_closed')) + '</p>';
  }
  /** [M2.25-4] 등록 첫 화면 창립 업체 카드 — 자리 다 차면 없음, 숫자는 서버가 left 를 줄 때(200곳 뒤)만 */
  var FD_IC = '<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>';
  function regFdCard() {
    var fi = founderCache, bp = bizPub();
    if (bp && bp.founder) return '<div id="rgFd" class="fd-card yes"><span class="fd-ic">' + svgIc('<path d="M5 12l5 5 9-10"/>', 22) + '</span><b>' + esc(t('fd_yes')) + '</b></div>';
    if (!fi) { Api.founder().then(function (x) { founderCache = x; var el = $('#rgFd'); if (el) el.outerHTML = regFdCard(); }).catch(function () {}); return '<div id="rgFd"></div>'; }
    if (!fi.open) return '<div id="rgFd"></div>';
    return '<section id="rgFd" class="fd-card"><span class="fd-ic">' + svgIc(FD_IC, 22) + '</span><div class="fd-tx"><b>' + esc(t('fd_card_t', { max: fi.max })) + '</b><ul><li>' + esc(t('fd_card_1', { d: fi.discount || 50 })) + '</li><li>' + esc(t('fd_card_2')) + '</li></ul>' +
      (fi.left != null ? '<span class="fd-left">' + esc(t('bz_fd_left', { left: fi.left })) + '</span>' : '') + '</div></section>';
  }
  function vReg(n) {
    if (bizPub() && n !== 5) return go('#/negocio');
    regStart(regFrom || 'link');
    var b = biz(), d = pubDraft(), h = '', pre = n < 5 ? regPre() : {};
    var head = '<header class="bar"><a class="ib" data-back href="' + (n > 1 && n < 5 ? '#/registro/' + (n - 1) : S.set.prof ? '#/negocio' : '#/') + '" aria-label="' + esc(t('back')) + '">' + ICON.back + '</a>' + logoImg() + '<h1>' + esc(t('bz_reg_t')) + '</h1></header>';
    if (n === 5) { // 끝: 내 페이지 미리 보기
      var bp = bizPub(), p0 = profOf(S.set.prof), url = bp ? Api.pubLink(bp.slug) : '';
      app.innerHTML = '<header class="bar">' + logoImg() + '<h1>' + esc(t('bz_reg_t')) + '</h1></header><main class="scroll pad-b rg rg-done">' +
        '<p class="rg-ok">' + svgIc('<path d="M20 6 9 17l-5-5"/>', 28) + '<b>' + esc(t('rg_done_t')) + '</b></p>' +
        '<section class="card rg-prev"><div class="row" style="gap:12px;align-items:center;flex-wrap:nowrap"><span class="p-logo lg">' + (b.logo ? '<img src="' + esc(b.logo) + '" alt="">' : esc(initials(b.name || '?'))) + '</span><div style="min-width:0"><b>' + esc(b.name || '') + '</b><span class="mut sm" style="display:block">' + esc([p0 ? nm(p0) : '', d.city].filter(Boolean).join(' · ')) + '</span></div></div>' +
        founderNo(bp) + (bp && bp.founder ? '<span class="fd-b">' + esc(t('bz_fd_you', { y: bp.founderYear, d: bp.founderDiscount || 50 })) + '</span>' : '') +
        (url ? '<div class="pub-url"><b>' + esc(url.replace('https://', '')) + '</b></div><a class="btn ghost" href="' + esc(url) + '/" target="_blank" rel="noopener">' + esc(t('bz_view')) + '</a>' : '') + '</section>' +
        '<h2 class="wn-h">' + esc(t('wn_title')) + '</h2>' + whatNext('reg') + // [M2.34-1] 큰 버튼 하나(견적)만 있어서 '돈 받기'도 견적 길로 갔음
        '<a class="link center rg-later" href="#/">' + esc(t('rg_later')) + '</a></main>';
      return;
    }
    if (n === 1) {
      var sel = profsOf();
      h = (S.set.rgTip ? '' : '<div class="rg-tip"><span>' + (regAnyPre(pre) ? '' : '<b>' + esc(t('rg_new')) + '</b> ') + esc(t('rg_tip2')) + '</span><button type="button" class="link" data-rgtip>' + esc(t('tip_ok')) + '</button></div>') +
        (regAnyPre(pre) || !S.set.rgTip ? '' : '<p class="rg-new">' + esc(t('rg_new')) + '</p>') + '<h2 class="rg-q">' + esc(t('rg_q1')) + '</h2><p class="mut sm">' + esc(t('rg_q1_b')) + '</p>' + filledHint(pre.profs) + '<div class="chips rg-profs">' +
        regProfs().map(function (p) { return '<button type="button" class="chip-s' + (sel.indexOf(p.id) >= 0 ? ' on' : '') + '" data-rgprof="' + p.id + '">' + esc(nm(p)) + '</button>'; }).join('') + '</div>';
    } else if (n === 2) {
      h = '<h2 class="rg-q">' + esc(t('rg_q2')) + '</h2><section class="card"><div class="logo-row"><button type="button" class="p-logo lg" id="rgLg" aria-label="' + esc(t('add_logo')) + '">' + (b.logo ? '<img src="' + esc(b.logo) + '" alt="">' : esc(initials(b.name || '?'))) + '</button>' +
        '<div><button type="button" class="pill gray" id="rgLg2">' + esc(b.logo ? t('change_logo') : t('add_logo')) + '</button><span class="mut sm" style="display:block">' + esc(t('rg_logo_auto')) + '</span></div></div>' +
        '<label>' + esc(t('biz_name2')) + '<input id="rgName" maxlength="60" value="' + esc(b.name || '') + '" placeholder="' + esc(t('biz_name_ph')) + '"></label>' + filledHint(pre.name || pre.logo) + callField('rgCall', b.call) + '</section><input type="file" id="rgLgf" accept="image/*" hidden>';
    } else if (n === 3) {
      h = '<h2 class="rg-q">' + esc(t('rg_q3')) + '</h2><section class="card">' +
        '<div class="pick-row" id="rgCity"><span>' + esc(t('city')) + '</span><b class="' + (d.city ? '' : 'teal') + '">' + esc(d.city ? d.city + (d.uf ? ' — ' + d.uf : '') : t('bz_reg_city')) + ' ›</b></div>' + filledHint(pre.city && d.city) +
        '<span class="mut sm">' + esc(t('bz_reg_area')) + '</span>' + hoodField('rgHood', d.hoods) + '</section>';
    } else {
      h = '<h2 class="rg-q">' + esc(t('rg_q4')) + '</h2><p class="mut sm">' + esc(t('rg_q4_b')) + '</p><section class="card"><label>' + esc(t('biz_wa')) + '<input id="rgWa" inputmode="tel" value="' + esc(Inp.phoneText(b.wa || '')) + '" placeholder="(11) 91234-5678" autocomplete="tel-national"></label><div class="hint" id="rgWh"></div>' + filledHint(pre.wa && b.wa) + '</section>' + worksHtml() +
        '<section class="card pub-yn"><b>' + esc(t('bz_pub_y')) + '</b><span class="mut sm">' + esc(t('bz_pub_y_b')) + '</span><b>' + esc(t('bz_pub_n')) + '</b><span class="mut sm">' + esc(t('bz_pub_n_b')) + '</span></section>';
    }
    app.innerHTML = head + '<main class="scroll pad-b rg">' + regBar(n) + (n === 1 ? regFdCard() : regFounder()) + h +
      '<button type="button" class="btn big-b rg-next" data-rgnext="' + n + '">' + esc(n === 4 ? t('bz_reg_go') : t('rg_next')) + '</button></main>';
    $('main.rg').addEventListener('input', function () { this.querySelectorAll('.err').forEach(function (x) { x.remove(); }); }); // 고쳐 쓰기 시작하면 칸 아래 안내를 지움
    var deb = function (fn) { var h2; return function () { clearTimeout(h2); h2 = setTimeout(fn, 400); }; };
    if (n === 2) {
      var rc = $('#rgCall'), rn = $('#rgName'); rc.addEventListener('input', deb(function () { setBiz({ call: rc.value.trim() }); })); // [M2.25-3]
      rn.addEventListener('input', deb(function () { setBiz({ name: rn.value.trim() }); var lg = $('#rgLg'); if (lg && !biz().logo) lg.textContent = initials(rn.value || '?'); }));
      $('#rgLgf').addEventListener('change', function () { var f = this.files[0]; if (f) cropLogo(f, function (url) { setBiz({ logo: url }).then(function () { vReg(2); }); }); });
    }
    if (n === 3) hoodWire('rgHood', function () { var dd = pubDraft(); return { uf: dd.uf, city: dd.city }; }, function (v) { setv('pubDraft', Object.assign(pubDraft(), { hoods: v })); },
      function (ct, uf) { setv('pubDraft', Object.assign(pubDraft(), { city: ct, uf: uf })); setBiz({ city: ct, uf: uf }); cityLabel('#rgCity', ct, uf); });
    if (n === 4) { var bw = $('#rgWa'); Inp.phoneMask(bw, function (v) { phoneHint($('#rgWh'), v); }); bw.addEventListener('input', deb(function () { var e = Inp.phoneE164(bw.value); if (e || !bw.value) setBiz({ wa: e }); })); }
  }
  function regNext(n, btn) {
    var b = biz(), d = pubDraft();
    if (n === 1) { if (!profsOf().length) return fieldErr($('.rg-profs'), t('rg_need_prof')); setv('pubDraft', Object.assign(d, { profs: profsOf().slice(0, 3) })); return go('#/registro/2'); }
    if (n === 2) { var nmv = ($('#rgName').value || '').trim(); if (nmv.length < 2) return fieldErr($('#rgName'), t('rg_need_name')); return setBiz({ name: nmv, call: ($('#rgCall').value || '').trim() }).then(function () { go('#/registro/3'); }); }
    if (n === 3) { if (!d.city) { fieldErr($('#rgCity'), t('bz_need_city')); return $('#rgCity').click(); /* [M2.34] 큰 버튼이 도시 고르기보다 눈에 띔 → 누르면 도시 창을 바로 엶 */ } hoodFlush('rgHood', d); setv('pubDraft', d); return go('#/registro/4'); }
    var e = Inp.phoneE164($('#rgWa').value); if (!e) return fieldErr($('#rgWa'), t('bz_need_wa2'));
    if ($('#wkIn') && $('#wkIn').value.trim()) setv('pubDraft', Object.assign(pubDraft(), { works: worksAdd($('#wkIn').value) }));
    btn.disabled = true;
    setBiz({ wa: e, city: b.city || d.city, uf: b.uf || d.uf }).then(function () {
      return Api.bizCreate(pubData(pubDraft()), S.set.refBy);
    }).then(function (r) {
      gaEv('register_finish', S.set.prof, { from: regFrom || 'link' });
      return setv('bizPub', { id: r.id, key: r.key, slug: r.slug, published: true, founder: r.founder, founderYear: r.founderYear, founderNo: r.founderNo, founderDiscount: r.founderDiscount, slugChanged: false, invites: 0 }).then(function () { setv('bizAsked', 'reg'); go('#/registro/5'); /* [M2.34] 끝 화면이 '등록했어요' 를 크게 말함 — 알림이 세 갈래 카드를 가렸음 */ });
    }, function (er) { btn.disabled = false; fail(er, function () { regNext(4, btn); }); });
  }
  app.addEventListener('click', function (e) {
    var s = e.target.closest('[data-start]');
    if (s) { if (s.dataset.start === 'reg') { regFrom = 'home'; return go('#/registro/1'); } if (s.dataset.start === 'pix') return whatGo('cob', 'welcome'); return go('#/prof'); }
    var wn = e.target.closest('[data-wn]'); if (wn) return whatGo(wn.dataset.wn, wn.dataset.wnw); // [M2.34-1]
    if (!/^#\/registro/.test(location.hash)) return;
    var pr = e.target.closest('[data-rgprof]');
    if (pr) {
      var id = pr.dataset.rgprof, ps = profsOf().slice(), i = ps.indexOf(id);
      var add = function (pid) { if (ps.indexOf(pid) < 0) ps.push(pid); if (ps.length > 3) ps.shift(); setv('profs', ps); if (!S.set.prof || ps.indexOf(S.set.prof) < 0) setv('prof', ps[0]); gaEv('prof_select', pid); vReg(1); };
      if (i >= 0) { ps.splice(i, 1); setv('profs', ps); setv('prof', ps[0] || null); return vReg(1); }
      if (id === 'outro') return otherProfSheet(function (pid) { closeSheet(); add(pid); });
      return add(id);
    }
    if (e.target.closest('[data-rgtip]')) { setv('rgTip', true); var tp = $('.rg-tip'); if (tp) tp.remove(); return; }
    if (e.target.closest('#rgLg,#rgLg2')) return $('#rgLgf').click();
    var b = biz(), d = pubDraft();
    if (e.target.closest('#rgCity')) return citySheet(d.uf || b.uf || Inp.ufOfPhone(b.wa) || 'SP', d.city, function (ct, uf) { setv('pubDraft', Object.assign(d, { city: ct, uf: uf })); setBiz({ city: ct, uf: uf }).then(function () { closeSheet(); vReg(3); }); });
    var nx = e.target.closest('[data-rgnext]'); if (nx) return regNext(+nx.dataset.rgnext, nx);
    if (e.target.closest('[data-rgq]')) gaEv('reg_first_quote', S.set.prof);
  });

  // ---------- rotas ----------
  function navTo(k, h) { k.navTab(h); fwdOff = false; navI = k.navState().i; }
  // ======================= [1229 KIL] 쉽게 — 새 문서는 한 화면: 누구 · 무엇 · 얼마 (약속한 내용은 접힘) =======================
  function lineKey(d) { return clientKey(d.client || {}); }
  /** 단골 = 이 손님에게서 돈을 받은 적이 있음 */
  function isRegular(d) { var k = lineKey(d); return !!d.client.nick && S.docs.some(function (x) { return x.id !== d.id && x.client && x.client.nick && clientKey(x.client) === k && x.paidAll; }); }
  /** 눌려 있을 것: 그 손님에게 지난번 고른 것, 처음 손님이면 이 직업에서 지난번 고른 것. 달력에서 고른 옛 날짜는 안 가져옴 */
  function dealFor(d) {
    var k = lineKey(d), mine = d.client.nick ? S.docs.filter(function (x) { return x.id !== d.id && !x.isNew && x.client && x.client.nick && clientKey(x.client) === k; }).sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); })[0] : null;
    var v = Deal.copy(mine ? mine.deal : (S.set.dealLast || {})[d.prof]);
    if (v.when === 'date') v.when = ''; v.date = ''; v.note = '';
    return v;
  }
  function simpleChips() {
    var p = profOf(E.prof) || { items: [] }, seen = {}, out = [];
    var add = function (i) { if (i && !seen[i.id]) { seen[i.id] = 1; out.push(i); } };
    E.lines.forEach(function (l) { add(findItem(E.prof, l.id) || { id: l.id, name: l.name, names: l.names }); });
    ((S.set.recent || {})[E.prof] || []).forEach(function (id) { add(findItem(E.prof, id)); });
    ((S.set.custom || {})[E.prof] || []).slice().reverse().forEach(add);
    p.items.forEach(function (i) { if (!i.material) add(i); });
    return out.slice(0, Math.max(6, E.lines.length));
  }
  function dealInner() {
    var L = lang, T = Deal.L(L), x = E.deal, inc = Deal.incFor(E.prof);
    var chip = function (a, v, on, label) { return '<button type="button" class="chip-s v2c' + (on ? ' on' : '') + '" aria-pressed="' + on + '" ' + a + '="' + v + '">' + esc(label) + '</button>'; };
    return '<span class="v2-l">' + esc(T.when) + '</span><div class="chips">' + ['today', 'tomorrow', 'week', 'date'].map(function (k) { return chip('data-dw', k, x.when === k, T[k]); }).join('') + '</div>' +
      (x.when === 'date' ? '<input type="date" id="v2date" value="' + esc(x.date) + '" min="' + isoDay(Date.now()) + '" aria-label="' + esc(T.date) + '">' : '') +
      '<span class="v2-l">' + esc(T.money) + '</span><div class="chips">' + ['end', 'half', 'all'].map(function (k) { return chip('data-dm', k, x.money === k, T[k]); }).join('') + '</div>' +
      (inc.length ? '<span class="v2-l">' + esc(T.inc) + '</span><div class="chips">' + inc.map(function (k) { return chip('data-di', k, x.inc.indexOf(k) >= 0, T[k]); }).join('') + '</div>' : '') +
      '<label class="v2-l">' + esc(T.note) + '<input id="v2note" maxlength="120" value="' + esc(x.note) + '" placeholder="' + esc(t('v2_note_ph')) + '"></label>';
  }
  function dealLine() { var s = Deal.line(lang, E.deal); return s || t('v2_deal_none'); }
  function v2Foot() {
    var tt = totals(E), direct = Deal.empty(E.deal) && isRegular(E);
    var hint = $('#v2direct'); if (hint) hint.hidden = !direct;
    var tot = $('#v2tot'); if (tot) tot.textContent = brl(tt.total);
    var sum = $('#v2sum'); if (sum) sum.textContent = dealLine();
  }
  var v2Seen = null;
  function vSimple() {
    var keep = v2Seen === E.id ? window.scrollY : 0; v2Seen = E.id;
    if (!E.deal) E.deal = Deal.blank();
    if (E.kind !== 'orc') E.kind = 'orc'; // 바로 Pix(cob) 를 고칠 때도 같은 화면 — 보낼 때 다시 정함
    persistE();
    var d = E, k = d.client.nick ? lineKey(d) : null, seenK = false;
    var recent = allClients().slice(0, 4).map(function (c) { var on = !!k && clientKey(c) === k; if (on) seenK = true; return { c: c, on: on }; });
    if (k && !seenK) recent.unshift({ c: d.client, on: true });
    S.v2Recent = recent;
    var chips = simpleChips(), on = {}; d.lines.forEach(function (l) { on[l.id] = 1; });
    var one = d.lines.length === 1;
    var priceRow = function (l, i) {
      return '<label class="v2-amt' + (one ? ' big' : '') + '"><span>' + esc(one ? t('v2_how') : PdfDoc.lineName(l, lang)) + (l.qty !== 1 ? ' × ' + String(l.qty).replace('.', ',') : '') + '</span><span class="v2-rs">R$<input class="v2-price" data-i="' + i + '" value="' + (l.price ? money(l.price) : '') + '" placeholder="0,00" inputmode="decimal" autocomplete="off"></span></label>';
    };
    var coupons = (S.set.coupons || []).filter(couponValid);
    app.innerHTML = '<header class="bar"><a class="ib" data-back href="#/" aria-label="' + esc(t('back')) + '">' + ICON.back + '</a>' + logoImg() + '<h1>' + esc(t(d.isNew ? 'v2_new' : 'edit')) + '</h1>' + helpBtn('novo') + '</header><main class="scroll pad-b v2">' +
      '<section class="v2-s" id="v2who"><span class="v2-h">' + esc(t('v2_who')) + '</span><div class="chips">' + recent.map(function (r, i) { return '<button type="button" class="chip-s v2c' + (r.on ? ' on' : '') + '" data-vc="' + i + '">' + esc(r.c.nick) + '</button>'; }).join('') +
      '<button type="button" class="chip-s v2c" data-vnew="1">' + esc(t('v2_newcli')) + '</button></div></section>' +
      '<section class="v2-s" id="v2what"><span class="v2-h">' + esc(t('v2_what')) + '</span><div class="chips">' + chips.map(function (i) { return '<button type="button" class="chip-s v2c' + (on[i.id] ? ' on' : '') + '" aria-pressed="' + !!on[i.id] + '" data-vi="' + esc(i.id) + '">' + esc(nm(i) || i.name) + '</button>'; }).join('') +
      '<button type="button" class="chip-s v2c" data-vmore="1">' + esc(t('v2_other')) + '</button></div></section>' +
      '<section class="v2-s" id="v2amt">' + (d.lines.length ? d.lines.map(priceRow).join('') : '<p class="mut sm">' + esc(t('v2_amt_after')) + '</p>') + '</section>' +
      '<details class="card v2-deal" id="v2deal"' + (d._open ? ' open' : '') + '><summary><span><b>' + esc(Deal.L(lang).title) + '</b><small id="v2sum">' + esc(dealLine()) + '</small></span><i>' + esc(t('v2_change')) + '</i></summary><div id="v2dealIn">' + dealInner() + '</div></details>' +
      '<p class="v2-direct" id="v2direct" hidden>' + esc(t('v2_direct')) + '</p>' +
      '<details class="v2-more" id="v2moreD"' + (d._more ? ' open' : '') + '><summary>' + esc(t('v2_more')) + '</summary>' +
      '<label class="v2-l">' + esc(t('v2_lang')) + '<select id="v2lang">' + ['pt', 'en', 'es', 'ko', 'zh'].map(function (l) { return '<option value="' + l + '"' + (docLang(d) === l ? ' selected' : '') + '>' + esc((DOC_T[l] || DOC_T.pt).name) + '</option>'; }).join('') + '</select></label>' +
      '<button type="button" class="btn ghost" data-vdisc="1">' + esc(t('discount')) + (d.discount ? ': ' + (d.discountType === 'percent' ? d.discount + '%' : brl(d.discount)) : '') + '</button>' +
      (coupons.length ? '<button type="button" class="btn ghost" data-vcp="1">' + esc(t('coupon')) + (d.coupon ? ': ' + esc(d.coupon.code) : '') + '</button>' : '') +
      '</details></main>' +
      '<footer class="foot v2-foot"><div><span class="mut sm">' + esc(t('total')) + '</span><b class="tot" id="v2tot"></b></div><button type="button" class="btn" data-vsend="1">' + esc(t('v2_send')) + '</button></footer>';
    v2Bind(); v2Foot();
    if (keep) window.scrollTo(0, keep);
  }
  function v2Bind() {
    $$('.v2-price').forEach(function (i) { var cents = Inp.moneyMask(i); i.addEventListener('input', function () { var l = E && E.lines[+i.dataset.i]; if (!l) return; l.price = cents(); persistE(); v2Foot(); }); });
    var note = $('#v2note'); if (note) note.addEventListener('input', function () { E.deal.note = note.value; persistE(); v2Foot(); });
    var dt = $('#v2date'); if (dt) dt.addEventListener('change', function () { E.deal.date = dt.value; persistE(); v2Foot(); });
    var lg = $('#v2lang'); if (lg) lg.addEventListener('change', function () { E.lang = lg.value; persistE(); });
    var dd = $('#v2deal'); if (dd) dd.addEventListener('toggle', function () { if (E) E._open = dd.open; });
    var md = $('#v2moreD'); if (md) md.addEventListener('toggle', function () { if (E) E._more = md.open; });
    // [1229 실기기] 펼친 내용이 아래 보내기 막대 뒤에 숨어 "눌러도 그대로"로 보였음 → 손으로 펼치면 그 칸을 위로 올림
    [dd, md].forEach(function (x) { if (x) x.querySelector('summary').addEventListener('click', function () { if (!x.open) setTimeout(function () { x.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 80); }); });
  }
  function v2SetClient(c) {
    E.client = { nick: c.nick, phone: c.phone || '' }; delete E.lang; E.deal = dealFor(E); vSimple();
  }
  function v2Send() {
    if (!E.client.nick) return fieldErr($('#v2who'), t('v2_need_who'));
    if (!E.lines.length) return fieldErr($('#v2what'), t('v2_need_what'));
    if (!totals(E).total) return fieldErr($('#v2amt'), t('v2_need_amt'));
    if (E.deal.when === 'date' && !E.deal.date) { E._open = true; vSimple(); return fieldErr($('#v2date'), t('v2_need_date')); }
    var x = E.deal; x.date = Deal.dateOf(x.when, x.date);
    var last = Object.assign({}, S.set.dealLast); last[E.prof] = Deal.copy(x); setv('dealLast', last);
    var pr = Object.assign({}, S.set.prices); E.lines.forEach(function (l) { if (l.price) pr[l.id] = l.price; }); setv('prices', pr);
    var direct = Deal.empty(x) && isRegular(E); // [KIL 1229] 금액만 보내는 단골 = 좋아요 없이 바로 Pix
    E.kind = direct ? 'cob' : 'orc'; E.depositPct = direct ? 0 : Deal.pct(x.money);
    delete E._open; delete E._more; v2Seen = null;
    var fin = finishEdit(); if (!fin) return;
    saveDoc(fin).then(function () { go('#/d/' + fin.id); setTimeout(function () { send(getDoc(fin.id)); }, 60); });
  }
  app.addEventListener('click', function (e) {
    if (!E || !E.v2 || !/^#\/(novo|editar)/.test(location.hash)) return;
    var b = e.target.closest('[data-vc],[data-vnew],[data-vi],[data-vmore],[data-dw],[data-dm],[data-di],[data-vdisc],[data-vcp],[data-vsend]'); if (!b) return;
    var v = b.dataset;
    if (v.vc != null) return v2SetClient(S.v2Recent[+v.vc].c);
    if (v.vnew) return clientSheet();
    if (v.vi) { var i = E.lines.findIndex(function (l) { return l.id === v.vi; }); if (i >= 0) E.lines.splice(i, 1); else addLine(findItem(E.prof, v.vi)); return vSimple(); }
    if (v.vmore) return addItemSheet();
    if (v.vdisc) return discountSheet();
    if (v.vcp) return docCouponSheet();
    if (v.vsend) return v2Send();
    var x = E.deal;
    if (v.dw) x.when = x.when === v.dw ? '' : v.dw;
    if (v.dm) x.money = x.money === v.dm ? '' : v.dm;
    if (v.di) { var j = x.inc.indexOf(v.di); if (j >= 0) x.inc.splice(j, 1); else { x.inc.push(v.di); var other = v.di === 'mat' ? 'matx' : v.di === 'matx' ? 'mat' : ''; if (other) x.inc = x.inc.filter(function (k) { return k !== other; }); } }
    persistE(); $('#v2dealIn').innerHTML = dealInner(); v2Bind_in(); v2Foot();
  });
  function v2Bind_in() {
    var note = $('#v2note'); if (note) note.addEventListener('input', function () { E.deal.note = note.value; persistE(); v2Foot(); });
    var dt = $('#v2date'); if (dt) dt.addEventListener('change', function () { E.deal.date = dt.value; persistE(); v2Foot(); });
  }

  /** 단골에게 다시: 지난 것을 그대로 불러 금액만 고쳐 보냄 */
  function againList() {
    var seen = {}, out = [];
    S.docs.filter(function (d) { return d.paidAll && !d.isNew && !d.gone && !isPractice(d) && d.client && d.client.nick && d.lines.length && d.kind !== 'rec'; })
      .sort(function (a, b) { return (b.paidAt || b.updatedAt || 0) - (a.paidAt || a.updatedAt || 0); })
      .forEach(function (d) { var k = lineKey(d); if (!seen[k] && out.length < 3) { seen[k] = 1; out.push(d); } });
    return out;
  }
  function again(src) {
    var n = newDoc('orc'); n.v2 = true; n.prof = src.prof; n.profChosen = true;
    n.client = { nick: src.client.nick, phone: src.client.phone || '' }; n.lines = copy(src.lines); if (src.lang) n.lang = src.lang;
    n.deal = Deal.copy(src.deal); if (n.deal.when === 'date') n.deal.when = ''; n.deal.date = ''; n.deal.note = '';
    E = n; go('#/editar/' + n.id);
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-again]'); if (b) again(getDoc(b.dataset.again)); });

  /** 새 문서의 화면: 지금 할 일 큰 단추 하나 · 약속한 내용 · 지난 기록은 접음 */
  function vDetailV2(d) {
    var tt = totals(d), x = ns(d), T = Deal.L(lang);
    var hist = (d.history || []).slice().sort(function (a, b) { return b.at - a.at; }).slice(0, 8);
    var wasNew = !!d.unread, seen0 = d.seenAt || 0;
    if (wasNew) { d.unread = false; d.seenAt = Date.now(); DB.put('docs', d); inboxRead(d.id); }
    var rows = Deal.rows(lang, d.deal);
    app.innerHTML = '<header class="bar"><a class="ib" data-back href="#/docs" aria-label="' + esc(t('back')) + '">' + ICON.back + '</a>' + logoImg() + '<div class="ttl"><h1>' + esc(d.client.nick || '—') + '</h1><span>' + brl(tt.total) + ' · nº ' + esc(d.num) + '</span></div>' + helpBtn('docs') + '</header><main class="scroll pad-b">' +
      nowCard(Object.assign({}, d, { unread: wasNew }), x, { news: true, seen: true }) +
      '<section class="card v2-sum"><div class="row-b"><b>' + esc(rows.length ? T.title : t('d_items')) + '</b><b>' + brl(tt.total) + '</b></div>' +
      d.lines.map(function (l) { return '<div class="row-b sm-row"><span>' + esc(PdfDoc.lineName(l, lang)) + (l.qty !== 1 ? ' × ' + String(l.qty).replace('.', ',') : '') + '</span><span>' + money(Calc.lineAmount(l.qty, l.price)) + '</span></div>'; }).join('') +
      rows.map(function (r) { return '<div class="row-b sm-row"><span class="mut">' + esc(r[0]) + '</span><span>' + esc(r[1]) + '</span></div>'; }).join('') + '</section>' +
      (hist.length ? '<details class="dt-more"><summary class="pill gray">' + esc(t('v2_hist')) + '</summary><section class="card hist">' + hist.map(function (e) { return histRow(e, seen0); }).join('') + '</section></details>' : '') +
      '<div class="v2-acts">' + (x.st === 'paid' || x.st === 'canceled' ? '' : '<button type="button" class="btn ghost" data-dact="edit">' + esc(t('v2_edit')) + '</button>') +
      (d.client.nick && x.st !== 'canceled' ? '<button type="button" class="btn ghost" data-dact="send">' + esc(t('send_again')) + '</button>' : '') +
      (x.st === 'paid' || x.st === 'canceled' ? '<button type="button" class="btn ghost" data-again="' + d.id + '">' + esc(t('v2_again_btn')) + '</button>' : '') + // [1230] 끝난 문서에서만 '같은 내용으로 새로' — 진행 중엔 '다시 보내기' 하나
      '<button type="button" class="link red" data-dact="del">' + esc(t('d_delete')) + '</button></div></main>';
  }

  function go(h) { closeAnySheet(); if (curHash() === h) { route(); return; } var o = curHash(), k = KN(); if (k) navTo(k, h); history.replaceState(history.state, '', h); leaving(o, h); route(0); }
  function route(scrollY) {
    if (!S.cat) return; // ainda carregando (a troca de # chega antes do catálogo)
    closeSheet();
    var h = location.hash || '#/', m;
    if (h !== fastHash) { fastHash = h; fastFrom = Date.now(); } // [0101]
    if (!/^#\/(novo|editar)/.test(h)) { clearTimeout(nhT); $$('.nh-tip').forEach(function (x) { x.remove(); }); } // [1226] "보내세요" 말풍선이 견적을 떠난 뒤 다른 화면에 남던 것
    if ((m = h.match(/^#\/registro\/([1-5])/))) return vReg(+m[1]); // [M2.21] 등록 4단계 + 끝
    if (h === '#/prof') return vOnboard(); // [1225] 고른 뒤 뒤로 오면 다시 고르기(전에는 첫 화면이 두 번 나왔음) // [M2.21] "견적 보내기" 카드 → 직업 고르기
    if (!S.set.prof && h.indexOf('#/mais') !== 0 && h.indexOf('#/negocio') !== 0) return vWelcome(); // [M2.21] 처음: 두 카드
    if (h === '#/' || h === '') vHome();
    else if (h.indexOf('#/novo') === 0) {
      // [M2.7-1·2] sempre vazio e com número novo; continuar um rascunho só pela faixa "Continuar orçamento" do Início
      var q = new URLSearchParams(h.split('?')[1] || '');
      E = newDoc(q.get('kind') || 'orc'); if (E.kind === 'orc') E.v2 = true; // [1229]
      if (q.get('prof') && profOf(q.get('prof'))) { E.prof = q.get('prof'); E.profChosen = true; setv('prof', E.prof); }
      if (q.get('c')) E.client = { nick: q.get('c'), phone: q.get('p') || '' }; // só nome e telefone; itens vazios
      if (E.kind !== 'orc') initKind(E);
      if (E.v2) E.deal = dealFor(E);
      history.replaceState(history.state, '', '#/editar/' + E.id); if (KN()) KN().navReplace('#/editar/' + E.id);
      vEdit(E.id);
      h = '#/editar/' + E.id;
    }
    else if ((m = h.match(/^#\/editar\/(\w+)/))) { if (dead(h)) return go('#/'); vEdit(m[1]); }
    else if ((m = h.match(/^#\/d\/(\w+)/))) { vDetail(m[1]); syncSoon(); }
    else if ((m = h.match(/^#\/doc\/(\w+)/))) vDoc(m[1]);
    else if ((m = h.match(/^#\/r\/(\w+)/))) { vResp(m[1]); syncSoon(); }
    else if (h.indexOf('#/docs') === 0) { vDocs(); if (h.indexOf('find') > 0) { var qi = $('#q'); if (qi) qi.focus(); } }
    else if ((m = h.match(/^#\/ct\/(m|d)\/(\w+)/))) vCt(m[1], m[2]);
    else if (h === '#/pagina') vPub(); // [M2.18]
    else if (h.indexOf('#/negocio') === 0) vBiz();
    else if (h.indexOf('#/cupons') === 0) vCoupons();
    else if (h === '#/clientes') vClients();
    else if (h === '#/mais') vMore();
    else vHome();
    if (/^#\/(novo|editar)/.test(h)) bindKindCard();
    setTimeout(guideTick, 30); // [M2.15] guia da 1ª proposta
    var i = $('#pad'); if (i) initPad(i);
    bellMount(); barFix();
    window.scrollTo(0, scrollY || 0); // voltar = mesma posição
  }

  // ---------- eventos ----------
  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-qkhow],[data-del],[data-act],[data-kind],[data-add],[data-q],[data-dep],[data-f],[data-prof],[data-more],[data-quick],[data-days],[data-pay],[data-eprof],[data-wadoc],[data-pstep],[data-dlang],[data-ne],[data-trn]');
    if (!el) return;
    if (el.dataset.qkhow) { E.qkHow = el.dataset.qkhow; persistE(); return vEdit(E.id); }
    if (el.dataset.pstep) { if (!E) E = newDoc(); E.prof = el.dataset.pstep; E.profChosen = true; setv('prof', E.prof); if (E.v2) E.deal = dealFor(E); return vEdit(E.id); }
    if (el.dataset.dlang) { var dd = getDoc(location.hash.split('/')[2]); return setDocLang(dd, el.dataset.dlang).then(route); }
    if (el.dataset.ne) { var dn = getDoc(location.hash.split('/')[2]); return nameEditSheet(dn, +el.dataset.ne, docLang(dn)); }
    if (el.hasAttribute('data-trn')) return translateNote(el, el.dataset.trn);
    if (el.dataset.eprof) { E.prof = el.dataset.eprof; setv('prof', E.prof); return vEdit(E.id); }
    if (el.dataset.wadoc) { e.preventDefault(); return send(getDoc(el.dataset.wadoc)); }
    var d, a = el.dataset.act;
    if (el.dataset.prof) {
      var start = function (id) { setv('prof', id); setv('profs', [id]); gaEv('prof_select', id); if (E && E.isNew) E.prof = id; var pn = profNext; profNext = null; if (pn === 'cob' || pn === 'rec') return startQuick(pn); go('#/novo'); };
      if (el.dataset.prof === 'outro') return otherProfSheet(start); // [M2.3-4] "Outro" pede o nome da profissão
      return start(el.dataset.prof);
    }
    if (el.dataset.kind) { var nk = el.dataset.kind; if (nk !== 'orc' && E.kind !== nk && E.isNew && !E.from) return kindSheet(nk); E.kind = nk; initKind(E); return vEdit(E.id); }
    if (el.dataset.add) { addLine(findItem(E.prof, el.dataset.add)); return vEdit(E.id); }
    if (el.dataset.q) {
      var li = E.lines[+el.closest('.line').dataset.i];
      if (+el.dataset.q < 0 && li.qty <= 1) return delLine(E.lines.indexOf(li)); // − no 1 = apagar (com desfazer)
      li.qty = Math.round((li.qty + +el.dataset.q) * 1000) / 1000;
      return vEdit(E.id);
    }
    if (el.dataset.del != null && el.hasAttribute('data-del')) { var di = +el.dataset.del, dl = E.lines[di]; return ask(t('del_item_q', { n: dl ? PdfDoc.lineName(dl, lang) : '' }), t('del_btn'), true).then(function (y) { if (y) delLine(di); }); } // [M2.28-7] 삭제 = 한 번 묻기
    if (el.dataset.dep != null && el.dataset.dep !== undefined && el.hasAttribute('data-dep')) { E.depositPct = +el.dataset.dep; return vEdit(E.id); }
    if (el.dataset.f) { docFilter = el.dataset.f; return vDocs(); }
    if (el.dataset.days) { $$('#dur button').forEach(function (b) { b.classList.toggle('on', b === el); }); return; }
    if (el.dataset.pay) { $$('#pay button').forEach(function (b) { b.classList.toggle('on', b === el); }); return; }
    if (el.dataset.more) return moreAct(el.dataset.more);
    if (el.dataset.quick) return quickAct(el.dataset.quick);
    switch (a) {
      case 'lang': return langSheet();
      case 'newq': return profPop();
      case 'bell': return bellSheet();
      case 'pushOn': return pushOn();
      case 'pushTest': return pushTest(el);
      case 'pushLater': setv('pushCard', 'no'); route(); return toast('info', t('push_later_t'));
      case 'pubSave': return pubSave(el);
      case 'pubInvite': return invite();
      case 'pubInsta': return pubShare('insta');
      case 'pubWabiz': return pubShare('wabiz');
      case 'pubCopy': { var bpc = bizPub(); return copyText(Api.pubLink(bpc.slug) + '/').then(function () { toast('ok', t('bz_copied')); }); }
      case 'pubToggle': return pubToggle();
      case 'pubSlug': return pubSlugSheet();
      case 'quickRec': return startQuick(); // [M2.17] antes: recChoice() (perguntava primeiro se já recebeu)
      case 'qkCob': return quickFinish('cob');
      case 'qkRec': return quickFinish('rec');
      case 'pracClear': return practiceClear();
      case 'skipContract': return skipContract(getDoc(location.hash.split('/')[2]));
      case 'repeatLast': var lf = lastFor(E); if (lf) { E.lines = copy(lf.lines); E.prof = lf.prof || E.prof; E.profChosen = true; toast('ok', t('repeated')); } return vEdit(E.id);
      case 'signSaved': return ownerSign(getDoc(location.hash.split('/')[2]), true);
      case 'signDraw': drawSig = true; return route();
      case 'remindSign': return remindSign(getDoc(location.hash.split('/')[2]));
      case 'sigDraw': return sigSheet();
      case 'client': delete E.afterCli; delete E.sendAfterCli; delete E.pvAfterCli; return clientSheet(); // 손님 칸을 직접 누르면 '이어서 보내기' 없음
      case 'prof': return profSheet(function (v) { E.prof = v; setv('prof', v); vEdit(E.id); });
      case 'price': return priceSheet(+el.closest('.line').dataset.i);
      case 'qty': return priceSheet(+el.closest('.line').dataset.i);
      case 'allitems': return addItemSheet(false);
      case 'custom': return customSheet(false);
      case 'materials': if (e.target.closest('.line')) return; return addItemSheet(true);
      case 'discount': return discountSheet();
      case 'valid': return validSheet();
      case 'coupon': return docCouponSheet();
      case 'newClient': return newClientSheet();
      case 'importClients': return importSheet();
      case 'sendNow':
        if (!E.lines.length) return fieldErr($('.add-big'), t('need_item'));
        if (!E.client.nick) { delete E.pvAfterCli; E.sendAfterCli = true; return clientSheet(); } // [M2.34] 손님을 안 골랐으면 버튼이 꺼져 있어 누를 것이 없었음 → 손님 창 → 고르면 바로 보내기
        var fin2 = finishEdit(); if (!fin2) return;
        return saveDoc(fin2).then(function () { go('#/doc/' + fin2.id); setTimeout(function () { send(getDoc(fin2.id)); }, 60); });
      case 'notes': return notesSheet();
      case 'toPdf': // [1226 검증실 o13] 이름·품목이 없으면 단추가 꺼져 있어 눌러도 아무 일이 없었음 → 그 칸으로 데려가 까닭 한 줄, 이름을 넣으면 이어서 미리 보기
        if (!E.lines.length) return fieldErr($('.add-big'), t('need_item'));
        if (!E.client.nick) { delete E.sendAfterCli; delete E.afterCli; E.pvAfterCli = true; clientSheet(); return fieldErr($('#cn'), t('pv_need_cli')); }
        var fin = finishEdit(); if (!fin) return;
        return saveDoc(fin).then(function () { go('#/doc/' + fin.id); toast('ok', t('t_doc_saved', { k: t('k_' + fin.kind), n: fin.num })); });
      case 'discard':
        return ask(t('discard_confirm'), t('discard'), true).then(function (y) {
          if (!y) return; d = E; E = null; setv('editbuf', null);
          return DB.del('docs', d.id).then(function () { S.docs = S.docs.filter(function (x) { return x.id !== d.id; }); backTo('#/'); toast('ok', t('t_discarded')); });
        });
      case 'addPix': return addPixFlow();
      case 'edit': d = getDoc(location.hash.split('/')[2]); E = copy(d); return go('#/editar/' + d.id);
      case 'send': return send(getDoc(location.hash.split('/')[2]));
      case 'sharePdf': return sharePdf(getDoc(location.hash.split('/')[2]));
      case 'docmenu': return docMenu(getDoc(location.hash.split('/')[2]));
      case 'refresh': return refreshNow(el);
      case 'sendSchedule': return sendSchedule(getDoc(location.hash.split('/')[2]));
      case 'acceptAlt': d = getDoc(location.hash.split('/')[2]); return sendSchedule(d, d.remote.schedAns.alt);
      case 'readContract': return readContract(getDoc(location.hash.split('/')[2]));
      case 'clearPad': var c = $('#pad'); c.getContext('2d').clearRect(0, 0, c.width, c.height); c.dataset.empty = '1'; return;
      case 'ownerSign': return ownerSign(getDoc(location.hash.split('/')[2]));
      case 'contractPdf': return sharePdf(getDoc(location.hash.split('/')[2]), 'contract');
      case 'chargeDeposit': return charge(getDoc(location.hash.split('/')[2]), 'deposit');
      case 'chargeRest': return charge(getDoc(location.hash.split('/')[2]), 'rest');
      case 'depositPaid': return confirmPaid(getDoc(location.hash.split('/')[2]), 'deposit');
      case 'allPaid': return confirmPaid(getDoc(location.hash.split('/')[2]), 'all');
      case 'cobPaid': return confirmPaid(getDoc(location.hash.split('/')[2]), 'all');
      case 'waAbout': d = getDoc(location.hash.split('/')[2]); if (!d || !d.server) return; outOpen(waDoc(d, 'about', msgT(d, 'about', { n: d.client.nick, k: (DT(docLang(d), d).msg.kinds || {})[d.kind] || DT(docLang(d), d).kindName[d.kind], num: d.num }))); return;
      case 'cobRemind': d = getDoc(location.hash.split('/')[2]); outOpen(waDoc(d, 'remPay', msgT(d, 'cobRemind', { n: d.client.nick, v: brl(totals(d).total) }))); return toast('ok', t('t_wa_ready'));
      case 'editContract': d = getDoc(location.hash.split('/')[2]); if (d && d.remote && d.remote.signs && (d.remote.signs.client || d.remote.signs.owner)) return ask(t('ct_newver_q'), t('ct_newver_t')).then(function (y) { if (y) contractEdit(d); }); return contractEdit(d); // [M2.27-1]
    }
  });
  app.addEventListener('input', function (e) { if (e.target.id === 'q') { docQuery = e.target.value; var p = e.target.selectionStart; vDocs(); var q = $('#q'); q.focus(); q.setSelectionRange(p, p); } });
  document.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) closeSheet(); });

  /** fecha a edição: rascunho vira documento (número reservado), ou marca versão nova se já foi enviado */
  function finishEdit() {
    if (!E) return null;
    if (E.lines.length && !S.set.itemHintDone) setv('itemHintDone', true); // dica "toque para editar · lixeira" só no 1º orçamento
    var old = getDoc(E.id), fin = copy(E);
    if (old && old.server && JSON.stringify(payload(old)) !== JSON.stringify(payload(E))) fin.dirty = true;
    if (E.isNew && !E.numTaken) { fin.num = nextNum(); setv('nextNum', parseInt(fin.num, 10) + 1); }
    delete fin.isNew; delete fin.draft; delete fin.numTaken;
    E = null; setv('editbuf', null);
    return fin;
  }
  function docMenu(d) {
    var st = status(d), opts = [['dup', t('duplicate')]];
    if (d.kind !== 'rec') opts.unshift(['rec', t('make_rec')]);
    if (d.sentAt) opts.push(['hist', t('see_history')]);
    if (d.server && st !== 'canceled') opts.push(['cancel', t('cancel_quote')]);
    opts.push(['del', t('delete_local')]);
    choiceSheet(t('menu'), opts, '', function (v) {
      if (v === 'hist') return go('#/r/' + d.id);
      if (v === 'dup' || v === 'os' || v === 'rec') {
        var n = JSON.parse(JSON.stringify(d)); n.id = rid(12); n.num = nextNum(); n.createdAt = Date.now(); n.history = [];
        ['server', 'remote', 'sentAt', 'dirty', 'unread', 'viewedV', 'lastEventAt', 'paidAll', 'paidDeposit', 'canceled', 'gone', 'saved', 'numTaken'].forEach(function (k) { delete n[k]; });
        n.isNew = true; n.draft = true;
        if (v !== 'dup') { n.kind = v; n.from = d.id; n.depositPct = 0; if (v === 'rec' && d.paidDeposit && !d.paidAll) n.notes = (n.notes ? n.notes + '\n' : '') + 'Sinal já recebido: ' + brl(totals(d).deposit) + '.'; }
        else n.client = { nick: '', phone: '' };
        E = n; go('#/editar/' + n.id); return toast('ok', t(v === 'dup' ? 't_dup' : 't_new_from', { n: n.num, k: t('k_' + v) }));
      }
      if (v === 'cancel') {
        return ask(t('cancel_confirm'), t('cancel_quote'), true).then(function (y) {
          if (!y) return;
          (function doCancel() { Api.cancel(d.server.t, d.server.k).then(function () { d.canceled = true; addHist(d, 'cancel'); return saveDoc(d); }).then(function () { route(); toast('ok', t('t_canceled', { n: d.num })); }, function (e) { fail(e, doCancel); }); })();
        });
      }
      if (v === 'del') return docAction(d, 'del');
    });
  }
  /** aplica o pedido do cliente: quantidades novas e itens tirados */
  function applyChanges(lines, last) {
    var rm = last.remove || [], q = last.qty || {};
    return lines.filter(function (l) { return rm.indexOf(l.id) < 0 && q[l.id] !== 0; }).map(function (l) { return q[l.id] != null ? Object.assign({}, l, { qty: q[l.id] }) : l; });
  }
  function quickAct(k) {
    var d = getDoc(location.hash.split('/')[2]), last = d.remote.lastReply;
    // [M2.9-1] "Aceitar alterações → versão 2": de uma vez, mesmo link, e já abre a mensagem para o cliente
    if (k === 'apply') { d.lines = applyChanges(d.lines, last); d.dirty = true; return saveDoc(d).then(function () { send(d, true); }); }
    if (k === 'adjust') { E = copy(d); E.lines = applyChanges(E.lines, last); return go('#/editar/' + d.id); }
    if (k === 'keep') { outOpen(waDoc(d, 'keep', msgT(d, 'keep', { n: d.client.nick, num: d.num, v: brl(totals(d).total) }))); return toast('ok', t('t_wa_ready')); }
    if (k === 'coupon') { var fc = findCoupon(last.code); d.coupon = { code: fc.code, type: fc.type, value: fc.value }; }
    if (k === 'remove') d.lines = d.lines.filter(function (l) { return (last.remove || []).indexOf(l.id) < 0; });
    if (k === 'want') { var tt = totals(d); d.discountType = 'amount'; d.discount = (d.discountType === 'amount' ? (d.discount || 0) : 0) + (tt.total - last.want); }
    d.dirty = true; saveDoc(d).then(function () { toast('ok', t('v2_ready')); route(); });
  }
  function sendSchedule(d, alt) {
    var gd = alt ? null : condGoods('s', app, d), os = (d.remote && d.remote.schedule) || {}, start = alt || (gd ? gd.start : $('#sd').value + 'T' + ($('#st').value || '08:00'));
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(start)) return toast('warn', t('pick_date'));
    var dur = $('#dur .on'), pay = $('#pay .on');
    var s = { start: start, days: alt ? (d.remote.schedule ? d.remote.schedule.days : 1) : (dur ? +dur.dataset.days : 1), pay: alt ? (d.remote.schedule ? d.remote.schedule.pay : 'pix') : (pay ? pay.dataset.pay : 'pix'), note: alt ? '' : ($('#sn').value || '') };
    if (gd) Object.assign(s, gd); else if (alt && os.mode) Object.assign(s, { mode: os.mode, dlv: os.dlv, pw: os.pw, start: start.split('T')[0] + 'T23:59', days: 1 });
    if (d.prof === 'criador') s.publi = alt ? (d.remote.schedule && d.remote.schedule.publi) || null : readPubli('pb');
    var cr = clientRec(d.client); if (cr && (cr.realName || cr.docId || cr.addr)) s.prefill = { name: cr.realName || '', doc: cr.docId || '', addr: cr.addr || '' };
    var w = preOpen();
    Api.schedule(d.server.t, d.server.k, s).then(function () {
      var u = waDoc(d, 'date', PdfDoc.fill((s.mode ? DocGoods(docLang(d)).m.date : '') || DT(docLang(d), d).msg.date, { n: d.client.nick, d: Contract.fmtDate(start, docLang(d)) }));
      outOpen(u, w);
      return sync(true);
    }).then(function () { route(); toast('ok', t('t_sched', { c: d.client.nick })); }, function (e) { if (w) w.close(); fail(e, function () { sendSchedule(d, alt); }); });
  }
  function readContract(d) {
    var r = d.remote, parts = Contract.build({ doc: r.doc, totals: Calc.docTotals(r.doc), schedule: r.schedule, brl: brl, clientName: r.signs && r.signs.client && r.signs.client.name, version: r.v });
    sheet(sheetHead(t('contract')) + '<div class="contract">' + parts.map(function (s) { return '<h3>' + esc(s.h) + '</h3>' + s.p.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join(''); }).join('') + '</div>');
  }
  function charge(d, what) {
    var p = payload(d), tt = Calc.docTotals(p), amount = what === 'deposit' ? tt.deposit : (d.paidDeposit ? tt.balance : tt.total);
    if (what !== 'deposit' && d.kind === 'orc') { d.restAskedAt = Date.now(); saveDoc(d).then(function () { if (/^#\/(d|r)\/|^#\/$/.test(curHash())) route(window.scrollY); }); } // [M2.15] passo 'resto pedido'
    // [M2.14-2] o código Pix copia e cola NÃO vai no texto: o WhatsApp do celular o transforma num cartão de Pix que o
    // WhatsApp do computador não mostra ("veja no celular"). Vai o link (QR, código para copiar e "Como pagar"). Sem link: código + aviso.
    var K = DT(docLang(d), d), link = d.server && !d.canceled ? Api.link(d.server.t) : null, txt;
    if (link) txt = msgT(d, what === 'deposit' ? 'depositLink' : 'restLink', { n: d.client.nick, v: brl(amount), num: d.num }) + '\n' + link;
    else txt = msgT(d, what === 'deposit' ? 'deposit' : 'rest', { n: d.client.nick, v: brl(amount), num: d.num }) + '\n\n' + K.copia + '\n' + PdfDoc.pixPayload(p, amount) + '\n\n' + K.msg.pcNote;
    outOpen(waLink(d.client.phone, stamp(d, what === 'deposit' ? 'dep' : 'rest', txt)));
    if (what !== 'deposit' && link && d.server.k) Api.askRest(d.server.t, d.server.k, amount).then(function (r) { if (r && r.state) { d.remote = r.state; saveDoc(d); } }, function () {}); // [M2.27-3] 손님 페이지가 잔금 QR 을 맨 위에
    toast('ok', t('t_charge', { c: d.client.nick, v: brl(amount) }));
  }
  /** [M2.9-7] o profissional viu o dinheiro no banco → Pago. Cobrança vira também um recibo (PAGO) que o cliente vê no link */
  function confirmPaid(d, part) {
    var amount = part === 'deposit' ? totals(d).deposit : (d.paidDeposit ? totals(d).balance : totals(d).total);
    ask(t(part === 'deposit' ? 'confirm_dep_q' : 'confirm_rec_q', { v: brl(amount), n: d.client.nick }), t('confirm_rec')).then(function (y) {
      if (!y) return;
      (function run() {
        (d.server ? Api.paid(d.server.t, d.server.k, part) : Promise.resolve(null)).then(function (res) {
          if (res && res.state) d.remote = res.state;
          if (d.server && !d.v2) tellSet(d, 'paid'); // [M2.16-4b] [1229] 새 문서는 같은 링크가 바뀌므로 다시 안 보냄
          if (part === 'deposit') { d.paidDeposit = true; d.paidDepositAt = Date.now(); addHist(d, 'deposit'); }
          else { d.paidAll = true; d.paidAt = Date.now(); addHist(d, 'paid'); }
          var jobs = [saveDoc(d)];
          if (d.kind === 'cob') { // recibo PAGO feito sozinho, guardado em Documentos
            var rc = copy(d); rc.id = rid(12); rc.num = nextNum(); setv('nextNum', parseInt(rc.num, 10) + 1); rc.kind = 'rec'; rc.from = d.id; rc.createdAt = Date.now(); rc.history = [];
            ['server', 'remote', 'sentAt', 'dirty', 'unread', 'viewedV', 'lastEventAt', 'paidAll', 'paidDeposit', 'isNew', 'draft', 'numTaken'].forEach(function (k) { delete rc[k]; });
            rc.rec = { amount: totals(d).total, date: isoDay(Date.now()), part: 'all' }; rc.saved = true; d.recId = rc.id;
            jobs.push(saveDoc(rc), saveDoc(d));
          }
          return Promise.all(jobs);
        }).then(function () { route(); toast('ok', t(d.kind === 'cob' ? 't_cob_paid' : part === 'deposit' ? 't_dep_paid' : 'paid_ok', { v: brl(amount) })); bizInvite('paid'); }, function (e) { fail(e, run); });
      })();
    });
  }
  function markPaid(d) {
    d.paidAll = true; d.paidAt = Date.now(); addHist(d, 'paid');
    saveDoc(d).then(function () { toast('ok', t('paid_ok')); route(); });
  }
  /** [M2.30-1] 이 기기의 모든 자료 지우기: ① 백업 권유 창(먼저 백업 / 계속 / 취소) ② 한 번 더 묻기 → IndexedDB 3개 가게·orcapix.* localStorage·푸시 구독 지우고 처음 화면.
   *  서버의 손님 링크는 그대로(지운 뒤엔 이 기기에서 관리 못 함 — 창 글에 적음). 손님 쪽 '받은 견적'(orcapix.recebidos)은 손님 페이지의 자기 지우기로. */
  function wipeAll() {
    sheet(sheetHead(t('m_wipe')) + '<p class="ask-m">' + esc(t('wipe_q1', { n: S.docs.length })) + '</p><button type="button" class="btn ghost big-b" id="wbk">' + esc(t('wipe_bk')) + '</button>' +
      '<div class="row"><button type="button" class="pill gray grow" id="wno">' + esc(t('cancel')) + '</button><button type="button" class="btn grow danger" id="wgo">' + esc(t('wipe_go')) + '</button></div>', function (el) {
      el.parentNode.classList.add('ask-w');
      el.addEventListener('click', function (e) {
        if (e.target.id === 'wbk') return moreAct('backup');
        if (e.target.id === 'wno') return closeSheet();
        if (e.target.id !== 'wgo') return;
        closeSheet();
        setTimeout(function () { ask(t('wipe_q2'), t('wipe_btn'), true).then(function (y) { if (y) wipeNow(); }); }, 350);
      });
    });
  }
  function wipeNow() {
    var un = ('serviceWorker' in navigator) ? navigator.serviceWorker.getRegistration().then(function (r) { return r && r.pushManager && r.pushManager.getSubscription(); }).then(function (s) { return s && s.unsubscribe(); }).catch(function () {}) : Promise.resolve();
    return un.then(function () { return Promise.all(['docs', 'clients', 'kv'].map(function (s) { return DB.clear(s); })); }).then(function () { return window.DuriupCopia && DuriupCopia.wipe(); }).then(keepClear).then(function () {
      try { Object.keys(localStorage).forEach(function (k) { if (/^orcapix\./.test(k) && k !== 'orcapix.recebidos' && k !== 'orcapix.api') localStorage.removeItem(k); }); } catch (e) {}
      try { sessionStorage.clear(); } catch (e) {}
      localStorage.setItem('orcapix.wiped', '1'); location.replace(location.pathname);
    }).catch(function (e) { fail(e, wipeNow); });
  }
  function moreAct(k) {
    if (k === 'biz') return go('#/negocio');
    if (k === 'prof') return profSheet(function (v) { setv('prof', v).then(function () { route(); toast('ok', t('saved')); }); });
    if (k === 'lang') return langSheet();
    if (k === 'push') return S.set.pushOn ? toast('ok', t('push_ok')) : pushOn();
    if (k === 'backup') {
      var data = { app: 'orcapix', v: 1, at: new Date().toISOString(), settings: S.set, docs: S.docs };
      var nb = S.docs.length;
      return saveBlob(new Blob([JSON.stringify(data)], { type: 'application/json' }), 'orcapix-backup-' + isoDay(Date.now()) + '.json').then(function (ok) { if (ok) toast('ok', t(IS_IOS ? 't_backup_ios' : 't_backup', { n: nb })); });
    }
    if (k === 'wipe') return wipeAll();
    if (k === 'restore') { var f = $('#restoreFile'); if (!f) { f = document.createElement('input'); f.type = 'file'; f.id = 'restoreFile'; f.accept = 'application/json,.json'; f.hidden = true; document.body.appendChild(f); } f.onchange = function () { restore(f.files[0]); }; return f.click(); }
    if (k === 'apps') return sheet(sheetHead(t('m_apps')) + '<div class="list">' + S.ads.map(function (a) {
      return '<a class="li" target="_blank" rel="noopener" href="' + esc((a.url || '#').replace('utm_source=house', 'utm_source=orcapix')) + '"><span class="ad-row">' + (a.icon ? '<img src="' + esc(a.icon) + '" alt="">' : '') + '<span><b>' + esc(a.name) + '</b><small>' + esc((a.line && (a.line[lang] || a.line.pt)) || '') + '</small></span></span><span>›</span></a>';
    }).join('') + '</div>');
    if (k === 'privacy') return outOpen('privacidade/');
  }
  function restore(file) {
    if (!file) return;
    file.text().then(function (txt) {
      var j = JSON.parse(txt);
      if (j.app !== 'orcapix' || !Array.isArray(j.docs)) throw new Error('bad');
      return ask(t('restore_confirm', { n: j.docs.length }), t('restore_btn'), true).then(function (y) { if (y) return doRestore(j); });
    }).catch(function () { toast('err', t('restore_bad')); });
  }
  function doRestore(j) {
    {
      return DB.clear('docs').then(function () { return Promise.all(j.docs.map(function (d) { return DB.put('docs', d); })); })
        .then(function () { return Promise.all(Object.keys(j.settings || {}).map(function (k) { return DB.put('kv', j.settings[k], k); })); })
        .then(load).then(function () { go('#/'); toast('ok', t('t_restored', { n: j.docs.length })); }, function () { toast('err', t('restore_bad')); });
    }
  }

  // ---------- anúncios da casa (lista comum) ----------
  function tfetch(u, o, ms) { var c = typeof AbortController !== 'undefined' ? new AbortController() : null, h = c && setTimeout(function () { c.abort(); }, ms); o = o || {}; if (c) o.signal = c.signal; return fetch(u, o).then(function (r) { clearTimeout(h); return r; }, function (e) { clearTimeout(h); throw e; }); } // [M2.10-4] rede do celular: não fica esperando para sempre
  /** [M2.10-4] erro de preenchimento: texto logo abaixo do campo + rola até ele (não só toast — some e não diz onde) */
  function fieldErr(f, msg) {
    if (!f) return toast('warn', msg); guideOff(); // [1226 회사폰] 첫 견적 안내 말풍선이 빨간 글을 가려 처음 온 사람에겐 여전히 '아무 일도 없음'이었음
    var n = f.nextElementSibling; if (!(n && n.classList.contains('err'))) { n = document.createElement('p'); n.className = 'err'; n.setAttribute('role', 'alert'); f.parentNode.insertBefore(n, f.nextSibling); }
    n.textContent = msg; try { f.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { f.scrollIntoView(); }
    var i = f.matches('input,textarea,select') ? f : f.querySelector('input,textarea'); if (i) try { i.focus({ preventScroll: true }); } catch (e) {}
  }
  function loadAds() {
    var fallback = [{ id: 'duriup-apps', name: 'Apps Duriup', line: { pt: 'Todos os apps grátis da Duriup', es: 'Todas las apps gratis de Duriup', en: 'All free Duriup apps', ko: '두리업 무료 앱 모음', zh: 'Duriup 全部免费应用' }, url: 'https://duriup.com.br/apps/?utm_source=house', icon: 'https://sortemax.duriup.com.br/icons/duriup-yt.png' }];
    S.ads = fallback;
    tfetch(HOUSE_ADS, { cache: 'no-cache' }, 8000).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      var list = ((j && (j.ads || j.items)) || []).filter(function (a) { return a && a.live !== false && a.id !== 'orcapix' && a.url; });
      if (list.length) S.ads = list;
    }).catch(function () {});
  }

  // ---------- [0102 본부 "폰 안 자료 사본"] 이전 자료로 되돌리기: 서버와 짝인 것은 지금 것을 지킨다 ----------
  // 사본(dk-copia)은 docs·clients·kv 를 통째로 옛 것으로 바꾼다. 보낸 견적(링크 열쇠)·공개 페이지 열쇠·기기 번호까지
  // 돌아가면 손님 답이 안 오므로, 되돌리기 직전에 따로 적어 두고 되돌린 다음 첫 화면에서 다시 넣는다.
  var KEEP_KV = ['device', 'bizPub', 'nextNum', 'pushOn', 'bizAsked'];
  function keepDb(fn) {
    return new Promise(function (res, rej) {
      var r = indexedDB.open('orcapix-keep', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('k'); };
      r.onerror = function () { rej(r.error); };
      r.onsuccess = function () {
        var d = r.result, t = d.transaction('k', 'readwrite'), q = fn(t.objectStore('k'));
        t.oncomplete = function () { d.close(); res(q && q.result); };
        t.onerror = t.onabort = function () { d.close(); rej(t.error); };
      };
    });
  }
  function keepClear() { return keepDb(function (s) { return s.clear(); }).catch(function () {}); }
  function keepSave() {
    return Promise.all([DB.all('docs'), DB.kvAll()]).then(function (x) {
      var kv = {};
      KEEP_KV.forEach(function (k) { if (x[1][k] !== undefined && x[1][k] !== null) kv[k] = x[1][k]; });
      return keepDb(function (s) { return s.put({ ids: x[0].map(function (d) { return d.id; }), docs: x[0].filter(function (d) { return d.server; }), kv: kv }, 'keep'); });
    });
  }
  function keepApply() {
    var C = window.DuriupCopia;
    if (!C) return Promise.resolve();
    if (!C.kept) { C.kept = true; var orig = C.restore; C.restore = function (id) { return keepSave().then(function () { return orig.call(C, id); }); }; }
    return keepDb(function (s) { return s.get('keep'); }).then(function (k) {
      if (!k) return;
      if (!C.restored) return keepClear(); // 되돌리기를 하다 만 기록은 버림
      return Promise.all([DB.get('kv', 'nextNum'), DB.all('docs')]).then(function (y) {
        var old = y[0], have = {};
        (k.ids || []).forEach(function (i) { have[i] = 1; });
        var jobs = k.docs.map(function (d) { return DB.put('docs', d); });
        // 지웠다가 되살아난 보낸 견적: 첫 동기화에서 링크가 살아 있는지 보고, 취소된 것이면 떼어 냄(sync 의 revive)
        y[1].forEach(function (d) { if (d.server && !have[d.id]) { d.revive = true; jobs.push(DB.put('docs', d)); } });
        Object.keys(k.kv).forEach(function (n) { jobs.push(DB.put('kv', n === 'nextNum' ? Math.max(k.kv[n], old || 1) : k.kv[n], n)); });
        jobs.push(DB.del('kv', 'lembUp'), DB.del('kv', 'editbuf')); // 알림 예약은 다시 올림 · 옛 작성 칸이 보낸 견적을 덮지 않게
        return Promise.all(jobs).then(keepClear);
      });
    }).catch(function () {});
  }

  // ---------- início ----------
  function load() {
    return Promise.all([DB.kvAll(), DB.all('docs'), DB.all('clients')]).then(function (x) { S.set = x[0] || {}; S.docs = x[1] || []; S.clients = x[2] || []; });
  }
  Promise.all([keepApply().then(load), fetch('data/catalog.json').then(function (r) { return r.json(); })]).then(function (x) {
    S.cat = x[1];
    if (S.set.editbuf && S.set.editbuf.id) E = S.set.editbuf; // [M2.1-4] volta ao que estava escrevendo
    var nav0 = (navigator.language || 'pt').slice(0, 2).toLowerCase();
    lang = S.set.lang || (I18N[nav0] ? nav0 : 'pt');
    document.documentElement.lang = { pt: 'pt-BR', es: 'es', en: 'en', ko: 'ko', zh: 'zh-Hans' }[lang];
    try { var rf = new URLSearchParams(location.search).get('ref'); if (rf && /^[A-Za-z0-9]{8,32}$/.test(rf) && !S.set.refBy) setv('refBy', rf); } catch (e) { /* nada */ } // [M2.18] convite de colega
    try { var ovApi = localStorage.getItem('orcapix.api'); if ((ovApi || null) !== (S.set.apiBase || null)) setv('apiBase', ovApi || null); } catch (e) { /* sem localStorage */ }
    hasData(); kitInit(); entryRoute(); navInit(); loadAds(); route(); sync(true); remSoon(); remStats(); booted = true; afterBoot.splice(0).forEach(function (f) { try { f(); } catch (e) { /* nada */ } }); // [M2.29-3] // [M2.21] entryRoute: kit 가 ?src 를 GA 로 보낸 뒤, 뒤로 가기 쌓기(navInit) 전에 갈 곳을 정함 // [M2.10-3] visitas = GA do kit (o contador próprio /v1/hit saiu)
    // [M2.8-4] app aberto: a cada 20 s procura novidade; se houver, aviso embaixo (tocar abre) — sem redesenhar a tela à toa
    // [0101] 문서·답 화면을 막 연 3분은 10초마다(그 밖에는 20초) — 서버 읽기 제한(시간당 400) 안
    setInterval(function () { if (document.visibilityState === 'visible' && ((/^#\/(d|r)\//.test(location.hash) && Date.now() - fastFrom < 180000) || Date.now() - syncAt >= 19000)) sync('live'); }, 10000);
    window.addEventListener('online', function () { sync('live'); });
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') { fastFrom = Date.now(); DB.get('kv', 'inbox').then(function (v) { if (v) S.set.inbox = v; }, function () {}).then(function () { sync('live'); }); } });
  }).catch(function (e) { app.innerHTML = '<p class="empty">Erro ao abrir: ' + esc(e.message) + '</p>'; });
  // [kit 1.5] 새 버전 창·[업데이트]는 kit 가 맡음(novidades.json + sw.js 의 kit/dk-sw.js)
  var booted = false, afterBoot = [];
  function whenBooted(f) { if (booted) f(); else afterBoot.push(f); }
  (function () { var w = null; try { w = localStorage.getItem('orcapix.wiped'); localStorage.removeItem('orcapix.wiped'); } catch (e) { /* nada */ } if (w) whenBooted(function () { setTimeout(function () { toast('ok', t('t_wiped')); }, 600); }); })(); // [M2.30-1]
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
    navigator.serviceWorker.addEventListener('message', function (e) { if (e.data === 'sync') DB.get('kv', 'inbox').then(function (v) { if (v) S.set.inbox = v; }, function () {}).then(function () { sync(false); }); });
  }
  window.__orcapix = { S: S, sync: sync, route: route, get E() { return E; }, navStack: function () { return KN() ? KN().navState().st : []; }, toasts: function () { return toast.log || []; }, unread: function () { return unreadN(); }, payload: function (d) { return payload(d); }, bizSheet: function () { bizSheet(); } }; // para testes
})();
