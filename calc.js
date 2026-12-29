/*
 * OrçaPix — cálculo (porta web de :core calc/Totals.kt). Dinheiro em centavos inteiros, arredondamento meio para cima.
 * Linha = qtd × unit. Subtotal − desconto (% ou R$) + extra = total.
 * Sinal (OrçaPix justo, SPEC §11.3): materiais podem ser pagos antes; mão de obra no máximo 10% (chips 0·5·10).
 * Se mudar algo aqui, mude no app (core) e rode webtest/calc.test.js.
 */
(function (root) {
  'use strict';
  var MAX_LABOR_PERCENT = 10;      // "Orçamento justo": até 10% da mão de obra (vale para todos)
  var DEPOSIT_CHIPS = [0, 5, 10];
  // [M2.12-4] teto do sinal por profissão (KIL 1130: só criador de conteúdo até 50%). O resto continua 10%.
  var SINAL_MAX = { criador: 50 };
  var CHIPS_BY = { criador: [0, 10, 30, 50] };
  function sinalMax(prof) { return SINAL_MAX[prof] || MAX_LABOR_PERCENT; }
  function chipsFor(prof) { return CHIPS_BY[prof] || DEPOSIT_CHIPS; }

  function z(n) { n = Number(n); return isFinite(n) && n > 0 ? n : 0; }
  /** meio para cima em valor positivo (centavos); tolera erro de ponto flutuante */
  function roundHalfUp(x) { return Math.floor(x + 0.5 + 1e-9); }
  function pctClamp(p) { return Math.min(z(p), 100); }

  /** qtd (pode ter decimais, ex. 2,5 m²) × unit em centavos → centavos */
  function lineAmount(qty, unitCents) {
    // qtd com até 3 casas: trabalha em milésimos para não errar 33,335 × 3
    var q = Math.round(z(qty) * 1000), u = z(unitCents);
    return roundHalfUp(q * u / 1000);
  }

  /**
   * input: {lines:[{qty, price (centavos), material}], discountType:'amount'|'percent', discount (centavos ou %),
   *         extra (centavos), depositPercent (0~100, sobre o total — igual ao Calculator do app)}
   */
  function compute(input) {
    var lines = input.lines || [];
    var subtotal = 0, materials = 0;
    lines.forEach(function (l) {
      var a = lineAmount(l.qty, l.price);
      subtotal += a;
      if (l.material) materials += a;
    });
    var discount = input.discountType === 'percent'
      ? roundHalfUp(subtotal * pctClamp(input.discount) / 100)
      : Math.round(z(input.discount));
    discount = Math.min(discount, subtotal);
    // [M2.2-5] cupom: depois do desconto, % ou R$, nunca passa do que sobrou
    var cp = input.coupon, coupon = 0;
    if (cp && cp.value > 0) coupon = Math.min(subtotal - discount, cp.type === 'percent' ? roundHalfUp((subtotal - discount) * pctClamp(cp.value) / 100) : Math.round(z(cp.value)));
    var extra = Math.round(z(input.extra));
    var total = Math.max(0, subtotal - discount - coupon + extra);
    var deposit = roundHalfUp(total * pctClamp(input.depositPercent) / 100);
    return {
      subtotal: subtotal, discount: discount, coupon: coupon, extra: extra, total: total,
      deposit: deposit, balance: total - deposit,
      materials: materials, labor: subtotal - materials
    };
  }

  /** maior sinal permitido: materiais + 10% da mão de obra (desconto/extra contam na mão de obra) */
  function maxDeposit(t) {
    var laborPart = Math.max(0, t.total - t.materials);
    return Math.min(t.materials, t.total) + roundHalfUp(laborPart * MAX_LABOR_PERCENT / 100);
  }
  function isFair(t) { return t.deposit <= maxDeposit(t); }

  /**
   * Sinal do documento web: materiais (pagos antes) + laborPercent% da mão de obra.
   * laborPercent fica em 0~10 (o app não deixa passar de 10%).
   */
  function webDeposit(t, laborPercent, prof) {
    var p = Math.min(pctClamp(laborPercent), sinalMax(prof));
    var laborPart = Math.max(0, t.total - t.materials);
    return Math.min(t.materials, t.total) + roundHalfUp(laborPart * p / 100);
  }

  /** documento salvo → totais (formato usado pela web e pelo servidor) */
  function docTotals(doc) {
    var t = compute({
      lines: doc.lines || [], discountType: doc.discountType || 'amount', discount: doc.discount || 0,
      extra: doc.extra || 0, depositPercent: 0, coupon: doc.coupon || null
    });
    // [1229 KIL] 새 문서(v2): "먼저 절반·전부" = 합계 그대로의 %. 선금 상한·공정 견적 표시 없음. 옛 문서는 그대로
    t.deposit = doc.v2 ? roundHalfUp(t.total * pctClamp(doc.depositPct) / 100) : webDeposit(t, doc.depositPct || 0, doc.profId);
    t.balance = t.total - t.deposit;
    t.fair = !doc.v2 && t.deposit <= maxDeposit(t);
    return t;
  }

  var api = {
    MAX_LABOR_PERCENT: MAX_LABOR_PERCENT, DEPOSIT_CHIPS: DEPOSIT_CHIPS, SINAL_MAX: SINAL_MAX, sinalMax: sinalMax, chipsFor: chipsFor,
    lineAmount: lineAmount, compute: compute, maxDeposit: maxDeposit, isFair: isFair,
    webDeposit: webDeposit, docTotals: docTotals
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Calc = api;
})(this);
