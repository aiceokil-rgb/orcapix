/* M2.18 (1205) — página pública do profissional: orcapix.duriup.com.br/p/<nome>/
 * Um só desenho para dois usos: no navegador (busca /v1/pub/<nome> e desenha) e no gerador de páginas estáticas
 * (tools/gen-pub.js, GitHub Actions) que escreve /p/<nome>/index.html com título, descrição e dados estruturados para o Google.
 * Só aparece o que o profissional aceitou mostrar. Avaliações = só de serviços com pagamento confirmado (servidor). */
(function (root) {
  'use strict';
  var LANGS = ['pt', 'en', 'es', 'ko', 'zh'];
  var SITE = 'https://orcapix.duriup.com.br';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function P(L) { return (root.DOC_T[L] || root.DOC_T.pt).page; }
  function fill(s, o) { return String(s || '').replace(/\{(\w+)\}/g, function (m, k) { return o && o[k] != null ? o[k] : m; }); }
  function initials(s) { var w = String(s || '').trim().split(/\s+/); return ((w[0] || '?').charAt(0) + (w[1] ? w[1].charAt(0) : '')).toUpperCase(); }
  function profName(d, L) { var p = (d.profs || [])[0]; return p ? ((p.names || {})[L] || (p.names || {}).pt || d.profName || '') : (d.profName || ''); }
  function profNames(d, L) { return (d.profs || []).map(function (p) { return (p.names || {})[L] || (p.names || {}).pt || p.id; }).join(' · ') || d.profName || ''; }
  function area(d) { var a = d.addr; return [a && a.rua ? a.rua + (a.num ? ', ' + a.num : '') + (a.comp ? ' — ' + a.comp : '') : '', (d.hoods || []).join(', '), d.city ? d.city + (d.uf ? ' — ' + d.uf : '') : ''].filter(Boolean).join(' · '); }
  function waNum(d) { var n = String(d.wa || '').replace(/\D/g, ''); return n.length >= 10 && n.length <= 11 ? '55' + n : n; }
  function star(on, sz) { return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" aria-hidden="true" fill="' + (on ? '#F2A900' : 'none') + '" stroke="' + (on ? '#F2A900' : '#C9CCC5') + '" stroke-width="1.8" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>'; }
  function stars(n, sz) { var h = ''; for (var i = 1; i <= 5; i++) h += star(i <= Math.round(n), sz || 18); return '<span class="pf-st" aria-label="' + n + '/5">' + h + '</span>'; }
  function replyTxt(ms, L) {
    var p = P(L), m = Math.max(1, Math.round(ms / 60000));
    if (m < 60) return fill(p.pfReply, { t: fill(p.pfMin, { n: m }) });
    var h = Math.round(m / 60); if (h < 48) return fill(p.pfReply, { t: fill(p.pfH, { n: h }) });
    return fill(p.pfReply, { t: fill(Math.round(h / 24) === 1 && p.pfDay1 || p.pfDay, { n: Math.round(h / 24) }) });
  }
  var CHIP = { pontual: 'rvPontual', limpo: 'rvLimpo', preco: 'rvPreco', gentil: 'rvGentil' };
  var ICW = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-1 .8a4 4 0 0 1-2.1-2.1l.8-1-1-2z"/></svg>';
  function dateOf(ms, L) { try { return new Date(ms).toLocaleDateString({ pt: 'pt-BR', en: 'en-US', es: 'es', ko: 'ko-KR', zh: 'zh-CN' }[L] || 'pt-BR', { month: 'short', year: 'numeric' }); } catch (e) { return ''; } }

  /** corpo da página (sem <html>) */
  function html(d, L) {
    var p = P(L);
    if (!d || d.notFound) return '<main class="pf-main"><section class="card pf-empty"><h1>' + esc(p.pfNone) + '</h1><p class="mut">' + esc(p.pfNoneSub) + '</p></section>' + foot(L) + '</main>';
    if (!d.published) return '<main class="pf-main"><section class="card pf-empty"><h1>' + esc(p.pfOff) + '</h1><p class="mut">' + esc(p.pfOffSub) + '</p></section>' + foot(L) + '</main>';
    var badges = [];
    if (d.founder) badges.push('<span class="pf-b fd">' + esc(fill(p.pfFounder, { y: d.founderYear || '' })) + '</span>');
    if (d.fair) badges.push('<span class="pf-b fair">' + esc(p.pfFair) + '</span>');
    if (d.quotes) badges.push('<span class="pf-b">' + esc(fill(+d.quotes === 1 && p.pfQuotes1 || p.pfQuotes, { n: d.quotes })) + '</span>');
    if (d.replyMs) badges.push('<span class="pf-b">' + esc(replyTxt(d.replyMs, L)) + '</span>');
    var wa = waNum(d), msg = fill(p.pfWaMsg, { b: d.call || d.name || '' }), cpn = root.PUB_CUPOM || ''; // [M2.24-2] 쿠폰 링크(?c=)로 왔으면 견적 요청 글에 코드
    if (cpn) msg += ' Tenho o cupom ' + cpn + '.';
    var h = '<main class="pf-main" itemscope>' +
      '<section class="card pf-head"><div class="pf-id"><span class="p-logo lg pf-logo">' + (d.logo ? '<img src="' + esc(d.logo) + '" alt="">' : esc(initials(d.name))) + '</span>' +
      '<div><h1>' + esc(d.name) + '</h1>' + (d.call && d.call !== d.name ? '<span class="pf-call">' + esc(fill(p.pfCall, { c: d.call })) + '</span>' : '') + '<span class="pf-prof">' + esc(profNames(d, L)) + '</span>' + (area(d) ? '<span class="pf-area">' + esc(area(d)) + '</span>' : '') + '</div></div>' +
      (d.ratingCount ? '<div class="pf-rate">' + stars(d.rating, 20) + '<b>' + esc(String(d.rating).replace('.', L === 'pt' || L === 'es' ? ',' : '.')) + '</b><span class="mut sm">' + esc(fill(p.pfStars, { n: d.ratingCount })) + '</span></div>' : '') +
      (badges.length ? '<div class="pf-bs">' + badges.join('') + '</div>' : '') +
      (d.bio ? '<p class="pf-bio">' + esc(d.bio) + '</p>' : '') +
      (cpn && wa ? '<p class="pf-cp"><b class="cp-code">' + esc(cpn) + '</b>' + esc(fill(p.pfCp || '', { c: cpn })) + '</p>' : '') +
      (wa ? '<a class="btn big-b pf-wa" id="pfWa" href="https://wa.me/' + wa + '?text=' + encodeURIComponent(msg) + '" target="_blank" rel="noopener">' + ICW + esc(p.pfWa) + '</a>' : '') + '</section>';
    if (d.items && d.items.length) h += '<section class="card"><h2>' + esc(p.pfItems) + '</h2><div class="chips">' + d.items.map(function (x) { return '<span class="chip-s">' + esc(x) + '</span>'; }).join('') + '</div></section>';
    h += '<section class="card pf-revs"><h2>' + esc(p.pfRev) + (d.ratingCount ? ' <span class="mut">(' + d.ratingCount + ')</span>' : '') + '</h2>' +
      (d.reviews && d.reviews.length ? d.reviews.map(function (r) {
        return '<div class="pf-rv"><div class="pf-rv-h">' + stars(r.stars, 15) + '<b>' + esc(r.nick || '') + '</b><span class="mut sm">' + esc(dateOf(r.at, L)) + '</span></div>' +
          (r.chips && r.chips.length ? '<div class="pf-rv-c">' + r.chips.map(function (c) { return CHIP[c] ? '<span>' + esc(p[CHIP[c]]) + '</span>' : ''; }).join('') + '</div>' : '') +
          (r.text ? '<p>' + esc(r.text) + '</p>' : '') + '</div>';
      }).join('') : '<p class="mut">' + esc(p.pfNoRev) + '</p>') + '</section>';
    return h + foot(L) + '</main>';
  }
  function foot(L) {
    var p = P(L);
    return '<div class="pf-foot"><a class="btn ghost" href="/buscar/">' + esc(p.pfFind) + '</a><a class="link" href="/?src=orca-perfil">' + esc(p.pfReg) + '</a><span class="mut sm">' + esc(p.pfMade) + ' · <a href="https://duriup.com.br/apps/orcapix/?src=orca-sobre-p" target="_blank" rel="noopener">' + esc(p.aboutApp || 'Sobre o OrçaPix') + '</a></span></div>'; // [M2.32] 소개 페이지
  }
  /** título, descrição, dados estruturados (LocalBusiness + AggregateRating só com avaliação real) */
  function meta(d, slug) {
    var url = SITE + '/p/' + slug + '/';
    if (!d || !d.published) return { title: 'OrçaPix', desc: '', url: url, ld: null, robots: 'noindex' };
    var prof = profName(d, 'pt');
    var title = d.name + (prof ? ' — ' + prof : '') + (d.city ? ' em ' + d.city : '') + ' | OrçaPix';
    var desc = [prof && d.city ? prof + ' em ' + area(d) : area(d), d.ratingCount ? '★ ' + d.rating + ' (' + d.ratingCount + ' avaliações de clientes)' : '', d.bio || ''].filter(Boolean).join('. ').slice(0, 155);
    var ld = { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: d.name, url: url, description: d.bio || desc,
      address: { '@type': 'PostalAddress', addressLocality: d.city || undefined, addressRegion: d.uf || undefined, addressCountry: 'BR' } };
    if (d.hoods && d.hoods.length) ld.areaServed = d.hoods.map(function (h) { return { '@type': 'Place', name: h + (d.city ? ', ' + d.city : '') }; });
    if (prof) ld.knowsAbout = profNames(d, 'pt').split(' · ');
    if (d.ratingCount) {
      ld.aggregateRating = { '@type': 'AggregateRating', ratingValue: d.rating, reviewCount: d.ratingCount, bestRating: 5, worstRating: 1 };
      ld.review = (d.reviews || []).slice(0, 5).map(function (r) { return { '@type': 'Review', author: { '@type': 'Person', name: r.nick || 'Cliente' }, datePublished: new Date(r.at).toISOString().slice(0, 10), reviewRating: { '@type': 'Rating', ratingValue: r.stars, bestRating: 5 }, reviewBody: r.text || undefined }; });
    }
    return { title: title, desc: desc, url: url, ld: ld, robots: 'index,follow' };
  }
  function slugOf(loc) {
    var s = new URLSearchParams(loc.search).get('s'); if (s) return s.toLowerCase();
    var m = /\/p\/([a-z0-9-]{2,40})\/?$/.exec(loc.pathname); return m ? m[1] : '';
  }
  function pickLang() { try { var s = localStorage.getItem('orcapix.pfLang'); if (LANGS.indexOf(s) >= 0) return s; } catch (e) { /* nada */ } var n = (navigator.language || 'pt').slice(0, 2); return LANGS.indexOf(n) >= 0 ? n : 'pt'; }

  root.PubPage = { html: html, meta: meta, slugOf: slugOf, LANGS: LANGS, esc: esc };

  // ---------- navegador ----------
  if (typeof document === 'undefined' || !document.getElementById('pf')) return;
  try { var cq = new URLSearchParams(location.search).get('c'); if (cq) root.PUB_CUPOM = cq.toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 20); } catch (e) { /* nada */ }
  var box = document.getElementById('pf'), L = pickLang(), slug = slugOf(location), data = root.PUB_DATA || null, viewed = false;
  function langSel() {
    return '<header class="pf-top"><a class="pf-brand" href="/"><img src="/icons/favicon-48.png" alt="" width="24" height="24">OrçaPix</a><select class="o-lang" id="pfLang" aria-label="Idioma">' +
      LANGS.map(function (l) { return '<option value="' + l + '"' + (l === L ? ' selected' : '') + '>' + { pt: 'Português', en: 'English', es: 'Español', ko: '한국어', zh: '中文' }[l] + '</option>'; }).join('') + '</select></header>';
  }
  function paint() {
    box.innerHTML = langSel() + html(data, L);
    document.documentElement.lang = { pt: 'pt-BR', en: 'en', es: 'es', ko: 'ko', zh: 'zh-Hans' }[L];
    var m = meta(data, slug); if (data && data.published) document.title = m.title;
    if (data && data.published && !viewed) { viewed = true; ga('profile_view', { prof: ((data.profs || [])[0] || {}).id || '', city: data.city || '' }); }
  }
  function ga(n, o) { try { if (root.gtag) root.gtag('event', n, o); } catch (e) { /* sem GA */ } }
  box.addEventListener('change', function (e) { if (e.target.id === 'pfLang') { L = e.target.value; try { localStorage.setItem('orcapix.pfLang', L); } catch (er) { /* nada */ } paint(); } });
  box.addEventListener('click', function (e) { if (e.target.closest('#pfWa')) ga('profile_wa_click', { prof: ((data.profs || [])[0] || {}).id || '', city: data.city || '' }); });
  if (data) paint();
  if (!slug) { data = { notFound: true }; paint(); return; }
  root.Api.pub(slug, (function () { try { var v = root.DuriupKit && root.DuriupKit.src && root.DuriupKit.src(); return /^orca-[a-z]+$/.test(v || '') ? v : undefined; } catch (e) { return undefined; } })() /* [kit 1.4.3] */).then(function (r) { data = r; paint(); }, function (e) { if (e && e.status === 404) { data = { notFound: true }; paint(); } else if (!data) { box.innerHTML = langSel() + '<main class="pf-main"><section class="card pf-empty"><p class="mut">' + esc((root.DOC_T[L] || root.DOC_T.pt).page.net) + '</p></section></main>'; } });
})(typeof window !== 'undefined' ? window : globalThis);
