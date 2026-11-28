/* OrçaPix — aba Mais (M2.3-7). Igual à aba Contato do SorteMax: Fale conosco (opinião pelo kit comum) → Indique para um amigo (QR, convite)
 * → Avisos de novidades (e-mail) → e-mail oficial → formulário → Nossos canais → (faixa de apps). Em cima: atalho Meu negócio.
 * [기획부 1128] A Mais vai virar um modelo comum (duriup-kit.js + README "Mais 탭 틀"). Por isso fica num arquivo e numa função só:
 * quando o modelo comum sair, troca-se só este arquivo. O app chama OrcaMais.render(h) com o que a tela precisa. */
(function (root) {
  'use strict';
  function render(h) {
    var t = h.t, esc = h.esc, lang = h.lang, biz = h.biz, initials = h.initials, helpBtn = h.helpBtn, adSlot = h.adSlot, nav = h.nav, VERSION = h.version, S = { ads: h.ads, set: h.set || {} }, PdfDoc = h.PdfDoc, Inp = h.Inp, $ = h.$, app = h.app, kitInit = h.kitInit;
    var share = t('share_text') + '\nhttps://orcapix.duriup.com.br/?utm_source=share';
    var chans = (S.ads || []).filter(function (a) { return a.kind === 'channel'; });
    app.innerHTML = '<header class="hd"><div class="row-b"><h1>' + esc(t('tab_more')) + '</h1>' + helpBtn('mais') + '</div></header><main class="scroll">' +
      '<a class="card biz-link" href="#/negocio"><span class="biz-av">' + (biz().logo ? '<img src="' + esc(biz().logo) + '" alt="">' : esc(initials(biz().name || '?'))) + '</span><div><b>' + esc(t('m_business')) + '</b><span>' + esc(biz().name || t('m_business_sub')) + '</span></div><span>›</span></a>' +
      '<section class="card"><h2>' + esc(t('cont_title')) + '</h2><p class="mut sm">' + esc(t('cont_sub')) + '</p><button type="button" class="btn wa big-b" data-dk-feedback>💬 ' + esc(t('fb_kit')) + '</button>' +
      '<div class="sub-card"><h3>' + esc(t('sh_title')) + '</h3><p class="mut sm">' + esc(t('sh_sub')) + '</p><img class="qr-big" alt="QR" src="' + PdfDoc.qrPng('https://orcapix.duriup.com.br/?utm_source=qr', 300) + '"><a class="share-link" href="https://orcapix.duriup.com.br/" target="_blank" rel="noopener">orcapix.duriup.com.br</a>' +
      '<p class="mut sm">' + esc(t('sh_or')) + '</p><div class="share-msg">' + esc(share) + '</div><div class="row"><button type="button" class="btn grow" data-more="copyInvite">' + esc(t('sh_copy')) + '</button><a class="btn wa grow" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(share) + '">WhatsApp</a><button type="button" class="pill gray" data-more="share">' + esc(t('sh_more')) + '</button></div></div>' +
      '<div class="sub-card"><h3>🔔 ' + esc(t('nt_title')) + '</h3><p class="mut sm">' + esc(t('nt_sub')) + '</p>' + (S.set.notifyMail ? '<p class="ok-line">✓ ' + esc(t('nt_done')) + '</p>' : '<div class="row"><input id="ntm" type="email" inputmode="email" autocapitalize="off" placeholder="seu@email.com"><button type="button" class="btn" data-more="notify">' + esc(t('nt_btn')) + '</button></div><div class="chips" id="nts"></div><p class="mut sm">' + esc(t('nt_note')) + '</p>') + '</div>' +
      '<div class="mail-box"><div><small>' + esc(t('cont_mail')) + '</small><b>contato@duriup.com.br</b></div><button type="button" class="pill gray" data-more="copyMail">' + esc(t('copy')) + '</button></div>' +
      '<button type="button" class="btn ghost" data-more="feedback">' + esc(t('cont_form')) + '</button>' +
      (chans.length ? '<span class="grp">' + esc(t('channels')) + '</span><div class="list">' + chans.map(function (a) { return '<a class="li" target="_blank" rel="noopener" href="' + esc(a.url) + '"><span class="ad-row">' + (a.icon ? '<img src="' + esc(a.icon) + '" alt="">' : '') + '<span><b>' + esc(a.name) + '</b><small>' + esc((a.line && (a.line[lang] || a.line.pt)) || '') + '</small></span></span><span>›</span></a>'; }).join('') + '<a class="li" href="mailto:contato@duriup.com.br"><span class="ad-row"><span class="mail-ic">✉</span><span><b>E-mail</b><small>contato@duriup.com.br</small></span></span><span>›</span></a></div>' : '') +
      '</section>' +
      '<p class="mut sm center more-foot">© 2026 OrçaPix · v' + VERSION + '<br><button type="button" class="link" data-more="lang">' + esc(t('m_lang')) + ': ' + esc({ pt: 'Português', es: 'Español', en: 'English', ko: '한국어', zh: '中文' }[lang]) + '</button> · <a class="link" href="privacidade/" target="_blank">' + esc(t('m_privacy')) + '</a> · <button type="button" class="link" data-more="apps">' + esc(t('m_apps')) + '</button></p>' +
      '</main>' + adSlot() + nav('more');
    kitInit();
    var ntm = $('#ntm'); if (ntm) ntm.addEventListener('input', function () { $('#nts').innerHTML = Inp.emailSuggest(ntm.value).map(function (s) { return '<button type="button" class="chip-s" data-sug2="' + esc(s) + '">' + esc(s) + '</button>'; }).join(''); });
  }
  root.OrcaMais = { render: render };
})(this);
