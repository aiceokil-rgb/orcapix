/* OrçaPix — textos dos avisos (sino, aviso de baixo e notificação do celular), 5 idiomas.
 * Um arquivo só, usado pelo app (index.html) e pelo service worker (importScripts) — a notificação sai no idioma da tela. [M2.8-4·5] */
(function (root) {
  'use strict';
  var EV = {
    pt: { review: '{c} avaliou seu serviço: {s} estrelas', pago: '{c} diz que pagou — confira no seu banco', creq: '{c} pediu mudança no contrato', view: '{c} abriu {k} nº {n}', reply: '{c} respondeu: “{r}”', want: '{c} propôs {v}', coupon: '{c} enviou o cupom {code}', sched_ok: '{c} confirmou a data', sched_no: '{c} pediu outra data',
      sign: '{c} assinou o contrato — falta a sua assinatura', sign_both: '{c} assinou — contrato completo', test: 'Aviso de teste do OrçaPix', test_sub: 'Os avisos estão funcionando neste celular.', news: 'Novidade nos seus orçamentos', open: 'Toque para abrir',
      k: { orc: 'o orçamento', os: 'a ordem de serviço', rec: 'o recibo', cob: 'a cobrança' },
      r: { aceito: 'Aceito', caro: 'Achei caro', negociar: 'Quero negociar', mudar: 'Quero mudar algo', pensando: 'Ainda pensando', comparando: 'Estou comparando' } },
    en: { review: '{c} rated your work: {s} stars', pago: '{c} says they paid — check your bank', creq: '{c} asked to change the contract', view: '{c} opened {k} no. {n}', reply: '{c} replied: “{r}”', want: '{c} offered {v}', coupon: '{c} sent the coupon {code}', sched_ok: '{c} confirmed the date', sched_no: '{c} asked for another date',
      sign: '{c} signed the contract — your signature is missing', sign_both: '{c} signed — contract complete', test: 'OrçaPix test alert', test_sub: 'Alerts are working on this phone.', news: 'News on your quotes', open: 'Tap to open',
      k: { orc: 'the quote', os: 'the work order', rec: 'the receipt', cob: 'the payment request' },
      r: { aceito: 'Accepted', caro: 'Too expensive', negociar: 'I want to negotiate', mudar: 'I want to change something', pensando: 'Still thinking', comparando: 'Comparing' } },
    es: { review: '{c} calificó tu trabajo: {s} estrellas', pago: '{c} dice que pagó — revisa tu banco', creq: '{c} pidió cambiar el contrato', view: '{c} abrió {k} n.º {n}', reply: '{c} respondió: “{r}”', want: '{c} propuso {v}', coupon: '{c} envió el cupón {code}', sched_ok: '{c} confirmó la fecha', sched_no: '{c} pidió otra fecha',
      sign: '{c} firmó el contrato — falta tu firma', sign_both: '{c} firmó — contrato completo', test: 'Aviso de prueba de OrçaPix', test_sub: 'Los avisos funcionan en este teléfono.', news: 'Novedades en tus presupuestos', open: 'Toca para abrir',
      k: { orc: 'el presupuesto', os: 'la orden de servicio', rec: 'el recibo', cob: 'el cobro' },
      r: { aceito: 'Aceptado', caro: 'Me parece caro', negociar: 'Quiero negociar', mudar: 'Quiero cambiar algo', pensando: 'Lo estoy pensando', comparando: 'Estoy comparando' } },
    ko: { review: '{c} 님이 평점을 남겼어요: 별 {s}개', pago: '{c} 님이 냈다고 해요 — 은행에서 확인하세요', creq: '{c} 님이 계약서를 바꿔 달라고 해요', view: '{c} 님이 {k} {n}번을 열었어요', reply: '{c} 님의 답: “{r}”', want: '{c} 님이 {v} 를 제안했어요', coupon: '{c} 님이 쿠폰 {code} 를 보냈어요', sched_ok: '{c} 님이 날짜를 확인했어요', sched_no: '{c} 님이 다른 날짜를 원해요',
      sign: '{c} 님이 계약서에 서명했어요 — 내 서명만 남았어요', sign_both: '{c} 님 서명 — 계약 완료', test: 'OrçaPix 시험 알림', test_sub: '이 휴대폰에서 알림이 잘 와요.', news: '견적에 새 소식이 있어요', open: '눌러서 열기',
      k: { orc: '견적서', os: '작업 지시서', rec: '영수증', cob: '청구서' },
      r: { aceito: '수락', caro: '비싸요', negociar: '조정하고 싶어요', mudar: '바꾸고 싶은 게 있어요', pensando: '생각 중이에요', comparando: '비교 중이에요' } },
    zh: { review: '{c} 给你的工作打了 {s} 星', pago: '{c} 说已付款 — 请查看银行', creq: '{c} 请求修改合同', view: '{c} 打开了{k} 第 {n} 号', reply: '{c} 回复：“{r}”', want: '{c} 提出 {v}', coupon: '{c} 发送了优惠码 {code}', sched_ok: '{c} 确认了日期', sched_no: '{c} 想换个日期',
      sign: '{c} 签署了合同 — 还差你的签名', sign_both: '{c} 已签署 — 合同完成', test: 'OrçaPix 测试提醒', test_sub: '这台手机可以收到提醒。', news: '你的报价有新消息', open: '点按打开',
      k: { orc: '报价单', os: '工作单', rec: '收据', cob: '收款单' },
      r: { aceito: '接受', caro: '太贵了', negociar: '想商量', mudar: '想改一些', pensando: '还在考虑', comparando: '正在比较' } }
  };
  function fill(s, v) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : ''; }); }
  function brl(c) { var n = Math.round(c || 0), s = String(Math.floor(n / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); return 'R$ ' + s + ',' + ('0' + n % 100).slice(-2); }
  /** é novidade do cliente? (o que vai para o sino / notificação) */
  function isNews(e) { return ['view', 'reply', 'sched_ans', 'sign', 'review'].indexOf(e.type) >= 0 && !(e.type === 'sign' && e.data && e.data.role === 'owner'); }
  /** texto de um evento: e = { type, data }, doc = { nick, num, kind }, both = contrato completo */
  function text(lang, e, doc, both, hide) {
    var L = EV[lang] || EV.pt, d = e.data || {}, v = { c: doc.nick || '—', n: doc.num || '', k: L.k[doc.kind] || L.k.orc };
    if (e.type === 'view') return fill(L.view, v);
    if (e.type === 'reply') {
      if (d.type === 'pago') return fill(L.pago, v); // [M2.9-7] só um aviso — não é "pago"
      if (d.type === 'contrato') return fill(L.creq, v);
      if (d.type === 'cupom') return fill(L.coupon, Object.assign(v, { code: d.code || '' }));
      if (d.want) return fill(L.want, Object.assign(v, { v: hide ? (REM[lang] || REM.pt).hv : brl(d.want) }));
      return fill(L.reply, Object.assign(v, { r: L.r[d.type] || d.type }));
    }
    if (e.type === 'sched_ans') return fill(d.ok ? L.sched_ok : L.sched_no, v);
    if (e.type === 'sign') return fill(both ? L.sign_both : L.sign, v);
    if (e.type === 'review') return fill(L.review, Object.assign(v, { s: d.stars || '' })); // [M2.18]
    return L.news;
  }
  var SEE = { pt: 'Ver', en: 'View', es: 'Ver', ko: '보기', zh: '查看' }; // [M2.25-6B] 알림의 "보기" 버튼
  Object.keys(SEE).forEach(function (l) { if (EV[l]) EV[l].see = SEE[l]; });
  // [1223] 때가 된 알림(lembra.js 가 예약) — 답 없는 견적·만료 전날·일 전날·끝난 날. hide = 잠금 화면에 금액 숨기기
  var REM = {"pt": {"seen": "{c} viu seu orçamento{de} e ainda não respondeu", "seen_b": "Mande um lembrete. A mensagem já está pronta.", "unseen": "{c} ainda não abriu seu orçamento{de}", "unseen_b": "Confira se chegou no WhatsApp.", "exp": "O orçamento para {c} vence amanhã{v}", "exp_b": "Quer lembrar ou dar mais prazo?", "eve": "Amanhã{h}: serviço para {c}", "eve_c": "Amanhã{h}: publicação para {c}", "eve_b": "Veja o que foi combinado e quanto falta receber.", "end": "Terminou o serviço para {c}?{f}", "end_c": "Publicou para {c}?{f}", "end_b": "Toque para cobrar por Pix.", "de": " de {v}", "vv": ": {v}", "f": " Faltam {v}", "more": "E mais {n} no app.", "more1": "E mais 1 no app.", "hv": "um valor"}, "en": {"seen": "{c} saw your quote{de} and hasn't replied yet", "seen_b": "Send a reminder. The message is ready.", "unseen": "{c} hasn't opened your quote{de} yet", "unseen_b": "Check whether it arrived on WhatsApp.", "exp": "The quote for {c} expires tomorrow{v}", "exp_b": "Send a reminder or give more time?", "eve": "Tomorrow{h}: job for {c}", "eve_c": "Tomorrow{h}: post for {c}", "eve_b": "See what was agreed and how much is left to receive.", "end": "Finished the job for {c}?{f}", "end_c": "Posted for {c}?{f}", "end_b": "Tap to ask for payment by Pix.", "de": " of {v}", "vv": ": {v}", "f": " {v} left", "more": "And {n} more in the app.", "more1": "And 1 more in the app.", "hv": "an amount"}, "es": {"seen": "{c} vio tu presupuesto{de} y aún no respondió", "seen_b": "Envía un recordatorio. El mensaje ya está listo.", "unseen": "{c} aún no abrió tu presupuesto{de}", "unseen_b": "Revisa si llegó por WhatsApp.", "exp": "El presupuesto para {c} vence mañana{v}", "exp_b": "¿Quieres recordarle o dar más plazo?", "eve": "Mañana{h}: trabajo para {c}", "eve_c": "Mañana{h}: publicación para {c}", "eve_b": "Mira lo acordado y cuánto falta cobrar.", "end": "¿Terminaste el trabajo para {c}?{f}", "end_c": "¿Publicaste para {c}?{f}", "end_b": "Toca para cobrar por Pix.", "de": " de {v}", "vv": ": {v}", "f": " Faltan {v}", "more": "Y {n} más en la app.", "more1": "Y 1 más en la app.", "hv": "un valor"}, "ko": {"seen": "{c} 님이{de} 견적을 봤는데 아직 답이 없어요", "seen_b": "다시 알려 보세요. 글은 써 뒀어요.", "unseen": "{c} 님이 아직{de} 견적을 안 열었어요", "unseen_b": "WhatsApp 에 갔는지 확인해 보세요.", "exp": "{c} 님 견적이 내일 만료돼요{v}", "exp_b": "다시 알리거나 기한을 늘려 보세요.", "eve": "내일{h} {c} 님 일이 있어요", "eve_c": "내일{h} {c} 게시가 있어요", "eve_b": "약속한 내용과 남은 돈을 보세요.", "end": "{c} 님 일이 끝났어요?{f}", "end_c": "{c} 게시가 끝났어요?{f}", "end_b": "눌러서 Pix 로 청구하세요.", "de": " {v}", "vv": ": {v}", "f": " {v} 남았어요", "more": "앱에 {n}건 더 있어요.", "more1": "앱에 1건 더 있어요.", "hv": "금액"}, "zh": {"seen": "{c} 看了你的报价{de}，还没回复", "seen_b": "发个提醒吧，消息已经写好了。", "unseen": "{c} 还没打开你的报价{de}", "unseen_b": "看看 WhatsApp 是否已送达。", "exp": "给 {c} 的报价明天到期{v}", "exp_b": "提醒一下，还是延长有效期？", "eve": "明天{h}：为 {c} 干活", "eve_c": "明天{h}：为 {c} 发布", "eve_b": "看看约定的内容和还差多少钱。", "end": "{c} 的活干完了吗？{f}", "end_c": "{c} 的内容发布了吗？{f}", "end_b": "点按用 Pix 收款。", "de": "（{v}）", "vv": "：{v}", "f": "还差 {v}", "more": "应用里还有 {n} 个。", "more1": "应用里还有 1 个。", "hv": "一个金额"}};
  function hm(lang, h) { if (!h) return ''; var a = h.split(':'), n = +a[0]; return lang === 'pt' || lang === 'es' ? (lang === 'pt' ? ', ' + n + 'h' + (a[1] === '00' ? '' : a[1]) : ', ' + n + ':' + a[1]) : lang === 'ko' ? ' ' + n + '시' + (a[1] === '00' ? '' : ' ' + (+a[1]) + '분') : ' ' + n + ':' + a[1]; }
  // [1228] 판매·주문 제작: 일이 아니라 보낼 날
  var GD = { pt: { eve: 'Até amanhã: entregar para {c}', end: 'Já entregou para {c}?{f}' }, en: { eve: 'Due tomorrow: deliver to {c}', end: 'Did you deliver to {c}?{f}' }, es: { eve: 'Hasta mañana: entregar a {c}', end: '¿Ya entregaste a {c}?{f}' }, ko: { eve: '내일까지 {c} 님에게 보내야 해요', end: '{c} 님에게 보냈나요?{f}' }, zh: { eve: '明天前要给 {c} 交货', end: '已经交货给 {c} 了吗？{f}' } };
  /** items = [{ k, c, v, h, cri }] do mesmo horário → { title, body } */
  function remText(lang, items, hide) {
    var L = REM[lang] || REM.pt, x = items[0], m = !hide && x.v ? { v: brl(x.v).replace(/,00$/, '') } : null, n = items.length - 1;
    var o = { c: x.c || '—', h: hm(lang, x.h), de: m ? fill(L.de, m) : '', v: m ? fill(L.vv, m) : '', f: m ? fill(L.f, m) : '' };
    return { title: fill((x.cri && L[x.k + '_c']) || (x.gd && GD[lang] && GD[lang][x.k]) || L[x.k], o), body: L[x.k + '_b'] + (n > 0 ? ' ' + (n === 1 ? L.more1 : fill(L.more, { n: n })) : '') };
  }
  root.OrcaEv = { EV: EV, text: text, remText: remText, hm: hm, isNews: isNews, t: function (lang, k) { return (EV[lang] || EV.pt)[k]; } };
})(typeof self !== 'undefined' ? self : this);
