/* OrçaPix — [M2.15] "o que fazer agora": um lugar só que diz em que passo cada documento está, de quem é a vez
 * e qual é o botão grande. O Início (cartões "Minha vez"), o detalhe (barra de passos) e os avisos usam isto,
 * para nunca dizerem coisas diferentes. Sem texto aqui: só chaves (i18n.js "ns_*", "sl_*") e valores.
 * status(d) veio do app.js (M2.9) sem mudança. nextStep(d, tt) precisa dos totais (Calc.docTotals). */
(function (root) {
  'use strict';
  function status(d) {
    var r = d.remote || {};
    if (d.canceled || r.canceled) return 'canceled';
    if (d.kind === 'cob') return d.paidAll ? 'paid' : !d.sentAt ? 'draft' : (r.lastPago ? 'claimed' : 'to_receive');
    if (d.paidAll || d.kind === 'rec') return 'paid';
    if (d.kind === 'os') return d.os && d.os.doneAt ? 'done' : 'working';
    if (d.v2) { // [1229] 새 견적: 좋아요 → 돈. 계약·날짜 왕복 없음
      var lr = r.lastReply, fresh = lr && lr.ver === r.v;
      if (d.paidDeposit) return 'working';
      if (fresh && lr.type === 'aceito') return d.deal && (d.deal.money === 'half' || d.deal.money === 'all') ? 'deposit' : 'working';
      return fresh ? 'replied' : d.viewedV && d.server && d.viewedV === d.server.v ? 'viewed' : d.sentAt ? 'sent' : 'draft';
    }
    if (r.contractDone || r.noContract) return d.paidDeposit ? 'working' : 'deposit';
    if (r.schedule && r.schedule.early && d.kind === 'orc') return 'sign';
    if (r.schedAns && r.schedAns.ok) return 'sign';
    if (r.schedule) return 'scheduling';
    if (r.lastReply && r.lastReply.type === 'aceito' && r.lastReply.ver === r.v) return 'accepted';
    if (r.lastReply && r.lastReply.ver === r.v) return 'replied';
    if (d.viewedV && d.server && d.viewedV === d.server.v) return 'viewed';
    if (d.sentAt) return 'sent';
    return 'draft';
  }
  var DAY = 86400000;
  function dayNo(ms) { var x = new Date(ms); return Math.round(Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()) / DAY); } // dia do calendário deste aparelho
  /** [1223] 답 없는 견적 — 보낸(또는 마지막으로 다시 알린) 지 2일째부터 'seen'(열어 봄)·'unseen'(안 열어 봄), 만료 하루 전·당일은 'exp'·'exp0'.
   *  업체가 "Já resolvi"(chaseOff)를 누른 것·연습·만료 지난 것은 없음. 카드와 알림이 같이 쓴다. */
  function chase(d, now) {
    var st = status(d); now = now || Date.now();
    if (d.kind !== 'orc' || !d.server || !d.sentAt || d.practice || d.chaseOff || d.gone || (st !== 'sent' && st !== 'viewed')) return null;
    var base = Math.max(d.sentAt, d.sentLast || 0, d.chasedAt || 0), t = dayNo(now), left = d.validDays ? dayNo((d.createdAt || d.sentAt) + d.validDays * DAY) - t : 99;
    if (left < 0) return null;
    if (left <= 1 && dayNo(base) < t) return left ? 'exp' : 'exp0';
    return t - dayNo(base) >= 2 ? (st === 'viewed' ? 'seen' : 'unseen') : null;
  }
  /** [1223] 약속한 일: 내일이면 'tm', 오늘(끝나기 전)이면 'td', 끝나는 날 저녁(18시)부터 'end', 그 밖은 null */
  function jobDay(d, at) {
    var s = (d.remote || {}).schedule, m = s && /^(\d{4})-(\d\d)-(\d\d)(?:T(\d\d):(\d\d))?/.exec(s.start || ''); if (!m) return null;
    var x = new Date(at || Date.now()), t = dayNo(x), a = dayNo(new Date(+m[1], m[2] - 1, +m[3], 12)), z = a + Math.max(1, s.days || 1) - 1;
    var k = t > z || (t === z && x.getHours() >= 18) ? 'end' : t >= a ? 'td' : t === a - 1 ? 'tm' : '';
    return k ? { k: k, h: m[4] && m[4] + m[5] !== '2359' ? m[4] + ':' + m[5] : '' } : null;
  }
  /** [1228] 물건을 만들어 주거나 파는 약속(schedule.mode 'make'|'sale') — start 는 '이 날까지 보냄'(시각 23:59 = 날짜만) */
  function goods(d) { var r = d.remote || {}, s = r.schedule; return !!s && !r.noContract && (s.mode === 'make' || s.mode === 'sale'); }
  /** 보내기 전에 모두 받기로 한 약속 */
  function prepay(d) { return goods(d) && d.remote.schedule.pw === 'pre'; }
  /** [1228] 손님이 "냈어요"(선금 말고 나머지·전체)를 눌렀는데 아직 확인 안 함. 잔금 요청을 안 보냈어도 냈다고 하면 확인할 차례 */
  function restClaimed(d) { var p = (d.remote || {}).lastPago; return !!p && !d.paidAll && p.at > (d.restAskedAt || 0) && p.part !== 'deposit'; }
  /** passos que aparecem na barra, conforme o tipo e o caminho do documento */
  function stepsOf(d, tt) {
    var r = d.remote || {};
    if (d.kind === 'rec') return [];
    if (d.v2 && d.kind === 'orc') return ['send', 'reply'].concat(d.deal && d.deal.money === 'half' ? ['dep', 'rest'] : ['rest']);
    if (d.kind === 'cob') return ['cob_send', 'cob_pay', 'cob_ok'];
    if (d.kind === 'os') return ['os_plan', 'os_work', 'os_sign'];
    var early = !!(r.schedule && r.schedule.early && !r.noContract);
    var out = early ? ['qc', 'sign'] : r.noContract ? ['send', 'reply'] : ['send', 'reply', 'deal'];
    if (tt.deposit > 0 || d.paidDeposit) out.push('dep');
    return out.concat(prepay(d) ? ['rest', 'ship'] : goods(d) ? ['ship', 'rest'] : ['work', 'rest']);
  }
  /**
   * → { st, steps: [{k, s:'done'|'now'|'todo'}], now: { k, who:'me'|'client'|'done'|'none', title, body, btn, act, alt, altAct, v } }
   * title/body/btn/alt são chaves; v = valores para preencher ({c} cliente, {r} resposta, {v} valor).
   */
  /** [1229] 새 견적(v2): 손님이 좋아요 → "받았어요" 하나씩. 잔금 요청·영수증 보내기 없음(같은 링크가 바뀜) */
  function nextV2(d, tt, at, st, set, v) {
    var r = d.remote || {}, p = r.lastPago, money = (d.deal || {}).money;
    var claimed = !!p && !d.paidAll && p.at > (d.paidDepositAt || 0);
    if (st === 'replied') { var about = r.lastReply.about; v.r = about || ''; return set('reply', 'me', 'v2_chg_t' + (about ? '_' + about : ''), 'v2_chg_b', 'v2_chg_btn', 'edit'); }
    if (st === 'paid') return set('rest', 'done', 'ns_all_t', 'v2_done_b');
    var half = money === 'half' && !d.paidDeposit;
    v.v = half ? tt.deposit : d.paidDeposit ? tt.balance : tt.total;
    var k = half ? 'dep' : 'rest', act = half ? 'depositPaid' : 'allPaid';
    if (claimed) return set(k, 'me', 'ns_claimed_t', 'ns_claimed_b', 'ns_got_btn', act);
    if (half || money === 'all') return set(k, 'client', 'ns_wait_t', 'v2_pre_b', null, null, 'v2_got', act);
    var dt = (d.deal || {}).date;
    if (dt) {
      var x = new Date(at || Date.now()), diff = dayNo(new Date(+dt.slice(0, 4), +dt.slice(5, 7) - 1, +dt.slice(8, 10), 12)) - dayNo(x);
      if (diff <= 1) return set(k, 'me', diff > 0 ? 'ns_job_tm_t' : diff < 0 ? 'ns_job_end_t' : 'ns_job_td_t', 'v2_job_b', 'ns_got_btn', act);
    }
    return set(k, 'client', 'ns_wait_t', 'v2_after_b', null, null, 'v2_got', act);
  }
  function nextStep(d, tt, at) {
    var r = d.remote || {}, st = status(d), sg = r.signs || {}, c = (d.client && d.client.nick) || '';
    var steps = stepsOf(d, tt), early = !!(r.schedule && r.schedule.early && !r.noContract);
    var ch, v = { c: c }, now = { k: steps[0] || 'rec', who: 'me', v: v };
    var set = function (k, who, title, body, btn, act, alt, altAct) { now = { k: k, who: who, title: title, body: body, btn: btn || null, act: act || null, alt: alt || null, altAct: altAct || null, v: v }; };
    var gd = goods(d), pre = prepay(d), restDue = function () { return d.paidDeposit ? tt.balance : tt.total; };
    if (st === 'canceled') set(steps[0] || 'rec', 'none', 'ns_canceled_t', 'ns_canceled_b');
    else if (d.v2 && d.kind === 'orc' && st !== 'draft' && st !== 'sent' && st !== 'viewed') { v.h = ''; nextV2(d, tt, at, st, set, v); }
    else if (d.kind === 'rec') { if (st === 'paid' && d.sentAt) set('rec', 'done', 'ns_rec_sent_t', 'ns_rec_sent_b'); else set('rec', 'me', 'ns_rec_t', 'ns_rec_b', 'ns_rec_btn', d.lines.length && c ? 'send' : 'edit'); }
    else if (d.kind === 'cob') {
      v.v = tt.total;
      if (st === 'draft') set('cob_send', 'me', 'ns_cob_send_t', 'ns_cob_send_b', d.lines.length && c ? 'ns_cob_send_btn' : 'ns_finish_btn', d.lines.length && c ? 'send' : 'edit');
      else if (st === 'to_receive') set('cob_pay', 'client', 'ns_wait_t', 'ns_cob_wait_b', null, null, 'ns_remind', 'cobRemind');
      else if (st === 'claimed') set('cob_ok', 'me', 'ns_claimed_t', 'ns_claimed_b', 'ns_got_btn', 'cobPaid');
      else set('cob_ok', 'done', 'ns_all_t', 'ns_all_b', null, null, d.recId ? 'ns_see_rec' : null, d.recId ? 'seeRec' : null); // [M2.29-2] 끝 = 초록 카드 + 할 일 없음
    } else if (d.kind === 'os') {
      if (st === 'done') set('os_sign', 'done', 'ns_all_t', 'ns_os_done_b');
      else set('os_work', 'me', 'ns_os_t', 'ns_os_b', 'ns_os_btn', 'edit');
    } else if (st === 'draft') set(early ? 'qc' : 'send', 'me', 'ns_send_t', 'ns_send_b', d.lines.length && c ? 'ns_send_btn' : 'ns_finish_btn', d.lines.length && c ? 'send' : 'edit');
    else if ((ch = chase(d, at))) { v.v = tt.total; set('reply', 'me', 'ns_ch_' + ch + '_t', 'ns_ch_' + (ch === 'seen' ? 'seen' : ch === 'unseen' ? 'unseen' : 'exp') + '_b', 'ns_ch_btn', 'nudge', 'ns_ch_done', 'chaseOff'); now.chase = ch; }
    else if (st === 'sent' || st === 'viewed') set('reply', 'client', 'ns_wait_t', st === 'viewed' ? 'ns_viewed_b' : 'ns_unseen_b', null, null, 'ns_remind', 'nudge');
    else if (st === 'replied') { v.r = r.lastReply.type; set('reply', 'me', 'ns_replied_t', 'ns_replied_b', 'ns_replied_btn', 'resp'); }
    else if (st === 'accepted') set('deal', 'me', 'ns_deal_t', 'ns_deal_b', 'ns_deal_btn', 'deal', 'ns_skip', 'skip');
    else if (st === 'scheduling') {
      if (r.schedAns && !r.schedAns.ok) set('deal', 'me', 'ns_altdate_t', 'ns_altdate_b', 'ns_altdate_btn', 'resp');
      else set('deal', 'client', 'ns_wait_t', 'ns_date_wait_b', null, null, 'ns_remind', 'nudge');
    } else if (st === 'sign') {
      var k = early ? 'sign' : 'deal', req = r.contractReq && r.schedule && r.contractReq.at >= (r.schedule.at || 0);
      if (req) set(k, 'me', 'ns_creq_t', 'ns_creq_b', 'ns_creq_btn', 'resp');
      else if (sg.client && !sg.owner) { set(k, 'me', 'ns_csigned_t', 'ns_csigned_b', 'ns_sign_btn', 'sign'); now.red = true; } // [M2.27-2] 급한 일 = 빨강
      else if (sg.owner && !sg.client) set(k, 'client', 'ns_wait_t', 'ns_sign_wait_b', null, null, 'ns_remind', 'remindSign');
      else set(k, 'me', 'ns_sign_t', 'ns_sign_b', 'ns_sign_first_btn', 'sign');
    } else if ((st === 'deposit' || st === 'working') && restClaimed(d)) { // [1228] 선금을 건너뛰고 전부 냈다고 해도 여기로
      v.v = restDue(); set('rest', 'me', 'ns_claimed_t', 'ns_claimed_b', 'ns_got_btn', 'allPaid', 'ns_notyet', 'chargeRest'); now.claimed = true;
    } else if (st === 'deposit' && tt.deposit > 0 && !d.paidDeposit) {
      v.v = tt.deposit;
      if (r.lastPago && r.lastPago.part !== 'rest') set('dep', 'me', 'ns_claimed_t', 'ns_claimed_b', 'ns_got_btn', 'depositPaid');
      else set('dep', 'client', 'ns_wait_t', 'ns_dep_wait_b', null, null, 'ns_dep_again', 'chargeDeposit');
    } else if (st === 'deposit' || st === 'working') {
      v.v = restDue();
      var asked = d.restAskedAt || 0;
      if (pre && !asked) set('rest', 'client', 'ns_wait_t', 'ns_pre_wait_b', null, null, 'ns_remind', 'chargeRest'); // 손님 화면에 이미 Pix 가 나와 있음
      else if (asked) set('rest', 'client', 'ns_wait_t', 'ns_rest_wait_b', null, null, 'ns_remind', 'chargeRest');
      else {
        var jb = jobDay(d, at); if (jb) v.h = jb.h; // [1223] 전날·당일·끝난 뒤는 제목이 바뀜(알림이 없는 휴대폰도 여기서 봄)
        if (gd) set('ship', 'me', jb ? 'ns_gd_' + jb.k + '_t' : 'ns_gd_t', 'ns_gd_b', 'ns_gd_btn', 'chargeRest', 'ns_got_alt', 'allPaid');
        else set('work', 'me', jb ? 'ns_job_' + jb.k + '_t' : 'ns_work_t', jb && jb.k !== 'end' ? 'ns_job_b' : 'ns_work_b', 'ns_work_btn', 'chargeRest', 'ns_got_alt', 'allPaid');
        if (jb) now.job = jb.k;
      }
    } else if (st === 'paid' && pre && !d.shippedAt) set('ship', 'me', 'ns_ship_t', 'ns_ship_b', 'ns_ship_btn', 'shipped', 'ns_ship_done', 'shipDone');
    else if (st === 'paid') set(steps[steps.length - 1] || 'rest', 'done', 'ns_all_t', 'ns_all_b', null, null, d.recId ? 'ns_see_rec' : 'ns_mk_rec', d.recId ? 'seeRec' : 'mkRec'); // [M2.29-2] 영수증은 고를 수 있는 다음 일
    var i = steps.indexOf(now.k), all = now.who === 'done';
    return { st: st, now: now, steps: steps.map(function (k, j) { return { k: k, s: all || j < i ? 'done' : j === i ? 'now' : 'todo' }; }) };
  }
  var api = { status: status, nextStep: nextStep, stepsOf: stepsOf, chase: chase, jobDay: jobDay, goods: goods, prepay: prepay, restClaimed: restClaimed, dayNo: dayNo };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Steps = api;
})(typeof self !== 'undefined' ? self : this);
