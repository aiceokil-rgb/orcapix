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
  function text(lang, e, doc, both) {
    var L = EV[lang] || EV.pt, d = e.data || {}, v = { c: doc.nick || '—', n: doc.num || '', k: L.k[doc.kind] || L.k.orc };
    if (e.type === 'view') return fill(L.view, v);
    if (e.type === 'reply') {
      if (d.type === 'pago') return fill(L.pago, v); // [M2.9-7] só um aviso — não é "pago"
      if (d.type === 'contrato') return fill(L.creq, v);
      if (d.type === 'cupom') return fill(L.coupon, Object.assign(v, { code: d.code || '' }));
      if (d.want) return fill(L.want, Object.assign(v, { v: brl(d.want) }));
      return fill(L.reply, Object.assign(v, { r: L.r[d.type] || d.type }));
    }
    if (e.type === 'sched_ans') return fill(d.ok ? L.sched_ok : L.sched_no, v);
    if (e.type === 'sign') return fill(both ? L.sign_both : L.sign, v);
    if (e.type === 'review') return fill(L.review, Object.assign(v, { s: d.stars || '' })); // [M2.18]
    return L.news;
  }
  var SEE = { pt: 'Ver', en: 'View', es: 'Ver', ko: '보기', zh: '查看' }; // [M2.25-6B] 알림의 "보기" 버튼
  Object.keys(SEE).forEach(function (l) { if (EV[l]) EV[l].see = SEE[l]; });
  root.OrcaEv = { EV: EV, text: text, isNews: isNews, t: function (lang, k) { return (EV[lang] || EV.pt)[k]; } };
})(typeof self !== 'undefined' ? self : this);
