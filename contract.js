/* OrçaPix — texto do contrato de prestação de serviço (rascunho; revisar com profissional antes do lançamento).
 * Fonte do texto: docs/legal/contrato-pt.md (mudar os dois juntos). Sempre em português.
 * Usado pelo app (PDF do contrato) e pela página do cliente (ler contrato). */
(function (root) {
  'use strict';
  var PAY = { pix: 'Pix', dinheiro: 'dinheiro', cartao: 'cartão', transferencia: 'transferência bancária' };

  function fmtDate(s) { // 'YYYY-MM-DDTHH:MM' → '20/11/2026 às 08:00'
    if (!s) return '___/___/____';
    var d = s.split('T')[0].split('-'), h = (s.split('T')[1] || '').slice(0, 5);
    return d[2] + '/' + d[1] + '/' + d[0] + (h ? ' às ' + h : '');
  }
  function plural(n, a, b) { return n + ' ' + (n === 1 ? a : b); }

  /** devolve [{h: título, p: [parágrafos]}] — o mesmo texto vira PDF e tela */
  function build(o) {
    var doc = o.doc, t = o.totals, s = o.schedule || {}, brl = o.brl;
    var biz = doc.biz || {}, cli = o.clientName || '________________________';
    var items = (doc.lines || []).map(function (l) {
      return '• ' + l.name + ' — ' + String(l.qty).replace('.', ',') + ' × ' + brl(l.price) + (l.material ? ' (material)' : '');
    });
    var pay = PAY[s.pay] || s.pay || 'Pix';
    return [
      { h: 'CONTRATO DE PRESTAÇÃO DE SERVIÇO', p: [
        'Orçamento nº ' + (doc.num || '—') + ' · versão ' + (o.version || 1) + ' · gerado pelo OrçaPix (orcapix.duriup.com.br).'
      ] },
      { h: '1. Partes', p: [
        'CONTRATADO: ' + (biz.name || '') + (biz.docid ? ', CPF/CNPJ ' + biz.docid : '') + (biz.city ? ', ' + biz.city : '') + (biz.wa ? ', WhatsApp ' + (root.Inp ? root.Inp.phoneText(biz.wa) : biz.wa) : '') + '.',
        'CONTRATANTE: ' + cli + (o.clientCpf ? ', CPF ' + o.clientCpf : '') + '.'
      ] },
      { h: '2. Serviço', p: ['O CONTRATADO fará os serviços e fornecerá os itens abaixo, conforme o orçamento aprovado pelo CONTRATANTE:'].concat(items) },
      { h: '3. Valor e pagamento', p: [
        'Valor total: ' + brl(t.total) + (t.discount ? ' (já com desconto de ' + brl(t.discount) + ')' : '') + '.',
        t.deposit > 0
          ? 'Sinal: ' + brl(t.deposit) + (t.materials ? ' (materiais ' + brl(Math.min(t.materials, t.deposit)) + ' + até 10% da mão de obra)' : ' (até 10% da mão de obra)') + ', pago por Pix depois da assinatura deste contrato.'
          : 'Não há sinal: nada é pago antes do serviço.',
        'Restante: ' + brl(t.balance) + ', pago por ' + pay + ' ao final do serviço.',
        'O pagamento é feito diretamente ao CONTRATADO. O OrçaPix não recebe, não guarda e não intermedeia dinheiro.'
      ] },
      { h: '4. Prazo', p: [
        'Início: ' + fmtDate(s.start) + '. Duração prevista: ' + plural(s.days || 1, 'dia', 'dias') + '.',
        'Atrasos por chuva, falta de acesso ao local, falta de material comprado pelo CONTRATANTE ou mudanças pedidas por ele não são culpa do CONTRATADO; as partes combinam nova data.'
      ].concat(s.note ? ['Observação: ' + s.note] : []) },
      { h: '5. Mudanças', p: [
        'Qualquer serviço ou material fora deste contrato será orçado à parte e só será feito com o aceite do CONTRATANTE.'
      ].concat(doc.notes ? ['Condições do orçamento: ' + doc.notes] : []) },
      { h: '6. Cancelamento', p: [
        'Se o CONTRATANTE desistir antes do início, os materiais já comprados para este serviço não são devolvidos em dinheiro e o restante do sinal é devolvido em até 7 dias.',
        'Se o CONTRATADO desistir, devolve todo o sinal em até 7 dias.'
      ] },
      { h: '7. Garantia', p: [
        'O CONTRATADO garante o serviço executado conforme o Código de Defesa do Consumidor (Lei 8.078/1990), sem prejuízo da garantia dos fabricantes dos materiais.'
      ] },
      { h: '8. Assinatura eletrônica', p: [
        'As partes assinam este contrato eletronicamente, com nome e assinatura feita na tela, e aceitam essa forma de assinatura (Lei 14.063/2020 e MP 2.200-2/2001, art. 10, § 2º). Cada parte guarda uma cópia em PDF.',
        'Este documento não é nota fiscal.'
      ] }
    ];
  }
  var api = { build: build, fmtDate: fmtDate, PAY: PAY };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Contract = api;
})(this);
