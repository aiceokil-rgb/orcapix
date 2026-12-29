/* OrçaPix — [1229 KIL] "O combinado": 계약서 대신 단추로 고르는 약속. 글을 쓰지 않고 누르기만, 고른 것만 보인다.
 * 업체 앱(app.js)과 손님 화면(o/o.js)이 같이 쓴다 — 두 사람이 똑같은 요약을 본다. */
(function (root) {
  'use strict';
  var T = {
    pt: { loc: 'pt-BR', title: 'O combinado', work: 'Serviço', when: 'Quando', money: 'Pagamento', inc: 'Incluso', note: 'Obs.', today: 'Hoje', tomorrow: 'Amanhã', week: 'Esta semana', date: 'Escolher o dia', until: 'até {d}',
      end: 'Tudo no final', half: 'Metade antes', all: 'Tudo antes', mat: 'Material incluso', matx: 'Material à parte', trip: 'Deslocamento incluso', ship: 'Entrega inclusa', memo: 'Uma anotação do que os dois combinaram.',
      like: 'Gostei, é isso', change: 'Quero mudar', what: 'O que quer mudar?', cDate: 'A data', cPrice: 'O preço', cContent: 'O que é feito', cancel: 'Voltar', sent: 'Avisado: você quer mudar {w}. Aguarde.',
      liked: 'Você gostou · {d}', payHalf: 'Para pagar agora (metade)', payAll: 'Para pagar agora', payEnd: 'Para pagar quando terminar', payNow: 'Para pagar', payRest: 'Falta pagar', restLater: 'O restante {v} fica para o final, neste mesmo link.',
      paid: 'Já paguei', paidWait: 'Avisamos {b}. Falta confirmar.', gotHalf: '{b} confirmou que recebeu {v}.', gotAll: 'Pago · {b} confirmou', receipt: 'Baixar o recibo', saveImg: 'Salvar como imagem', total: 'Total', to: 'Para {n}' },
    en: { loc: 'en-US', title: 'What we agreed', work: 'Job', when: 'When', money: 'Payment', inc: 'Includes', note: 'Note', today: 'Today', tomorrow: 'Tomorrow', week: 'This week', date: 'Pick a day', until: 'by {d}',
      end: 'All at the end', half: 'Half first', all: 'All first', mat: 'Materials included', matx: 'Materials extra', trip: 'Travel included', ship: 'Delivery included', memo: 'A note of what the two of you agreed.',
      like: 'Sounds good', change: 'I want a change', what: 'What should change?', cDate: 'The date', cPrice: 'The price', cContent: 'What gets done', cancel: 'Back', sent: 'Sent: you want to change {w}. Please wait.',
      liked: 'You said yes · {d}', payHalf: 'Pay now (half)', payAll: 'Pay now', payEnd: 'Pay when the job is done', payNow: 'To pay', payRest: 'Still to pay', restLater: 'The rest, {v}, comes at the end, on this same link.',
      paid: 'I paid', paidWait: 'We told {b}. Waiting for confirmation.', gotHalf: '{b} confirmed receiving {v}.', gotAll: 'Paid · confirmed by {b}', receipt: 'Download the receipt', saveImg: 'Save as picture', total: 'Total', to: 'For {n}' },
    es: { loc: 'es-ES', title: 'Lo acordado', work: 'Trabajo', when: 'Cuándo', money: 'Pago', inc: 'Incluye', note: 'Nota', today: 'Hoy', tomorrow: 'Mañana', week: 'Esta semana', date: 'Elegir el día', until: 'hasta {d}',
      end: 'Todo al final', half: 'Mitad antes', all: 'Todo antes', mat: 'Material incluido', matx: 'Material aparte', trip: 'Traslado incluido', ship: 'Envío incluido', memo: 'Una nota de lo que los dos acordaron.',
      like: 'Así está bien', change: 'Quiero cambiar', what: '¿Qué quieres cambiar?', cDate: 'La fecha', cPrice: 'El precio', cContent: 'Lo que se hace', cancel: 'Volver', sent: 'Avisado: quieres cambiar {w}. Espera.',
      liked: 'Dijiste que sí · {d}', payHalf: 'A pagar ahora (mitad)', payAll: 'A pagar ahora', payEnd: 'A pagar al terminar', payNow: 'A pagar', payRest: 'Falta pagar', restLater: 'El resto, {v}, queda para el final, en este mismo enlace.',
      paid: 'Ya pagué', paidWait: 'Avisamos a {b}. Falta confirmar.', gotHalf: '{b} confirmó que recibió {v}.', gotAll: 'Pagado · confirmado por {b}', receipt: 'Descargar el recibo', saveImg: 'Guardar como imagen', total: 'Total', to: 'Para {n}' },
    ko: { loc: 'ko-KR', title: '약속한 내용', work: '하는 일', when: '언제', money: '돈', inc: '포함', note: '참고', today: '오늘', tomorrow: '내일', week: '이번 주', date: '날짜 고르기', until: '{d}까지',
      end: '끝나고 전부', half: '먼저 절반', all: '먼저 전부', mat: '재료 포함', matx: '재료는 따로', trip: '출장비 포함', ship: '배송 포함', memo: '두 사람이 정한 내용을 적어 둔 메모예요.',
      like: '이대로 좋아요', change: '바꾸고 싶어요', what: '무엇을 바꿀까요?', cDate: '날짜', cPrice: '가격', cContent: '내용', cancel: '돌아가기', sent: '알렸어요: {w} 바꾸고 싶어요. 기다려 주세요.',
      liked: '좋아요를 눌렀어요 · {d}', payHalf: '지금 낼 돈 (절반)', payAll: '지금 낼 돈', payEnd: '일이 끝난 뒤 낼 돈', payNow: '낼 돈', payRest: '남은 돈', restLater: '나머지 {v} 은 끝난 뒤, 이 링크에서 내요.',
      paid: '냈어요', paidWait: '{b} 님에게 알렸어요. 확인을 기다려요.', gotHalf: '{b} 님이 {v} 받은 것을 확인했어요.', gotAll: '다 냈어요 · {b} 님 확인', receipt: '영수증 받기', saveImg: '그림으로 저장', total: '합계', to: '{n} 님께' },
    zh: { loc: 'zh-CN', title: '约定内容', work: '工作', when: '时间', money: '付款', inc: '包含', note: '备注', today: '今天', tomorrow: '明天', week: '本周', date: '选日期', until: '{d}前',
      end: '完工后全付', half: '先付一半', all: '先付全款', mat: '含材料', matx: '材料另算', trip: '含上门费', ship: '含运费', memo: '这是双方约定内容的备忘。',
      like: '就这样，好的', change: '我想改一下', what: '想改哪里？', cDate: '日期', cPrice: '价格', cContent: '内容', cancel: '返回', sent: '已通知：您想改{w}。请稍等。',
      liked: '您已同意 · {d}', payHalf: '现在付（一半）', payAll: '现在付', payEnd: '完工后付', payNow: '应付', payRest: '还需付', restLater: '余下 {v} 完工后在同一链接支付。',
      paid: '我付了', paidWait: '已通知 {b}，等待确认。', gotHalf: '{b} 已确认收到 {v}。', gotAll: '已付清 · {b} 已确认', receipt: '下载收据', saveImg: '存为图片', total: '合计', to: '致 {n}' }
  };
  function L(l) { return T[l] || T.pt; }
  function fill(s, v) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return v && v[k] != null ? v[k] : ''; }); }
  var ONSITE = ['mat', 'matx', 'trip'];
  var BY_PROF = { eletricista: ONSITE, encanador: ONSITE, pintor: ONSITE, pedreiro: ONSITE, ar_condicionado: ONSITE, eletrodomesticos: ONSITE, jardinagem: ONSITE, limpeza: ONSITE, celular: ONSITE,
    mudanca: ['trip'], bolos_doces: ['ship'], marmitas: ['ship'], envio: ['ship'], impressao: ['mat', 'ship'], cabeleireiro: ['mat', 'trip'], manicure: ['mat', 'trip'], cilios: ['mat', 'trip'],
    fotografia: ['trip'], eventos: ['mat', 'trip'], aulas: ['mat', 'trip'], design: [], criador: [] };
  function incFor(prof) { return BY_PROF[prof] || ['mat', 'matx', 'trip', 'ship']; }
  function blank() { return { when: '', date: '', money: '', inc: [], note: '' }; }
  function copy(x) { x = x || {}; return { when: x.when || '', date: x.date || '', money: x.money || '', inc: (x.inc || []).slice(), note: x.note || '' }; }
  function empty(x) { return !x || (!x.when && !x.money && !(x.inc || []).length && !x.note); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  /** 고른 '언제' → 실제 날짜. 이번 주 = 이번 주 일요일까지 */
  function dateOf(when, date, now) {
    var d = new Date(now || Date.now()); d.setHours(12, 0, 0, 0);
    if (when === 'tomorrow') d.setDate(d.getDate() + 1);
    else if (when === 'week') d.setDate(d.getDate() + ((7 - d.getDay()) % 7));
    else if (when === 'date') return date || '';
    else if (when !== 'today') return '';
    return iso(d);
  }
  function day(l, s) { var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3], 12).toLocaleDateString(L(l).loc, { weekday: 'short', day: '2-digit', month: '2-digit' }) : ''; }
  function whenText(l, x) {
    if (!x || !x.when) return '';
    var t = L(l); if (x.when === 'week') return t.week + (x.date ? ' (' + fill(t.until, { d: day(l, x.date) }) + ')' : '');
    return day(l, x.date) || t[x.when] || '';
  }
  function pct(money) { return money === 'half' ? 50 : money === 'all' ? 100 : 0; }
  /** 고른 것만 [[이름, 값]] */
  function rows(l, x) {
    var t = L(l), out = []; if (!x) return out;
    if (x.when) out.push([t.when, whenText(l, x)]);
    if (x.money) out.push([t.money, t[x.money]]);
    if ((x.inc || []).length) out.push([t.inc, x.inc.map(function (k) { return t[k]; }).join(' · ')]);
    if (x.note) out.push([t.note, x.note]);
    return out;
  }
  /** 접힌 줄에 보이는 한 줄(고른 값) */
  function line(l, x) {
    var t = L(l), a = [];
    if (!x) return '';
    if (x.when) a.push(x.when === 'date' ? whenText(l, x) || t.date : t[x.when]);
    if (x.money) a.push(t[x.money]);
    (x.inc || []).forEach(function (k) { a.push(t[k]); });
    if (x.note) a.push(x.note);
    return a.join(' · ');
  }
  var api = { T: T, L: L, fill: fill, incFor: incFor, blank: blank, copy: copy, empty: empty, dateOf: dateOf, day: day, whenText: whenText, pct: pct, rows: rows, line: line };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Deal = api;
})(typeof self !== 'undefined' ? self : this);
