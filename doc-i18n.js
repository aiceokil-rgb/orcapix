/* OrçaPix — textos do DOCUMENTO (o que o cliente recebe): PDF, contrato, mensagem do WhatsApp e página do link.
 * M2.3: o idioma do documento é escolhido a cada envio (pt·en·es·ko·zh), separado do idioma da tela.
 * pt é o original. Dinheiro sempre R$ (formato brasileiro); datas no formato do idioma. {x} = valor que entra. */
var DOC_T = {
pt: {
  name: 'Português', loc: 'pt-BR',
  kind: { orc: 'ORÇAMENTO', os: 'ORDEM DE SERVIÇO', rec: 'RECIBO', ctr: 'CONTRATO' },
  kindName: { orc: 'orçamento', os: 'ordem de serviço', rec: 'recibo' },
  no: 'nº', client: 'Cliente', desc: 'Descrição', qty: 'Qtd', unit: 'Unit.', total: 'Total', TOTAL: 'TOTAL', subtotal: 'Subtotal', discount: 'Desconto', coupon: 'Cupom', extra: 'Adicional',
  material: 'material', validUntil: 'Válido até {d}', payPix: 'Pague com Pix', key: 'Chave ({t})', copia: 'Pix copia e cola:',
  planDeposit: 'Sinal {p}(após assinatura do contrato)', planEnd: 'Pagamento ao final do serviço', planPay: 'Valor a pagar',
  fair: 'Orçamento justo OrçaPix · sinal até 10% da mão de obra', fairShort: '✓ Orçamento justo', notNF: 'Este documento não é nota fiscal.',
  signClient: 'Assinatura do cliente', received: 'Recebi de {n} a importância de {v}, referente aos itens acima.', paid: 'PAGO',
  kt: { CPF: 'CPF', CNPJ: 'CNPJ', PHONE: 'celular', EMAIL: 'e-mail', EVP: 'aleatória' },
  promo: { free: 'grátis', title: 'Este orçamento foi feito em 1 minuto pelo celular.', sub: 'Você também trabalha por conta própria? Mande orçamentos pelo WhatsApp: o cliente aprova, assina o contrato e paga por Pix no link.', btn: 'Toque aqui e use grátis » orcapix.duriup.com.br', cam: 'Aponte a câmera', line: 'Feito com OrçaPix em 1 minuto — toque e use grátis: orcapix.duriup.com.br' },
  os: { date: 'Data do serviço', address: 'Endereço', checklist: 'Serviços', before: 'Antes', after: 'Depois', done: 'Serviço concluído em {d}', signDone: 'Assinatura do cliente (serviço concluído)', status: { working: 'Em andamento', done: 'Concluída' } },
  rec: { what: { sinal: 'Sinal', restante: 'Restante', total: 'Valor total' }, method: { pix: 'Pix', dinheiro: 'Dinheiro', cartao: 'Cartão', transferencia: 'Transferência' }, date: 'Data do pagamento', via: 'Forma de pagamento', ref: 'Referente a', remaining: 'Falta pagar: {v}', settled: 'Quitado — nada a pagar.', receivedNow: 'Valor recebido' },
  msg: {
    kinds: { orc: 'o orçamento', os: 'a ordem de serviço', rec: 'o recibo' }, // com artigo, só na mensagem
    send: 'Olá {n}, segue {k} nº {num}{v} de {biz}: *{t}*.', ver: ' (versão {v})',
    link: 'Veja e responda por aqui (sem cadastro):', items: 'Itens:', pixCopy: 'Pix copia e cola ({l}, {v}):',
    keep: 'Olá {n}, obrigado pelo retorno! O valor do orçamento nº {num} fica em {v}. Qualquer dúvida, estou à disposição.',
    date: 'Olá {n}, que bom que aceitou! Proponho começar em {d}. Confirme ou sugira outra data aqui:',
    deposit: 'Olá {n}, contrato assinado! Segue o Pix do sinal ({v}) do orçamento nº {num}.', rest: 'Olá {n}, serviço concluído! Segue o Pix ({v}) do orçamento nº {num}.',
    alsoHere: 'Também está aqui: {l}'
  },
  date: { at: 'às', day: 'dia', days: 'dias' },
  contract: {
    title: 'CONTRATO DE PRESTAÇÃO DE SERVIÇO', ref: 'Orçamento nº {num} · versão {v} · gerado pelo OrçaPix (orcapix.duriup.com.br).',
    h1: '1. Partes', contractor: 'CONTRATADO: {biz}{doc}{city}{wa}.', docid: ', CPF/CNPJ {x}', wa: ', WhatsApp {x}', client: 'CONTRATANTE: {n}{cpf}.', cpf: ', CPF {x}',
    h2: '2. Serviço', service: 'O CONTRATADO fará os serviços e fornecerá os itens abaixo, conforme o orçamento aprovado pelo CONTRATANTE:',
    h3: '3. Valor e pagamento', total: 'Valor total: {t}{d}.', withDiscount: ' (já com desconto de {x})',
    deposit: 'Sinal: {v}{m}, pago por Pix depois da assinatura deste contrato.', depMat: ' (materiais {x} + até 10% da mão de obra)', depLab: ' (até 10% da mão de obra)', noDeposit: 'Não há sinal: nada é pago antes do serviço.',
    rest: 'Restante: {v}, pago por {p} ao final do serviço.', direct: 'O pagamento é feito diretamente ao CONTRATADO. O OrçaPix não recebe, não guarda e não intermedeia dinheiro.',
    pay: { pix: 'Pix', dinheiro: 'dinheiro', cartao: 'cartão', transferencia: 'transferência bancária' },
    h4: '4. Prazo', start: 'Início: {d}. Duração prevista: {n}.', delays: 'Atrasos por chuva, falta de acesso ao local, falta de material comprado pelo CONTRATANTE ou mudanças pedidas por ele não são culpa do CONTRATADO; as partes combinam nova data.', note: 'Observação: {x}',
    h5: '5. Mudanças', changes: 'Qualquer serviço ou material fora deste contrato será orçado à parte e só será feito com o aceite do CONTRATANTE.', conditions: 'Condições do orçamento: {x}',
    h6: '6. Cancelamento', cancel1: 'Se o CONTRATANTE desistir antes do início, os materiais já comprados para este serviço não são devolvidos em dinheiro e o restante do sinal é devolvido em até 7 dias.', cancel2: 'Se o CONTRATADO desistir, devolve todo o sinal em até 7 dias.',
    h7: '7. Garantia', warranty: 'O CONTRATADO garante o serviço executado conforme o Código de Defesa do Consumidor (Lei 8.078/1990), sem prejuízo da garantia dos fabricantes dos materiais.',
    h8: '8. Assinatura eletrônica', esign: 'As partes assinam este contrato eletronicamente, com nome e assinatura feita na tela, e aceitam essa forma de assinatura (Lei 14.063/2020 e MP 2.200-2/2001, art. 10, § 2º). Cada parte guarda uma cópia em PDF.',
    contractor_l: 'CONTRATADO', client_l: 'CONTRATANTE', signedAt: 'Assinado em {d}',
    legalNote: ''
  },
  // página do link do cliente
  page: {
    hello: 'Olá, {n}', version: 'versão {v}', validUntil: 'Válido até {d}', depositAfter: 'sinal {v} só depois do contrato', noDeposit: 'sem sinal: paga no final',
    removed: 'retirado', new: 'novo', changed: 'alterado', fullPdf: 'Ver PDF completo',
    q: 'O que você achou?', qSub: 'Um toque já avisa o profissional. Sem cadastro.', accept: 'Aceito, vamos combinar',
    r: { aceito: 'Aceito', caro: 'Achei caro', negociar: 'Quero negociar', mudar: 'Quero mudar algo', pensando: 'Ainda pensando', comparando: 'Estou comparando com outros', cupom: 'Cupom enviado' },
    youReplied: 'Você respondeu: {r}', fairPrice: 'Quanto você acha justo? (opcional)', otherValue: 'Ou outro valor', removeQ: 'Quer tirar algum item? (opcional)',
    noteLbl: 'Recado (opcional) — toque ou escreva', notePh: 'Ex.: Se eu fechar hoje, dá pra tirar a visita?',
    quick: ['Se eu fechar hoje, tem desconto?', 'Dá pra parcelar?', 'Posso comprar o material?', 'Preciso para esta semana.'],
    back: 'Voltar', sendReply: 'Enviar resposta', haveCoupon: 'Tenho um cupom', couponTitle: 'Tenho um cupom', couponSub: 'Digite o código. O profissional confirma e manda o orçamento com o desconto.', couponLbl: 'Código do cupom', sendCode: 'Enviar código',
    acceptConfirm: 'Aceitar o orçamento de {v}? Depois vocês combinam a data e assinam o contrato.', notified: 'Pronto! {b} foi avisado.', willAnswer: '{b} foi avisado e vai te responder.', gotCoupon: '{b} recebeu o cupom e vai confirmar.',
    accepted: 'Aceito! ✓', waitDate: '{b} vai propor a data de início. Você recebe pelo WhatsApp e confirma aqui mesmo.', askedOther: 'Você pediu outra data', waitAnswer: 'Aguardando {b} responder.',
    proposed: 'Data proposta', agreed: 'Data combinada', confirmed: 'Confirmada', confirmDate: 'Confirmar data', otherDate: 'Prefiro outra data', otherDateLbl: 'Outra data', otherLbl: 'Outra', hour: 'Hora', askDate: 'Pedir essa data', tomorrow: 'Amanhã', dateOk: 'Data confirmada!', pickDay: 'Escolha o dia.',
    start: 'Início', duration: 'Duração', value: 'Valor', depositAfterSign: 'Sinal após assinar', restEnd: 'Restante no fim',
    contract: 'Contrato de serviço', readContract: 'Ler contrato', close: 'Fechar', youSigned: '✓ Você assinou', waitSign: 'Aguardando a assinatura de {b}. O Pix do sinal aparece aqui quando os dois assinarem.',
    fullName: 'Seu nome completo', cpfOpt: 'CPF (opcional)', signHere: 'Assine com o dedo', clear: 'Limpar', signPix: 'Assinar e ver o Pix do sinal', sign: 'Assinar contrato',
    needName: 'Digite seu nome completo (nome e sobrenome).', badCpf: 'CPF inválido (ou deixe em branco).', needSign: 'Assine no quadro com o dedo.', signed: 'Contrato assinado!',
    contractDone: 'Contrato assinado', both: '✓ os dois', downloadContract: 'Baixar contrato (PDF)', pixDeposit: 'Pix do sinal · {v}', keyOf: 'Chave: {k} · {b}', copyPix: 'Copiar Pix copia e cola', copied: 'Copiado! Cole no app do seu banco, em Pix copia e cola.', restLater: 'Restante ({v}) no fim do serviço.', noDepositPay: 'Sem sinal. Você paga {v} no fim do serviço.',
    canceled: 'Orçamento cancelado', canceledSub: '{b} cancelou este orçamento. Fale com ele pelo WhatsApp se tiver dúvida.',
    payDirect: 'O pagamento vai direto para {b}. A OrçaPix não recebe dinheiro.', madeWith: 'Feito com OrçaPix', findPros: 'Encontre profissionais', register: 'Cadastre seu negócio', privacy: "Privacidade",
    notFound: 'Link não encontrado', notFoundSub: 'Este orçamento não existe mais (os links ficam 90 dias) ou o endereço está incompleto. Peça um novo ao profissional.',
    offline: 'Sem conexão', offlineSub: 'Não deu para abrir o orçamento. Verifique a internet e tente de novo.', retry: 'Tentar de novo', incomplete: 'Link incompleto', incompleteSub: 'Abra o link completo que você recebeu no WhatsApp.',
    rate: 'Muitas tentativas. Espere um pouco.', net: 'Sem conexão. Tente de novo.', loading: 'Carregando orçamento…',
    myQuotes: 'Orçamentos recebidos ({n})', myQuotesTitle: 'Orçamentos recebidos', myQuotesSub: 'Ficam só neste aparelho. Busque pelo nome do profissional ou pelo número.', search: 'Buscar', lang: 'Idioma', myDel: "Tirar da lista", myRemoved: "Tirado da lista", myClear: "Limpar lista", myClearAsk: "Tirar todos os orçamentos desta lista?", myNote: "Só sai da lista deste aparelho. O orçamento do profissional não muda.", undo: "Desfazer"
  }
},
en: {
  name: "English", loc: "en-US",
  kind: { orc: "QUOTE", os: "WORK ORDER", rec: "RECEIPT", ctr: "CONTRACT" },
  kindName: { orc: "quote", os: "work order", rec: "receipt" },
  no: "No.", client: "Client", desc: "Description", qty: "Qty", unit: "Unit", total: "Total", TOTAL: "TOTAL", subtotal: "Subtotal", discount: "Discount", coupon: "Coupon", extra: "Extra",
  material: "materials", validUntil: "Valid until {d}", payPix: "Pay with Pix", key: "Key ({t})", copia: "Pix copy-and-paste code:",
  planDeposit: "Deposit {p}(after the contract is signed)", planEnd: "Payment at the end of the service", planPay: "Amount to pay",
  fair: "Fair quote by OrçaPix · deposit up to 10% of labor", fairShort: "✓ Fair quote", notNF: "This document is not a tax invoice (nota fiscal).",
  signClient: "Client signature", received: "Received from {n} the amount of {v}, for the items above.", paid: "PAID",
  kt: { CPF: "CPF", CNPJ: "CNPJ", PHONE: "mobile", EMAIL: "e-mail", EVP: "random key" },
  promo: { free: "free", title: "This quote was made in 1 minute on a phone.", sub: "Are you self-employed too? Send quotes on WhatsApp: your client approves, signs the contract and pays by Pix on the link.", btn: "Tap here and use it free » orcapix.duriup.com.br", cam: "Point your camera", line: "Made with OrçaPix in 1 minute. Tap and use it free: orcapix.duriup.com.br" },
  os: { date: "Service date", address: "Address", checklist: "Services", before: "Before", after: "After", done: "Service completed on {d}", signDone: "Client signature (service completed)", status: { working: "In progress", done: "Completed" } },
  rec: { what: { sinal: "Deposit", restante: "Remaining balance", total: "Total amount" }, method: { pix: "Pix", dinheiro: "Cash", cartao: "Card", transferencia: "Bank transfer" }, date: "Payment date", via: "Payment method", ref: "For", remaining: "Still to pay: {v}", settled: "Paid in full. Nothing left to pay.", receivedNow: "Amount received" },
  msg: {
    kinds: { orc: "the quote", os: "the work order", rec: "the receipt" },
    send: "Hello {n}, here is {k} no. {num}{v} from {biz}: *{t}*.", ver: " (version {v})",
    link: "View and reply here (no sign-up):", items: "Items:", pixCopy: "Pix copy-and-paste code ({l}, {v}):",
    keep: "Hello {n}, thank you for your reply! The price of quote no. {num} stays at {v}. Any questions, I am at your service.",
    date: "Hello {n}, great that you accepted! I suggest starting on {d}. Confirm or suggest another date here:",
    deposit: "Hello {n}, contract signed! Here is the Pix for the deposit ({v}) of quote no. {num}.", rest: "Hello {n}, service completed! Here is the Pix ({v}) for quote no. {num}.",
    alsoHere: "Also here: {l}"
  },
  date: { at: "at", day: "day", days: "days" },
  contract: {
    title: "SERVICE CONTRACT", ref: "Quote no. {num} · version {v} · generated by OrçaPix (orcapix.duriup.com.br).",
    h1: "1. Parties", contractor: "CONTRACTOR: {biz}{doc}{city}{wa}.", docid: ", CPF/CNPJ {x}", wa: ", WhatsApp {x}", client: "CLIENT: {n}{cpf}.", cpf: ", CPF {x}",
    h2: "2. Service", service: "The CONTRACTOR will perform the services and supply the items below, as in the quote approved by the CLIENT:",
    h3: "3. Price and payment", total: "Total price: {t}{d}.", withDiscount: " (already with a discount of {x})",
    deposit: "Deposit: {v}{m}, paid by Pix after this contract is signed.", depMat: " (materials {x} + up to 10% of labor)", depLab: " (up to 10% of labor)", noDeposit: "There is no deposit: nothing is paid before the service.",
    rest: "Remaining balance: {v}, paid by {p} at the end of the service.", direct: "Payment is made directly to the CONTRACTOR. OrçaPix does not receive, hold or intermediate any money.",
    pay: { pix: "Pix", dinheiro: "cash", cartao: "card", transferencia: "bank transfer" },
    h4: "4. Timeline", start: "Start: {d}. Expected duration: {n}.", delays: "Delays caused by rain, lack of access to the site, lack of materials the CLIENT agreed to buy, or changes requested by the CLIENT are not the CONTRACTOR's fault; the parties will agree on a new date.", note: "Note: {x}",
    h5: "5. Changes", changes: "Any service or material outside this contract will be quoted separately and will only be done with the CLIENT's acceptance.", conditions: "Quote conditions: {x}",
    h6: "6. Cancellation", cancel1: "If the CLIENT cancels before the start, materials already bought for this service are not refunded in cash and the rest of the deposit is returned within 7 days.", cancel2: "If the CONTRACTOR cancels, the full deposit is returned within 7 days.",
    h7: "7. Warranty", warranty: "The CONTRACTOR warrants the service performed under the Brazilian Consumer Protection Code (Lei 8.078/1990 Código de Defesa do Consumidor), without prejudice to the manufacturers' warranty on the materials.",
    h8: "8. Electronic signature", esign: "The parties sign this contract electronically, with their name and a signature drawn on the screen, and accept this form of signature (Lei 14.063/2020 and MP 2.200-2/2001, art. 10, § 2º, Brazilian laws on electronic signatures). Each party keeps a PDF copy.",
    contractor_l: "CONTRACTOR", client_l: "CLIENT", signedAt: "Signed on {d}",
    legalNote: "Translation for convenience; the Portuguese version prevails."
  },
  page: {
    hello: "Hello, {n}", version: "version {v}", validUntil: "Valid until {d}", depositAfter: "deposit {v} only after the contract", noDeposit: "no deposit: you pay at the end",
    removed: "removed", new: "new", changed: "changed", fullPdf: "View full PDF",
    q: "What do you think?", qSub: "One tap notifies the professional. No sign-up.", accept: "I accept, let's agree",
    r: { aceito: "Accepted", caro: "Too expensive", negociar: "I want to negotiate", mudar: "I want to change something", pensando: "Still thinking", comparando: "Comparing with others", cupom: "Coupon sent" },
    youReplied: "You replied: {r}", fairPrice: "What price do you think is fair? (optional)", otherValue: "Or another amount", removeQ: "Want to remove any item? (optional)",
    noteLbl: "Message (optional) · tap or write", notePh: "E.g.: If I confirm today, can the visit fee be removed?",
    quick: ["If I confirm today, is there a discount?", "Can I pay in installments?", "Can I buy the materials myself?", "I need it this week."],
    back: "Back", sendReply: "Send reply", haveCoupon: "I have a coupon", couponTitle: "I have a coupon", couponSub: "Enter the code. The professional will confirm and send the quote with the discount.", couponLbl: "Coupon code", sendCode: "Send code",
    acceptConfirm: "Accept the quote of {v}? Afterwards you agree on the date and sign the contract.", notified: "Done! {b} has been notified.", willAnswer: "{b} has been notified and will reply to you.", gotCoupon: "{b} received the coupon and will confirm.",
    accepted: "Accepted! ✓", waitDate: "{b} will propose a start date. You will get it on WhatsApp and can confirm right here.", askedOther: "You asked for another date", waitAnswer: "Waiting for {b} to reply.",
    proposed: "Proposed date", agreed: "Agreed date", confirmed: "Confirmed", confirmDate: "Confirm date", otherDate: "I prefer another date", otherDateLbl: "Another date", otherLbl: "Other", hour: "Time", askDate: "Request this date", tomorrow: "Tomorrow", dateOk: "Date confirmed!", pickDay: "Choose the day.",
    start: "Start", duration: "Duration", value: "Price", depositAfterSign: "Deposit after signing", restEnd: "Remaining at the end",
    contract: "Service contract", readContract: "Read contract", close: "Close", youSigned: "✓ You signed", waitSign: "Waiting for the signature of {b}. The deposit Pix appears here once both have signed.",
    fullName: "Your full name", cpfOpt: "CPF (optional)", signHere: "Sign with your finger", clear: "Clear", signPix: "Sign and see the deposit Pix", sign: "Sign contract",
    needName: "Enter your full name (first and last name).", badCpf: "Invalid CPF (or leave it blank).", needSign: "Sign in the box with your finger.", signed: "Contract signed!",
    contractDone: "Contract signed", both: "✓ both parties", downloadContract: "Download contract (PDF)", pixDeposit: "Deposit Pix · {v}", keyOf: "Key: {k} · {b}", copyPix: "Copy Pix code", copied: "Copied! Paste it in your bank app, under Pix copy-and-paste.", restLater: "Remaining ({v}) at the end of the service.", noDepositPay: "No deposit. You pay {v} at the end of the service.",
    canceled: "Quote canceled", canceledSub: "{b} canceled this quote. Message them on WhatsApp if you have questions.",
    payDirect: "Payment goes directly to {b}. OrçaPix does not receive money.", madeWith: "Made with OrçaPix", findPros: "Find professionals", register: "Register your business", privacy: "Privacy",
    notFound: "Link not found", notFoundSub: "This quote no longer exists (links last 90 days) or the address is incomplete. Ask the professional for a new one.",
    offline: "No connection", offlineSub: "Could not open the quote. Check your internet and try again.", retry: "Try again", incomplete: "Incomplete link", incompleteSub: "Open the full link you received on WhatsApp.",
    rate: "Too many attempts. Please wait a moment.", net: "No connection. Try again.", loading: "Loading quote…",
    myQuotes: "Quotes received ({n})", myQuotesTitle: "Quotes received", myQuotesSub: "Stored only on this device. Search by the professional's name or the number.", search: "Search", lang: "Language", myDel: "Remove from list", myRemoved: "Removed from list", myClear: "Clear list", myClearAsk: "Remove all quotes from this list?", myNote: "Only leaves this device's list. The professional's quote does not change.", undo: "Undo"
  }
},
es: {
  name: "Español", loc: "es-419",
  kind: { orc: "PRESUPUESTO", os: "ORDEN DE SERVICIO", rec: "RECIBO", ctr: "CONTRATO" },
  kindName: { orc: "presupuesto", os: "orden de servicio", rec: "recibo" },
  no: "N.º", client: "Cliente", desc: "Descripción", qty: "Cant.", unit: "Unit.", total: "Total", TOTAL: "TOTAL", subtotal: "Subtotal", discount: "Descuento", coupon: "Cupón", extra: "Adicional",
  material: "material", validUntil: "Válido hasta {d}", payPix: "Pague con Pix", key: "Clave ({t})", copia: "Pix copia e cola (código para copiar y pegar):",
  planDeposit: "Anticipo {p}(tras la firma del contrato)", planEnd: "Pago al final del servicio", planPay: "Valor a pagar",
  fair: "Presupuesto justo OrçaPix · anticipo de hasta 10% de la mano de obra", fairShort: "✓ Presupuesto justo", notNF: "Este documento no es una factura fiscal (nota fiscal).",
  signClient: "Firma del cliente", received: "Recibí de {n} la suma de {v}, correspondiente a los ítems anteriores.", paid: "PAGADO",
  kt: { CPF: "CPF", CNPJ: "CNPJ", PHONE: "celular", EMAIL: "correo", EVP: "aleatoria" },
  promo: { free: "gratis", title: "Este presupuesto se hizo en 1 minuto desde el celular.", sub: "¿Tú también trabajas por cuenta propia? Manda presupuestos por WhatsApp: tu cliente aprueba, firma el contrato y paga por Pix en el enlace.", btn: "Toca aquí y úsalo gratis » orcapix.duriup.com.br", cam: "Apunta la cámara", line: "Hecho con OrçaPix en 1 minuto. Toca y úsalo gratis: orcapix.duriup.com.br" },
  os: { date: "Fecha del servicio", address: "Dirección", checklist: "Servicios", before: "Antes", after: "Después", done: "Servicio concluido el {d}", signDone: "Firma del cliente (servicio concluido)", status: { working: "En curso", done: "Concluida" } },
  rec: { what: { sinal: "Anticipo", restante: "Saldo restante", total: "Valor total" }, method: { pix: "Pix", dinheiro: "Efectivo", cartao: "Tarjeta", transferencia: "Transferencia" }, date: "Fecha del pago", via: "Forma de pago", ref: "Referente a", remaining: "Falta pagar: {v}", settled: "Saldado. Nada que pagar.", receivedNow: "Valor recibido" },
  msg: {
    kinds: { orc: "el presupuesto", os: "la orden de servicio", rec: "el recibo" },
    send: "Hola {n}, le envío {k} n.º {num}{v} de {biz}: *{t}*.", ver: " (versión {v})",
    link: "Véalo y responda aquí (sin registro):", items: "Ítems:", pixCopy: "Pix copia e cola, código para copiar y pegar ({l}, {v}):",
    keep: "Hola {n}, ¡gracias por su respuesta! El valor del presupuesto n.º {num} se mantiene en {v}. Cualquier duda, quedo a su disposición.",
    date: "Hola {n}, ¡qué bueno que aceptó! Propongo comenzar el {d}. Confirme o sugiera otra fecha aquí:",
    deposit: "Hola {n}, ¡contrato firmado! Aquí está el Pix del anticipo ({v}) del presupuesto n.º {num}.", rest: "Hola {n}, ¡servicio concluido! Aquí está el Pix ({v}) del presupuesto n.º {num}.",
    alsoHere: "También está aquí: {l}"
  },
  date: { at: "a las", day: "día", days: "días" },
  contract: {
    title: "CONTRATO DE PRESTACIÓN DE SERVICIOS", ref: "Presupuesto n.º {num} · versión {v} · generado por OrçaPix (orcapix.duriup.com.br).",
    h1: "1. Partes", contractor: "CONTRATISTA: {biz}{doc}{city}{wa}.", docid: ", CPF/CNPJ {x}", wa: ", WhatsApp {x}", client: "CONTRATANTE: {n}{cpf}.", cpf: ", CPF {x}",
    h2: "2. Servicio", service: "El CONTRATISTA realizará los servicios y suministrará los ítems siguientes, conforme al presupuesto aprobado por el CONTRATANTE:",
    h3: "3. Valor y pago", total: "Valor total: {t}{d}.", withDiscount: " (ya con descuento de {x})",
    deposit: "Anticipo: {v}{m}, pagado por Pix después de la firma de este contrato.", depMat: " (materiales {x} + hasta 10% de la mano de obra)", depLab: " (hasta 10% de la mano de obra)", noDeposit: "No hay anticipo: no se paga nada antes del servicio.",
    rest: "Saldo restante: {v}, pagado por {p} al final del servicio.", direct: "El pago se hace directamente al CONTRATISTA. OrçaPix no recibe, no guarda ni intermedia dinero.",
    pay: { pix: "Pix", dinheiro: "efectivo", cartao: "tarjeta", transferencia: "transferencia bancaria" },
    h4: "4. Plazo", start: "Inicio: {d}. Duración prevista: {n}.", delays: "Los retrasos por lluvia, falta de acceso al lugar, falta de material que debía comprar el CONTRATANTE o cambios pedidos por él no son culpa del CONTRATISTA; las partes acuerdan una nueva fecha.", note: "Observación: {x}",
    h5: "5. Cambios", changes: "Cualquier servicio o material fuera de este contrato se presupuestará por separado y solo se hará con la aceptación del CONTRATANTE.", conditions: "Condiciones del presupuesto: {x}",
    h6: "6. Cancelación", cancel1: "Si el CONTRATANTE desiste antes del inicio, los materiales ya comprados para este servicio no se devuelven en efectivo y el resto del anticipo se devuelve en hasta 7 días.", cancel2: "Si el CONTRATISTA desiste, devuelve todo el anticipo en hasta 7 días.",
    h7: "7. Garantía", warranty: "El CONTRATISTA garantiza el servicio ejecutado conforme al Código de Defensa del Consumidor de Brasil (Lei 8.078/1990 Código de Defesa do Consumidor), sin perjuicio de la garantía de los fabricantes de los materiales.",
    h8: "8. Firma electrónica", esign: "Las partes firman este contrato electrónicamente, con nombre y firma hecha en la pantalla, y aceptan esta forma de firma (Lei 14.063/2020 y MP 2.200-2/2001, art. 10, § 2º, leyes brasileñas sobre firma electrónica). Cada parte guarda una copia en PDF.",
    contractor_l: "CONTRATISTA", client_l: "CONTRATANTE", signedAt: "Firmado el {d}",
    legalNote: "Traducción por conveniencia; prevalece la versión en portugués."
  },
  page: {
    hello: "Hola, {n}", version: "versión {v}", validUntil: "Válido hasta {d}", depositAfter: "anticipo {v} solo después del contrato", noDeposit: "sin anticipo: paga al final",
    removed: "eliminado", new: "nuevo", changed: "modificado", fullPdf: "Ver PDF completo",
    q: "¿Qué le pareció?", qSub: "Un toque avisa al profesional. Sin registro.", accept: "Acepto, vamos a coordinar",
    r: { aceito: "Acepto", caro: "Me pareció caro", negociar: "Quiero negociar", mudar: "Quiero cambiar algo", pensando: "Lo estoy pensando", comparando: "Estoy comparando con otros", cupom: "Cupón enviado" },
    youReplied: "Usted respondió: {r}", fairPrice: "¿Cuánto cree que es justo? (opcional)", otherValue: "U otro valor", removeQ: "¿Quiere quitar algún ítem? (opcional)",
    noteLbl: "Mensaje (opcional) · toque o escriba", notePh: "Ej.: Si cierro hoy, ¿se puede quitar la visita?",
    quick: ["Si cierro hoy, ¿hay descuento?", "¿Se puede pagar en cuotas?", "¿Puedo comprar el material?", "Lo necesito para esta semana."],
    back: "Volver", sendReply: "Enviar respuesta", haveCoupon: "Tengo un cupón", couponTitle: "Tengo un cupón", couponSub: "Escriba el código. El profesional lo confirma y envía el presupuesto con el descuento.", couponLbl: "Código del cupón", sendCode: "Enviar código",
    acceptConfirm: "¿Aceptar el presupuesto de {v}? Después acuerdan la fecha y firman el contrato.", notified: "¡Listo! Se avisó a {b}.", willAnswer: "Se avisó a {b} y le responderá.", gotCoupon: "{b} recibió el cupón y lo confirmará.",
    accepted: "¡Aceptado! ✓", waitDate: "{b} propondrá la fecha de inicio. La recibe por WhatsApp y la confirma aquí mismo.", askedOther: "Usted pidió otra fecha", waitAnswer: "Esperando la respuesta de {b}.",
    proposed: "Fecha propuesta", agreed: "Fecha acordada", confirmed: "Confirmada", confirmDate: "Confirmar fecha", otherDate: "Prefiero otra fecha", otherDateLbl: "Otra fecha", otherLbl: "Otra", hour: "Hora", askDate: "Pedir esta fecha", tomorrow: "Mañana", dateOk: "¡Fecha confirmada!", pickDay: "Elija el día.",
    start: "Inicio", duration: "Duración", value: "Valor", depositAfterSign: "Anticipo tras firmar", restEnd: "Saldo al final",
    contract: "Contrato de servicio", readContract: "Leer contrato", close: "Cerrar", youSigned: "✓ Usted firmó", waitSign: "Esperando la firma de {b}. El Pix del anticipo aparece aquí cuando ambos firmen.",
    fullName: "Su nombre completo", cpfOpt: "CPF (opcional)", signHere: "Firme con el dedo", clear: "Borrar", signPix: "Firmar y ver el Pix del anticipo", sign: "Firmar contrato",
    needName: "Escriba su nombre completo (nombre y apellido).", badCpf: "CPF inválido (o déjelo en blanco).", needSign: "Firme en el recuadro con el dedo.", signed: "¡Contrato firmado!",
    contractDone: "Contrato firmado", both: "✓ ambos", downloadContract: "Descargar contrato (PDF)", pixDeposit: "Pix del anticipo · {v}", keyOf: "Clave: {k} · {b}", copyPix: "Copiar Pix copia e cola", copied: "¡Copiado! Péguelo en la app de su banco, en Pix copia e cola.", restLater: "Saldo ({v}) al final del servicio.", noDepositPay: "Sin anticipo. Usted paga {v} al final del servicio.",
    canceled: "Presupuesto cancelado", canceledSub: "{b} canceló este presupuesto. Escríbale por WhatsApp si tiene dudas.",
    payDirect: "El pago va directo a {b}. OrçaPix no recibe dinero.", madeWith: "Hecho con OrçaPix", findPros: "Encuentre profesionales", register: "Registre su negocio", privacy: "Privacidad",
    notFound: "Enlace no encontrado", notFoundSub: "Este presupuesto ya no existe (los enlaces duran 90 días) o la dirección está incompleta. Pida uno nuevo al profesional.",
    offline: "Sin conexión", offlineSub: "No se pudo abrir el presupuesto. Revise su internet e intente de nuevo.", retry: "Intentar de nuevo", incomplete: "Enlace incompleto", incompleteSub: "Abra el enlace completo que recibió por WhatsApp.",
    rate: "Demasiados intentos. Espere un poco.", net: "Sin conexión. Intente de nuevo.", loading: "Cargando presupuesto…",
    myQuotes: "Presupuestos recibidos ({n})", myQuotesTitle: "Presupuestos recibidos", myQuotesSub: "Quedan solo en este dispositivo. Busque por el nombre del profesional o por el número.", search: "Buscar", lang: "Idioma", myDel: "Quitar de la lista", myRemoved: "Quitado de la lista", myClear: "Vaciar lista", myClearAsk: "¿Quitar todos los presupuestos de esta lista?", myNote: "Solo sale de la lista de este dispositivo. El presupuesto del profesional no cambia.", undo: "Deshacer"
  }
},
ko: {
  name: "한국어", loc: "ko-KR",
  kind: { orc: "견적서", os: "작업 지시서", rec: "영수증", ctr: "계약서" },
  kindName: { orc: "견적서", os: "작업 지시서", rec: "영수증" },
  no: "번호", client: "고객", desc: "내용", qty: "수량", unit: "단가", total: "합계", TOTAL: "총액", subtotal: "소계", discount: "할인", coupon: "쿠폰", extra: "추가",
  material: "자재", validUntil: "유효기간 {d}까지", payPix: "Pix로 결제하기", key: "키 ({t})", copia: "Pix 복사·붙여넣기 코드(Pix copia e cola):",
  planDeposit: "선금 {p}(계약서 서명 후)", planEnd: "서비스 완료 후 결제", planPay: "결제할 금액",
  fair: "OrçaPix 공정 견적 · 선금은 인건비의 10% 이내", fairShort: "✓ 공정 견적", notNF: "이 문서는 세금계산서(nota fiscal)가 아닙니다.",
  signClient: "고객 서명", received: "{n} 님으로부터 위 항목에 대한 대금 {v}을(를) 받았습니다.", paid: "결제 완료",
  kt: { CPF: "CPF", CNPJ: "CNPJ", PHONE: "휴대폰", EMAIL: "이메일", EVP: "랜덤 키" },
  promo: { free: "무료", title: "이 견적서는 휴대폰으로 1분 만에 만들었습니다.", sub: "혼자 일하시나요? WhatsApp 으로 견적서를 보내면 고객이 링크에서 승낙하고, 계약서에 서명하고, Pix 로 결제합니다.", btn: "여기를 눌러 무료로 사용하기 » orcapix.duriup.com.br", cam: "카메라를 비추세요", line: "OrçaPix로 1분 만에 만들었습니다. 눌러서 무료로 사용: orcapix.duriup.com.br" },
  os: { date: "작업일", address: "주소", checklist: "작업 내용", before: "작업 전", after: "작업 후", done: "{d}에 작업 완료", signDone: "고객 서명 (작업 완료)", status: { working: "진행 중", done: "완료" } },
  rec: { what: { sinal: "선금", restante: "잔금", total: "총 금액" }, method: { pix: "Pix", dinheiro: "현금", cartao: "카드", transferencia: "계좌이체" }, date: "결제일", via: "결제 방법", ref: "내역", remaining: "남은 금액: {v}", settled: "완납되었습니다. 남은 금액이 없습니다.", receivedNow: "받은 금액" },
  msg: {
    send: "안녕하세요 {n} 님, {biz}의 {k} 번호 {num}{v}을(를) 보내드립니다: *{t}*", ver: " (버전 {v})",
    link: "여기에서 확인하고 답해 주세요 (가입 불필요):", items: "항목:", pixCopy: "Pix 복사·붙여넣기 코드 ({l}, {v}):",
    keep: "안녕하세요 {n} 님, 회신 감사합니다! 견적서 번호 {num}의 금액은 {v}로 유지됩니다. 궁금한 점이 있으시면 언제든 말씀해 주세요.",
    date: "안녕하세요 {n} 님, 수락해 주셔서 감사합니다! {d}에 시작하는 것을 제안드립니다. 여기에서 확인하시거나 다른 날짜를 제안해 주세요:",
    deposit: "안녕하세요 {n} 님, 계약서 서명이 완료되었습니다! 견적서 번호 {num}의 선금({v}) Pix입니다.", rest: "안녕하세요 {n} 님, 작업이 완료되었습니다! 견적서 번호 {num}의 Pix({v})입니다.",
    alsoHere: "여기에도 있습니다: {l}"
  },
  date: { at: "에", day: "일", days: "일" },
  contract: {
    title: "용역 계약서", ref: "견적서 번호 {num} · 버전 {v} · OrçaPix(orcapix.duriup.com.br)로 작성.",
    h1: "1. 당사자", contractor: "수급인: {biz}{doc}{city}{wa}.", docid: ", CPF/CNPJ {x}", wa: ", WhatsApp {x}", client: "도급인: {n}{cpf}.", cpf: ", CPF {x}",
    h2: "2. 용역 내용", service: "수급인은 도급인이 승인한 견적서에 따라 아래의 작업을 수행하고 항목을 제공합니다:",
    h3: "3. 금액 및 결제", total: "총 금액: {t}{d}.", withDiscount: " (할인 {x} 적용 후)",
    deposit: "선금: {v}{m}, 이 계약서 서명 후 Pix로 결제합니다.", depMat: " (자재비 {x} + 인건비의 최대 10%)", depLab: " (인건비의 최대 10%)", noDeposit: "선금은 없습니다. 작업 전에는 아무것도 결제하지 않습니다.",
    rest: "잔금: {v}, 작업 완료 후 {p}(으)로 결제합니다.", direct: "결제는 수급인에게 직접 이루어집니다. OrçaPix는 돈을 받거나 보관하거나 중개하지 않습니다.",
    pay: { pix: "Pix", dinheiro: "현금", cartao: "카드", transferencia: "계좌이체" },
    h4: "4. 기간", start: "시작: {d}. 예상 소요 기간: {n}.", delays: "비, 현장 출입 불가, 도급인이 구매하기로 한 자재의 부족, 또는 도급인이 요청한 변경으로 인한 지연은 수급인의 책임이 아니며, 양 당사자가 새 날짜를 협의합니다.", note: "참고: {x}",
    h5: "5. 변경", changes: "이 계약에 없는 작업이나 자재는 별도로 견적하며, 도급인이 수락한 경우에만 진행합니다.", conditions: "견적 조건: {x}",
    h6: "6. 취소", cancel1: "도급인이 시작 전에 취소하면 이 작업을 위해 이미 구매한 자재는 현금으로 환불되지 않으며, 선금의 나머지는 7일 이내에 환불됩니다.", cancel2: "수급인이 취소하면 선금 전액을 7일 이내에 환불합니다.",
    h7: "7. 보증", warranty: "수급인은 브라질 소비자보호법(Lei 8.078/1990 Código de Defesa do Consumidor)에 따라 수행한 작업을 보증하며, 자재 제조사의 보증과는 별개입니다.",
    h8: "8. 전자서명", esign: "양 당사자는 이름과 화면에 직접 그린 서명으로 이 계약서에 전자서명하며, 이 서명 방식에 동의합니다(Lei 14.063/2020 및 MP 2.200-2/2001, art. 10, § 2º, 브라질 전자서명 관련 법령). 각 당사자는 PDF 사본을 보관합니다.",
    contractor_l: "수급인", client_l: "도급인", signedAt: "{d} 서명",
    legalNote: "편의를 위한 번역이며, 포르투갈어 원문이 우선합니다."
  },
  page: {
    hello: "안녕하세요, {n} 님", version: "{v}차", validUntil: "유효기간 {d}까지", depositAfter: "선금 {v}은 계약서 서명 후에만", noDeposit: "선금 없음: 완료 후 결제",
    removed: "삭제됨", new: "신규", changed: "변경됨", fullPdf: "PDF 전체 보기",
    q: "어떻게 생각하세요?", qSub: "한 번 누르면 업체에 알려져요. 가입은 필요 없어요.", accept: "수락할게요, 일정을 정해요",
    r: { aceito: "수락", caro: "비싸다고 생각해요", negociar: "협상하고 싶어요", mudar: "변경하고 싶어요", pensando: "아직 고민 중이에요", comparando: "다른 곳과 비교 중이에요", cupom: "쿠폰 전송됨" },
    youReplied: "회신 내용: {r}", fairPrice: "적정하다고 생각하는 금액은? (선택)", otherValue: "또는 다른 금액", removeQ: "뺄 항목이 있나요? (선택)",
    noteLbl: "메시지 (선택) · 누르거나 직접 입력", notePh: "예: 오늘 확정하면 방문비를 뺄 수 있나요?",
    quick: ["오늘 확정하면 할인이 있나요?", "할부가 가능한가요?", "자재를 제가 사도 되나요?", "이번 주에 필요해요."],
    back: "뒤로", sendReply: "답변 보내기", haveCoupon: "쿠폰이 있어요", couponTitle: "쿠폰이 있어요", couponSub: "코드를 넣어 주세요. 업체가 확인한 뒤 할인한 견적서를 보내 드려요.", couponLbl: "쿠폰 코드", sendCode: "코드 보내기",
    acceptConfirm: "{v} 견적서를 수락할까요? 그다음 날짜를 정하고 계약서에 서명해요.", notified: "완료! {b} 님에게 알렸어요.", willAnswer: "{b} 님에게 알렸어요. 곧 답이 올 거예요.", gotCoupon: "{b} 님이 쿠폰을 받았어요. 확인한 뒤 알려 드려요.",
    accepted: "수락했어요! ✓", waitDate: "{b} 님이 시작 날짜를 제안할 거예요. WhatsApp 으로 받으면 여기서 바로 확인할 수 있어요.", askedOther: "다른 날짜를 요청했어요", waitAnswer: "{b} 님의 답을 기다리는 중이에요.",
    proposed: "제안된 날짜", agreed: "확정된 날짜", confirmed: "확인됨", confirmDate: "날짜 확인", otherDate: "다른 날짜가 좋아요", otherDateLbl: "다른 날짜", otherLbl: "기타", hour: "시간", askDate: "이 날짜 요청", tomorrow: "내일", dateOk: "날짜가 정해졌어요!", pickDay: "날짜를 골라 주세요.",
    start: "시작", duration: "기간", value: "금액", depositAfterSign: "서명 후 선금", restEnd: "완료 시 잔금",
    contract: "용역 계약서", readContract: "계약서 읽기", close: "닫기", youSigned: "✓ 서명했어요", waitSign: "{b} 님의 서명을 기다리는 중이에요. 두 사람이 모두 서명하면 선금 Pix 가 여기에 나와요.",
    fullName: "성명 (전체)", cpfOpt: "CPF (선택)", signHere: "손가락으로 서명하세요", clear: "지우기", signPix: "서명하고 선금 Pix 보기", sign: "계약서 서명",
    needName: "이름과 성을 모두 써 주세요.", badCpf: "CPF 가 맞지 않아요(비워 둬도 돼요).", needSign: "칸 안에 손가락으로 서명해 주세요.", signed: "계약서에 서명했어요!",
    contractDone: "계약서 서명 완료", both: "✓ 양측", downloadContract: "계약서 다운로드 (PDF)", pixDeposit: "선금 Pix · {v}", keyOf: "키: {k} · {b}", copyPix: "Pix 코드 복사", copied: "복사했어요! 은행 앱의 Pix 복사·붙여넣기(Pix copia e cola)에 붙여 넣으세요.", restLater: "잔금({v})은 작업 완료 후.", noDepositPay: "선금은 없어요. 작업이 끝난 뒤 {v}을 내요.",
    canceled: "견적서 취소됨", canceledSub: "{b} 님이 이 견적서를 취소했어요. 궁금한 점은 WhatsApp 으로 물어보세요.",
    payDirect: "결제는 {b} 에게 직접 이루어져요. OrçaPix 는 돈을 받지 않아요.", madeWith: "OrçaPix로 작성", findPros: "전문가 찾기", register: "내 사업 등록하기", privacy: "개인정보처리방침",
    notFound: "링크를 찾을 수 없어요", notFoundSub: "이 견적서가 더 이상 없거나(링크는 90일 동안 유지) 주소가 다 오지 않았어요. 업체에 새 링크를 요청하세요.",
    offline: "연결 없음", offlineSub: "견적서를 열 수 없어요. 인터넷 연결을 확인하고 다시 해 보세요.", retry: "다시 시도", incomplete: "링크가 다 오지 않았어요", incompleteSub: "WhatsApp으로 받은 전체 링크를 여세요.",
    rate: "너무 여러 번 시도했어요. 잠시 기다려 주세요.", net: "연결이 없어요. 다시 해 보세요.", loading: "견적서를 불러오는 중…",
    myQuotes: "받은 견적서 ({n})", myQuotesTitle: "받은 견적서", myQuotesSub: "이 기기에만 저장돼요. 업체 이름이나 번호로 찾아보세요.", search: "검색", lang: "언어", myDel: "목록에서 빼기", myRemoved: "목록에서 뺐어요", myClear: "목록 비우기", myClearAsk: "이 목록의 견적서를 모두 뺄까요?", myNote: "이 기기 목록에서만 빠져요. 업체의 견적서는 바뀌지 않아요.", undo: "되돌리기"
  }
},
zh: {
  name: "中文", loc: "zh-CN",
  kind: { orc: "报价单", os: "工单", rec: "收据", ctr: "合同" },
  kindName: { orc: "报价单", os: "工单", rec: "收据" },
  no: "编号", client: "客户", desc: "说明", qty: "数量", unit: "单价", total: "小计", TOTAL: "总计", subtotal: "合计", discount: "折扣", coupon: "优惠券", extra: "附加",
  material: "材料", validUntil: "有效期至 {d}", payPix: "使用 Pix 付款", key: "收款码 ({t})", copia: "Pix 复制粘贴码（Pix copia e cola）：",
  planDeposit: "定金 {p}（合同签署后）", planEnd: "服务完成后付款", planPay: "应付金额",
  fair: "OrçaPix 公平报价 · 定金不超过人工费的 10%", fairShort: "✓ 公平报价", notNF: "本文件不是发票（nota fiscal）。",
  signClient: "客户签名", received: "已收到 {n} 就上述项目支付的款项 {v}。", paid: "已付款",
  kt: { CPF: "CPF", CNPJ: "CNPJ", PHONE: "手机", EMAIL: "邮箱", EVP: "随机密钥" },
  promo: { free: "免费", title: "这份报价单用手机 1 分钟就做好了。", sub: "您也是自己做生意吗？用 WhatsApp 发报价单，客户在链接里确认、签合同并用 Pix 付款。", btn: "点击这里免费使用 » orcapix.duriup.com.br", cam: "请扫码", line: "用 OrçaPix 1 分钟制作，点击免费使用：orcapix.duriup.com.br" },
  os: { date: "服务日期", address: "地址", checklist: "服务项目", before: "施工前", after: "施工后", done: "服务已于 {d} 完成", signDone: "客户签名（服务完成）", status: { working: "进行中", done: "已完成" } },
  rec: { what: { sinal: "定金", restante: "尾款", total: "总金额" }, method: { pix: "Pix", dinheiro: "现金", cartao: "银行卡", transferencia: "转账" }, date: "付款日期", via: "付款方式", ref: "事由", remaining: "尚欠：{v}", settled: "已全部付清，无需再付款。", receivedNow: "收款金额" },
  msg: {
    send: "{n} 您好，这是 {biz} 的{k}，编号 {num}{v}：*{t}*。", ver: "（版本 {v}）",
    link: "请在此查看并回复（无需注册）：", items: "项目：", pixCopy: "Pix 复制粘贴码（{l}，{v}）：",
    keep: "{n} 您好，感谢您的回复！报价单 {num} 的金额保持 {v}。如有疑问，随时联系我。",
    date: "{n} 您好，很高兴您接受报价！我建议 {d} 开始。请在此确认或建议其他日期：",
    deposit: "{n} 您好，合同已签署！这是报价单 {num} 的定金（{v}）Pix。", rest: "{n} 您好，服务已完成！这是报价单 {num} 的 Pix（{v}）。",
    alsoHere: "这里也有：{l}"
  },
  date: { at: "于", day: "天", days: "天" },
  contract: {
    title: "服务合同", ref: "报价单 {num} · 版本 {v} · 由 OrçaPix（orcapix.duriup.com.br）生成。",
    h1: "1. 双方", contractor: "承包方：{biz}{doc}{city}{wa}。", docid: "，CPF/CNPJ {x}", wa: "，WhatsApp {x}", client: "委托方：{n}{cpf}。", cpf: "，CPF {x}",
    h2: "2. 服务内容", service: "承包方将按照委托方已批准的报价单提供以下服务和项目：",
    h3: "3. 金额与付款", total: "总金额：{t}{d}。", withDiscount: "（已含折扣 {x}）",
    deposit: "定金：{v}{m}，在本合同签署后通过 Pix 支付。", depMat: "（材料费 {x} + 不超过人工费的 10%）", depLab: "（不超过人工费的 10%）", noDeposit: "无定金：服务前不支付任何款项。",
    rest: "尾款：{v}，服务完成后以{p}支付。", direct: "款项直接支付给承包方。OrçaPix 不收款、不保管、不经手资金。",
    pay: { pix: "Pix", dinheiro: "现金", cartao: "银行卡", transferencia: "银行转账" },
    h4: "4. 期限", start: "开始：{d}。预计工期：{n}。", delays: "因下雨、无法进入现场、委托方应自行购买的材料缺货或委托方要求变更而造成的延误，不属于承包方的责任；双方协商新日期。", note: "备注：{x}",
    h5: "5. 变更", changes: "本合同以外的任何服务或材料将另行报价，并须经委托方同意后方可进行。", conditions: "报价条件：{x}",
    h6: "6. 取消", cancel1: "如委托方在开工前取消，已为本服务购买的材料不予现金退还，其余定金在 7 天内退还。", cancel2: "如承包方取消，将在 7 天内全额退还定金。",
    h7: "7. 保修", warranty: "承包方依照巴西《消费者保护法》（Lei 8.078/1990 Código de Defesa do Consumidor）对所完成的服务提供保证，不影响材料制造商的保修。",
    h8: "8. 电子签名", esign: "双方以姓名和在屏幕上手写的签名电子签署本合同，并接受此种签名方式（Lei 14.063/2020 与 MP 2.200-2/2001, art. 10, § 2º，巴西电子签名相关法律）。双方各自保留一份 PDF 副本。",
    contractor_l: "承包方", client_l: "委托方", signedAt: "签署于 {d}",
    legalNote: "译文仅供参考，以葡萄牙语版本为准。"
  },
  page: {
    hello: "{n} 您好", version: "版本 {v}", validUntil: "有效期至 {d}", depositAfter: "定金 {v} 须在签合同后支付", noDeposit: "无定金：完成后付款",
    removed: "已删除", new: "新增", changed: "已修改", fullPdf: "查看完整 PDF",
    q: "您觉得怎么样？", qSub: "点一下即可通知服务商，无需注册。", accept: "我接受，来约时间",
    r: { aceito: "接受", caro: "觉得太贵", negociar: "想议价", mudar: "想修改内容", pensando: "还在考虑", comparando: "正在比较其他报价", cupom: "已发送优惠券" },
    youReplied: "您的回复：{r}", fairPrice: "您觉得多少钱合理？（可选）", otherValue: "或其他金额", removeQ: "想去掉某些项目吗？（可选）",
    noteLbl: "留言（可选）· 点选或输入", notePh: "例如：如果我今天确定，可以免上门费吗？",
    quick: ["今天确定的话有折扣吗？", "可以分期吗？", "我可以自己买材料吗？", "我这周就需要。"],
    back: "返回", sendReply: "发送回复", haveCoupon: "我有优惠券", couponTitle: "我有优惠券", couponSub: "请输入代码。服务商确认后会发送含折扣的报价单。", couponLbl: "优惠券代码", sendCode: "发送代码",
    acceptConfirm: "接受 {v} 的报价吗？之后双方约定日期并签署合同。", notified: "完成！已通知 {b}。", willAnswer: "已通知 {b}，对方会回复您。", gotCoupon: "{b} 已收到优惠券，将进行确认。",
    accepted: "已接受！✓", waitDate: "{b} 将提出开始日期。您会通过 WhatsApp 收到，并可在此确认。", askedOther: "您已要求其他日期", waitAnswer: "等待 {b} 回复。",
    proposed: "建议日期", agreed: "约定日期", confirmed: "已确认", confirmDate: "确认日期", otherDate: "我想改日期", otherDateLbl: "其他日期", otherLbl: "其他", hour: "时间", askDate: "申请此日期", tomorrow: "明天", dateOk: "日期已确认！", pickDay: "请选择日期。",
    start: "开始", duration: "工期", value: "金额", depositAfterSign: "签约后付定金", restEnd: "完工付尾款",
    contract: "服务合同", readContract: "阅读合同", close: "关闭", youSigned: "✓ 您已签名", waitSign: "等待 {b} 签名。双方签名后，定金 Pix 会显示在这里。",
    fullName: "您的全名", cpfOpt: "CPF（可选）", signHere: "请用手指签名", clear: "清除", signPix: "签名并查看定金 Pix", sign: "签署合同",
    needName: "请输入您的全名（姓和名）。", badCpf: "CPF 无效（或留空）。", needSign: "请在框内用手指签名。", signed: "合同已签署！",
    contractDone: "合同已签署", both: "✓ 双方", downloadContract: "下载合同（PDF）", pixDeposit: "定金 Pix · {v}", keyOf: "收款码：{k} · {b}", copyPix: "复制 Pix 码", copied: "已复制！请粘贴到银行 App 的 Pix 复制粘贴（Pix copia e cola）中。", restLater: "尾款（{v}）在服务完成后支付。", noDepositPay: "无定金。服务完成后您支付 {v}。",
    canceled: "报价单已取消", canceledSub: "{b} 已取消此报价单。如有疑问，请通过 WhatsApp 联系对方。",
    payDirect: "款项直接支付给 {b}。OrçaPix 不收款。", madeWith: "由 OrçaPix 制作", findPros: "寻找服务商", register: "注册您的生意", privacy: "隐私政策",
    notFound: "找不到链接", notFoundSub: "此报价单已不存在（链接保留 90 天），或地址不完整。请向服务商索取新链接。",
    offline: "无网络连接", offlineSub: "无法打开报价单。请检查网络后重试。", retry: "重试", incomplete: "链接不完整", incompleteSub: "请打开您在 WhatsApp 上收到的完整链接。",
    rate: "尝试次数过多，请稍候。", net: "无网络连接，请重试。", loading: "正在加载报价单…",
    myQuotes: "已收到的报价单 ({n})", myQuotesTitle: "已收到的报价单", myQuotesSub: "仅保存在此设备上。可按服务商名称或编号搜索。", search: "搜索", lang: "语言", myDel: "从列表移除", myRemoved: "已从列表移除", myClear: "清空列表", myClearAsk: "从此列表移除所有报价单？", myNote: "只从这台设备的列表中移除，服务商的报价单不会改变。", undo: "撤销"
  }
}
};
/* [M2.6] link em primeiro: 1ª linha da mensagem, caixa "aprovar e assinar online" no PDF, botão "Baixar PDF" no topo da página do cliente */
(function () {
  var A = {
    pt: { first: { orc: 'Veja seu orçamento e responda aqui:', os: 'Veja sua ordem de serviço aqui:', rec: 'Veja seu recibo aqui:' }, signOnline: 'Aprovar e assinar online » toque aqui', signHint: 'Ou copie o link:', pdfDl: 'Baixar PDF' },
    en: { first: { orc: 'See your quote and reply here:', os: 'See your work order here:', rec: 'See your receipt here:' }, signOnline: 'Approve and sign online » tap here', signHint: 'Or copy the link:', pdfDl: 'Download PDF' },
    es: { first: { orc: 'Vea su presupuesto y responda aquí:', os: 'Vea su orden de servicio aquí:', rec: 'Vea su recibo aquí:' }, signOnline: 'Aprobar y firmar en línea » toque aquí', signHint: 'O copie el enlace:', pdfDl: 'Descargar PDF' },
    ko: { first: { orc: '견적서를 보고 여기에서 답해 주세요:', os: '작업 지시서는 여기에서 보세요:', rec: '영수증은 여기에서 보세요:' }, signOnline: '온라인으로 승인·서명 » 여기를 누르세요', signHint: '또는 링크 복사:', pdfDl: 'PDF 받기' },
    zh: { first: { orc: '请在此查看报价单并回复：', os: '请在此查看工作单：', rec: '请在此查看收据：' }, signOnline: '在线批准并签名 » 点这里', signHint: '或复制链接：', pdfDl: '下载 PDF' }
  };
  Object.keys(A).forEach(function (l) { var T = DOC_T[l]; if (!T) return; T.msg.first = A[l].first; T.signOnline = A[l].signOnline; T.signHint = A[l].signHint; T.page.pdfDl = A[l].pdfDl; });
})();

/* [M2.7] contrato: CPF ou CNPJ, dados já preenchidos pelo profissional, aviso para lembrar de assinar */
(function () {
  var A = {
    pt: { cnpj: ', CNPJ {x}', addr: ', {x}', remind: 'Olá {n}, falta só a sua assinatura no contrato do orçamento nº {num}. É rapidinho:',
      page: { pf: 'Pessoa física (CPF)', pj: 'Pessoa jurídica (CNPJ)', cpfLbl: 'CPF (opcional)', cnpjLbl: 'CNPJ (opcional)', companyName: 'Razão social ou nome completo', badCnpj: 'CNPJ inválido (ou deixe em branco).', addrLbl: 'Endereço (opcional)',
        yourData: 'Seus dados no contrato', dataOk: 'Meus dados estão corretos', fix: 'Corrigir', needOk: 'Confira seus dados e marque "Meus dados estão corretos".', signedWait: '✓ Você assinou. Agora falta a assinatura de {b}.', signedWaitSub: 'Esta página muda sozinha quando {b} assinar — o Pix do sinal aparece aqui.', changed: 'O orçamento mudou depois da sua assinatura — confira e assine de novo.' } },
    en: { cnpj: ', CNPJ {x}', addr: ', {x}', remind: 'Hello {n}, only your signature is missing on the contract for quote no. {num}. It takes a second:',
      page: { pf: 'Individual (CPF)', pj: 'Company (CNPJ)', cpfLbl: 'CPF (optional)', cnpjLbl: 'CNPJ (optional)', companyName: 'Company name or full name', badCnpj: 'Invalid CNPJ (or leave it blank).', addrLbl: 'Address (optional)',
        yourData: 'Your details on the contract', dataOk: 'My details are correct', fix: 'Correct', needOk: 'Check your details and tick "My details are correct".', signedWait: '✓ You signed. Now {b} still has to sign.', signedWaitSub: 'This page updates by itself when {b} signs — the deposit Pix appears here.', changed: 'The quote changed after you signed — please check and sign again.' } },
    es: { cnpj: ', CNPJ {x}', addr: ', {x}', remind: 'Hola {n}, solo falta su firma en el contrato del presupuesto n.º {num}. Es rápido:',
      page: { pf: 'Persona física (CPF)', pj: 'Persona jurídica (CNPJ)', cpfLbl: 'CPF (opcional)', cnpjLbl: 'CNPJ (opcional)', companyName: 'Razón social o nombre completo', badCnpj: 'CNPJ inválido (o déjelo en blanco).', addrLbl: 'Dirección (opcional)',
        yourData: 'Sus datos en el contrato', dataOk: 'Mis datos son correctos', fix: 'Corregir', needOk: 'Revise sus datos y marque "Mis datos son correctos".', signedWait: '✓ Usted firmó. Ahora falta la firma de {b}.', signedWaitSub: 'Esta página cambia sola cuando {b} firme — el Pix del anticipo aparece aquí.', changed: 'El presupuesto cambió después de su firma — revíselo y firme de nuevo.' } },
    ko: { cnpj: ', CNPJ {x}', addr: ', {x}', remind: '안녕하세요 {n} 님, 견적서 번호 {num} 계약서에 고객님 서명만 남았어요. 금방 끝나요:',
      page: { pf: '개인 (CPF)', pj: '사업자 (CNPJ)', cpfLbl: 'CPF (선택)', cnpjLbl: 'CNPJ (선택)', companyName: '상호 또는 실명', badCnpj: 'CNPJ 가 맞지 않아요(비워 둬도 돼요).', addrLbl: '주소 (선택)',
        yourData: '계약서에 들어갈 내 정보', dataOk: '내 정보가 맞아요', fix: '고치기', needOk: '내 정보를 확인하고 "내 정보가 맞아요" 에 표시해 주세요.', signedWait: '✓ 서명했어요. 이제 {b} 의 서명만 남았어요.', signedWaitSub: '{b} 가 서명하면 이 페이지가 저절로 바뀌고 선금 Pix 가 여기에 나와요.', changed: '서명한 뒤 견적이 바뀌었어요 — 확인하고 다시 서명해 주세요.' } },
    zh: { cnpj: '，CNPJ {x}', addr: '，{x}', remind: '{n} 您好，报价单 {num} 的合同只差您的签名了，很快就好：',
      page: { pf: '个人 (CPF)', pj: '企业 (CNPJ)', cpfLbl: 'CPF（可选）', cnpjLbl: 'CNPJ（可选）', companyName: '公司名称或全名', badCnpj: 'CNPJ 不正确（也可以留空）。', addrLbl: '地址（可选）',
        yourData: '合同中的您的信息', dataOk: '我的信息正确', fix: '修改', needOk: '请核对信息并勾选“我的信息正确”。', signedWait: '✓ 您已签名。现在只差 {b} 的签名。', signedWaitSub: '{b} 签名后此页会自动更新，定金 Pix 会显示在这里。', changed: '您签名后报价有变化 — 请核对后重新签名。' } }
  };
  Object.keys(A).forEach(function (l) { var T = DOC_T[l]; if (!T) return; T.contract.cnpj = A[l].cnpj; T.contract.addr = A[l].addr; T.msg.remind = A[l].remind; Object.assign(T.page, A[l].page); });
})();

/* M2.8 (1130) — página do cliente: avisos depois de cada ação, nome de uma palavra, sem contrato, novidades do profissional */
(function () {
  var A = {
    pt: { retry: 'Tentar de novo', srvErr: 'O servidor não respondeu. Tente de novo.', nameHint: 'Use o nome completo, como no documento.', needName: 'Digite seu nome, como no documento.', needCompany: 'Digite a razão social ou o nome completo.',
      sentWant: 'Sua proposta foi enviada para {b}.', altSent: 'Seu pedido de outra data foi enviado para {b}.', pdfDone: 'PDF baixado', needCode: 'Digite o código do cupom.',
      noContract: 'Sem contrato', noContractSub: '{b} combinou este serviço sem contrato. Pague o sinal pelo Pix abaixo.',
      newsVersion: '{b} enviou a versão {v} do orçamento', newsNoContract: '{b} seguiu sem contrato — o Pix do sinal está liberado', newsOwnerSigned: '{b} assinou o contrato', newsDate: '{b} propôs uma data' },
    en: { retry: 'Try again', srvErr: 'The server did not answer. Try again.', nameHint: 'Use your full name, as on your ID.', needName: 'Type your name, as on your ID.', needCompany: 'Type the company name or full name.',
      sentWant: 'Your offer was sent to {b}.', altSent: 'Your request for another date was sent to {b}.', pdfDone: 'PDF downloaded', needCode: 'Type the coupon code.',
      noContract: 'No contract', noContractSub: '{b} set this job without a contract. Pay the deposit with the Pix below.',
      newsVersion: '{b} sent version {v} of the quote', newsNoContract: '{b} went ahead without a contract — the deposit Pix is open', newsOwnerSigned: '{b} signed the contract', newsDate: '{b} proposed a date' },
    es: { retry: 'Intentar de nuevo', srvErr: 'El servidor no respondió. Inténtalo de nuevo.', nameHint: 'Usa el nombre completo, como en el documento.', needName: 'Escribe tu nombre, como en el documento.', needCompany: 'Escribe la razón social o el nombre completo.',
      sentWant: 'Tu propuesta fue enviada a {b}.', altSent: 'Tu pedido de otra fecha fue enviado a {b}.', pdfDone: 'PDF descargado', needCode: 'Escribe el código del cupón.',
      noContract: 'Sin contrato', noContractSub: '{b} acordó este servicio sin contrato. Paga el anticipo con el Pix de abajo.',
      newsVersion: '{b} envió la versión {v} del presupuesto', newsNoContract: '{b} siguió sin contrato — el Pix del anticipo está habilitado', newsOwnerSigned: '{b} firmó el contrato', newsDate: '{b} propuso una fecha' },
    ko: { retry: '다시 해 보기', srvErr: '서버가 답하지 않아요. 다시 해 보세요.', nameHint: '신분증에 있는 이름 전체를 써 주세요.', needName: '신분증에 있는 이름을 써 주세요.', needCompany: '상호 또는 실명을 써 주세요.',
      sentWant: '제안한 금액을 {b} 에 보냈어요.', altSent: '다른 날짜 요청을 {b} 에 보냈어요.', pdfDone: 'PDF 를 내려받았어요', needCode: '쿠폰 코드를 써 주세요.',
      noContract: '계약 없음', noContractSub: '{b} 가 이 일을 계약 없이 진행해요. 아래 Pix 로 선금을 내 주세요.',
      newsVersion: '{b} 가 견적 {v}차를 보냈어요', newsNoContract: '{b} 가 계약 없이 진행해요 — 선금 Pix 가 열렸어요', newsOwnerSigned: '{b} 가 계약서에 서명했어요', newsDate: '{b} 가 날짜를 제안했어요' },
    zh: { retry: '重试', srvErr: '服务器没有响应。请重试。', nameHint: '请填写证件上的全名。', needName: '请填写证件上的姓名。', needCompany: '请填写公司名称或全名。',
      sentWant: '你的报价已发送给 {b}。', altSent: '换日期的请求已发送给 {b}。', pdfDone: 'PDF 已下载', needCode: '请填写优惠码。',
      noContract: '不签合同', noContractSub: '{b} 约定此项服务不签合同。请用下面的 Pix 支付定金。',
      newsVersion: '{b} 发送了报价第 {v} 版', newsNoContract: '{b} 不签合同继续 — 定金 Pix 已开放', newsOwnerSigned: '{b} 签署了合同', newsDate: '{b} 提议了一个日期' }
  };
  Object.keys(A).forEach(function (l) { if (DOC_T[l]) Object.assign(DOC_T[l].page, A[l]); });
})();

/* M2.9 (1130) — contrato em palavras simples (Cliente/Profissional), Cobrança Pix, "Já paguei", pedidos de alteração. [M2.9-3]
 * Texto do contrato: rascunho — revisão do app (앱 기획 방) e de um profissional do direito antes do lançamento. Fonte: docs/legal/contrato-pt.md */
(function () {
  var C = {
    pt: { title: 'CONTRATO DE SERVIÇO', who: 'Cliente: {c}\nProfissional: {p}',
      h1: '1. Quem são', contractor: 'Profissional: {biz}{doc}{city}{wa}.', client: 'Cliente: {n}{cpf}.',
      h2: '2. O que será feito', service: 'O Profissional vai fazer o serviço e entregar os itens abaixo, como no orçamento que o Cliente aprovou:',
      h3: '3. Quanto e como pagar', deposit: 'Sinal: {v}{m}, pago por Pix depois que os dois assinarem.', rest: 'O resto: {v}, pago por {p} quando o serviço terminar.',
      direct: 'O Cliente paga direto ao Profissional. O OrçaPix não recebe, não guarda e não passa dinheiro de ninguém.', noDeposit: 'Não tem sinal: nada é pago antes do serviço.',
      h4: '4. Quando', delays: 'Se atrasar por chuva, por não ter acesso ao local, por falta de material que o Cliente ia comprar ou por mudança pedida pelo Cliente, não é culpa do Profissional: os dois combinam uma nova data.',
      h5: '5. Se algo mudar', changes: 'Serviço ou material que não está neste contrato é orçado à parte e só é feito se o Cliente aceitar.', terms: 'Combinado a mais: {x}',
      h6: '6. Se alguém desistir', cancel1: 'Se o Cliente desistir antes de começar, o material já comprado para este serviço não volta em dinheiro, e o resto do sinal é devolvido em até 7 dias.', cancel2: 'Se o Profissional desistir, devolve o sinal inteiro em até 7 dias.',
      h7: '7. Garantia', warranty: 'O Profissional garante o serviço feito, como manda o Código de Defesa do Consumidor (Lei 8.078/1990). A garantia dos fabricantes dos materiais continua valendo.',
      h8: '8. Assinatura na tela', esign: 'Os dois assinam este contrato pela internet, com o nome e a assinatura feita com o dedo na tela, e aceitam essa forma de assinar (Lei 14.063/2020 e MP 2.200-2/2001, art. 10, § 2º). Cada um guarda uma cópia em PDF.',
      contractor_l: 'Profissional', client_l: 'Cliente' },
    en: { title: 'SERVICE CONTRACT', who: 'Client: {c}\nProfessional: {p}',
      h1: '1. Who', contractor: 'Professional: {biz}{doc}{city}{wa}.', client: 'Client: {n}{cpf}.',
      h2: '2. What will be done', service: 'The Professional will do the work and deliver the items below, as in the quote the Client approved:',
      h3: '3. How much and how to pay', deposit: 'Deposit: {v}{m}, paid by Pix after both sign.', rest: 'The rest: {v}, paid by {p} when the work is finished.',
      direct: 'The Client pays the Professional directly. OrçaPix does not receive, hold or pass on anyone\'s money.', noDeposit: 'No deposit: nothing is paid before the work.',
      h4: '4. When', delays: 'Delays caused by rain, no access to the site, missing material the Client was going to buy or changes the Client asked for are not the Professional\'s fault: both agree on a new date.',
      h5: '5. If something changes', changes: 'Work or material not in this contract is quoted separately and only done if the Client accepts.', terms: 'Also agreed: {x}',
      h6: '6. If someone gives up', cancel1: 'If the Client gives up before the start, material already bought for this job is not refunded in money, and the rest of the deposit is returned within 7 days.', cancel2: 'If the Professional gives up, the whole deposit is returned within 7 days.',
      h7: '7. Guarantee', warranty: 'The Professional guarantees the work done, as required by the Brazilian Consumer Defense Code (Lei 8.078/1990). The material manufacturers\' guarantees still apply.',
      h8: '8. Signing on the screen', esign: 'Both sign this contract online, with their name and a signature drawn with the finger on the screen, and accept this way of signing (Lei 14.063/2020 and MP 2.200-2/2001, art. 10, § 2º). Each keeps a PDF copy.',
      contractor_l: 'Professional', client_l: 'Client' },
    es: { title: 'CONTRATO DE SERVICIO', who: 'Cliente: {c}\nProfesional: {p}',
      h1: '1. Quiénes', contractor: 'Profesional: {biz}{doc}{city}{wa}.', client: 'Cliente: {n}{cpf}.',
      h2: '2. Qué se hará', service: 'El Profesional hará el servicio y entregará los ítems de abajo, como en el presupuesto que el Cliente aprobó:',
      h3: '3. Cuánto y cómo pagar', deposit: 'Anticipo: {v}{m}, pagado por Pix cuando los dos firmen.', rest: 'El resto: {v}, pagado por {p} al terminar el servicio.',
      direct: 'El Cliente paga directo al Profesional. OrçaPix no recibe, no guarda ni pasa dinero de nadie.', noDeposit: 'No hay anticipo: no se paga nada antes del servicio.',
      h4: '4. Cuándo', delays: 'Si hay atraso por lluvia, por no poder entrar al lugar, por falta de material que el Cliente iba a comprar o por cambios que pidió el Cliente, no es culpa del Profesional: los dos acuerdan una nueva fecha.',
      h5: '5. Si algo cambia', changes: 'Un servicio o material que no está en este contrato se presupuesta aparte y solo se hace si el Cliente acepta.', terms: 'Acordado además: {x}',
      h6: '6. Si alguien desiste', cancel1: 'Si el Cliente desiste antes de empezar, el material ya comprado para este servicio no se devuelve en dinero, y el resto del anticipo se devuelve en hasta 7 días.', cancel2: 'Si el Profesional desiste, devuelve todo el anticipo en hasta 7 días.',
      h7: '7. Garantía', warranty: 'El Profesional garantiza el servicio hecho, como manda el Código de Defensa del Consumidor de Brasil (Lei 8.078/1990). La garantía de los fabricantes de los materiales sigue valiendo.',
      h8: '8. Firma en la pantalla', esign: 'Los dos firman este contrato por internet, con su nombre y una firma hecha con el dedo en la pantalla, y aceptan esa forma de firmar (Lei 14.063/2020 y MP 2.200-2/2001, art. 10, § 2º). Cada uno guarda una copia en PDF.',
      contractor_l: 'Profesional', client_l: 'Cliente' },
    ko: { title: '서비스 계약서', who: '손님: {c}\n업체: {p}',
      h1: '1. 누가', contractor: '업체: {biz}{doc}{city}{wa}.', client: '손님: {n}{cpf}.',
      h2: '2. 무엇을 하나요', service: '업체는 손님이 승인한 견적서대로 아래 일을 하고 물건을 넣어 드립니다:',
      h3: '3. 얼마를 어떻게 내나요', deposit: '선금: {v}{m}, 두 사람이 서명한 뒤 Pix 로 냅니다.', rest: '나머지: {v}, 일이 끝나면 {p}(으)로 냅니다.',
      direct: '손님은 업체에 직접 돈을 냅니다. OrçaPix 는 돈을 받거나 맡거나 전하지 않습니다.', noDeposit: '선금은 없습니다. 일이 끝나기 전에는 아무것도 내지 않습니다.',
      h4: '4. 언제', delays: '비, 현장에 들어갈 수 없음, 손님이 사기로 한 자재가 없음, 손님이 바꿔 달라고 한 일 때문에 늦어지면 업체 탓이 아니며, 두 사람이 새 날짜를 정합니다.',
      h5: '5. 바뀌는 게 있으면', changes: '이 계약서에 없는 일이나 자재는 따로 견적을 내고, 손님이 받아들일 때만 합니다.', terms: '그 밖에 정한 것: {x}',
      h6: '6. 그만두게 되면', cancel1: '손님이 시작 전에 그만두면, 이 일을 위해 이미 산 자재는 돈으로 돌려받지 못하고, 남은 선금은 7일 안에 돌려받습니다.', cancel2: '업체가 그만두면 선금 전부를 7일 안에 돌려줍니다.',
      h7: '7. 보증', warranty: '업체는 브라질 소비자보호법(Lei 8.078/1990)에 따라 한 일을 보증합니다. 자재 만든 회사의 보증도 그대로입니다.',
      h8: '8. 화면 서명', esign: '두 사람은 이름과 손가락으로 화면에 그린 서명으로 이 계약서에 서명하고, 이렇게 서명하는 것에 동의합니다(Lei 14.063/2020, MP 2.200-2/2001 art. 10 § 2º). 각자 PDF 사본을 갖습니다.',
      contractor_l: '업체', client_l: '손님' },
    zh: { title: '服务合同', who: '客户：{c}\n服务方：{p}',
      h1: '1. 双方是谁', contractor: '服务方：{biz}{doc}{city}{wa}。', client: '客户：{n}{cpf}。',
      h2: '2. 要做什么', service: '服务方按照客户批准的报价，完成下面的工作并提供下列物品：',
      h3: '3. 付多少、怎么付', deposit: '定金：{v}{m}，双方签名后用 Pix 支付。', rest: '余款：{v}，工作完成时用{p}支付。',
      direct: '客户直接付款给服务方。OrçaPix 不收、不保管、也不转交任何人的钱。', noDeposit: '没有定金：工作开始前不付任何钱。',
      h4: '4. 什么时候', delays: '因下雨、进不了现场、客户应买的材料没到，或客户要求改动而延误，不算服务方的责任，双方另约日期。',
      h5: '5. 如果有变动', changes: '本合同没有的工作或材料另行报价，客户同意后才做。', terms: '另外约定：{x}',
      h6: '6. 如果有人不做了', cancel1: '客户在开工前不做了，为这项工作已买的材料不退钱，剩下的定金在 7 天内退还。', cancel2: '服务方不做了，在 7 天内退还全部定金。',
      h7: '7. 保修', warranty: '服务方按照巴西消费者保护法（Lei 8.078/1990）对所做的工作保修。材料厂家的保修照样有效。',
      h8: '8. 屏幕签名', esign: '双方在网上用姓名和手指在屏幕上画的签名签署本合同，并同意这种签名方式（Lei 14.063/2020 及 MP 2.200-2/2001 第 10 条 § 2º）。双方各保留一份 PDF。',
      contractor_l: '服务方', client_l: '客户' }
  };
  var K = {
    pt: { kind: 'cobrança Pix', kinds: 'a cobrança', first: 'Veja quanto pagar e o Pix aqui:', planCob: 'Valor a pagar por Pix' },
    en: { kind: 'Pix payment request', kinds: 'the payment request', first: 'See the amount and the Pix here:', planCob: 'Amount to pay by Pix' },
    es: { kind: 'cobro Pix', kinds: 'el cobro', first: 'Vea cuánto pagar y el Pix aquí:', planCob: 'Valor a pagar por Pix' },
    ko: { kind: 'Pix 청구서', kinds: '청구서', first: '낼 금액과 Pix 는 여기에서 보세요:', planCob: 'Pix 로 낼 금액' },
    zh: { kind: 'Pix 收款单', kinds: '收款单', first: '在此查看应付金额和 Pix：', planCob: '用 Pix 支付的金额' }
  };
  var P = {
    pt: { cobTitle: 'Valor a pagar', howPay: 'Como pagar', howPay1: 'Abra o app do seu banco e toque em Pix.', howPay2: 'Escolha "Ler QR Code" e aponte para o código acima — ou toque em "Copiar Pix" e cole em "Pix copia e cola".', howPay3: 'Confira o nome de quem recebe e confirme.',
      iPaid: 'Já paguei', iPaidSub: 'Toque depois de pagar: {b} confere no banco e confirma.', paidSent: 'Avisamos {b} que você pagou. Quando conferir no banco, o recibo aparece aqui.', paidWait: 'Você avisou que pagou · {b} vai conferir no banco',
      paidOk: 'Pagamento confirmado por {b}', receiptDl: 'Baixar recibo (PDF)', depPaidOk: 'Sinal recebido por {b} ✓', recTitle: 'Recibo', recPaid: '{b} confirmou que recebeu {v}.',
      qtyTitle: 'O que você quer mudar?', qtySub: 'Mude a quantidade ou tire itens. O total muda na hora.', newTotal: 'Novo total proposto', removeItem: 'Tirar', putBack: 'Voltar', sendChange: 'Enviar pedido de alteração', changeSent: 'Pedido enviado para {b}.',
      askContract: 'Pedir alteração no contrato', askWhat: 'O que você quer mudar?', cData: 'Data', cPrazo: 'Prazo', cPag: 'Pagamento', cOutro: 'Outro', askSend: 'Enviar pedido', askSent: 'Pedido de alteração enviado para {b}.', needWhat: 'Escolha o que mudar.',
      cUpdated: 'Contrato atualizado — confira e assine', cChanged: 'Mudou: {x}', cTerms: 'Combinado a mais', contractFull: 'Contrato assinado pelos dois', signedBy: 'Assinado por {n} em {d}' },
    en: { cobTitle: 'Amount to pay', howPay: 'How to pay', howPay1: 'Open your bank app and tap Pix.', howPay2: 'Choose "Read QR Code" and point at the code above — or tap "Copy Pix" and paste it in "Pix copy and paste".', howPay3: 'Check the name of who receives and confirm.',
      iPaid: 'I have paid', iPaidSub: 'Tap after paying: {b} checks the bank and confirms.', paidSent: 'We told {b} you paid. When they check the bank, the receipt shows up here.', paidWait: 'You said you paid · {b} will check the bank',
      paidOk: 'Payment confirmed by {b}', receiptDl: 'Download receipt (PDF)', depPaidOk: 'Deposit received by {b} ✓', recTitle: 'Receipt', recPaid: '{b} confirmed receiving {v}.',
      qtyTitle: 'What do you want to change?', qtySub: 'Change the quantity or remove items. The total changes right away.', newTotal: 'New proposed total', removeItem: 'Remove', putBack: 'Undo', sendChange: 'Send change request', changeSent: 'Request sent to {b}.',
      askContract: 'Ask to change the contract', askWhat: 'What do you want to change?', cData: 'Date', cPrazo: 'Duration', cPag: 'Payment', cOutro: 'Other', askSend: 'Send request', askSent: 'Change request sent to {b}.', needWhat: 'Choose what to change.',
      cUpdated: 'Contract updated — check and sign', cChanged: 'Changed: {x}', cTerms: 'Also agreed', contractFull: 'Contract signed by both', signedBy: 'Signed by {n} on {d}' },
    es: { cobTitle: 'Valor a pagar', howPay: 'Cómo pagar', howPay1: 'Abre la app de tu banco y toca Pix.', howPay2: 'Elige "Leer código QR" y apunta al código de arriba — o toca "Copiar Pix" y pégalo en "Pix copia y pega".', howPay3: 'Revisa el nombre de quien recibe y confirma.',
      iPaid: 'Ya pagué', iPaidSub: 'Toca después de pagar: {b} revisa el banco y confirma.', paidSent: 'Avisamos a {b} que pagaste. Cuando lo revise en el banco, el recibo aparece aquí.', paidWait: 'Avisaste que pagaste · {b} lo revisará en el banco',
      paidOk: 'Pago confirmado por {b}', receiptDl: 'Descargar recibo (PDF)', depPaidOk: 'Anticipo recibido por {b} ✓', recTitle: 'Recibo', recPaid: '{b} confirmó que recibió {v}.',
      qtyTitle: '¿Qué quieres cambiar?', qtySub: 'Cambia la cantidad o quita ítems. El total cambia al instante.', newTotal: 'Nuevo total propuesto', removeItem: 'Quitar', putBack: 'Volver', sendChange: 'Enviar pedido de cambio', changeSent: 'Pedido enviado a {b}.',
      askContract: 'Pedir un cambio en el contrato', askWhat: '¿Qué quieres cambiar?', cData: 'Fecha', cPrazo: 'Plazo', cPag: 'Pago', cOutro: 'Otro', askSend: 'Enviar pedido', askSent: 'Pedido de cambio enviado a {b}.', needWhat: 'Elige qué cambiar.',
      cUpdated: 'Contrato actualizado — revísalo y firma', cChanged: 'Cambió: {x}', cTerms: 'Acordado además', contractFull: 'Contrato firmado por los dos', signedBy: 'Firmado por {n} el {d}' },
    ko: { cobTitle: '낼 금액', howPay: '내는 방법', howPay1: '은행 앱을 열고 Pix 를 누르세요.', howPay2: '"QR 코드 읽기"를 고르고 위 코드를 비추세요 — 또는 "Pix 복사"를 눌러 "Pix copia e cola"에 붙여 넣으세요.', howPay3: '받는 사람 이름을 확인하고 보내세요.',
      iPaid: '냈어요', iPaidSub: '낸 뒤에 누르세요: {b} 가 은행에서 확인하고 확정해요.', paidSent: '{b} 에 냈다고 알렸어요. 은행에서 확인되면 여기에 영수증이 나와요.', paidWait: '냈다고 알렸어요 · {b} 가 은행에서 확인할 거예요',
      paidOk: '{b} 님이 받은 것을 확인했어요', receiptDl: '영수증 내려받기 (PDF)', depPaidOk: '{b} 가 선금을 받았어요 ✓', recTitle: '영수증', recPaid: '{v} 받음 — {b} 님이 확인했어요.',
      qtyTitle: '무엇을 바꾸고 싶으세요?', qtySub: '수량을 바꾸거나 품목을 빼세요. 합계가 바로 바뀌어요.', newTotal: '바꾼 뒤 합계', removeItem: '빼기', putBack: '되돌리기', sendChange: '바꿔 달라고 보내기', changeSent: '{b} 에 요청을 보냈어요.',
      askContract: '계약서 바꿔 달라고 하기', askWhat: '무엇을 바꾸고 싶으세요?', cData: '날짜', cPrazo: '기간', cPag: '결제', cOutro: '기타', askSend: '요청 보내기', askSent: '{b} 에 계약서 변경 요청을 보냈어요.', needWhat: '바꿀 것을 골라 주세요.',
      cUpdated: '계약서가 바뀌었어요 — 확인하고 서명해 주세요', cChanged: '바뀐 것: {x}', cTerms: '그 밖에 정한 것', contractFull: '두 사람 모두 서명한 계약서', signedBy: '{n} · {d} 서명' },
    zh: { cobTitle: '应付金额', howPay: '怎么付', howPay1: '打开银行 App，点 Pix。', howPay2: '选“扫描二维码”，对准上面的码 —— 或点“复制 Pix”，粘贴到“Pix copia e cola”。', howPay3: '核对收款人姓名后确认。',
      iPaid: '我已付款', iPaidSub: '付款后再点：{b} 会在银行核对后确认。', paidSent: '已告诉 {b} 你付了款。对方在银行核对后，收据会显示在这里。', paidWait: '你已告知付款 · {b} 会在银行核对',
      paidOk: '{b} 已确认收款', receiptDl: '下载收据 (PDF)', depPaidOk: '{b} 已收到定金 ✓', recTitle: '收据', recPaid: '{b} 确认收到 {v}。',
      qtyTitle: '你想改什么？', qtySub: '改数量或去掉项目，合计会马上变。', newTotal: '修改后合计', removeItem: '去掉', putBack: '恢复', sendChange: '发送修改请求', changeSent: '请求已发送给 {b}。',
      askContract: '请求修改合同', askWhat: '你想改什么？', cData: '日期', cPrazo: '工期', cPag: '付款', cOutro: '其他', askSend: '发送请求', askSent: '合同修改请求已发送给 {b}。', needWhat: '请选择要改的内容。',
      cUpdated: '合同已更新 — 请核对后签名', cChanged: '改了：{x}', cTerms: '另外约定', contractFull: '双方已签署的合同', signedBy: '{n} 于 {d} 签名' }
  };
  Object.keys(C).forEach(function (l) {
    var T = DOC_T[l]; if (!T) return;
    Object.assign(T.contract, C[l]);
    T.kindName.cob = K[l].kind; T.planCob = K[l].planCob;
    if (T.msg && T.msg.kinds) T.msg.kinds.cob = K[l].kinds;
    if (T.msg && T.msg.first) T.msg.first.cob = K[l].first;
    Object.assign(T.page, P[l]);
  });
})();

/* M2.9 — mensagens: lembrar a cobrança, contrato atualizado */
(function () {
  var M = {
    pt: { cobRemind: 'Olá, {n}! Lembrando do Pix de {v}. O QR e o passo a passo estão aqui:', contractNew: 'Olá, {n}! Atualizei o contrato como combinamos. Confira e assine aqui:' },
    en: { cobRemind: 'Hi {n}! A reminder about the Pix of {v}. The QR and steps are here:', contractNew: 'Hi {n}! I updated the contract as we agreed. Check and sign here:' },
    es: { cobRemind: '¡Hola, {n}! Te recuerdo el Pix de {v}. El QR y el paso a paso están aquí:', contractNew: '¡Hola, {n}! Actualicé el contrato como acordamos. Revísalo y firma aquí:' },
    ko: { cobRemind: '{n} 님, 안녕하세요! {v} Pix 를 알려 드려요. QR 과 내는 방법은 여기 있어요:', contractNew: '{n} 님, 안녕하세요! 말씀하신 대로 계약서를 고쳤어요. 확인하고 서명해 주세요:' },
    zh: { cobRemind: '{n} 你好！提醒一下 {v} 的 Pix。二维码和付款步骤在这里：', contractNew: '{n} 你好！合同已按约定修改，请查看并签名：' }
  };
  Object.keys(M).forEach(function (l) { if (DOC_T[l]) Object.assign(DOC_T[l].msg, M[l]); });
})();

/* M2.9 — marca da linha alterada na 2ª versão (separada do aviso "assine de novo") */
(function () { var X = { pt: 'alterado', en: 'changed', es: 'cambiado', ko: '바뀜', zh: '已修改' }; Object.keys(X).forEach(function (l) { if (DOC_T[l]) DOC_T[l].page.lineChanged = X[l]; }); })();

/* M2.12 (1201) — modo criador de conteúdo: só nos documentos da profissão "criador" Cliente → Marca, Serviço → Entrega,
 * contrato de publicidade (publi) e "Sinal combinado". Usar sempre DocT(lang, profId) — devolve o texto normal para as outras profissões.
 * Contrato de publi: rascunho — revisão do app (앱 기획 방) e de um profissional do direito antes do lançamento. Fonte: docs/legal/contrato-publi-pt.md */
(function (root) {
  var P = {
    pt: { client: 'Marca', planEnd: 'Pagamento na entrega', signClient: 'Assinatura da marca', fairAlt: 'Sinal combinado: {p}%',
      msg: { rest: 'Olá {n}, entrega feita! Segue o Pix ({v}) do orçamento nº {num}.' },
      page: { start: 'Publicação', contract: 'Contrato de publi', restLater: 'Restante ({v}) na entrega.', noDepositPay: 'Sem sinal. Você paga {v} na entrega.', noContractSub: '{b} combinou esta entrega sem contrato. Pague o sinal pelo Pix abaixo.', fairAlt: 'Sinal combinado: {p}%' },
      contract: { title: 'CONTRATO DE PUBLICIDADE (PUBLI)', who: 'Marca: {c}\nCriador: {p}',
        h1: '1. Quem são', contractor: 'Criador: {biz}{doc}{city}{wa}.', client: 'Marca: {n}{cpf}.',
        h2: '2. O que o Criador vai entregar', service: 'O Criador vai criar e publicar os itens abaixo (os marcados "sem postar" ele só entrega para a Marca), como no orçamento que a Marca aprovou:',
        h3: '3. Datas, aprovação e alterações', pubDate: 'Data da publicação: {d}.', approve: 'A Marca aprova o roteiro ou o conteúdo em até {n} dia(s) depois de receber. Se a Marca demorar mais, a data da publicação muda na mesma medida.',
        revs: 'Alterações incluídas: {n}. Mais que isso é cobrado à parte (item "Alteração extra").', rev0: 'Sem alterações incluídas: qualquer mudança é cobrada à parte.',
        h4: '4. Uso do conteúdo e exclusividade', use: 'A Marca pode usar o conteúdo nos canais dela por {n} dias a partir da publicação.', useNone: 'A Marca pode compartilhar a publicação original. Usar o conteúdo em outros canais ou em anúncios só se estiver nos itens acima.',
        ads: 'Uso em anúncios (impulsionamento): {n} mês(es).', excl: 'Exclusividade: o Criador não faz publi para marcas concorrentes do mesmo segmento por {n} mês(es) a partir da publicação.', noExcl: 'Sem exclusividade: o Criador pode trabalhar com outras marcas.',
        h5: '5. Identificação como publicidade', ad1: 'Identificação como publicidade: ferramenta da plataforma ou #publi visível sem clicar em "mais".', ad2: 'O Criador usa a ferramenta de parceria paga da plataforma quando ela existir; se não, põe "#publicidade" ou "#publi" logo no começo da legenda ou no próprio vídeo.', ad3: 'Produto recebido sem pagar (permuta) também é publicidade e precisa da mesma identificação.',
        h6: '6. Quanto e como pagar', deposit: 'Sinal: {v}{m}, pago por Pix depois que os dois assinarem.', depLab: '', depMat: '', rest: 'O resto: {v}, pago por {p} {w}.', whenEntrega: 'na entrega', whenD: '{n} dias depois da publicação',
        direct: 'A Marca paga direto ao Criador. O OrçaPix não recebe, não guarda e não passa dinheiro de ninguém.', noDeposit: 'Não tem sinal: nada é pago antes da entrega.', terms: 'Combinado a mais: {x}',
        h7: '7. Se alguém desistir', cancel1: 'Se a Marca desistir depois de assinar, o sinal fica com o Criador pelo trabalho já começado.', cancel2: 'Se o Criador desistir, devolve o sinal inteiro em até 7 dias.',
        h8: '8. Assinatura na tela', contractor_l: 'Criador', client_l: 'Marca' } },
    en: { client: 'Brand', planEnd: 'Payment on delivery', signClient: 'Brand signature', fairAlt: 'Agreed deposit: {p}%',
      msg: { rest: 'Hello {n}, delivered! Here is the Pix ({v}) for quote no. {num}.' },
      page: { start: 'Posting', contract: 'Sponsorship contract', restLater: 'Rest ({v}) on delivery.', noDepositPay: 'No deposit. You pay {v} on delivery.', noContractSub: '{b} agreed this delivery without a contract. Pay the deposit by Pix below.', fairAlt: 'Agreed deposit: {p}%' },
      contract: { title: 'SPONSORED CONTENT CONTRACT', who: 'Brand: {c}\nCreator: {p}',
        h1: '1. Who', contractor: 'Creator: {biz}{doc}{city}{wa}.', client: 'Brand: {n}{cpf}.',
        h2: '2. What the Creator will deliver', service: 'The Creator will create and post the items below (items marked "not posted" are only delivered to the Brand), as in the quote the Brand approved:',
        h3: '3. Dates, approval and revisions', pubDate: 'Posting date: {d}.', approve: 'The Brand approves the script or content within {n} day(s) of receiving it. If the Brand takes longer, the posting date moves by the same amount.',
        revs: 'Revisions included: {n}. More than that is charged separately (item "Extra revision").', rev0: 'No revisions included: any change is charged separately.',
        h4: '4. Use of the content and exclusivity', use: 'The Brand may use the content on its own channels for {n} days from posting.', useNone: 'The Brand may share the original post. Using the content on other channels or in ads only if it is in the items above.',
        ads: 'Use in paid ads (boosting): {n} month(s).', excl: 'Exclusivity: the Creator does not make sponsored content for competing brands in the same category for {n} month(s) from posting.', noExcl: 'No exclusivity: the Creator may work with other brands.',
        h5: '5. Disclosure as advertising', ad1: 'Disclosure as advertising: the platform\'s tool or #publi visible without tapping "more".', ad2: 'The Creator uses the platform\'s paid partnership tool when there is one; if not, puts "#publicidade" or "#publi" right at the start of the caption or in the video itself.', ad3: 'A product received without payment (gifting/permuta) is also advertising and needs the same disclosure.',
        h6: '6. How much and how to pay', deposit: 'Deposit: {v}{m}, paid by Pix after both sign.', depLab: '', depMat: '', rest: 'The rest: {v}, paid by {p} {w}.', whenEntrega: 'on delivery', whenD: '{n} days after posting',
        direct: 'The Brand pays the Creator directly. OrçaPix does not receive, hold or pass on anyone\'s money.', noDeposit: 'No deposit: nothing is paid before delivery.', terms: 'Also agreed: {x}',
        h7: '7. If someone gives up', cancel1: 'If the Brand gives up after signing, the Creator keeps the deposit for the work already started.', cancel2: 'If the Creator gives up, the whole deposit is returned within 7 days.',
        h8: '8. Signing on the screen', contractor_l: 'Creator', client_l: 'Brand' } },
    es: { client: 'Marca', planEnd: 'Pago en la entrega', signClient: 'Firma de la marca', fairAlt: 'Anticipo acordado: {p}%',
      msg: { rest: 'Hola {n}, ¡entrega hecha! Aquí está el Pix ({v}) del presupuesto n.º {num}.' },
      page: { start: 'Publicación', contract: 'Contrato de publicidad', restLater: 'Resto ({v}) en la entrega.', noDepositPay: 'Sin anticipo. Pagas {v} en la entrega.', noContractSub: '{b} acordó esta entrega sin contrato. Paga el anticipo por Pix abajo.', fairAlt: 'Anticipo acordado: {p}%' },
      contract: { title: 'CONTRATO DE PUBLICIDAD (PUBLI)', who: 'Marca: {c}\nCreador: {p}',
        h1: '1. Quiénes', contractor: 'Creador: {biz}{doc}{city}{wa}.', client: 'Marca: {n}{cpf}.',
        h2: '2. Qué entregará el Creador', service: 'El Creador va a crear y publicar los ítems de abajo (los marcados "sin publicar" solo se entregan a la Marca), como en el presupuesto que la Marca aprobó:',
        h3: '3. Fechas, aprobación y cambios', pubDate: 'Fecha de publicación: {d}.', approve: 'La Marca aprueba el guion o el contenido en hasta {n} día(s) después de recibirlo. Si la Marca tarda más, la fecha de publicación se mueve lo mismo.',
        revs: 'Cambios incluidos: {n}. Más que eso se cobra aparte (ítem "Cambio extra").', rev0: 'Sin cambios incluidos: cualquier cambio se cobra aparte.',
        h4: '4. Uso del contenido y exclusividad', use: 'La Marca puede usar el contenido en sus canales durante {n} días desde la publicación.', useNone: 'La Marca puede compartir la publicación original. Usar el contenido en otros canales o en anuncios solo si está en los ítems de arriba.',
        ads: 'Uso en anuncios (impulso): {n} mes(es).', excl: 'Exclusividad: el Creador no hace publicidad para marcas competidoras del mismo segmento durante {n} mes(es) desde la publicación.', noExcl: 'Sin exclusividad: el Creador puede trabajar con otras marcas.',
        h5: '5. Identificación como publicidad', ad1: 'Identificación como publicidad: herramienta de la plataforma o #publi visible sin tocar "más".', ad2: 'El Creador usa la herramienta de colaboración pagada de la plataforma cuando exista; si no, pone "#publicidade" o "#publi" al comienzo del texto o en el propio video.', ad3: 'Un producto recibido sin pagar (canje/permuta) también es publicidad y necesita la misma identificación.',
        h6: '6. Cuánto y cómo pagar', deposit: 'Anticipo: {v}{m}, pagado por Pix después de que los dos firmen.', depLab: '', depMat: '', rest: 'El resto: {v}, pagado por {p} {w}.', whenEntrega: 'en la entrega', whenD: '{n} días después de la publicación',
        direct: 'La Marca paga directo al Creador. OrçaPix no recibe, no guarda ni pasa dinero de nadie.', noDeposit: 'No hay anticipo: no se paga nada antes de la entrega.', terms: 'Acordado además: {x}',
        h7: '7. Si alguien desiste', cancel1: 'Si la Marca desiste después de firmar, el anticipo queda con el Creador por el trabajo ya empezado.', cancel2: 'Si el Creador desiste, devuelve todo el anticipo en hasta 7 días.',
        h8: '8. Firma en la pantalla', contractor_l: 'Creador', client_l: 'Marca' } },
    ko: { client: '브랜드', planEnd: '납품 때 결제', signClient: '브랜드 서명', fairAlt: '합의한 선금: {p}%',
      msg: { rest: '{n} 님, 납품을 마쳤어요! 견적서 {num}번의 Pix({v})를 보내 드려요.' },
      page: { start: '게시', contract: '협찬 계약서', restLater: '나머지({v})는 납품 때.', noDepositPay: '선금 없음. 납품 때 {v}를 내요.', noContractSub: '{b} 님이 계약서 없이 이 납품을 진행하기로 했어요. 아래 Pix 로 선금을 내 주세요.', fairAlt: '합의한 선금: {p}%' },
      contract: { title: '협찬 광고 계약서', who: '브랜드: {c}\n크리에이터: {p}',
        h1: '1. 누가', contractor: '크리에이터: {biz}{doc}{city}{wa}.', client: '브랜드: {n}{cpf}.',
        h2: '2. 크리에이터가 납품할 것', service: '크리에이터는 브랜드가 승인한 견적대로 아래 항목을 만들어 올립니다("게시 안 함" 항목은 브랜드에게 넘기기만 합니다):',
        h3: '3. 날짜·승인·수정', pubDate: '게시 날짜: {d}.', approve: '브랜드는 대본이나 콘텐츠를 받은 뒤 {n}일 안에 승인합니다. 브랜드가 더 늦으면 게시 날짜도 그만큼 미뤄집니다.',
        revs: '포함된 수정: {n}번. 그보다 많으면 따로 받습니다("추가 수정" 항목).', rev0: '포함된 수정 없음: 고칠 때마다 따로 받습니다.',
        h4: '4. 콘텐츠 사용·독점', use: '브랜드는 게시일부터 {n}일 동안 자기 채널에서 콘텐츠를 쓸 수 있습니다.', useNone: '브랜드는 원래 게시물을 공유할 수 있습니다. 다른 채널이나 광고에 쓰는 것은 위 항목에 있을 때만입니다.',
        ads: '광고 집행에 사용(부스팅): {n}개월.', excl: '독점: 크리에이터는 게시일부터 {n}개월 동안 같은 업종의 경쟁 브랜드 협찬을 하지 않습니다.', noExcl: '독점 없음: 크리에이터는 다른 브랜드와도 일할 수 있습니다.',
        h5: '5. 광고 표시', ad1: '광고 표시: 플랫폼의 표시 도구 또는 "더 보기"를 누르지 않아도 보이는 #publi.', ad2: '크리에이터는 플랫폼의 유료 파트너십 표시 도구가 있으면 그것을 쓰고, 없으면 설명 맨 앞이나 영상 안에 "#publicidade" 또는 "#publi" 를 넣습니다.', ad3: '돈 없이 받은 물건(permuta)도 광고이므로 똑같이 표시합니다.',
        h6: '6. 얼마를 어떻게', deposit: '선금: {v}{m}, 두 사람이 서명한 뒤 Pix 로 냅니다.', depLab: '', depMat: '', rest: '나머지: {v}, {p}(으)로 {w} 냅니다.', whenEntrega: '납품 때', whenD: '게시하고 {n}일 뒤에',
        direct: '브랜드는 크리에이터에게 바로 냅니다. OrçaPix 는 누구의 돈도 받거나 맡거나 넘기지 않습니다.', noDeposit: '선금 없음: 납품 전에는 아무것도 내지 않습니다.', terms: '그 밖에 합의한 것: {x}',
        h7: '7. 누가 그만두면', cancel1: '브랜드가 서명 뒤 그만두면, 이미 시작한 일의 값으로 선금은 크리에이터가 가집니다.', cancel2: '크리에이터가 그만두면 7일 안에 선금 전부를 돌려줍니다.',
        h8: '8. 화면 서명', contractor_l: '크리에이터', client_l: '브랜드' } },
    zh: { client: '品牌方', planEnd: '交付时付款', signClient: '品牌方签名', fairAlt: '约定定金：{p}%',
      msg: { rest: '{n} 您好，已交付！这是报价单 {num} 号的 Pix（{v}）。' },
      page: { start: '发布', contract: '推广合作合同', restLater: '余款（{v}）交付时支付。', noDepositPay: '无定金。交付时支付 {v}。', noContractSub: '{b} 约定此项交付不签合同。请用下面的 Pix 支付定金。', fairAlt: '约定定金：{p}%' },
      contract: { title: '推广合作合同', who: '品牌方：{c}\n创作者：{p}',
        h1: '1. 双方', contractor: '创作者：{biz}{doc}{city}{wa}。', client: '品牌方：{n}{cpf}。',
        h2: '2. 创作者交付的内容', service: '创作者按品牌方批准的报价制作并发布以下项目（标注"不发布"的项目只交给品牌方）：',
        h3: '3. 日期、审核与修改', pubDate: '发布日期：{d}。', approve: '品牌方在收到脚本或内容后 {n} 天内审核。品牌方若拖延，发布日期顺延相同天数。',
        revs: '包含修改：{n} 次。超过部分另行收费（"额外修改"项目）。', rev0: '不含修改：任何修改都另行收费。',
        h4: '4. 内容使用与独家', use: '品牌方可自发布之日起 {n} 天内在自己的渠道使用该内容。', useNone: '品牌方可以转发原帖。在其他渠道或广告中使用，须在上面的项目中列出。',
        ads: '用于付费广告（推广）：{n} 个月。', excl: '独家：自发布之日起 {n} 个月内，创作者不为同行业的竞争品牌做推广。', noExcl: '无独家：创作者可以与其他品牌合作。',
        h5: '5. 广告标识', ad1: '广告标识：使用平台的标识工具，或在不点"更多"也能看到的位置标注 #publi。', ad2: '平台有付费合作标识工具时，创作者使用该工具；没有时，在文案开头或视频中加上"#publicidade"或"#publi"。', ad3: '免费收到的产品（置换/permuta）也属于广告，需要同样标识。',
        h6: '6. 金额与付款', deposit: '定金：{v}{m}，双方签字后通过 Pix 支付。', depLab: '', depMat: '', rest: '余款：{v}，{w}通过{p}支付。', whenEntrega: '交付时', whenD: '发布后 {n} 天',
        direct: '品牌方直接付款给创作者。OrçaPix 不收取、不保管、也不转交任何人的钱。', noDeposit: '无定金：交付前无需付款。', terms: '其他约定：{x}',
        h7: '7. 如果一方放弃', cancel1: '品牌方签字后放弃的，定金归创作者，作为已开始工作的费用。', cancel2: '创作者放弃的，7 天内退还全部定金。',
        h8: '8. 屏幕签名', contractor_l: '创作者', client_l: '品牌方' } }
  };
  function isObj(x) { return x && typeof x === 'object' && !Array.isArray(x); }
  function merge(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b).forEach(function (k) { o[k] = isObj(a[k]) && isObj(b[k]) ? merge(a[k], b[k]) : b[k]; }); return o; }
  var cache = {};
  /** texto do documento no idioma; profissão "criador" → Marca/Entrega e contrato de publi */
  function DocT(lang, prof) {
    var base = DOC_T[lang] || DOC_T.pt;
    if (prof !== 'criador') return base;
    var k = (DOC_T[lang] ? lang : 'pt');
    return cache[k] || (cache[k] = merge(base, P[k] || P.pt));
  }
  root.DocT = DocT; root.DOC_PUBLI = P;
})(typeof globalThis !== "undefined" ? globalThis : this);

/* M2.13 (1201) — contrato junto com o orçamento (assinar = aprovar) e contrato do profissional (cláusulas próprias, texto ou PDF próprio).
 * Cabeça fixa "Resumo" + fim fixo "Modelo de referência". Texto do profissional não é traduzido aqui: o app traduz no aparelho (M2.3) ou mostra o original. */
(function () {
  var C = {
    pt: { sumH: 'Resumo do combinado', refNote: 'Modelo de referência. O conteúdo é de responsabilidade do profissional.', origNote: '(Texto original em {l}.)',
      ownH: 'Contrato', ownPdf: 'O contrato é o arquivo PDF "{f}", que está na página do orçamento.', ownNoTr: 'Este contrato não é traduzido.', ownAgree: 'Os dois leram o contrato acima e concordam com ele.' },
    en: { sumH: 'Summary of the deal', refNote: 'Reference template. The content is the professional\'s responsibility.', origNote: '(Original text in {l}.)',
      ownH: 'Contract', ownPdf: 'The contract is the PDF file "{f}", on the quote page.', ownNoTr: 'This contract is not translated.', ownAgree: 'Both read the contract above and agree with it.' },
    es: { sumH: 'Resumen de lo acordado', refNote: 'Modelo de referencia. El contenido es responsabilidad del profesional.', origNote: '(Texto original en {l}.)',
      ownH: 'Contrato', ownPdf: 'El contrato es el archivo PDF "{f}", que está en la página del presupuesto.', ownNoTr: 'Este contrato no está traducido.', ownAgree: 'Los dos leyeron el contrato de arriba y están de acuerdo.' },
    ko: { sumH: '합의 요약', refNote: '참고용 양식입니다. 내용은 전문가(업체)가 책임집니다.', origNote: '(원문: {l})',
      ownH: '계약서', ownPdf: '계약서는 견적 페이지에 있는 PDF 파일 "{f}" 입니다.', ownNoTr: '이 계약서는 번역하지 않았습니다.', ownAgree: '두 사람은 위 계약서를 읽었고 동의합니다.' },
    zh: { sumH: '约定摘要', refNote: '参考模板。内容由专业人员负责。', origNote: '（原文：{l}）',
      ownH: '合同', ownPdf: '合同是报价页面上的 PDF 文件"{f}"。', ownNoTr: '此合同未翻译。', ownAgree: '双方已阅读上述合同并同意。' }
  };
  var P = {
    pt: { viewDraft: 'Ver minuta do contrato', hideDraft: 'Fechar minuta', draftBadge: 'Rascunho — ainda não vale', draftSub: 'É só para você ler antes. Datas e assinaturas entram depois que vocês combinarem.',
      stepQC: 'Orçamento e contrato', stepSigns: 'Assinaturas', ctReadSign: 'Leia o contrato e assine', ctReadSignSub: 'Assinar aqui já aprova o orçamento. Quer mudar algo? Peça antes de assinar.',
      signAccept: 'Assinar e aprovar', signAcceptPix: 'Assinar, aprovar e ver o Pix do sinal', agree: 'Li e concordo com o contrato acima', needAgree: 'Marque que leu e concorda com o contrato.',
      openPdf: 'Abrir o PDF', pdfLoading: 'Abrindo o PDF…', replyFirst: 'Prefere conversar antes de assinar?', newsCt: '{b} enviou o contrato para você ler e assinar' },
    en: { viewDraft: 'See the contract draft', hideDraft: 'Close draft', draftBadge: 'Draft — not valid yet', draftSub: 'Just for you to read first. Dates and signatures come after you both agree.',
      stepQC: 'Quote and contract', stepSigns: 'Signatures', ctReadSign: 'Read the contract and sign', ctReadSignSub: 'Signing here already approves the quote. Want to change something? Ask before signing.',
      signAccept: 'Sign and approve', signAcceptPix: 'Sign, approve and see the deposit Pix', agree: 'I read and agree with the contract above', needAgree: 'Check that you read and agree with the contract.',
      openPdf: 'Open the PDF', pdfLoading: 'Opening the PDF…', replyFirst: 'Rather talk before signing?', newsCt: '{b} sent you the contract to read and sign' },
    es: { viewDraft: 'Ver borrador del contrato', hideDraft: 'Cerrar borrador', draftBadge: 'Borrador — todavía no vale', draftSub: 'Es solo para que lo leas antes. Las fechas y firmas van después de que se pongan de acuerdo.',
      stepQC: 'Presupuesto y contrato', stepSigns: 'Firmas', ctReadSign: 'Lee el contrato y firma', ctReadSignSub: 'Firmar aquí ya aprueba el presupuesto. ¿Quieres cambiar algo? Pídelo antes de firmar.',
      signAccept: 'Firmar y aprobar', signAcceptPix: 'Firmar, aprobar y ver el Pix del anticipo', agree: 'Leí y estoy de acuerdo con el contrato de arriba', needAgree: 'Marca que leíste y estás de acuerdo con el contrato.',
      openPdf: 'Abrir el PDF', pdfLoading: 'Abriendo el PDF…', replyFirst: '¿Prefieres conversar antes de firmar?', newsCt: '{b} te envió el contrato para leer y firmar' },
    ko: { viewDraft: '계약서 초안 보기', hideDraft: '초안 닫기', draftBadge: '초안 — 아직 효력 없음', draftSub: '미리 읽어 보시라고 보여 드려요. 날짜와 서명은 서로 정한 뒤에 들어가요.',
      stepQC: '견적과 계약서', stepSigns: '서명', ctReadSign: '계약서를 읽고 서명하세요', ctReadSignSub: '여기서 서명하면 견적도 승낙돼요. 바꾸고 싶은 것이 있으면 서명 전에 요청하세요.',
      signAccept: '서명하고 승낙', signAcceptPix: '서명·승낙하고 선금 Pix 보기', agree: '위 계약서를 읽었고 동의합니다', needAgree: '계약서를 읽고 동의한다고 표시해 주세요.',
      openPdf: 'PDF 열기', pdfLoading: 'PDF 여는 중…', replyFirst: '서명 전에 먼저 이야기하고 싶으세요?', newsCt: '{b} 님이 읽고 서명할 계약서를 보냈어요' },
    zh: { viewDraft: '查看合同草稿', hideDraft: '关闭草稿', draftBadge: '草稿 — 尚未生效', draftSub: '只是让你先看看。日期和签名在双方商定后再加入。',
      stepQC: '报价和合同', stepSigns: '签名', ctReadSign: '阅读合同并签名', ctReadSignSub: '在这里签名即表示接受报价。想修改什么？请在签名前提出。',
      signAccept: '签名并接受', signAcceptPix: '签名、接受并查看定金 Pix', agree: '我已阅读并同意上述合同', needAgree: '请勾选已阅读并同意合同。',
      openPdf: '打开 PDF', pdfLoading: '正在打开 PDF…', replyFirst: '想在签名前先沟通？', newsCt: '{b} 发来了合同，请阅读并签名' }
  };
  var M = {
    pt: { firstCt: 'Segue o orçamento com o contrato para você ler e assinar:', ctReady: '{n}, o contrato do orçamento nº {num} está pronto para você ler e assinar:' },
    en: { firstCt: 'Here is the quote with the contract for you to read and sign:', ctReady: '{n}, the contract for quote no. {num} is ready for you to read and sign:' },
    es: { firstCt: 'Aquí va el presupuesto con el contrato para que lo leas y firmes:', ctReady: '{n}, el contrato del presupuesto n.º {num} está listo para que lo leas y firmes:' },
    ko: { firstCt: '견적서와 계약서를 같이 보내 드려요. 읽고 서명해 주세요:', ctReady: '{n} 님, {num}번 견적의 계약서가 준비됐어요. 읽고 서명해 주세요:' },
    zh: { firstCt: '这是报价单和合同，请阅读并签名：', ctReady: '{n}，报价单 {num} 号的合同已准备好，请阅读并签名：' }
  };
  Object.keys(C).forEach(function (l) { if (!DOC_T[l]) return; Object.assign(DOC_T[l].contract, C[l]); Object.assign(DOC_T[l].page, P[l]); Object.assign(DOC_T[l].msg, M[l]); });
})();

/* M2.14 (1202) — mensagens de cobrança: link no lugar do código Pix (o WhatsApp do computador não mostra o cartão de Pix que o celular cria). */
(function () {
  var M = {
    pt: { depositLink: 'Olá {n}, contrato assinado! Pague o sinal de {v} do orçamento nº {num} aqui (QR e código Pix):', restLink: 'Olá {n}, serviço concluído! Pague {v} do orçamento nº {num} aqui (QR e código Pix):', pcNote: 'Se não aparecer no computador, abra no celular.' },
    en: { depositLink: 'Hi {n}, contract signed! Pay the deposit of {v} for quote no. {num} here (QR and Pix code):', restLink: 'Hi {n}, the work is done! Pay {v} for quote no. {num} here (QR and Pix code):', pcNote: 'If it does not show on the computer, open it on your phone.' },
    es: { depositLink: '¡Hola {n}, contrato firmado! Paga el anticipo de {v} del presupuesto n.º {num} aquí (QR y código Pix):', restLink: '¡Hola {n}, servicio terminado! Paga {v} del presupuesto n.º {num} aquí (QR y código Pix):', pcNote: 'Si no aparece en la computadora, ábrelo en el celular.' },
    ko: { depositLink: '{n} 님, 계약서 서명이 끝났어요! {num}번 견적의 선금 {v} 은 여기서 내 주세요(QR·Pix 코드):', restLink: '{n} 님, 일이 끝났어요! {num}번 견적의 {v} 은 여기서 내 주세요(QR·Pix 코드):', pcNote: '컴퓨터에서 안 보이면 휴대폰에서 열어 주세요.' },
    zh: { depositLink: '{n}，合同已签好！请在这里支付报价单 {num} 号的定金 {v}（二维码和 Pix 码）：', restLink: '{n}，工作已完成！请在这里支付报价单 {num} 号的 {v}（二维码和 Pix 码）：', pcNote: '如果电脑上看不到，请在手机上打开。' }
  };
  var R = { // criador: "entrega" no lugar de "serviço"
    pt: 'Olá {n}, entrega concluída! Pague {v} do orçamento nº {num} aqui (QR e código Pix):', en: 'Hi {n}, delivery done! Pay {v} for quote no. {num} here (QR and Pix code):',
    es: '¡Hola {n}, entrega terminada! Paga {v} del presupuesto n.º {num} aquí (QR y código Pix):', ko: '{n} 님, 납품이 끝났어요! {num}번 견적의 {v} 은 여기서 내 주세요(QR·Pix 코드):', zh: '{n}，交付已完成！请在这里支付报价单 {num} 号的 {v}（二维码和 Pix 码）：'
  };
  Object.keys(M).forEach(function (l) { if (DOC_T[l]) Object.assign(DOC_T[l].msg, M[l]); var P = (typeof DOC_PUBLI !== 'undefined' ? DOC_PUBLI : {})[l]; if (P) { P.msg = P.msg || {}; P.msg.restLink = R[l]; } });
})();


/* M2.15 (1204) — página do cliente = "o que fazer agora": barra de 3 passos, cartão com 2 botões, o resto guardado. */
(function () {
  var P = {
    ko: { cpNow: '지금 하실 일', cpH1: '{n} 님, 견적을 보고 하나를 골라 주세요.', cpTotal: '합계', cpYes: '좋아요, 진행할게요', cpChange: '바꾸고 싶은 게 있어요 (내용·가격)', cpThink: '아직 생각 중이에요',
      cpNext: '다음 순서: 날짜를 정하고 계약서에 서명한 뒤에 선금 {v} 을 내요.', cpNextNoDep: '다음 순서: 날짜를 정하고 계약서에 서명해요. 선금은 없어요.', cpPick: '무엇을 바꾸고 싶으세요?', cpItems: '항목 보기 ({n})',
      cpS1: '보고 답하기', cpS2: '날짜·계약', cpS3: '선금 내기', cpS3b: '마무리', cpWait: '지금은 {b} 차례예요', cpWaitReply: '{b} 님이 답을 보고 연락할 거예요. 답이 오면 이 화면이 바뀌어요.', cpWaitDate: '{b} 님이 날짜를 보내면 여기에 나와요.' },
    pt: { cpNow: 'O que fazer agora', cpH1: '{n}, veja o orçamento e escolha uma opção.', cpTotal: 'Total', cpYes: 'Gostei, pode seguir', cpChange: 'Quero mudar algo (itens ou preço)', cpThink: 'Ainda estou pensando',
      cpNext: 'Depois: vocês combinam a data, assinam o contrato e aí você paga o sinal de {v}.', cpNextNoDep: 'Depois: vocês combinam a data e assinam o contrato. Não tem sinal.', cpPick: 'O que você quer mudar?', cpItems: 'Ver itens ({n})',
      cpS1: 'Ver e responder', cpS2: 'Data e contrato', cpS3: 'Pagar o sinal', cpS3b: 'Finalizar', cpWait: 'Agora é a vez de {b}', cpWaitReply: '{b} vai ver sua resposta e falar com você. Quando responder, esta tela muda.', cpWaitDate: 'Quando {b} enviar a data, ela aparece aqui.' },
    en: { cpNow: 'What to do now', cpH1: '{n}, look at the quote and pick one.', cpTotal: 'Total', cpYes: 'Looks good, go ahead', cpChange: 'I want to change something (items or price)', cpThink: "I'm still thinking",
      cpNext: 'Next: you set the date, sign the contract and then pay the {v} deposit.', cpNextNoDep: 'Next: you set the date and sign the contract. There is no deposit.', cpPick: 'What do you want to change?', cpItems: 'See items ({n})',
      cpS1: 'See and reply', cpS2: 'Date and contract', cpS3: 'Pay the deposit', cpS3b: 'Finish', cpWait: "Now it's {b}'s turn", cpWaitReply: '{b} will see your reply and get back to you. This screen changes when they answer.', cpWaitDate: 'When {b} sends the date, it shows up here.' },
    es: { cpNow: 'Qué hacer ahora', cpH1: '{n}, mira el presupuesto y elige una opción.', cpTotal: 'Total', cpYes: 'Me gusta, sigamos', cpChange: 'Quiero cambiar algo (ítems o precio)', cpThink: 'Todavía lo estoy pensando',
      cpNext: 'Después: acuerdan la fecha, firman el contrato y luego pagas el anticipo de {v}.', cpNextNoDep: 'Después: acuerdan la fecha y firman el contrato. No hay anticipo.', cpPick: '¿Qué quieres cambiar?', cpItems: 'Ver ítems ({n})',
      cpS1: 'Ver y responder', cpS2: 'Fecha y contrato', cpS3: 'Pagar el anticipo', cpS3b: 'Terminar', cpWait: 'Ahora es el turno de {b}', cpWaitReply: '{b} verá tu respuesta y te contactará. Cuando responda, esta pantalla cambia.', cpWaitDate: 'Cuando {b} envíe la fecha, aparecerá aquí.' },
    zh: { cpNow: '现在要做的事', cpH1: '{n}，请看报价并选一项。', cpTotal: '合计', cpYes: '可以，继续', cpChange: '我想改点东西（内容·价格）', cpThink: '我还在考虑',
      cpNext: '下一步：定好日期、签合同，然后支付 {v} 定金。', cpNextNoDep: '下一步：定好日期并签合同。没有定金。', cpPick: '你想改什么？', cpItems: '查看项目（{n}）',
      cpS1: '查看并回复', cpS2: '日期与合同', cpS3: '支付定金', cpS3b: '完成', cpWait: '现在轮到{b}', cpWaitReply: '{b}会看你的回复并联系你。对方回复后，这个页面会更新。', cpWaitDate: '{b}发来日期后会显示在这里。' }
  };
  var C = { ko: { cpS2: '게시일·계약', cpNext: '다음 순서: 게시일을 정하고 계약서에 서명한 뒤에 선금 {v} 을 내요.' }, pt: { cpS2: 'Publicação e contrato', cpNext: 'Depois: vocês combinam a publicação, assinam o contrato e aí a marca paga o sinal de {v}.' },
    en: { cpS2: 'Posting and contract', cpNext: 'Next: you set the posting date, sign the contract and then pay the {v} deposit.' }, es: { cpS2: 'Publicación y contrato', cpNext: 'Después: acuerdan la publicación, firman el contrato y luego pagan el anticipo de {v}.' },
    zh: { cpS2: '发布与合同', cpNext: '下一步：定好发布日期、签合同，然后支付 {v} 定金。' } };
  Object.keys(P).forEach(function (l) { if (DOC_T[l]) Object.assign(DOC_T[l].page, P[l]); var X = (typeof DOC_PUBLI !== 'undefined' ? DOC_PUBLI : {})[l]; if (X) { X.page = X.page || {}; Object.assign(X.page, C[l]); } });
})();

/* M2.16 (1204) — página do cliente: "Novidade" no que o profissional mandou + aviso no celular do cliente (web push, opcional). */
(function () {
  var P = {
    ko: { cnews: '새 소식', cpushQ: '{b} 님이 답하면 알려 드릴까요?', cpushSub: '이 창을 닫아도 휴대폰에 알림이 와요. 가입은 필요 없어요.', cpushBtn: '알림 받기', cpushLater: '괜찮아요', cpushOn: '알림 켜짐 — {b} 님이 답하면 휴대폰에 알려 드려요.', cpushOnT: '알림 켜짐', cpushOnS: '{b} 님이 답하면 휴대폰으로 알려 드려요.', cpushOff: '알림 끄기',
      cpushIosOld: '아이폰 알림은 iOS 16.4 부터 돼요. 이 휴대폰에서는 이 링크를 다시 열면 새 소식을 볼 수 있어요.', cpushIos: '아이폰은 이 페이지를 홈 화면에 추가해야 알림이 와요(공유 → 홈 화면에 추가).', cpushNo: '알림이 막혀 있어요. 브라우저 설정에서 이 사이트 알림을 허용해 주세요.', cpushFail: '알림을 켜지 못했어요. 잠시 뒤 다시 해 주세요.',
      cnVer: '새 견적({v}차)이 왔어요', cnDate: '날짜를 보냈어요', cnSign: '계약서에 서명했어요 — 선금 Pix 가 열렸어요', cnCt: '계약서가 바뀌었어요 — 확인하고 서명해 주세요', cnNoCt: '계약 없이 진행해요 — 선금 Pix 가 열렸어요', cnPaid: '입금을 확인했어요', cnCancel: '견적을 취소했어요', cnAny: '새 소식이 있어요' },
    pt: { cnews: 'Novidade', cpushQ: 'Quer ser avisado quando {b} responder?', cpushSub: 'O aviso chega no celular mesmo com esta página fechada. Sem cadastro.', cpushBtn: 'Receber avisos', cpushLater: 'Agora não', cpushOn: 'Avisos ligados — quando {b} responder, você recebe no celular.', cpushOnT: 'Avisos ligados', cpushOnS: 'Quando {b} responder, você recebe no celular.', cpushOff: 'Desligar avisos',
      cpushIosOld: 'Os avisos no iPhone precisam do iOS 16.4 ou mais novo. Neste aparelho, abra este link de novo para ver as novidades.', cpushIos: 'No iPhone, os avisos só chegam se você adicionar esta página à Tela de Início (Compartilhar → Adicionar à Tela de Início).', cpushNo: 'Os avisos estão bloqueados. Libere as notificações deste site nas configurações do navegador.', cpushFail: 'Não deu para ligar os avisos. Tente de novo daqui a pouco.',
      cnVer: 'Chegou um novo orçamento (versão {v})', cnDate: 'Enviou uma data', cnSign: 'Assinou o contrato — o Pix do sinal está liberado', cnCt: 'O contrato mudou — confira e assine', cnNoCt: 'Vamos sem contrato — o Pix do sinal está liberado', cnPaid: 'Confirmou o seu pagamento', cnCancel: 'Cancelou o orçamento', cnAny: 'Tem novidade no seu orçamento' },
    en: { cnews: 'New', cpushQ: 'Want an alert when {b} replies?', cpushSub: 'The alert reaches your phone even with this page closed. No sign-up.', cpushBtn: 'Get alerts', cpushLater: 'Not now', cpushOn: 'Alerts on — when {b} replies, you get it on your phone.', cpushOnT: 'Alerts on', cpushOnS: 'When {b} replies, you get it on your phone.', cpushOff: 'Turn off alerts',
      cpushIosOld: 'Alerts on iPhone need iOS 16.4 or newer. On this phone, open this link again to see news.', cpushIos: 'On iPhone, alerts only arrive if you add this page to the Home Screen (Share → Add to Home Screen).', cpushNo: "Alerts are blocked. Allow this site's notifications in your browser settings.", cpushFail: 'Could not turn on alerts. Try again in a moment.',
      cnVer: 'A new quote arrived (version {v})', cnDate: 'Sent a date', cnSign: 'Signed the contract — the deposit Pix is open', cnCt: 'The contract changed — check and sign', cnNoCt: 'Going ahead without a contract — the deposit Pix is open', cnPaid: 'Confirmed your payment', cnCancel: 'Canceled the quote', cnAny: 'There is news on your quote' },
    es: { cnews: 'Novedad', cpushQ: '¿Quieres un aviso cuando {b} responda?', cpushSub: 'El aviso llega al celular aunque cierres esta página. Sin registro.', cpushBtn: 'Recibir avisos', cpushLater: 'Ahora no', cpushOn: 'Avisos activados — cuando {b} responda, te llega al celular.', cpushOnT: 'Avisos activados', cpushOnS: 'Cuando {b} responda, te llega al celular.', cpushOff: 'Desactivar avisos',
      cpushIosOld: 'Los avisos en iPhone necesitan iOS 16.4 o más nuevo. En este teléfono, abre este enlace otra vez para ver las novedades.', cpushIos: 'En iPhone, los avisos solo llegan si agregas esta página a la pantalla de inicio (Compartir → Agregar a inicio).', cpushNo: 'Los avisos están bloqueados. Permite las notificaciones de este sitio en la configuración del navegador.', cpushFail: 'No se pudieron activar los avisos. Inténtalo de nuevo en un momento.',
      cnVer: 'Llegó un nuevo presupuesto (versión {v})', cnDate: 'Envió una fecha', cnSign: 'Firmó el contrato — el Pix del anticipo está abierto', cnCt: 'El contrato cambió — revísalo y firma', cnNoCt: 'Seguimos sin contrato — el Pix del anticipo está abierto', cnPaid: 'Confirmó tu pago', cnCancel: 'Canceló el presupuesto', cnAny: 'Hay novedades en tu presupuesto' },
    zh: { cnews: '新消息', cpushQ: '{b}回复时要通知你吗？', cpushSub: '即使关闭这个页面，通知也会发到手机上。无需注册。', cpushBtn: '接收通知', cpushLater: '暂时不用', cpushOn: '通知已开启 — {b}回复时会通知到你的手机。', cpushOnT: '通知已开启', cpushOnS: '{b}回复时会通知到你的手机。', cpushOff: '关闭通知',
      cpushIosOld: 'iPhone 需要 iOS 16.4 或更新版本才能收到通知。在这台手机上，再次打开此链接即可查看新消息。', cpushIos: 'iPhone 需要把此页面添加到主屏幕才能收到通知（分享 → 添加到主屏幕）。', cpushNo: '通知被拦截了。请在浏览器设置中允许本网站的通知。', cpushFail: '没能开启通知，请稍后再试。',
      cnVer: '新报价到了（第 {v} 版）', cnDate: '发来了日期', cnSign: '已签合同 — 定金 Pix 已开放', cnCt: '合同已更改 — 请查看并签名', cnNoCt: '不签合同继续 — 定金 Pix 已开放', cnPaid: '已确认你的付款', cnCancel: '已取消报价', cnAny: '你的报价有新消息' }
  };
  var M = {
    ko: { tellSign: '{n} 님, 계약서에 서명했어요. 이제 링크에서 선금을 낼 수 있어요:', tellSkip: '{n} 님, 계약 없이 진행할게요. 선금 Pix 는 링크에 있어요:', tellPaid: '{n} 님, 입금 확인했어요. 고맙습니다! 링크에서 확인할 수 있어요:' },
    pt: { tellSign: 'Olá, {n}! Assinei o contrato. Já pode pagar o sinal pelo link:', tellSkip: 'Olá, {n}! Vamos seguir sem contrato. O Pix do sinal está no link:', tellPaid: 'Olá, {n}! Recebi o seu pagamento, obrigado! Está confirmado no link:' },
    en: { tellSign: 'Hi {n}! I signed the contract. You can pay the deposit on the link:', tellSkip: "Hi {n}! We'll go ahead without a contract. The deposit Pix is on the link:", tellPaid: 'Hi {n}! I received your payment, thank you! It is confirmed on the link:' },
    es: { tellSign: '¡Hola, {n}! Firmé el contrato. Ya puedes pagar el anticipo en el enlace:', tellSkip: '¡Hola, {n}! Seguimos sin contrato. El Pix del anticipo está en el enlace:', tellPaid: '¡Hola, {n}! Recibí tu pago, ¡gracias! Está confirmado en el enlace:' },
    zh: { tellSign: '{n}您好！我已签合同，现在可以在链接里支付定金：', tellSkip: '{n}您好！我们不签合同直接进行，定金 Pix 在链接里：', tellPaid: '{n}您好！已收到您的付款，谢谢！可在链接里查看：' }
  };
  Object.keys(P).forEach(function (l) { if (!DOC_T[l]) return; Object.assign(DOC_T[l].page, P[l]); Object.assign(DOC_T[l].msg, M[l]); });
})();

/* M2.17 (1205) — página do cliente: a "Novidade" vira o topo do cartão "O que fazer agora" (título + o que mudou + seta para baixo). */
(function () {
  var P = {
    ko: { cnhVer: '{b} 님이 새 견적({v}차)을 보냈어요', cndVer: '바뀐 항목에는 "새로·바뀜" 표시가 있어요. 확인하고 아래에서 답해 주세요.', cnhDate: '{b} 님이 날짜를 보냈어요', cndDate: '아래에서 날짜를 확인해 주세요.',
      cnhSign: '{b} 님이 계약서에 서명했어요', cndSign: '이제 아래에서 선금을 낼 수 있어요.', cnhCt: '{b} 님이 계약서를 고쳤어요', cndCt: '바뀐 곳을 확인하고 아래에서 다시 서명해 주세요.', cnhNoCt: '{b} 님이 계약 없이 진행해요', cndNoCt: '아래에서 선금을 낼 수 있어요.',
      cnhPaid: '{b} 님이 입금을 확인했어요', cndPaid: '아래에서 확인할 수 있어요.', cnhCancel: '{b} 님이 견적을 취소했어요', cndCancel: '이 견적은 더 진행되지 않아요.', cnhAny: '{b} 님에게서 새 소식이 왔어요', cndAny: '아래를 확인해 주세요.', cnGo: '아래에서 확인하기' },
    pt: { cnhVer: '{b} mandou um novo orçamento (versão {v})', cndVer: 'Os itens que mudaram estão marcados "novo · mudou". Confira e responda aqui embaixo.', cnhDate: '{b} mandou uma data', cndDate: 'Confira a data aqui embaixo.',
      cnhSign: '{b} assinou o contrato', cndSign: 'Agora você já pode pagar o sinal aqui embaixo.', cnhCt: '{b} mudou o contrato', cndCt: 'Veja o que mudou e assine de novo aqui embaixo.', cnhNoCt: '{b} vai seguir sem contrato', cndNoCt: 'Você já pode pagar o sinal aqui embaixo.',
      cnhPaid: '{b} confirmou o seu pagamento', cndPaid: 'Veja aqui embaixo.', cnhCancel: '{b} cancelou o orçamento', cndCancel: 'Este orçamento não segue mais.', cnhAny: 'Novidade de {b}', cndAny: 'Confira aqui embaixo.', cnGo: 'Ver aqui embaixo' },
    en: { cnhVer: '{b} sent a new quote (version {v})', cndVer: 'Changed items are marked "new · changed". Check them and reply below.', cnhDate: '{b} sent a date', cndDate: 'Check the date below.',
      cnhSign: '{b} signed the contract', cndSign: 'You can now pay the deposit below.', cnhCt: '{b} changed the contract', cndCt: 'See what changed and sign again below.', cnhNoCt: '{b} is going ahead without a contract', cndNoCt: 'You can pay the deposit below.',
      cnhPaid: '{b} confirmed your payment', cndPaid: 'See it below.', cnhCancel: '{b} canceled the quote', cndCancel: 'This quote will not go ahead.', cnhAny: 'News from {b}', cndAny: 'Check below.', cnGo: 'See below' },
    es: { cnhVer: '{b} envió un nuevo presupuesto (versión {v})', cndVer: 'Los ítems que cambiaron están marcados "nuevo · cambió". Revísalos y responde abajo.', cnhDate: '{b} envió una fecha', cndDate: 'Revisa la fecha abajo.',
      cnhSign: '{b} firmó el contrato', cndSign: 'Ya puedes pagar el anticipo abajo.', cnhCt: '{b} cambió el contrato', cndCt: 'Mira qué cambió y firma de nuevo abajo.', cnhNoCt: '{b} sigue sin contrato', cndNoCt: 'Ya puedes pagar el anticipo abajo.',
      cnhPaid: '{b} confirmó tu pago', cndPaid: 'Míralo abajo.', cnhCancel: '{b} canceló el presupuesto', cndCancel: 'Este presupuesto ya no sigue.', cnhAny: 'Novedad de {b}', cndAny: 'Revisa abajo.', cnGo: 'Ver abajo' },
    zh: { cnhVer: '{b}发来了新报价（第 {v} 版）', cndVer: '有变化的项目标着"新·变"。请查看并在下面回复。', cnhDate: '{b}发来了日期', cndDate: '请在下面确认日期。',
      cnhSign: '{b}已签合同', cndSign: '现在可以在下面支付定金了。', cnhCt: '{b}修改了合同', cndCt: '请查看改动，并在下面重新签名。', cnhNoCt: '{b}不签合同直接进行', cndNoCt: '可以在下面支付定金了。',
      cnhPaid: '{b}已确认你的付款', cndPaid: '请在下面查看。', cnhCancel: '{b}取消了报价', cndCancel: '这份报价不再继续。', cnhAny: '{b}有新消息', cndAny: '请查看下面。', cnGo: '在下面查看' }
  };
  Object.keys(P).forEach(function (l) { if (DOC_T[l]) Object.assign(DOC_T[l].page, P[l]); });
})();

/* M2.18 (1205) — página pública do profissional (/p/), avaliação do cliente depois do pagamento confirmado, links "ver página / achar profissionais / cadastrar". */
(function () {
  var P = {
    ko: { pfStars: '({n}개 · 끝난 일만)', pfFair: '공정 견적 (선금 10% 이하)', pfFounder: '창립 업체 · {y}', pfQuotes: 'OrçaPix 견적 {n}건', pfReply: '보통 {t} 안에 답해요', pfH: '{n}시간', pfMin: '{n}분', pfDay: '{n}일',
      pfWa: 'WhatsApp 으로 견적 받기', pfWaMsg: 'Olá, {b}! Vi sua página no OrçaPix e gostaria de um orçamento.', pfRev: '손님 후기', pfNoRev: '아직 후기가 없어요 — 첫 손님이 되어 주세요', pfItems: '자주 하는 일', pfFind: '다른 업체 찾기', pfReg: '나도 내 업체 등록',
      pfOff: '지금은 공개하지 않아요', pfOffSub: '이 업체는 지금 페이지를 내렸어요.', pfNone: '없는 페이지예요', pfNoneSub: '주소를 다시 확인해 주세요.', pfMade: 'OrçaPix 업체 페이지',
      rvPontual: '시간 약속 지킴', rvLimpo: '깔끔함', rvPreco: '가격 적당', rvGentil: '친절함',
      rvK: '일이 끝났어요 · 1분이면 돼요', rvQ: '{b} 님은 어땠나요?', rvText: '한 줄 후기 (선택)', rvSend: '평점 보내기', rvNote: '이름은 "{n}"처럼 줄여서 보여요 · 끝난 일만 평점을 남길 수 있어요', rvThanks: '평점 고마워요!', rvEdit: '평점 고치기 ({d}까지)', rvSaved: '평점을 보냈어요', rvNeedStar: '별을 하나 이상 골라 주세요',
      cpBiz: '이 업체 페이지 보기', cpFind: '다른 일도 맡기세요 (업체 찾기)', cpFindSub: '평점 좋은 근처 업체를 찾아 보세요', cpReg: '나도 내 업체 등록',
      bsT: '업체 찾기는 곧 열려요', bsSub: '상파울루부터 시작해요. 지금은 업체들이 먼저 모이고 있어요.', bsReg: '업체라면 지금 등록하세요 — 창립 업체 혜택이 있어요', bsRegT: '업체라면 지금 등록하세요. 창립 업체 혜택이 있어요.', bsRegBtn: '내 업체 등록하기', bsHome: 'OrçaPix 처음으로' },
    pt: { pfStars: '({n} · só serviços terminados)', pfFair: 'Orçamento justo (sinal até 10%)', pfFounder: 'Fundador · {y}', pfQuotes: '{n} orçamentos no OrçaPix', pfReply: 'Costuma responder em até {t}', pfH: '{n} h', pfMin: '{n} min', pfDay: '{n} dias',
      pfWa: 'Pedir orçamento no WhatsApp', pfWaMsg: 'Olá, {b}! Vi sua página no OrçaPix e gostaria de um orçamento.', pfRev: 'O que os clientes dizem', pfNoRev: 'Ainda não tem avaliações — seja o primeiro cliente', pfItems: 'Serviços mais feitos', pfFind: 'Achar outros profissionais', pfReg: 'Cadastrar meu negócio',
      pfOff: 'No momento não está pública', pfOffSub: 'Este profissional tirou a página do ar por agora.', pfNone: 'Página não encontrada', pfNoneSub: 'Confira o endereço.', pfMade: 'Página de profissional no OrçaPix',
      rvPontual: 'Chegou no horário', rvLimpo: 'Caprichoso', rvPreco: 'Preço justo', rvGentil: 'Educado',
      rvK: 'Serviço terminado · leva 1 minuto', rvQ: 'Como foi com {b}?', rvText: 'Uma frase (opcional)', rvSend: 'Enviar avaliação', rvNote: 'Seu nome aparece curto, como "{n}" · só serviços terminados podem ser avaliados', rvThanks: 'Obrigado pela avaliação!', rvEdit: 'Mudar avaliação (até {d})', rvSaved: 'Avaliação enviada', rvNeedStar: 'Escolha pelo menos uma estrela',
      cpBiz: 'Ver a página deste profissional', cpFind: 'Precisa de outro serviço? (achar profissionais)', cpFindSub: 'Encontre profissionais bem avaliados perto de você', cpReg: 'Cadastrar meu negócio',
      bsT: 'A busca de profissionais abre em breve', bsSub: 'Vamos começar por São Paulo. Agora os profissionais estão se juntando primeiro.', bsReg: 'É profissional? Cadastre-se agora — vantagem de fundador', bsRegT: 'É profissional? Cadastre-se agora e ganhe a vantagem de fundador.', bsRegBtn: 'Cadastrar meu negócio', bsHome: 'Início do OrçaPix' },
    en: { pfStars: '({n} · finished jobs only)', pfFair: 'Fair quote (deposit up to 10%)', pfFounder: 'Founder · {y}', pfQuotes: '{n} quotes on OrçaPix', pfReply: 'Usually replies within {t}', pfH: '{n} h', pfMin: '{n} min', pfDay: '{n} days',
      pfWa: 'Ask for a quote on WhatsApp', pfWaMsg: 'Olá, {b}! Vi sua página no OrçaPix e gostaria de um orçamento.', pfRev: 'What clients say', pfNoRev: 'No reviews yet — be the first client', pfItems: 'Most done jobs', pfFind: 'Find other professionals', pfReg: 'Register my business',
      pfOff: 'Not public right now', pfOffSub: 'This professional took the page down for now.', pfNone: 'Page not found', pfNoneSub: 'Check the address.', pfMade: 'Professional page on OrçaPix',
      rvPontual: 'On time', rvLimpo: 'Tidy work', rvPreco: 'Fair price', rvGentil: 'Friendly',
      rvK: 'The job is done · takes 1 minute', rvQ: 'How was {b}?', rvText: 'One line (optional)', rvSend: 'Send rating', rvNote: 'Your name shows short, like "{n}" · only finished jobs can be rated', rvThanks: 'Thanks for rating!', rvEdit: 'Change rating (until {d})', rvSaved: 'Rating sent', rvNeedStar: 'Pick at least one star',
      cpBiz: "See this professional's page", cpFind: 'Need another job done? (find professionals)', cpFindSub: 'Find well-rated professionals near you', cpReg: 'Register my business',
      bsT: 'Finding professionals opens soon', bsSub: 'We start with São Paulo. Right now professionals are joining first.', bsReg: 'Are you a professional? Register now — founder perk', bsRegT: 'Are you a professional? Sign up now and get the founder perk.', bsRegBtn: 'Register my business', bsHome: 'OrçaPix home' },
    es: { pfStars: '({n} · solo trabajos terminados)', pfFair: 'Presupuesto justo (anticipo hasta 10%)', pfFounder: 'Fundador · {y}', pfQuotes: '{n} presupuestos en OrçaPix', pfReply: 'Suele responder en {t}', pfH: '{n} h', pfMin: '{n} min', pfDay: '{n} días',
      pfWa: 'Pedir presupuesto por WhatsApp', pfWaMsg: 'Olá, {b}! Vi sua página no OrçaPix e gostaria de um orçamento.', pfRev: 'Lo que dicen los clientes', pfNoRev: 'Aún no hay reseñas — sé el primer cliente', pfItems: 'Trabajos más hechos', pfFind: 'Buscar otros profesionales', pfReg: 'Registrar mi negocio',
      pfOff: 'Por ahora no es pública', pfOffSub: 'Este profesional quitó la página por ahora.', pfNone: 'Página no encontrada', pfNoneSub: 'Revisa la dirección.', pfMade: 'Página de profesional en OrçaPix',
      rvPontual: 'Puntual', rvLimpo: 'Prolijo', rvPreco: 'Precio justo', rvGentil: 'Amable',
      rvK: 'Trabajo terminado · toma 1 minuto', rvQ: '¿Qué tal fue {b}?', rvText: 'Una frase (opcional)', rvSend: 'Enviar calificación', rvNote: 'Tu nombre aparece corto, como "{n}" · solo los trabajos terminados se califican', rvThanks: '¡Gracias por calificar!', rvEdit: 'Cambiar calificación (hasta {d})', rvSaved: 'Calificación enviada', rvNeedStar: 'Elige al menos una estrella',
      cpBiz: 'Ver la página de este profesional', cpFind: '¿Necesitas otro trabajo? (buscar profesionales)', cpFindSub: 'Encuentra profesionales bien calificados cerca', cpReg: 'Registrar mi negocio',
      bsT: 'La búsqueda de profesionales abre pronto', bsSub: 'Empezamos por São Paulo. Ahora los profesionales se están sumando primero.', bsReg: '¿Eres profesional? Regístrate ahora — ventaja de fundador', bsRegT: '¿Eres profesional? Regístrate ahora y obtén la ventaja de fundador.', bsRegBtn: 'Registrar mi negocio', bsHome: 'Inicio de OrçaPix' },
    zh: { pfStars: '（{n} 条 · 仅限已完成的工作）', pfFair: '公道报价（定金不超过 10%）', pfFounder: '创始商家 · {y}', pfQuotes: 'OrçaPix 报价 {n} 份', pfReply: '通常在 {t} 内回复', pfH: '{n} 小时', pfMin: '{n} 分钟', pfDay: '{n} 天',
      pfWa: '通过 WhatsApp 要报价', pfWaMsg: 'Olá, {b}! Vi sua página no OrçaPix e gostaria de um orçamento.', pfRev: '客户评价', pfNoRev: '还没有评价 — 成为第一位客户吧', pfItems: '常做的活', pfFind: '找其他商家', pfReg: '登记我的店',
      pfOff: '目前未公开', pfOffSub: '这位商家暂时下线了页面。', pfNone: '找不到页面', pfNoneSub: '请检查地址。', pfMade: 'OrçaPix 商家页面',
      rvPontual: '守时', rvLimpo: '干净利落', rvPreco: '价格合理', rvGentil: '亲切',
      rvK: '工作完成了 · 只要 1 分钟', rvQ: '{b}做得怎么样？', rvText: '一句话评价（可选）', rvSend: '提交评分', rvNote: '名字会缩写成"{n}"这样 · 只有完成的工作才能评分', rvThanks: '谢谢你的评分！', rvEdit: '修改评分（{d} 前）', rvSaved: '评分已提交', rvNeedStar: '请至少选一颗星',
      cpBiz: '查看这位商家的页面', cpFind: '还有其他活要找人？（找商家）', cpFindSub: '找附近评分高的商家', cpReg: '登记我的店',
      bsT: '找商家功能即将开放', bsSub: '从圣保罗开始。现在商家们正在先加入。', bsReg: '你是商家？现在登记 — 有创始商家福利', bsRegT: '你是商家吗？现在登记，享受创始商家福利。', bsRegBtn: '登记我的店', bsHome: 'OrçaPix 首页' }
  };
  Object.keys(P).forEach(function (l) { if (DOC_T[l]) Object.assign(DOC_T[l].page, P[l]); });
})();
// [M2.23] 손님 페이지: 새로 온 것 배지 · 새 버전 띠
(function () {
  var P = {
    ko: { cnews: '새로 왔어요', updT: '새 버전이 나왔어요', updS: '눌러서 바로 바꾸세요', updGo: '지금 업데이트', updIng: '업데이트 중…', updX: '닫기', updDone: '새 버전 v{v} 로 바뀌었어요' },
    pt: { cnews: 'NOVO', updT: 'Saiu uma versão nova', updS: 'Toque para trocar agora', updGo: 'Atualizar agora', updIng: 'Atualizando…', updX: 'Fechar', updDone: 'Pronto — agora é a versão v{v}' },
    en: { cnews: 'NEW', updT: 'A new version is out', updS: 'Tap to switch now', updGo: 'Update now', updIng: 'Updating…', updX: 'Close', updDone: 'Updated to v{v}' },
    es: { cnews: 'NUEVO', updT: 'Salió una versión nueva', updS: 'Toca para cambiar ahora', updGo: 'Actualizar ahora', updIng: 'Actualizando…', updX: 'Cerrar', updDone: 'Listo — ahora es la versión v{v}' },
    zh: { cnews: '新到', updT: '新版本来了', updS: '点一下马上更新', updGo: '立即更新', updIng: '正在更新…', updX: '关闭', updDone: '已更新到 v{v}' }
  };
  Object.keys(P).forEach(function (l) { if (DOC_T[l]) Object.assign(DOC_T[l].page, P[l]); });
})();
// [M2.24] 손님 페이지 아래 띠 · 공개 페이지 쿠폰
(function () {
  var P = {
    ko: { adT: '이 견적은 OrçaPix 로 만들었어요', adS: '견적·영수증·Pix — 무료로 써 보세요', adGo: '무료로 써 보기', pfCp: ' 쿠폰 코드가 견적 요청 메시지에 같이 가요' },
    pt: { adT: 'Este orçamento foi feito no OrçaPix', adS: 'Orçamento, recibo e Pix — grátis', adGo: 'Usar grátis', pfCp: ' O código do cupom vai junto no pedido de orçamento' },
    en: { adT: 'This quote was made with OrçaPix', adS: 'Quotes, receipts and Pix — free', adGo: 'Try it free', pfCp: ' The coupon code goes along with your quote request' },
    es: { adT: 'Este presupuesto se hizo con OrçaPix', adS: 'Presupuesto, recibo y Pix — gratis', adGo: 'Probar gratis', pfCp: ' El código del cupón va junto con tu pedido de presupuesto' },
    zh: { adT: '这份报价是用 OrçaPix 做的', adS: '报价·收据·Pix — 免费使用', adGo: '免费试用', pfCp: ' 优惠券代码会附在报价请求消息里' }
  };
  Object.keys(P).forEach(function (l) { if (DOC_T[l]) Object.assign(DOC_T[l].page, P[l]); });
})();
// [M2.25] 부르는 이름 "담당 {c}"
(function () {
  var P = { ko: { pfCall: '담당 {c}', cnSee: '보기' }, pt: { pfCall: 'Atendimento: {c}', cnSee: 'Ver' }, en: { pfCall: 'Contact: {c}', cnSee: 'View' }, es: { pfCall: 'Atención: {c}', cnSee: 'Ver' }, zh: { pfCall: '负责人 {c}', cnSee: '查看' } };
  Object.keys(P).forEach(function (l) { if (DOC_T[l]) Object.assign(DOC_T[l].page, P[l]); });
})();
// [M2.27] 손님 화면: 맨 위 가운데 화면 이름 · 서명 뒤 잠금 · 잔금 Pix · Pix 청구 카드
(function () {
  var P = {
    ko: { ttlOrc: '견적서', ttlRec: '영수증', ttlCob: 'Pix 청구', ttlCt: '계약서', ttlOs: '작업 지시서',
      signedLock: '서명했어요. {b} 의 서명을 기다리고 있어요', signedLockSub: '서명한 계약서는 바뀌지 않아요. 바꿀 게 있으면 {b} 가 새 판을 보내요.',
      restT: '잔금 (Pix)', restAskSub: '{b} 가 잔금을 요청했어요.', restLaterSub: '일이 끝나면 내세요. 미리 내도 돼요.', cobFrom: '{b} 가 보낸 Pix 청구',
      cnRest: '잔금을 요청했어요', cnhRest: '{b} 님이 잔금을 요청했어요', cndRest: '아래 QR 이나 Pix 코드로 내세요.' },
    pt: { ttlOrc: 'Orçamento', ttlRec: 'Recibo', ttlCob: 'Cobrança Pix', ttlCt: 'Contrato', ttlOs: 'Ordem de serviço',
      signedLock: 'Você assinou. Aguardando a assinatura de {b}', signedLockSub: 'O contrato assinado não muda. Se precisar mudar algo, {b} envia uma versão nova.',
      restT: 'Restante (Pix)', restAskSub: '{b} pediu o restante.', restLaterSub: 'Pague no fim do serviço (ou antes, se quiser).', cobFrom: 'Cobrança Pix de {b}',
      cnRest: 'Pediu o restante', cnhRest: '{b} pediu o restante', cndRest: 'Pague pelo QR ou pelo código Pix abaixo.' },
    en: { ttlOrc: 'Quote', ttlRec: 'Receipt', ttlCob: 'Pix charge', ttlCt: 'Contract', ttlOs: 'Work order',
      signedLock: 'You signed. Waiting for {b} to sign', signedLockSub: 'A signed contract doesn\'t change. If something must change, {b} sends a new version.',
      restT: 'Remaining (Pix)', restAskSub: '{b} asked for the rest.', restLaterSub: 'Pay when the job is done (or earlier if you like).', cobFrom: 'Pix charge from {b}',
      cnRest: 'Asked for the rest', cnhRest: '{b} asked for the rest', cndRest: 'Pay with the QR or the Pix code below.' },
    es: { ttlOrc: 'Presupuesto', ttlRec: 'Recibo', ttlCob: 'Cobro Pix', ttlCt: 'Contrato', ttlOs: 'Orden de servicio',
      signedLock: 'Usted firmó. Esperando la firma de {b}', signedLockSub: 'El contrato firmado no cambia. Si hay que cambiar algo, {b} envía una versión nueva.',
      restT: 'Resto (Pix)', restAskSub: '{b} pidió el resto.', restLaterSub: 'Paga al terminar el trabajo (o antes, si quieres).', cobFrom: 'Cobro Pix de {b}',
      cnRest: 'Pidió el resto', cnhRest: '{b} pidió el resto', cndRest: 'Paga con el QR o el código Pix de abajo.' },
    zh: { ttlOrc: '报价单', ttlRec: '收据', ttlCob: 'Pix 收款', ttlCt: '合同', ttlOs: '工单',
      signedLock: '您已签名。正在等待{b}签名', signedLockSub: '已签的合同不会再改。如需修改，{b}会发送新版本。',
      restT: '余款（Pix）', restAskSub: '{b}请求支付余款。', restLaterSub: '完工后支付（也可以提前付）。', cobFrom: '{b}发来的 Pix 收款',
      cnRest: '请求支付余款', cnhRest: '{b}请求支付余款', cndRest: '请用下面的二维码或 Pix 代码支付。' }
  };
  Object.keys(P).forEach(function (l) { if (DOC_T[l]) Object.assign(DOC_T[l].page, P[l]); });
})();
// [M2.29-4] Pix 청구 문서 이름(PDF·미리 보기 맨 위) — 없어서 "ORÇAMENTO" 로 나왔음
(function () {
  var K = { pt: 'COBRANÇA PIX', en: 'PIX CHARGE', es: 'COBRO PIX', ko: 'Pix 청구', zh: 'Pix 收款' };
  Object.keys(K).forEach(function (l) { if (DOC_T[l]) DOC_T[l].kind.cob = K[l]; });
})();

// [M2.32] 소개 페이지 링크 글(손님 화면·공개 페이지 바닥글) — duriup.com.br/apps/orcapix/
(function () {
  var A = { pt: 'Sobre o OrçaPix', en: 'About OrçaPix', es: 'Sobre OrçaPix', ko: 'OrçaPix 소개', zh: '关于 OrçaPix' };
  Object.keys(A).forEach(function (l) { if (DOC_T[l] && DOC_T[l].page) DOC_T[l].page.aboutApp = A[l]; });
})();
// [M2.34] 견적이 아닌 문서(Pix 청구·영수증·작업 지시서)의 홍보 줄은 '이 문서는…'
(function () {
  var N = {
    pt: ['Este documento foi feito em 1 minuto pelo celular.', 'Este documento foi feito no OrçaPix'],
    en: ['This document was made in 1 minute on a phone.', 'This document was made with OrçaPix'],
    es: ['Este documento se hizo en 1 minuto desde el celular.', 'Este documento se hizo con OrçaPix'],
    ko: ['이 문서는 휴대폰으로 1분 만에 만들었어요.', '이 문서는 OrçaPix 로 만들었어요'],
    zh: ['这份文件用手机 1 分钟就做好了。', '这份文件是用 OrçaPix 做的']
  };
  Object.keys(N).forEach(function (l) { if (!DOC_T[l]) return; DOC_T[l].promo.title2 = N[l][0]; DOC_T[l].page.adT2 = N[l][1]; });
})();

/* 1211 — Pix 청구(cob)를 다시 보내면 손님 쪽 새 소식이 "새 견적"이 아니라 "새 Pix 청구"로 (실기기 WhatsApp 시험에서 봄). 키 = OPush.what 이 cob 이면 cnVerCob */
(function () {
  var C = {
    ko: { cnVerCob: '새 Pix 청구서({v}차)가 왔어요', cnhVerCob: '{b} 님이 새 Pix 청구서({v}차)를 보냈어요', cndVerCob: '낼 금액을 확인하고 아래에서 Pix 로 내 주세요.' },
    pt: { cnVerCob: 'Chegou uma nova cobrança Pix (versão {v})', cnhVerCob: '{b} mandou uma nova cobrança Pix (versão {v})', cndVerCob: 'Confira o valor e pague com Pix aqui embaixo.' },
    en: { cnVerCob: 'A new Pix payment request arrived (version {v})', cnhVerCob: '{b} sent a new Pix payment request (version {v})', cndVerCob: 'Check the amount and pay with Pix below.' },
    es: { cnVerCob: 'Llegó un nuevo cobro Pix (versión {v})', cnhVerCob: '{b} envió un nuevo cobro Pix (versión {v})', cndVerCob: 'Revisa el monto y paga con Pix abajo.' },
    zh: { cnVerCob: '新的 Pix 收款单到了（第 {v} 版）', cnhVerCob: '{b}发来了新的 Pix 收款单（第 {v} 版）', cndVerCob: '请确认金额，并在下面用 Pix 付款。' }
  };
  Object.keys(C).forEach(function (l) { if (DOC_T[l]) Object.assign(DOC_T[l].page, C[l]); });
})();
/* [M2.36-1] 고객 탭에서 문서 없이 인사만 할 때 — 손님 언어 */
(function () {
  var H = { pt: 'Olá, {n}! Aqui é {b}.', en: 'Hi {n}! This is {b}.', es: '¡Hola, {n}! Soy {b}.', ko: '{n} 님, 안녕하세요! {b}입니다.', zh: '{n}，你好！我是{b}。' };
  Object.keys(H).forEach(function (l) { if (DOC_T[l]) DOC_T[l].msg.hello = H[l]; });
})();
/* [M2.36-1] 손님 답 화면 WhatsApp 아이콘 — 문서 이름 + 링크 */
(function () {
  var A = { pt: 'Olá, {n}! Sobre {k} nº {num}:', en: 'Hi {n}! About {k} no. {num}:', es: '¡Hola, {n}! Sobre {k} n.º {num}:', ko: '{n} 님, {k} 번호 {num} 관련해서요:', zh: '{n}，你好！关于{k}（编号 {num}）：' };
  Object.keys(A).forEach(function (l) { if (DOC_T[l]) DOC_T[l].msg.about = A[l]; });
})();
/* [iOS 1212] 앱 안 브라우저에서 Pix 코드 복사가 막혔을 때 — 코드를 골라 두고 길게 눌러 복사 안내 */
(function () {
  var C = { pt: 'Este navegador não deixou copiar. O código está selecionado: toque e segure e escolha "Copiar".', en: 'This browser did not allow copying. The code is selected: touch and hold and choose "Copy".', es: 'Este navegador no dejó copiar. El código está seleccionado: mantén presionado y elige "Copiar".', ko: '이 브라우저가 복사를 막았어요. 코드를 골라 두었어요 — 길게 눌러 "복사"를 고르세요.', zh: '这个浏览器不允许复制。代码已选中：长按后选择"拷贝"。' };
  Object.keys(C).forEach(function (l) { if (DOC_T[l]) DOC_T[l].page.copyHold = C[l]; });
})();
/* [1223] 다시 알리기 글 — 처음 메시지를 또 보내지 않음 */
(function () {
  var N = {"pt": {"nudge": "Oi, {n}! Conseguiu ver o orçamento? Se tiver dúvida ou quiser mudar algo, é só responder por aqui.", "nudgeDate": "Oi, {n}! Conseguiu ver a data que sugeri? Se não der para você, é só me avisar por aqui."}, "en": {"nudge": "Hi {n}! Did you get a chance to see the quote? If you have questions or want to change something, just reply here.", "nudgeDate": "Hi {n}! Did you see the date I suggested? If it doesn't work for you, just tell me here."}, "es": {"nudge": "¡Hola, {n}! ¿Pudiste ver el presupuesto? Si tienes dudas o quieres cambiar algo, responde por aquí.", "nudgeDate": "¡Hola, {n}! ¿Viste la fecha que propuse? Si no te queda bien, avísame por aquí."}, "ko": {"nudge": "{n} 님, 안녕하세요! 견적서 보셨어요? 궁금하거나 바꾸고 싶은 게 있으면 여기로 답해 주세요.", "nudgeDate": "{n} 님, 안녕하세요! 제안드린 날짜 보셨어요? 어려우시면 여기로 말씀해 주세요."}, "zh": {"nudge": "{n}，你好！报价看到了吗？有疑问或想修改，直接在这里回复就行。", "nudgeDate": "{n}，你好！我建议的日期看到了吗？如果不方便，在这里告诉我就行。"}};
  Object.keys(N).forEach(function (l) { if (DOC_T[l]) Object.assign(DOC_T[l].msg, N[l]); });
})();
/* [1226] 공개 페이지: 하나일 때 글 */
Object.assign(DOC_T.pt.page, { pfQuotes1: '1 orçamento no OrçaPix', pfDay1: '1 dia' }); Object.assign(DOC_T.en.page, { pfQuotes1: '1 quote on OrçaPix', pfDay1: '1 day' }); Object.assign(DOC_T.es.page, { pfQuotes1: '1 presupuesto en OrçaPix', pfDay1: '1 día' });

/* [1228 KIL] 판매·주문 제작용 계약 글 + WhatsApp 머리줄(몇 번째·무엇·언제).
 * schedule.mode: 'svc'(가서 하는 일, 없으면 이것) · 'make'(주문받아 만듦) · 'sale'(있는 물건 팖). start = 이 날까지 보냄, dlv = ship|hand|pick, pw = pre(보내기 전 모두)|end(받을 때).
 * DocGoods(언어) → { c: 계약서, p: 손님 화면, m: 메시지 } — 판매·주문 제작일 때만 덮어씀. 원문 docs/legal/contrato-venda-pt.md */
(function (root) {
  var G = {
    pt: {
      c: { titleMake: 'CONTRATO DE ENCOMENDA', titleSale: 'CONTRATO DE VENDA', h2: '2. O que será entregue', service: 'O Profissional vai entregar ao Cliente os produtos abaixo, como no orçamento aprovado:',
        noDeposit: 'Não tem sinal: nada é pago antes da entrega.', noDepositPre: 'Não tem sinal: o valor é pago de uma vez.', rest: 'Valor a pagar: {v}, por {p}, na entrega.', restPre: 'Valor a pagar: {v}, por {p}, antes do envio ou da entrega.',
        due: 'Prazo: até {d}. Entrega: {w}.', w_ship: 'por envio (Correios, transportadora ou entregador)', w_hand: 'em mãos', w_pick: 'o Cliente retira no local',
        h4: '4. Prazo de entrega', delays: 'Se não der para cumprir o prazo, o Profissional avisa o Cliente e os dois combinam uma nova data. Se o Cliente não quiser esperar, recebe de volta o que pagou.',
        changes: 'Produto, cor, tamanho ou quantidade que não está neste contrato é combinado à parte e só vale se o Cliente aceitar.',
        cancelMake: 'Se o Cliente desistir antes de a produção começar, recebe de volta o que pagou em até 7 dias. Depois disso, os dois combinam o que já foi gasto com o pedido, respeitando os direitos do consumidor.',
        cancelSale: 'Em compra feita à distância (internet ou WhatsApp), o Cliente pode desistir em até 7 dias depois de receber e tem o dinheiro de volta (Lei 8.078/1990, art. 49).',
        cancel2: 'Se o Profissional não puder entregar, devolve tudo o que recebeu em até 7 dias.', warranty: 'Se o produto chegar com defeito, o Profissional conserta, troca ou devolve o dinheiro, como manda o Código de Defesa do Consumidor (Lei 8.078/1990).' },
      p: { start: 'Entrega até', proposed: 'Prazo de entrega', agreed: 'Prazo combinado', confirmDate: 'Confirmar o prazo', contract: 'Contrato', restEnd: 'Pagar na entrega', cData: 'Prazo de entrega', cPrazo: 'Forma de entrega', restLaterSub: 'Pague na entrega (ou antes, se quiser).', restLater: 'Restante ({v}) na entrega.', noDepositPay: 'Sem sinal. Você paga {v} na entrega.' },
      m: { date: 'Olá {n}, que bom que aceitou! Entrego até {d}. Confirme ou peça outra data aqui:', restLink: 'Olá {n}! Pague {v} do pedido nº {num} aqui (QR e código Pix):' } },
    en: {
      c: { titleMake: 'ORDER CONTRACT', titleSale: 'SALES CONTRACT', h2: '2. What will be delivered', service: 'The Professional will deliver to the Client the products below, as in the approved quote:',
        noDeposit: 'No deposit: nothing is paid before delivery.', noDepositPre: 'No deposit: the full amount is paid at once.', rest: 'Amount to pay: {v}, by {p}, on delivery.', restPre: 'Amount to pay: {v}, by {p}, before shipping or delivery.',
        due: 'Deadline: by {d}. Delivery: {w}.', w_ship: 'shipped (post, carrier or courier)', w_hand: 'handed over in person', w_pick: 'the Client picks it up',
        h4: '4. Delivery deadline', delays: 'If the deadline cannot be met, the Professional tells the Client and both agree on a new date. If the Client does not want to wait, the money paid is returned.',
        changes: 'A product, color, size or quantity not in this contract is agreed separately and only counts if the Client accepts.',
        cancelMake: 'If the Client gives up before production starts, the money paid is returned within 7 days. After that, both agree on what was already spent on the order, respecting consumer rights.',
        cancelSale: 'For purchases made at a distance (internet or WhatsApp), the Client can give up within 7 days after receiving and gets the money back (Lei 8.078/1990, art. 49).',
        cancel2: 'If the Professional cannot deliver, everything received is returned within 7 days.', warranty: 'If the product arrives with a defect, the Professional repairs it, replaces it or returns the money, as required by the Brazilian Consumer Defense Code (Lei 8.078/1990).' },
      p: { start: 'Delivered by', proposed: 'Delivery deadline', agreed: 'Agreed deadline', confirmDate: 'Confirm the deadline', contract: 'Contract', restEnd: 'Pay on delivery', cData: 'Delivery deadline', cPrazo: 'Delivery method', restLaterSub: 'Pay on delivery (or before, if you like).', restLater: 'The rest ({v}) on delivery.', noDepositPay: 'No deposit. You pay {v} on delivery.' },
      m: { date: 'Hi {n}, glad you accepted! I will deliver by {d}. Confirm or ask for another date here:', restLink: 'Hi {n}! Pay {v} for order no. {num} here (QR and Pix code):' } },
    es: {
      c: { titleMake: 'CONTRATO DE ENCARGO', titleSale: 'CONTRATO DE VENTA', h2: '2. Qué se entregará', service: 'El Profesional entregará al Cliente los productos de abajo, como en el presupuesto aprobado:',
        noDeposit: 'No hay anticipo: no se paga nada antes de la entrega.', noDepositPre: 'No hay anticipo: el valor se paga de una vez.', rest: 'Valor a pagar: {v}, por {p}, en la entrega.', restPre: 'Valor a pagar: {v}, por {p}, antes del envío o de la entrega.',
        due: 'Plazo: hasta el {d}. Entrega: {w}.', w_ship: 'por envío (correo, transportista o repartidor)', w_hand: 'en mano', w_pick: 'el Cliente lo retira',
        h4: '4. Plazo de entrega', delays: 'Si no se puede cumplir el plazo, el Profesional avisa al Cliente y los dos acuerdan una nueva fecha. Si el Cliente no quiere esperar, recibe de vuelta lo que pagó.',
        changes: 'Un producto, color, tamaño o cantidad que no está en este contrato se acuerda aparte y solo vale si el Cliente acepta.',
        cancelMake: 'Si el Cliente desiste antes de empezar la producción, recibe de vuelta lo que pagó en hasta 7 días. Después, los dos acuerdan lo ya gastado en el pedido, respetando los derechos del consumidor.',
        cancelSale: 'En compras a distancia (internet o WhatsApp), el Cliente puede desistir en hasta 7 días después de recibir y recupera su dinero (Lei 8.078/1990, art. 49).',
        cancel2: 'Si el Profesional no puede entregar, devuelve todo lo recibido en hasta 7 días.', warranty: 'Si el producto llega con defecto, el Profesional lo repara, lo cambia o devuelve el dinero, como manda el Código de Defensa del Consumidor de Brasil (Lei 8.078/1990).' },
      p: { start: 'Entrega hasta', proposed: 'Plazo de entrega', agreed: 'Plazo acordado', confirmDate: 'Confirmar el plazo', contract: 'Contrato', restEnd: 'Pagar en la entrega', cData: 'Plazo de entrega', cPrazo: 'Forma de entrega', restLaterSub: 'Paga en la entrega (o antes, si quieres).', restLater: 'El resto ({v}) en la entrega.', noDepositPay: 'Sin anticipo. Pagas {v} en la entrega.' },
      m: { date: '¡Hola {n}, qué bueno que aceptaste! Entrego hasta el {d}. Confirma o pide otra fecha aquí:', restLink: '¡Hola {n}! Paga {v} del pedido n.º {num} aquí (QR y código Pix):' } },
    ko: {
      c: { titleMake: '주문 제작 계약서', titleSale: '판매 계약서', h2: '2. 무엇을 보내 드리나요', service: '업체는 손님이 승인한 견적서대로 아래 물건을 보내 드립니다:',
        noDeposit: '선금은 없습니다. 물건을 받기 전에는 아무것도 내지 않습니다.', noDepositPre: '선금은 따로 없고 한 번에 모두 냅니다.', rest: '낼 금액: {v}, 물건을 받을 때 {p}(으)로 냅니다.', restPre: '낼 금액: {v}, 물건을 보내기 전에 {p}(으)로 냅니다.',
        due: '기한: {d}까지. 전하는 방법: {w}.', w_ship: '택배·배송', w_hand: '직접 전달', w_pick: '손님이 가지러 옴',
        h4: '4. 언제까지 보내 드리나요', delays: '기한을 지키기 어려우면 업체가 손님에게 미리 알리고, 두 사람이 새 날짜를 정합니다. 손님이 기다리지 않겠다고 하면 낸 돈을 돌려줍니다.',
        changes: '이 계약서에 없는 물건·색·크기·수량은 따로 정하고, 손님이 받아들일 때만 바뀝니다.',
        cancelMake: '만들기 전에 손님이 그만두면 낸 돈을 7일 안에 돌려받습니다. 만들기 시작한 뒤에는 이미 들어간 비용을 두 사람이 정하며, 소비자의 권리는 그대로입니다.',
        cancelSale: '인터넷이나 WhatsApp 으로 산 물건은 받은 뒤 7일 안에 그만둘 수 있고, 돈을 돌려받습니다(Lei 8.078/1990 art. 49).',
        cancel2: '업체가 보내 줄 수 없게 되면 받은 돈을 모두 7일 안에 돌려줍니다.', warranty: '물건에 문제가 있으면 업체가 브라질 소비자보호법(Lei 8.078/1990)에 따라 고쳐 주거나, 바꿔 주거나, 돈을 돌려줍니다.' },
      p: { start: '받는 날', proposed: '보내 주는 날', agreed: '정한 날', confirmDate: '이 날짜 좋아요', contract: '계약서', restEnd: '받을 때 낼 돈', cData: '받는 날', cPrazo: '받는 방법', restLaterSub: '물건을 받을 때 내세요. 미리 내도 돼요.', restLater: '나머지({v})는 물건을 받을 때 내요.', noDepositPay: '선금은 없어요. 물건을 받을 때 {v}을 내요.' },
      m: { date: '{n} 님, 수락해 주셔서 고맙습니다! {d}까지 보내 드릴게요. 여기서 확인하거나 다른 날을 말씀해 주세요:', restLink: '{n} 님, {num}번 주문의 {v} 은 여기서 내 주세요(QR·Pix 코드):' } },
    zh: {
      c: { titleMake: '定制合同', titleSale: '销售合同', h2: '2. 交付什么', service: '服务方按照客户批准的报价，向客户交付下列商品：',
        noDeposit: '没有定金：收货前不付任何钱。', noDepositPre: '没有定金：一次付清。', rest: '应付：{v}，收货时用{p}支付。', restPre: '应付：{v}，发货或交货前用{p}支付。',
        due: '期限：{d} 之前。交付方式：{w}。', w_ship: '快递或配送', w_hand: '当面交付', w_pick: '客户自取',
        h4: '4. 交货期限', delays: '如果无法按期交货，服务方会通知客户，双方另约日期。客户不愿等待的，退还已付款项。',
        changes: '本合同没有的商品、颜色、尺寸或数量另行商定，客户同意后才有效。',
        cancelMake: '客户在开始制作前取消的，7 天内退还已付款项。开始制作后，已产生的费用由双方商定，并尊重消费者权利。',
        cancelSale: '通过网络或 WhatsApp 购买的商品，客户可在收货后 7 天内取消并获得退款（Lei 8.078/1990 第 49 条）。',
        cancel2: '服务方无法交货的，在 7 天内退还全部已收款项。', warranty: '商品如有缺陷，服务方按照巴西消费者保护法（Lei 8.078/1990）维修、更换或退款。' },
      p: { start: '到货日期', proposed: '交货期限', agreed: '约定期限', confirmDate: '确认日期', contract: '合同', restEnd: '收货时付款', cData: '交货日期', cPrazo: '交付方式', restLaterSub: '收货时支付，也可以提前付。', restLater: '余款（{v}）收货时支付。', noDepositPay: '没有定金。收货时支付 {v}。' },
      m: { date: '{n} 您好，感谢您接受报价！我会在 {d} 之前交货。请在这里确认或提出其他日期：', restLink: '{n} 您好！请在这里支付订单 {num} 号的 {v}（二维码和 Pix 码）：' } }
  };
  root.DocGoods = function (l) { return G[l] || G.pt; };

  // 손님 화면 새 글
  var P = {
    pt: { dlvLbl: 'Como recebe', dlv_ship: 'Envio', dlv_hand: 'Em mãos', dlv_pick: 'Você retira', payNowT: 'Pague agora', payNowSub: '{b} envia depois que o pagamento cair.', restPre: 'Pagar antes do envio', fresh: 'Esta página mostra sempre a versão mais nova, mesmo por um link antigo.', noContractSub0: '{b} seguiu sem contrato.', signedWaitSub0: 'Esta página muda sozinha quando {b} assinar.' },
    en: { dlvLbl: 'How you get it', dlv_ship: 'Shipped', dlv_hand: 'In person', dlv_pick: 'You pick it up', payNowT: 'Pay now', payNowSub: '{b} ships after the payment arrives.', restPre: 'Pay before shipping', fresh: 'This page always shows the latest, even from an old link.', noContractSub0: '{b} went ahead without a contract.', signedWaitSub0: 'This page changes by itself when {b} signs.' },
    es: { dlvLbl: 'Cómo lo recibes', dlv_ship: 'Envío', dlv_hand: 'En mano', dlv_pick: 'Lo retiras', payNowT: 'Paga ahora', payNowSub: '{b} envía cuando llegue el pago.', restPre: 'Pagar antes del envío', fresh: 'Esta página muestra siempre lo más nuevo, aunque abras un enlace antiguo.', noContractSub0: '{b} siguió sin contrato.', signedWaitSub0: 'Esta página cambia sola cuando {b} firme.' },
    ko: { dlvLbl: '받는 방법', dlv_ship: '택배·배송', dlv_hand: '직접 받기', dlv_pick: '가지러 가기', payNowT: '지금 내실 금액', payNowSub: '돈이 들어온 뒤에 {b} 가 보내 드려요.', restPre: '보내기 전에 낼 돈', fresh: '예전 메시지로 열어도 이 화면은 늘 최신이에요.', noContractSub0: '{b} 가 계약서 없이 진행해요.', signedWaitSub0: '{b} 가 서명하면 이 화면이 저절로 바뀌어요.' },
    zh: { dlvLbl: '收货方式', dlv_ship: '快递配送', dlv_hand: '当面交付', dlv_pick: '自取', payNowT: '现在支付', payNowSub: '到账后 {b} 发货。', restPre: '发货前付款', fresh: '即使从旧消息打开，本页也始终是最新内容。', noContractSub0: '{b} 不签合同直接进行。', signedWaitSub0: '{b} 签名后，本页会自动更新。' }
  };
  // WhatsApp 머리줄: hN = 두 번째부터 번호, hd = 이 메시지가 무엇인지(받는 사람이 할 일)
  var M = {
    pt: { hN: 'Mensagem {n} — a de número maior é a mais nova', hd: { orc: 'Veja o orçamento e responda', ver: 'Orçamento atualizado', cob: 'Valor a pagar', rec: 'Seu recibo', os: 'Ordem de serviço', ct: 'Contrato para ler e assinar', date: 'Confirme a data', ctNew: 'Contrato mudou — assine de novo', signed: 'Contrato assinado pelos dois', noct: 'Sem contrato — é só pagar', dep: 'Pague o sinal', rest: 'Pague pelo Pix', paid: 'Pagamento confirmado — tudo certo', remind: 'Lembrete: falta a sua resposta', remSign: 'Lembrete: falta a sua assinatura', remPay: 'Lembrete: falta o pagamento', ship: 'Seu pedido foi entregue ou enviado', keep: 'Resposta sobre o valor', about: 'Sobre este documento' },
      tellSign0: 'Olá, {n}! Assinei o contrato. O contrato completo e o valor a pagar estão no link:', tellSkip0: 'Olá, {n}! Vamos seguir sem contrato. O valor e o Pix estão no link:', tellShip: 'Olá, {n}! Já entreguei ou enviei o seu pedido. Obrigado! Os detalhes estão no link:' },
    en: { hN: 'Message {n} — the highest number is the latest', hd: { orc: 'See the quote and reply', ver: 'Updated quote', cob: 'Amount to pay', rec: 'Your receipt', os: 'Work order', ct: 'Contract to read and sign', date: 'Confirm the date', ctNew: 'Contract changed — please sign again', signed: 'Contract signed by both', noct: 'No contract — just pay', dep: 'Pay the deposit', rest: 'Pay by Pix', paid: 'Payment confirmed — all done', remind: 'Reminder: waiting for your reply', remSign: 'Reminder: waiting for your signature', remPay: 'Reminder: payment pending', ship: 'Your order was delivered or shipped', keep: 'Reply about the price', about: 'About this document' },
      tellSign0: 'Hi {n}! I signed the contract. The full contract and the amount to pay are on the link:', tellSkip0: "Hi {n}! We'll go ahead without a contract. The amount and the Pix are on the link:", tellShip: 'Hi {n}! I delivered or shipped your order. Thank you! Details are on the link:' },
    es: { hN: 'Mensaje {n} — el número más alto es el más nuevo', hd: { orc: 'Mira el presupuesto y responde', ver: 'Presupuesto actualizado', cob: 'Valor a pagar', rec: 'Tu recibo', os: 'Orden de servicio', ct: 'Contrato para leer y firmar', date: 'Confirma la fecha', ctNew: 'El contrato cambió — firma de nuevo', signed: 'Contrato firmado por los dos', noct: 'Sin contrato — solo falta pagar', dep: 'Paga el anticipo', rest: 'Paga por Pix', paid: 'Pago confirmado — todo listo', remind: 'Recordatorio: falta tu respuesta', remSign: 'Recordatorio: falta tu firma', remPay: 'Recordatorio: falta el pago', ship: 'Tu pedido fue entregado o enviado', keep: 'Respuesta sobre el valor', about: 'Sobre este documento' },
      tellSign0: '¡Hola, {n}! Firmé el contrato. El contrato completo y el valor a pagar están en el enlace:', tellSkip0: '¡Hola, {n}! Seguimos sin contrato. El valor y el Pix están en el enlace:', tellShip: '¡Hola, {n}! Ya entregué o envié tu pedido. ¡Gracias! Los detalles están en el enlace:' },
    ko: { hN: '{n}번째 메시지 — 번호가 가장 큰 것이 최신이에요', hd: { orc: '견적서를 보고 답해 주세요', ver: '견적서가 바뀌었어요', cob: '내실 금액이에요', rec: '영수증이에요', os: '작업 지시서예요', ct: '계약서를 읽고 서명해 주세요', date: '날짜를 확인해 주세요', ctNew: '계약서가 바뀌었어요 — 다시 서명해 주세요', signed: '계약서 서명이 모두 끝났어요', noct: '계약서 없이 진행해요 — 내기만 하면 돼요', dep: '선금을 내 주세요', rest: 'Pix 로 내 주세요', paid: '입금 확인했어요 — 다 끝났어요', remind: '다시 알려 드려요: 답을 기다려요', remSign: '다시 알려 드려요: 서명만 남았어요', remPay: '다시 알려 드려요: 입금만 남았어요', ship: '주문하신 것을 보내 드렸어요', keep: '금액에 대한 답이에요', about: '이 문서 이야기예요' },
      tellSign0: '{n} 님, 계약서에 서명했어요. 계약서와 내실 금액은 링크에 있어요:', tellSkip0: '{n} 님, 계약서 없이 진행할게요. 내실 금액과 Pix 는 링크에 있어요:', tellShip: '{n} 님, 주문하신 것을 보내 드렸어요. 고맙습니다! 내용은 링크에 있어요:' },
    zh: { hN: '第 {n} 条消息 — 数字最大的是最新的', hd: { orc: '请查看报价并回复', ver: '报价已更新', cob: '应付金额', rec: '您的收据', os: '工作单', ct: '请阅读并签署合同', date: '请确认日期', ctNew: '合同已修改 — 请重新签名', signed: '双方已签署合同', noct: '不签合同 — 付款即可', dep: '请支付定金', rest: '请用 Pix 付款', paid: '已确认收款 — 全部完成', remind: '提醒：等待您的回复', remSign: '提醒：等待您的签名', remPay: '提醒：等待付款', ship: '您的订单已交付或发出', keep: '关于价格的回复', about: '关于此文件' },
      tellSign0: '{n}您好！我已签合同。完整合同和应付金额在链接里：', tellSkip0: '{n}您好！我们不签合同直接进行。金额和 Pix 在链接里：', tellShip: '{n}您好！您的订单已交付或发出，谢谢！详情在链接里：' }
  };
  Object.keys(P).forEach(function (l) { if (!root.DOC_T || !root.DOC_T[l]) return; Object.assign(root.DOC_T[l].page, P[l]); Object.assign(root.DOC_T[l].msg, M[l]); });
})(typeof globalThis !== 'undefined' ? globalThis : this);

/* [1228] 선금이 없거나 한 번에 받기로 한 견적: '선금' 이라는 말을 쓰지 않음. 휴대폰 알림(cnSign·cnNoCt)은 선금이 있는지 모르므로 돈 이름 없이 */
(function () {
  var X = {
    pt: ['Assinou o contrato — veja o próximo passo no link', 'Vamos seguir sem contrato — veja o próximo passo no link', 'Veja o próximo passo aqui embaixo.'],
    en: ['Signed the contract — see the next step on the link', 'Going ahead without a contract — see the next step on the link', 'See the next step below.'],
    es: ['Firmó el contrato — mira el siguiente paso en el enlace', 'Seguimos sin contrato — mira el siguiente paso en el enlace', 'Mira el siguiente paso abajo.'],
    ko: ['계약서에 서명했어요 — 다음에 할 일을 링크에서 보세요', '계약 없이 진행해요 — 다음에 할 일을 링크에서 보세요', '다음에 할 일을 아래에서 보세요.'],
    zh: ['已签合同 — 请在链接里查看下一步', '不签合同继续 — 请在链接里查看下一步', '请在下面查看下一步。']
  };
  for (var l in X) Object.assign(DOC_T[l].page, { cnSign: X[l][0], cnNoCt: X[l][1], cndSign0: X[l][2], cndNoCt0: X[l][2] });
})();

// [1230] 업체가 Pix 키를 지운 문서 — QR 대신 한 줄
(function (N) { Object.keys(N).forEach(function (l) { if (DOC_T[l] && DOC_T[l].page) DOC_T[l].page.noPix = N[l]; }); })({
  pt: 'Sem QR no momento. Peça a chave Pix a {b} antes de pagar.', en: 'No QR right now. Ask {b} for the Pix key before paying.',
  es: 'Sin QR por ahora. Pida la clave Pix a {b} antes de pagar.', ko: '지금은 QR 이 없어요. 내기 전에 {b} 에게 Pix 키를 물어보세요.', zh: '目前没有二维码。付款前请向 {b} 索取 Pix 密钥。' });
