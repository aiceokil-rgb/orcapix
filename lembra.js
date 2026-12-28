/* OrçaPix — [1223] lembretes: que aviso mandar, de qual documento e quando. Conta só com o que está neste aparelho;
 * ao servidor vão só o código do link + a hora (Api.plan) — o texto é escrito aqui no celular (ev.js remText).
 * Regras [KIL 1223]: orçamento sem resposta no máximo 2 avisos por orçamento; no máximo 1 aviso por dia; "Já resolvi" para tudo.
 *   seen/unseen 9h, 2 dias depois de passar (o 2º pelo menos 3 dias depois do 1º) · exp 9h na véspera de vencer
 *   eve 18h na véspera do serviço · end 18h no dia em que termina, se falta receber */
(function (root) {
  'use strict';
  var DAY = 86400000, Steps = root.Steps || (typeof require !== 'undefined' ? require('./steps.js') : null);
  function at(ms, days, hour) { var x = new Date(ms); return new Date(x.getFullYear(), x.getMonth(), x.getDate() + days, hour).getTime(); }
  function chaseKind(k) { return k === 'seen' || k === 'unseen' || k === 'exp'; }
  /** docs → lista de avisos futuros. totals(d) = Calc.docTotals; log = { did: [{k, at}] } já disparados */
  function plan(docs, totals, log, now) {
    log = log || {}; now = now || Date.now();
    var eve = [], morn = [], busy = {}, dn = Steps.dayNo;
    Object.keys(log).forEach(function (i) { log[i].forEach(function (x) { busy[dn(x.at)] = 'past'; }); });
    docs.forEach(function (d) {
      if (!d.server || d.practice || d.gone || d.isNew || d.kind !== 'orc' || (d.server.exp && d.server.exp < now)) return;
      var st = Steps.status(d), r = d.remote || {}, mine = log[d.id] || [], c = (d.client && d.client.nick) || '';
      var had = function (k) { return mine.some(function (x) { return x.k === k; }); };
      if ((st === 'sent' || st === 'viewed') && !d.chaseOff && d.sentAt) {
        var tt = totals(d), done = mine.filter(function (x) { return chaseKind(x.k); }), room = 2 - done.length;
        var base = Math.max(d.sentAt, d.sentLast || 0, d.chasedAt || 0), end = d.validDays ? (d.createdAt || d.sentAt) + d.validDays * DAY : 0;
        var ex = end ? at(end, -1, 9) : 0, last = done.length ? Math.max.apply(null, done.map(function (x) { return x.at; })) : 0;
        var ch = Math.max(at(base, 2, 9), last ? at(last, 3, 9) : 0); if (ch <= now) ch = at(now, 1, 9);
        var o = function (k, t) { return { did: d.id, k: k, at: t, c: c, v: tt.total }; };
        if (room > 0 && ex > now && dn(ex) > dn(base) && !had('exp')) { morn.push(o('exp', ex)); room--; }
        if (room > 0 && (!end || dn(ch) < dn(end) - 1)) morn.push(o(st === 'viewed' ? 'seen' : 'unseen', ch));
      }
      var s = r.schedule, m = s && /^(\d{4})-(\d\d)-(\d\d)(?:T(\d\d):(\d\d))?/.exec(s.start || '');
      var gd = Steps.goods(d), ship = st === 'paid' && Steps.prepay(d) && !d.shippedAt; // [1228] 판매·주문 제작: start = 보내기로 한 날
      if (!m || (!ship && st !== 'working' && st !== 'deposit' && !(st === 'sign' && r.schedAns && r.schedAns.ok && !s.early))) return;
      var start = new Date(+m[1], m[2] - 1, +m[3], 12).getTime(), t2 = totals(d), cri = d.prof === 'criador';
      var e1 = at(start, -1, 18), e2 = at(start, Math.max(1, s.days || 1) - 1, 18), rest = d.paidDeposit ? t2.balance : t2.total;
      if (e1 > now && !had('eve')) eve.push({ did: d.id, k: 'eve', at: e1, c: c, v: rest, h: m[4] && !gd ? m[4] + ':' + m[5] : '', cri: cri, gd: gd || undefined });
      if (e2 > now && !ship && !Steps.prepay(d) && !Steps.restClaimed(d) && !had('end') && rest > 0 && !d.restAskedAt && (st === 'working' || !t2.deposit)) eve.push({ did: d.id, k: 'end', at: e2, c: c, v: rest, cri: cri, gd: gd || undefined });
    });
    // 1 aviso por dia: serviço/dinheiro da noite ganha; o "sem resposta" passa para o dia seguinte. No mesmo horário vai tudo num aviso só.
    var out = [], put = function (x) { var n = dn(x.at); if (busy[n] && busy[n] !== x.at) return false; busy[n] = x.at; out.push(x); return true; };
    eve.forEach(put);
    morn.sort(function (a, b) { return (a.k === 'exp' ? 0 : 1) - (b.k === 'exp' ? 0 : 1) || a.at - b.at; }).forEach(function (x) {
      if (x.k === 'exp') { put(x); return; }
      var d = docs.filter(function (y) { return y.id === x.did; })[0], lim = d.validDays ? dn((d.createdAt || d.sentAt) + d.validDays * DAY) - 1 : Infinity;
      for (var i = 0; i < 6 && dn(x.at) < lim; i++) { if (put(x)) return; x.at = at(x.at, 1, 9); }
    });
    return out.sort(function (a, b) { return a.at - b.at; }).slice(0, 60);
  }
  var api = { plan: plan, chaseKind: chaseKind };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Lembra = api;
})(typeof self !== 'undefined' ? self : this);
