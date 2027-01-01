/* OrçaPix — textos da tela (5 idiomas). O documento (PDF, link do cliente, contrato) é sempre em português. */
var I18N = {
pt: {
tagline: 'Orçamento com Pix', tab_home: 'Início', tab_docs: 'Documentos', tab_clients: 'Clientes', tab_more: 'Mais', back: 'Voltar', menu: 'Opções',
to_receive: 'A receber', n_docs: '{n} documentos', st_sent: 'Enviados', st_approved: 'Aprovados', st_received: 'Recebido',
attention: 'Precisa de atenção', att_empty: 'Tudo em dia por aqui.', att_first: 'Faça seu primeiro orçamento: leva menos de 2 minutos.',
att_replied: 'Respondeu: “{r}”', att_deposit: 'Contrato assinado · sinal {p}% pendente', att_client_signed: 'Cliente assinou · falta a sua assinatura', att_wait_sign: 'Data combinada · aguardando assinaturas',
att_other_date: 'Cliente pediu outra data', att_accepted: 'Aceitou! Combine a data', att_expires: 'Orçamento vence amanhã', att_no_answer: 'Sem resposta há 2 dias',
see_reply: 'Ver resposta', charge_pix: 'Cobrar Pix', see: 'Ver', set_date: 'Combinar data', new_quote: 'Novo orçamento', ad_label: 'Anúncio',
ago_now: 'agora', ago_min: 'há {n} min', ago_h: 'há {n} h', ago_d: 'há {n} d',
ios_tip: 'No iPhone: toque em Compartilhar e depois em “Adicionar à Tela de Início” para abrir o OrçaPix como um app.',
onb_title: 'Qual é o seu trabalho?', onb_sub: 'Escolha uma vez: a lista de itens já vem pronta. Dá para mudar depois.', onb_note: 'Sem cadastro. Tudo fica salvo neste aparelho.',
k_orc: 'Orçamento', k_os: 'Ordem de serviço', k_rec: 'Recibo',
no_phone: 'sem telefone', change: 'Trocar', pick_client: 'Cliente', pick_client_sub: 'Toque para escolher ou digitar o nome',
items: 'Itens', tap_to_add: 'Toque para adicionar', see_all: 'Ver todos', other_item: 'Outro item', other_material: 'Outro material',
discount: 'Desconto', add: 'Adicionar', validity: 'Validade', n_days: '{n} dias', materials_before: 'Materiais (pago antes)', mat_tag: 'material', deposit: 'Sinal do serviço', max10: 'máx. 10%',
notes: 'Observações', fair_ok: 'Orçamento justo OrçaPix: sinal até 10% da mão de obra', fair_no: 'Sinal acima do limite justo', total: 'Total',
see_send: 'Ver e enviar', save_version: 'Ver versão {v}', set_price: 'Toque para pôr o preço', less: 'Menos', more_q: 'Mais',
your_business: 'Seu negócio', pix_after_setup: 'O QR Code Pix aparece quando você salvar sua chave Pix.', changed_not_sent: 'alterado, não enviado', see_history: 'Ver respostas',
share_pdf: 'Compartilhar ou salvar PDF', edit: 'Editar', send_again: 'Enviar de novo', send_version: 'Enviar versão {v}', send_wa: 'Enviar no WhatsApp',
search_docs: 'Buscar cliente ou nº', search: 'Buscar', f_all: 'Todos', f_sent: 'Enviados', f_approved: 'Aprovados', f_receivable: 'A receber', f_paid: 'Pagos',
g_today: 'Hoje', g_week: 'Esta semana', g_older: 'Antes', no_match: 'Nada encontrado.', no_docs: 'Nenhum documento ainda.',
s_draft: 'Rascunho', s_sent: 'Passado ao WhatsApp', s_viewed: 'Visualizado', s_replied: 'Respondeu', s_accepted: 'Aprovado', s_scheduling: 'Combinando data', s_sign: 'Assinatura', s_deposit: 'A receber', s_working: 'Em andamento', s_paid: 'Pago', s_canceled: 'Cancelado',
see_doc: 'Documento', not_uploaded: 'Enviado sem link (sem internet). Envie de novo para o cliente poder responder.',
r_aceito: 'Aceito', r_caro: 'Achei caro', r_negociar: 'Quero negociar', r_mudar: 'Quero mudar algo', r_pensando: 'Ainda pensando', r_comparando: 'Estou comparando',
wants_value: 'Valor que propõe', marked_remove: 'Marcou para tirar', quick_answer: 'Responder rápido',
q_remove: 'Tirar itens → {v}', q_accept: 'Aceitar {v}', q_keep: 'Manter valor', q_edit: 'Editar orçamento', v2_ready: 'Versão nova pronta. Confira e envie.',
send_version_v: 'Enviar versão {v} · {t}', refresh: 'Atualizar respostas',
h_sent: 'Enviado no WhatsApp (v{v})', h_version: 'Versão {v} publicada', h_uploaded: 'Link criado', h_view: 'Visualizado (v{v})', h_reply: 'Respondeu: {r}',
h_sched: 'Data proposta: {d}', h_sched_ok: 'Cliente confirmou a data', h_sched_no: 'Cliente pediu outra data: {d}', h_sign_client: 'Cliente assinou ({n})', h_sign_owner: 'Você assinou', h_cancel: 'Orçamento cancelado', h_deposit: 'Sinal recebido', h_paid: 'Pago',
set_date_title: 'Combinar a data', date_sent_wait: 'Proposta enviada: {d}. Aguardando o cliente.', client_proposed: 'Cliente propôs: {d}', accept_this_date: 'Aceitar essa data',
start_day: 'Dia de início', start_time: 'Hora', duration: 'Duração', pay_rest: 'Restante pago com', pay_pix: 'Pix', pay_dinheiro: 'Dinheiro', pay_cartao: 'Cartão', pay_transferencia: 'Transferência',
sched_note: 'Recado (opcional)', send_date: 'Enviar proposta de data', send_new_date: 'Enviar nova data', pick_date: 'Escolha o dia e a hora.',
contract: 'Contrato de serviço', read_contract: 'Ler contrato', date_agreed: 'Início {d} · {n} dia(s)', client_signed: 'Cliente assinou: {n}', client_not_signed: 'Cliente ainda não assinou', you_signed: 'Você assinou', you_not_signed: 'Falta a sua assinatura',
sign_here: 'Assine com o dedo', clear: 'Limpar', sign_contract: 'Assinar contrato', download_contract: 'Baixar contrato (PDF)', deposit_now: 'Sinal liberado: {v}', mark_received: 'Recebi',
charge_rest: 'Cobrar {v}', mark_paid: 'Marcar pago', sign_first: 'Assine no quadro primeiro.', signed_ok: 'Contrato assinado.', need_date_first: 'O cliente precisa confirmar a data antes.', paid_ok: 'Marcado como pago. Gere o recibo pelo menu ⋯ do documento.',
client_line: '{n} documento(s) · recebido {v}', new_short: 'Novo', no_clients: 'Seus clientes aparecem aqui depois do primeiro orçamento.',
m_business: 'Meu negócio', m_business_sub: 'Nome, Pix, logo', m_prof: 'Profissão', m_lang: 'Idioma', m_push: 'Avisos de resposta', on: 'ligado', off: 'desligado',
m_backup: 'Exportar backup', m_backup_sub: 'arquivo .json', m_restore: 'Importar backup', m_restore_sub: 'trocar de aparelho', m_share: 'Indicar o OrçaPix', m_feedback: 'Enviar sugestão', m_feedback_sub: 'sua opinião melhora o app',
m_apps: 'Mais apps grátis', m_apps_sub: 'Duriup', m_privacy: 'Privacidade', m_device_note: 'Seus documentos ficam só neste aparelho. Para trocar de celular, exporte o backup e importe no novo.',
client: 'Cliente', client_nick: 'Nome ou apelido', client_nick_ph: 'Ex.: João P.', client_phone: 'WhatsApp do cliente (opcional)', client_privacy: 'O telefone fica só no seu aparelho. No link vai apenas o apelido.', recent_clients: 'Recentes', ok: 'OK',
unit_price: 'Preço unitário', quantity: 'Quantidade', price_memory: 'O preço fica guardado para a próxima vez.', remove: 'Remover', all_items: 'Todos os itens',
item_name: 'Nome do item', item_name_ph: 'Ex.: Troca de resistência', unit: 'Unidade', is_material: 'É material (pode ser pago antes)', notes_ph: 'Prazo de execução, garantia, forma de pagamento…', notes_default: 'Usar nos próximos orçamentos',
your_data: 'Seus dados', your_data_sub: 'Aparecem no documento. Só pedimos uma vez.', add_logo: 'Pôr logo', change_logo: 'Trocar logo', logo_note: 'Sem logo, usamos as iniciais.', logo_error: 'Não deu para abrir a imagem.',
biz_name: 'Nome ou nome do negócio', biz_name_ph: 'Ex.: Silva Elétrica', biz_wa: 'Seu WhatsApp', pix_key: 'Chave Pix', pix_key_ph: 'CPF, CNPJ, celular, e-mail ou aleatória', city: 'Cidade', docid: 'CPF/CNPJ (opcional)',
check_pix: 'Confira se a chave Pix está correta. O dinheiro vai direto para ela.', save: 'Salvar', need_pix: 'Digite uma chave Pix válida.', bad_key: 'Chave inválida. Confira os números.', ask_alt: 'Esse número pode ser CPF ou celular. Qual é?', valid_key: 'Chave válida: {t}',
kt_CPF: 'CPF', kt_CNPJ: 'CNPJ', kt_PHONE: 'Celular', kt_EMAIL: 'E-mail', kt_EVP: 'Chave aleatória',
sending: 'Enviando…', offline_no_link: 'Sem internet: vai sem link de resposta.', net_error: 'Sem conexão. Tente de novo.',
push_title: 'Avisar quando o cliente responder?', push_sub: 'Você recebe um aviso no celular quando o cliente abrir, responder ou assinar.', not_now: 'Agora não', turn_on: 'Ligar avisos',
push_unsupported: 'Este navegador não tem avisos. No iPhone, adicione à Tela de Início primeiro.', push_denied: 'Avisos bloqueados no navegador.', push_ok: 'Avisos ligados.', push_error: 'Não deu para ligar os avisos.',
duplicate: 'Duplicar', make_os: 'Gerar ordem de serviço', make_rec: 'Gerar recibo', cancel_quote: 'Cancelar orçamento', delete_local: 'Apagar deste aparelho',
cancel_confirm: 'Cancelar? O cliente verá “Orçamento cancelado”.', delete_confirm: 'Apagar este documento do aparelho? Não dá para desfazer.',
backup_ok: 'Backup salvo.', restore_confirm: 'Trocar os documentos deste aparelho por {n} do backup?', restore_ok: 'Backup importado.', restore_bad: 'Arquivo de backup inválido.',
share_text: 'OrçaPix: orçamento pelo WhatsApp, e o cliente paga por Pix no link. Grátis e sem cadastro.'
},
en: {
tagline: 'Quotes with Pix', tab_home: 'Home', tab_docs: 'Documents', tab_clients: 'Clients', tab_more: 'More', back: 'Back', menu: 'Options',
to_receive: 'To receive', n_docs: '{n} documents', st_sent: 'Sent', st_approved: 'Approved', st_received: 'Received',
attention: 'Needs attention', att_empty: 'All caught up here.', att_first: 'Make your first quote: it takes under 2 minutes.',
att_replied: 'Replied: “{r}”', att_deposit: 'Contract signed · {p}% deposit pending', att_client_signed: 'Client signed · your signature is missing', att_wait_sign: 'Date agreed · waiting for signatures',
att_other_date: 'Client asked for another date', att_accepted: 'Accepted! Set the date', att_expires: 'Quote expires tomorrow', att_no_answer: 'No reply for 2 days',
see_reply: 'See reply', charge_pix: 'Charge via Pix', see: 'View', set_date: 'Set date', new_quote: 'New quote', ad_label: 'Ad',
ago_now: 'now', ago_min: '{n} min ago', ago_h: '{n} h ago', ago_d: '{n} d ago',
ios_tip: 'On iPhone: tap Share, then “Add to Home Screen” to open OrçaPix like an app.',
onb_title: 'What is your trade?', onb_sub: 'Choose once: the item list comes ready. You can change it later.', onb_note: 'No sign-up. Everything is saved on this device.',
k_orc: 'Quote', k_os: 'Work order', k_rec: 'Receipt',
no_phone: 'no phone', change: 'Change', pick_client: 'Client', pick_client_sub: 'Tap to choose or type the name',
items: 'Items', tap_to_add: 'Tap to add', see_all: 'See all', other_item: 'Other item', other_material: 'Other material',
discount: 'Discount', add: 'Add', validity: 'Valid for', n_days: '{n} days', materials_before: 'Materials (paid upfront)', mat_tag: 'material', deposit: 'Service deposit', max10: 'max. 10%',
notes: 'Notes', fair_ok: 'OrçaPix fair quote: deposit up to 10% of labor', fair_no: 'Deposit above the fair limit', total: 'Total',
see_send: 'Review and send', save_version: 'See version {v}', set_price: 'Tap to set the price', less: 'Less', more_q: 'More',
your_business: 'Your business', pix_after_setup: 'The Pix QR Code appears once you save your Pix key.', changed_not_sent: 'changed, not sent', see_history: 'See replies',
share_pdf: 'Share or save PDF', edit: 'Edit', send_again: 'Send again', send_version: 'Send version {v}', send_wa: 'Send on WhatsApp',
search_docs: 'Search client or no.', search: 'Search', f_all: 'All', f_sent: 'Sent', f_approved: 'Approved', f_receivable: 'To receive', f_paid: 'Paid',
g_today: 'Today', g_week: 'This week', g_older: 'Earlier', no_match: 'Nothing found.', no_docs: 'No documents yet.',
s_draft: 'Draft', s_sent: 'Handed to WhatsApp', s_viewed: 'Viewed', s_replied: 'Replied', s_accepted: 'Approved', s_scheduling: 'Setting date', s_sign: 'Signature', s_deposit: 'To receive', s_working: 'In progress', s_paid: 'Paid', s_canceled: 'Canceled',
see_doc: 'Document', not_uploaded: 'Sent without a link (offline). Send again so the client can reply.',
r_aceito: 'Accepted', r_caro: 'Too expensive', r_negociar: 'Want to negotiate', r_mudar: 'Want to change something', r_pensando: 'Still thinking', r_comparando: 'Comparing options',
wants_value: 'Proposed amount', marked_remove: 'Marked to remove', quick_answer: 'Quick reply',
q_remove: 'Remove items → {v}', q_accept: 'Accept {v}', q_keep: 'Keep price', q_edit: 'Edit quote', v2_ready: 'New version ready. Review and send.',
send_version_v: 'Send version {v} · {t}', refresh: 'Refresh replies',
h_sent: 'Sent on WhatsApp (v{v})', h_version: 'Version {v} published', h_uploaded: 'Link created', h_view: 'Viewed (v{v})', h_reply: 'Replied: {r}',
h_sched: 'Date proposed: {d}', h_sched_ok: 'Client confirmed the date', h_sched_no: 'Client asked for another date: {d}', h_sign_client: 'Client signed ({n})', h_sign_owner: 'You signed', h_cancel: 'Quote canceled', h_deposit: 'Deposit received', h_paid: 'Paid',
set_date_title: 'Set the date', date_sent_wait: 'Proposal sent: {d}. Waiting for the client.', client_proposed: 'Client proposed: {d}', accept_this_date: 'Accept this date',
start_day: 'Start day', start_time: 'Time', duration: 'Duration', pay_rest: 'Rest paid by', pay_pix: 'Pix', pay_dinheiro: 'Cash', pay_cartao: 'Card', pay_transferencia: 'Transfer',
sched_note: 'Note (optional)', send_date: 'Send date proposal', send_new_date: 'Send new date', pick_date: 'Choose the day and time.',
contract: 'Service contract', read_contract: 'Read contract', date_agreed: 'Start {d} · {n} day(s)', client_signed: 'Client signed: {n}', client_not_signed: 'Client has not signed yet', you_signed: 'You signed', you_not_signed: 'Your signature is missing',
sign_here: 'Sign with your finger', clear: 'Clear', sign_contract: 'Sign contract', download_contract: 'Download contract (PDF)', deposit_now: 'Deposit due: {v}', mark_received: 'Received',
charge_rest: 'Charge {v}', mark_paid: 'Mark as paid', sign_first: 'Sign in the box first.', signed_ok: 'Contract signed.', need_date_first: 'The client must confirm the date first.', paid_ok: 'Marked as paid. Create the receipt from the document ⋯ menu.',
client_line: '{n} document(s) · received {v}', new_short: 'New', no_clients: 'Your clients appear here after your first quote.',
m_business: 'My business', m_business_sub: 'Name, Pix, logo', m_prof: 'Trade', m_lang: 'Language', m_push: 'Reply alerts', on: 'on', off: 'off',
m_backup: 'Export backup', m_backup_sub: '.json file', m_restore: 'Import backup', m_restore_sub: 'switch devices', m_share: 'Recommend OrçaPix', m_feedback: 'Send feedback', m_feedback_sub: 'your opinion improves the app',
m_apps: 'More free apps', m_apps_sub: 'Duriup', m_privacy: 'Privacy', m_device_note: 'Your documents stay only on this device. To switch phones, export the backup and import it on the new one.',
client: 'Client', client_nick: 'Name or nickname', client_nick_ph: 'E.g.: John P.', client_phone: 'Client WhatsApp (optional)', client_privacy: 'The phone stays only on your device. Only the nickname goes in the link.', recent_clients: 'Recent', ok: 'OK',
unit_price: 'Unit price', quantity: 'Quantity', price_memory: 'The price is saved for next time.', remove: 'Remove', all_items: 'All items',
item_name: 'Item name', item_name_ph: 'E.g.: Heating element replacement', unit: 'Unit', is_material: 'It is a material (can be paid upfront)', notes_ph: 'Lead time, warranty, payment terms…', notes_default: 'Use in next quotes',
your_data: 'Your details', your_data_sub: 'Shown on the document. We only ask once.', add_logo: 'Add logo', change_logo: 'Change logo', logo_note: 'Without a logo, we use your initials.', logo_error: 'Could not open the image.',
biz_name: 'Name or business name', biz_name_ph: 'E.g.: Silva Electric', biz_wa: 'Your WhatsApp', pix_key: 'Pix key', pix_key_ph: 'CPF, CNPJ, phone, e-mail or random', city: 'City', docid: 'CPF/CNPJ (optional)',
check_pix: 'Check that the Pix key is correct. The money goes straight to it.', save: 'Save', need_pix: 'Enter a valid Pix key.', bad_key: 'Invalid key. Check the numbers.', ask_alt: 'This number could be a CPF or a phone. Which one?', valid_key: 'Valid key: {t}',
kt_CPF: 'CPF', kt_CNPJ: 'CNPJ', kt_PHONE: 'Phone', kt_EMAIL: 'E-mail', kt_EVP: 'Random key',
sending: 'Sending…', offline_no_link: 'No internet: sent without a reply link.', net_error: 'No connection. Try again.',
push_title: 'Notify when the client replies?', push_sub: 'You get a phone alert when the client opens, replies or signs.', not_now: 'Not now', turn_on: 'Turn on alerts',
push_unsupported: 'This browser has no alerts. On iPhone, add to Home Screen first.', push_denied: 'Alerts blocked in the browser.', push_ok: 'Alerts on.', push_error: 'Could not turn on alerts.',
duplicate: 'Duplicate', make_os: 'Create work order', make_rec: 'Create receipt', cancel_quote: 'Cancel quote', delete_local: 'Delete from this device',
cancel_confirm: 'Cancel? The client will see “Quote canceled”.', delete_confirm: 'Delete this document from the device? This cannot be undone.',
backup_ok: 'Backup saved.', restore_confirm: 'Replace the documents on this device with {n} from the backup?', restore_ok: 'Backup imported.', restore_bad: 'Invalid backup file.',
share_text: 'OrçaPix: send quotes on WhatsApp; the client pays by Pix on the link. Free, no sign-up.'
},
es: {
tagline: 'Presupuestos con Pix', tab_home: 'Inicio', tab_docs: 'Documentos', tab_clients: 'Clientes', tab_more: 'Más', back: 'Volver', menu: 'Opciones',
to_receive: 'Por cobrar', n_docs: '{n} documentos', st_sent: 'Enviados', st_approved: 'Aprobados', st_received: 'Recibido',
attention: 'Requiere atención', att_empty: 'Todo al día por aquí.', att_first: 'Haz tu primer presupuesto: toma menos de 2 minutos.',
att_replied: 'Respondió: “{r}”', att_deposit: 'Contrato firmado · anticipo {p}% pendiente', att_client_signed: 'El cliente firmó · falta tu firma', att_wait_sign: 'Fecha acordada · esperando firmas',
att_other_date: 'El cliente pidió otra fecha', att_accepted: '¡Aceptó! Acuerda la fecha', att_expires: 'El presupuesto vence mañana', att_no_answer: 'Sin respuesta hace 2 días',
see_reply: 'Ver respuesta', charge_pix: 'Cobrar por Pix', see: 'Ver', set_date: 'Acordar fecha', new_quote: 'Nuevo presupuesto', ad_label: 'Anuncio',
ago_now: 'ahora', ago_min: 'hace {n} min', ago_h: 'hace {n} h', ago_d: 'hace {n} d',
ios_tip: 'En iPhone: toca Compartir y luego “Añadir a pantalla de inicio” para abrir OrçaPix como una app.',
onb_title: '¿Cuál es tu oficio?', onb_sub: 'Elige una vez: la lista de ítems ya viene lista. Puedes cambiarla después.', onb_note: 'Sin registro. Todo se guarda en este dispositivo.',
k_orc: 'Presupuesto', k_os: 'Orden de servicio', k_rec: 'Recibo',
no_phone: 'sin teléfono', change: 'Cambiar', pick_client: 'Cliente', pick_client_sub: 'Toca para elegir o escribir el nombre',
items: 'Ítems', tap_to_add: 'Toca para agregar', see_all: 'Ver todos', other_item: 'Otro ítem', other_material: 'Otro material',
discount: 'Descuento', add: 'Agregar', validity: 'Validez', n_days: '{n} días', materials_before: 'Materiales (pago anticipado)', mat_tag: 'material', deposit: 'Anticipo del servicio', max10: 'máx. 10%',
notes: 'Observaciones', fair_ok: 'Presupuesto justo OrçaPix: anticipo hasta 10% de la mano de obra', fair_no: 'Anticipo sobre el límite justo', total: 'Total',
see_send: 'Ver y enviar', save_version: 'Ver versión {v}', set_price: 'Toca para poner el precio', less: 'Menos', more_q: 'Más',
your_business: 'Tu negocio', pix_after_setup: 'El código QR Pix aparece cuando guardes tu clave Pix.', changed_not_sent: 'modificado, no enviado', see_history: 'Ver respuestas',
share_pdf: 'Compartir o guardar PDF', edit: 'Editar', send_again: 'Enviar de nuevo', send_version: 'Enviar versión {v}', send_wa: 'Enviar por WhatsApp',
search_docs: 'Buscar cliente o nº', search: 'Buscar', f_all: 'Todos', f_sent: 'Enviados', f_approved: 'Aprobados', f_receivable: 'Por cobrar', f_paid: 'Pagados',
g_today: 'Hoy', g_week: 'Esta semana', g_older: 'Antes', no_match: 'No se encontró nada.', no_docs: 'Aún no hay documentos.',
s_draft: 'Borrador', s_sent: 'Pasado a WhatsApp', s_viewed: 'Visto', s_replied: 'Respondió', s_accepted: 'Aprobado', s_scheduling: 'Acordando fecha', s_sign: 'Firma', s_deposit: 'Por cobrar', s_working: 'En curso', s_paid: 'Pagado', s_canceled: 'Cancelado',
see_doc: 'Documento', not_uploaded: 'Enviado sin enlace (sin internet). Envía de nuevo para que el cliente pueda responder.',
r_aceito: 'Acepto', r_caro: 'Me parece caro', r_negociar: 'Quiero negociar', r_mudar: 'Quiero cambiar algo', r_pensando: 'Aún lo pienso', r_comparando: 'Estoy comparando',
wants_value: 'Valor que propone', marked_remove: 'Marcó para quitar', quick_answer: 'Responder rápido',
q_remove: 'Quitar ítems → {v}', q_accept: 'Aceptar {v}', q_keep: 'Mantener valor', q_edit: 'Editar presupuesto', v2_ready: 'Nueva versión lista. Revisa y envía.',
send_version_v: 'Enviar versión {v} · {t}', refresh: 'Actualizar respuestas',
h_sent: 'Enviado por WhatsApp (v{v})', h_version: 'Versión {v} publicada', h_uploaded: 'Enlace creado', h_view: 'Visto (v{v})', h_reply: 'Respondió: {r}',
h_sched: 'Fecha propuesta: {d}', h_sched_ok: 'El cliente confirmó la fecha', h_sched_no: 'El cliente pidió otra fecha: {d}', h_sign_client: 'El cliente firmó ({n})', h_sign_owner: 'Tú firmaste', h_cancel: 'Presupuesto cancelado', h_deposit: 'Anticipo recibido', h_paid: 'Pagado',
set_date_title: 'Acordar la fecha', date_sent_wait: 'Propuesta enviada: {d}. Esperando al cliente.', client_proposed: 'El cliente propuso: {d}', accept_this_date: 'Aceptar esta fecha',
start_day: 'Día de inicio', start_time: 'Hora', duration: 'Duración', pay_rest: 'Resto pagado con', pay_pix: 'Pix', pay_dinheiro: 'Efectivo', pay_cartao: 'Tarjeta', pay_transferencia: 'Transferencia',
sched_note: 'Nota (opcional)', send_date: 'Enviar propuesta de fecha', send_new_date: 'Enviar nueva fecha', pick_date: 'Elige el día y la hora.',
contract: 'Contrato de servicio', read_contract: 'Leer contrato', date_agreed: 'Inicio {d} · {n} día(s)', client_signed: 'El cliente firmó: {n}', client_not_signed: 'El cliente aún no firmó', you_signed: 'Tú firmaste', you_not_signed: 'Falta tu firma',
sign_here: 'Firma con el dedo', clear: 'Borrar', sign_contract: 'Firmar contrato', download_contract: 'Descargar contrato (PDF)', deposit_now: 'Anticipo liberado: {v}', mark_received: 'Recibí',
charge_rest: 'Cobrar {v}', mark_paid: 'Marcar pagado', sign_first: 'Firma primero en el recuadro.', signed_ok: 'Contrato firmado.', need_date_first: 'El cliente debe confirmar la fecha antes.', paid_ok: 'Marcado como pagado. Genera el recibo en el menú ⋯ del documento.',
client_line: '{n} documento(s) · recibido {v}', new_short: 'Nuevo', no_clients: 'Tus clientes aparecen aquí después del primer presupuesto.',
m_business: 'Mi negocio', m_business_sub: 'Nombre, Pix, logo', m_prof: 'Oficio', m_lang: 'Idioma', m_push: 'Avisos de respuesta', on: 'activado', off: 'desactivado',
m_backup: 'Exportar respaldo', m_backup_sub: 'archivo .json', m_restore: 'Importar respaldo', m_restore_sub: 'cambiar de dispositivo', m_share: 'Recomendar OrçaPix', m_feedback: 'Enviar sugerencia', m_feedback_sub: 'tu opinión mejora la app',
m_apps: 'Más apps gratis', m_apps_sub: 'Duriup', m_privacy: 'Privacidad', m_device_note: 'Tus documentos quedan solo en este dispositivo. Para cambiar de celular, exporta el respaldo e impórtalo en el nuevo.',
client: 'Cliente', client_nick: 'Nombre o apodo', client_nick_ph: 'Ej.: Juan P.', client_phone: 'WhatsApp del cliente (opcional)', client_privacy: 'El teléfono queda solo en tu dispositivo. En el enlace va solo el apodo.', recent_clients: 'Recientes', ok: 'OK',
unit_price: 'Precio unitario', quantity: 'Cantidad', price_memory: 'El precio queda guardado para la próxima vez.', remove: 'Quitar', all_items: 'Todos los ítems',
item_name: 'Nombre del ítem', item_name_ph: 'Ej.: Cambio de resistencia', unit: 'Unidad', is_material: 'Es material (puede pagarse antes)', notes_ph: 'Plazo de ejecución, garantía, forma de pago…', notes_default: 'Usar en próximos presupuestos',
your_data: 'Tus datos', your_data_sub: 'Aparecen en el documento. Solo los pedimos una vez.', add_logo: 'Poner logo', change_logo: 'Cambiar logo', logo_note: 'Sin logo, usamos las iniciales.', logo_error: 'No se pudo abrir la imagen.',
biz_name: 'Nombre o nombre del negocio', biz_name_ph: 'Ej.: Silva Eléctrica', biz_wa: 'Tu WhatsApp', pix_key: 'Clave Pix', pix_key_ph: 'CPF, CNPJ, celular, e-mail o aleatoria', city: 'Ciudad', docid: 'CPF/CNPJ (opcional)',
check_pix: 'Verifica que la clave Pix sea correcta. El dinero va directo a ella.', save: 'Guardar', need_pix: 'Escribe una clave Pix válida.', bad_key: 'Clave inválida. Revisa los números.', ask_alt: 'Este número puede ser CPF o celular. ¿Cuál es?', valid_key: 'Clave válida: {t}',
kt_CPF: 'CPF', kt_CNPJ: 'CNPJ', kt_PHONE: 'Celular', kt_EMAIL: 'E-mail', kt_EVP: 'Clave aleatoria',
sending: 'Enviando…', offline_no_link: 'Sin internet: se envía sin enlace de respuesta.', net_error: 'Sin conexión. Intenta de nuevo.',
push_title: '¿Avisar cuando el cliente responda?', push_sub: 'Recibes un aviso en el celular cuando el cliente abra, responda o firme.', not_now: 'Ahora no', turn_on: 'Activar avisos',
push_unsupported: 'Este navegador no tiene avisos. En iPhone, primero añade a la pantalla de inicio.', push_denied: 'Avisos bloqueados en el navegador.', push_ok: 'Avisos activados.', push_error: 'No se pudieron activar los avisos.',
duplicate: 'Duplicar', make_os: 'Generar orden de servicio', make_rec: 'Generar recibo', cancel_quote: 'Cancelar presupuesto', delete_local: 'Borrar de este dispositivo',
cancel_confirm: '¿Cancelar? El cliente verá “Presupuesto cancelado”.', delete_confirm: '¿Borrar este documento del dispositivo? No se puede deshacer.',
backup_ok: 'Respaldo guardado.', restore_confirm: '¿Reemplazar los documentos de este dispositivo por {n} del respaldo?', restore_ok: 'Respaldo importado.', restore_bad: 'Archivo de respaldo inválido.',
share_text: 'OrçaPix: presupuestos por WhatsApp; el cliente paga por Pix en el enlace. Gratis y sin registro.'
},
ko: {
tagline: 'Pix 견적서', tab_home: '홈', tab_docs: '문서', tab_clients: '고객', tab_more: '더보기', back: '뒤로', menu: '옵션',
to_receive: '받을 돈', n_docs: '문서 {n}개', st_sent: '보냄', st_approved: '승인됨', st_received: '받음',
attention: '확인이 필요해요', att_empty: '모두 처리했어요.', att_first: '첫 견적서를 만들어 보세요. 2분이면 돼요.',
att_replied: '답변: “{r}”', att_deposit: '계약 서명 완료 · 선금 {p}% 대기', att_client_signed: '고객 서명 완료 · 내 서명 필요', att_wait_sign: '날짜 확정 · 서명 대기 중',
att_other_date: '고객이 다른 날짜를 요청했어요', att_accepted: '수락했어요! 날짜를 정하세요', att_expires: '견적서가 내일 만료돼요', att_no_answer: '2일째 답이 없어요',
see_reply: '답변 보기', charge_pix: 'Pix로 청구', see: '보기', set_date: '날짜 정하기', new_quote: '새 견적서', ad_label: '광고',
ago_now: '방금', ago_min: '{n}분 전', ago_h: '{n}시간 전', ago_d: '{n}일 전',
ios_tip: '아이폰: 공유를 누르고 “홈 화면에 추가”를 선택하면 OrçaPix를 앱처럼 열 수 있어요.',
onb_title: '어떤 일을 하세요?', onb_sub: '한 번만 고르세요. 항목 목록이 미리 준비돼 있어요. 나중에 바꿀 수 있어요.', onb_note: '가입 없음. 모든 내용은 이 기기에 저장돼요.',
k_orc: '견적서', k_os: '작업 지시서', k_rec: '영수증',
no_phone: '전화번호 없음', change: '변경', pick_client: '고객', pick_client_sub: '눌러서 선택하거나 이름 입력',
items: '항목', tap_to_add: '눌러서 추가', see_all: '모두 보기', other_item: '기타 항목', other_material: '기타 자재',
discount: '할인', add: '추가', validity: '유효기간', n_days: '{n}일', materials_before: '자재비 (선결제)', mat_tag: '자재', deposit: '서비스 선금', max10: '최대 10%',
notes: '메모', fair_ok: 'OrçaPix 공정 견적: 선금은 인건비의 10% 이하', fair_no: '선금이 공정 한도를 넘었어요', total: '합계',
see_send: '확인 및 보내기', save_version: '{v}번 버전 보기', set_price: '눌러서 가격 입력', less: '적게', more_q: '많이',
your_business: '내 사업', pix_after_setup: 'Pix 키를 저장하면 Pix QR 코드가 나타나요.', changed_not_sent: '수정됨, 보내지 않음', see_history: '답변 보기',
share_pdf: 'PDF 공유 또는 저장', edit: '수정', send_again: '다시 보내기', send_version: '{v}번 버전 보내기', send_wa: 'WhatsApp로 보내기',
search_docs: '고객 또는 번호 검색', search: '검색', f_all: '전체', f_sent: '보냄', f_approved: '승인됨', f_receivable: '받을 돈', f_paid: '결제 완료',
g_today: '오늘', g_week: '이번 주', g_older: '이전', no_match: '결과가 없어요.', no_docs: '아직 문서가 없어요.',
s_draft: '임시 저장', s_sent: 'WhatsApp 으로 넘김', s_viewed: '열람함', s_replied: '답변 옴', s_accepted: '승인됨', s_scheduling: '날짜 조율 중', s_sign: '서명', s_deposit: '받을 돈', s_working: '진행 중', s_paid: '결제 완료', s_canceled: '취소됨',
see_doc: '문서', not_uploaded: '링크 없이 보냄 (인터넷 없음). 고객이 답할 수 있게 다시 보내세요.',
r_aceito: '수락', r_caro: '비싸요', r_negociar: '협상하고 싶어요', r_mudar: '변경하고 싶어요', r_pensando: '더 생각해 볼게요', r_comparando: '비교 중이에요',
wants_value: '제안 금액', marked_remove: '빼려고 표시함', quick_answer: '빠른 답장',
q_remove: '항목 빼기 → {v}', q_accept: '{v} 수락', q_keep: '금액 유지', q_edit: '견적서 수정', v2_ready: '새 버전이 준비됐어요. 확인 후 보내세요.',
send_version_v: '{v}번 버전 보내기 · {t}', refresh: '답변 새로고침',
h_sent: 'WhatsApp로 보냄 (v{v})', h_version: '{v}번 버전 게시됨', h_uploaded: '링크 생성됨', h_view: '열람함 (v{v})', h_reply: '답변: {r}',
h_sched: '제안한 날짜: {d}', h_sched_ok: '고객이 날짜를 확인했어요', h_sched_no: '고객이 다른 날짜를 요청: {d}', h_sign_client: '고객 서명 ({n})', h_sign_owner: '내가 서명함', h_cancel: '견적서 취소됨', h_deposit: '선금 받음', h_paid: '결제 완료',
set_date_title: '날짜 정하기', date_sent_wait: '제안을 보냈어요: {d}. 고객 답변을 기다려요.', client_proposed: '고객 제안: {d}', accept_this_date: '이 날짜로 수락',
start_day: '시작일', start_time: '시간', duration: '기간', pay_rest: '잔금 결제 방법', pay_pix: 'Pix', pay_dinheiro: '현금', pay_cartao: '카드', pay_transferencia: '계좌이체',
sched_note: '메모 (선택)', send_date: '날짜 제안 보내기', send_new_date: '새 날짜 보내기', pick_date: '날짜와 시간을 고르세요.',
contract: '서비스 계약서', read_contract: '계약서 읽기', date_agreed: '시작 {d} · {n}일', client_signed: '고객 서명: {n}', client_not_signed: '고객이 아직 서명하지 않았어요', you_signed: '내가 서명함', you_not_signed: '내 서명이 필요해요',
sign_here: '손가락으로 서명하세요', clear: '지우기', sign_contract: '계약서 서명', download_contract: '계약서 받기 (PDF)', deposit_now: '선금 청구 가능: {v}', mark_received: '받았어요',
charge_rest: '{v} 청구', mark_paid: '결제 완료로 표시', sign_first: '먼저 서명란에 서명하세요.', signed_ok: '계약서에 서명했어요.', need_date_first: '먼저 고객이 날짜를 확인해야 해요.', paid_ok: '결제 완료로 표시했어요. 문서의 ⋯ 메뉴에서 영수증을 만드세요.',
client_line: '문서 {n}개 · 받은 금액 {v}', new_short: '새로', no_clients: '첫 견적서를 만들면 고객이 여기에 나타나요.',
m_business: '내 사업', m_business_sub: '이름, Pix, 로고', m_prof: '직업', m_lang: '언어', m_push: '답변 알림', on: '켜짐', off: '꺼짐',
m_backup: '백업 내보내기', m_backup_sub: '.json 파일', m_restore: '백업 가져오기', m_restore_sub: '기기 변경', m_share: 'OrçaPix 추천하기', m_feedback: '의견 보내기', m_feedback_sub: '의견이 앱을 더 좋게 해요',
m_apps: '무료 앱 더보기', m_apps_sub: 'Duriup', m_privacy: '개인정보', m_device_note: '문서는 이 기기에만 저장돼요. 휴대폰을 바꾸려면 백업을 내보내서 새 기기에서 가져오세요.',
client: '고객', client_nick: '이름 또는 별명', client_nick_ph: '예: 김 사장님', client_phone: '고객 WhatsApp (선택)', client_privacy: '전화번호는 내 기기에만 저장돼요. 링크에는 별명만 들어가요.', recent_clients: '최근', ok: '확인',
unit_price: '단가', quantity: '수량', price_memory: '가격은 다음을 위해 저장돼요.', remove: '삭제', all_items: '전체 항목',
item_name: '항목 이름', item_name_ph: '예: 히터 교체', unit: '단위', is_material: '자재예요 (선결제 가능)', notes_ph: '작업 기간, 보증, 결제 방법…', notes_default: '다음 견적서에도 사용',
your_data: '내 정보', your_data_sub: '문서에 표시돼요. 한 번만 입력하면 돼요.', add_logo: '로고 추가', change_logo: '로고 변경', logo_note: '로고가 없으면 이니셜을 써요.', logo_error: '이미지를 열 수 없어요.',
biz_name: '이름 또는 상호', biz_name_ph: '예: 실바 전기', biz_wa: '내 WhatsApp', pix_key: 'Pix 키', pix_key_ph: 'CPF, CNPJ, 휴대폰, 이메일 또는 임의 키', city: '도시', docid: 'CPF/CNPJ (선택)',
check_pix: 'Pix 키가 맞는지 확인하세요. 돈이 바로 그 키로 들어가요.', save: '저장', need_pix: '올바른 Pix 키를 입력하세요.', bad_key: '잘못된 키예요. 숫자를 확인하세요.', ask_alt: '이 번호는 CPF일 수도, 휴대폰일 수도 있어요. 어느 쪽인가요?', valid_key: '올바른 키: {t}',
kt_CPF: 'CPF', kt_CNPJ: 'CNPJ', kt_PHONE: '휴대폰', kt_EMAIL: '이메일', kt_EVP: '임의 키',
sending: '보내는 중…', offline_no_link: '인터넷 없음: 답변 링크 없이 보내요.', net_error: '연결이 안 돼요. 다시 시도하세요.',
push_title: '고객이 답하면 알려 드릴까요?', push_sub: '고객이 열람, 답변, 서명하면 휴대폰으로 알림이 와요.', not_now: '나중에', turn_on: '알림 켜기',
push_unsupported: '이 브라우저는 알림을 지원하지 않아요. 아이폰은 먼저 홈 화면에 추가하세요.', push_denied: '브라우저에서 알림이 차단됐어요.', push_ok: '알림을 켰어요.', push_error: '알림을 켤 수 없어요.',
duplicate: '복제', make_os: '작업 지시서 만들기', make_rec: '영수증 만들기', cancel_quote: '견적서 취소', delete_local: '이 기기에서 삭제',
cancel_confirm: '취소할까요? 고객에게 “견적서 취소됨”으로 표시돼요.', delete_confirm: '이 기기에서 문서를 삭제할까요? 되돌릴 수 없어요.',
backup_ok: '백업을 저장했어요.', restore_confirm: '이 기기의 문서를 백업의 {n}개로 바꿀까요?', restore_ok: '백업을 가져왔어요.', restore_bad: '백업 파일이 올바르지 않아요.',
share_text: 'OrçaPix: WhatsApp 으로 견적서를 보내고, 손님은 링크에서 Pix 로 내요. 무료, 가입 없음.'
},
zh: {
tagline: 'Pix 报价单', tab_home: '首页', tab_docs: '文档', tab_clients: '客户', tab_more: '更多', back: '返回', menu: '选项',
to_receive: '待收款', n_docs: '{n} 份文档', st_sent: '已发送', st_approved: '已通过', st_received: '已收到',
attention: '需要处理', att_empty: '一切都处理好了。', att_first: '做第一份报价单吧，不到 2 分钟。',
att_replied: '已回复：“{r}”', att_deposit: '合同已签 · 定金 {p}% 待收', att_client_signed: '客户已签 · 还差你的签名', att_wait_sign: '日期已定 · 等待签名',
att_other_date: '客户要求改日期', att_accepted: '已接受！去约日期', att_expires: '报价单明天到期', att_no_answer: '2 天没回复',
see_reply: '查看回复', charge_pix: '用 Pix 收款', see: '查看', set_date: '约日期', new_quote: '新报价单', ad_label: '广告',
ago_now: '刚刚', ago_min: '{n} 分钟前', ago_h: '{n} 小时前', ago_d: '{n} 天前',
ios_tip: 'iPhone：点“分享”，再点“添加到主屏幕”，就能像应用一样打开 OrçaPix。',
onb_title: '你做什么工作？', onb_sub: '只需选一次：项目清单已备好，以后可以修改。', onb_note: '无需注册。所有内容保存在本设备。',
k_orc: '报价单', k_os: '工单', k_rec: '收据',
no_phone: '无电话', change: '更换', pick_client: '客户', pick_client_sub: '点击选择或输入姓名',
items: '项目', tap_to_add: '点击添加', see_all: '查看全部', other_item: '其他项目', other_material: '其他材料',
discount: '折扣', add: '添加', validity: '有效期', n_days: '{n} 天', materials_before: '材料费（先付）', mat_tag: '材料', deposit: '服务定金', max10: '最多 10%',
notes: '备注', fair_ok: 'OrçaPix 公平报价：定金不超过人工费的 10%', fair_no: '定金超过公平上限', total: '合计',
see_send: '查看并发送', save_version: '查看第 {v} 版', set_price: '点击填写价格', less: '减少', more_q: '增加',
your_business: '你的生意', pix_after_setup: '保存 Pix 密钥后会显示 Pix 二维码。', changed_not_sent: '已修改，未发送', see_history: '查看回复',
share_pdf: '分享或保存 PDF', edit: '编辑', send_again: '再次发送', send_version: '发送第 {v} 版', send_wa: '用 WhatsApp 发送',
search_docs: '搜索客户或编号', search: '搜索', f_all: '全部', f_sent: '已发送', f_approved: '已通过', f_receivable: '待收款', f_paid: '已付款',
g_today: '今天', g_week: '本周', g_older: '更早', no_match: '没有找到。', no_docs: '还没有文档。',
s_draft: '草稿', s_sent: '已转到 WhatsApp', s_viewed: '已查看', s_replied: '已回复', s_accepted: '已通过', s_scheduling: '约日期中', s_sign: '签名', s_deposit: '待收款', s_working: '进行中', s_paid: '已付款', s_canceled: '已取消',
see_doc: '文档', not_uploaded: '已发送但没有链接（没网）。请再发一次，客户才能回复。',
r_aceito: '接受', r_caro: '太贵了', r_negociar: '想谈价格', r_mudar: '想改一下', r_pensando: '再考虑一下', r_comparando: '正在比较',
wants_value: '客户出价', marked_remove: '标记要去掉', quick_answer: '快速回复',
q_remove: '去掉项目 → {v}', q_accept: '接受 {v}', q_keep: '保持原价', q_edit: '修改报价单', v2_ready: '新版本已备好，请检查后发送。',
send_version_v: '发送第 {v} 版 · {t}', refresh: '刷新回复',
h_sent: '已用 WhatsApp 发送 (v{v})', h_version: '第 {v} 版已发布', h_uploaded: '链接已生成', h_view: '已查看 (v{v})', h_reply: '已回复：{r}',
h_sched: '建议日期：{d}', h_sched_ok: '客户确认了日期', h_sched_no: '客户要求改日期：{d}', h_sign_client: '客户已签名 ({n})', h_sign_owner: '你已签名', h_cancel: '报价单已取消', h_deposit: '已收到定金', h_paid: '已付款',
set_date_title: '约定日期', date_sent_wait: '已发送建议：{d}。等待客户回复。', client_proposed: '客户建议：{d}', accept_this_date: '接受这个日期',
start_day: '开始日期', start_time: '时间', duration: '工期', pay_rest: '尾款方式', pay_pix: 'Pix', pay_dinheiro: '现金', pay_cartao: '刷卡', pay_transferencia: '转账',
sched_note: '留言（可选）', send_date: '发送日期建议', send_new_date: '发送新日期', pick_date: '请选择日期和时间。',
contract: '服务合同', read_contract: '阅读合同', date_agreed: '开始 {d} · {n} 天', client_signed: '客户已签名：{n}', client_not_signed: '客户还没签名', you_signed: '你已签名', you_not_signed: '还差你的签名',
sign_here: '用手指签名', clear: '清除', sign_contract: '签署合同', download_contract: '下载合同 (PDF)', deposit_now: '可收定金：{v}', mark_received: '已收到',
charge_rest: '收款 {v}', mark_paid: '标记为已付款', sign_first: '请先在框内签名。', signed_ok: '合同已签署。', need_date_first: '需要客户先确认日期。', paid_ok: '已标记为已付款。可在文档的 ⋯ 菜单里生成收据。',
client_line: '{n} 份文档 · 已收 {v}', new_short: '新', no_clients: '做完第一份报价单后，客户会显示在这里。',
m_business: '我的生意', m_business_sub: '名称、Pix、标志', m_prof: '职业', m_lang: '语言', m_push: '回复提醒', on: '已开启', off: '已关闭',
m_backup: '导出备份', m_backup_sub: '.json 文件', m_restore: '导入备份', m_restore_sub: '更换设备', m_share: '推荐 OrçaPix', m_feedback: '提交建议', m_feedback_sub: '你的意见让应用更好',
m_apps: '更多免费应用', m_apps_sub: 'Duriup', m_privacy: '隐私', m_device_note: '文档只保存在本设备。换手机时，请导出备份并在新手机导入。',
client: '客户', client_nick: '姓名或昵称', client_nick_ph: '例如：小王', client_phone: '客户的 WhatsApp（可选）', client_privacy: '电话只保存在你的设备上，链接里只有昵称。', recent_clients: '最近', ok: '好的',
unit_price: '单价', quantity: '数量', price_memory: '价格会保存，下次直接用。', remove: '删除', all_items: '全部项目',
item_name: '项目名称', item_name_ph: '例如：更换发热丝', unit: '单位', is_material: '是材料（可先付款）', notes_ph: '工期、保修、付款方式……', notes_default: '用于以后的报价单',
your_data: '你的资料', your_data_sub: '会显示在文档上，只需填写一次。', add_logo: '添加标志', change_logo: '更换标志', logo_note: '没有标志时，使用姓名首字母。', logo_error: '无法打开图片。',
biz_name: '姓名或店名', biz_name_ph: '例如：Silva 电工', biz_wa: '你的 WhatsApp', pix_key: 'Pix 密钥', pix_key_ph: 'CPF、CNPJ、手机号、邮箱或随机密钥', city: '城市', docid: 'CPF/CNPJ（可选）',
check_pix: '请确认 Pix 密钥正确，款项会直接打到这个密钥。', save: '保存', need_pix: '请输入有效的 Pix 密钥。', bad_key: '密钥无效，请检查数字。', ask_alt: '这个号码可能是 CPF 或手机号，是哪一个？', valid_key: '有效密钥：{t}',
kt_CPF: 'CPF', kt_CNPJ: 'CNPJ', kt_PHONE: '手机号', kt_EMAIL: '邮箱', kt_EVP: '随机密钥',
sending: '发送中…', offline_no_link: '没有网络：将不带回复链接发送。', net_error: '没有连接，请重试。',
push_title: '客户回复时通知你？', push_sub: '客户打开、回复或签名时，你会收到手机提醒。', not_now: '以后再说', turn_on: '开启提醒',
push_unsupported: '此浏览器不支持提醒。iPhone 请先添加到主屏幕。', push_denied: '浏览器已屏蔽提醒。', push_ok: '提醒已开启。', push_error: '无法开启提醒。',
duplicate: '复制', make_os: '生成工单', make_rec: '生成收据', cancel_quote: '取消报价单', delete_local: '从本设备删除',
cancel_confirm: '要取消吗？客户会看到“报价单已取消”。', delete_confirm: '从设备删除这份文档？无法恢复。',
backup_ok: '备份已保存。', restore_confirm: '用备份中的 {n} 份替换本设备的文档？', restore_ok: '备份已导入。', restore_bad: '备份文件无效。',
share_text: 'OrçaPix：用 WhatsApp 发报价单，客户在链接里用 Pix 付款。免费，无需注册。'
}
};
/* M2.1 (1128) — campos de escolher em vez de digitar */
Object.assign(I18N.pt, { discard: 'Descartar', discard_confirm: 'Descartar este rascunho?', draft_saved: 'Rascunho salvo automaticamente', my_items: 'Meus itens', items_of: 'Itens de {p}', add_pix: 'Adicionar chave Pix', pix_saved: 'Chave Pix salva. O QR Code já aparece.',
  pix_after_setup: 'Sem chave Pix ainda — o QR Code aparece quando você adicionar.', pick_contact: 'Escolher dos contatos', bad_ddd: 'Esse DDD não existe. Confira o código da cidade.', phone_short: 'Digite DDD + número', bad_phone: 'Número de celular inválido.',
  discount_pick: 'Toque em uma porcentagem', discount_value: 'Ou um valor (R$)', notes_tap: 'Toque para adicionar', use_my_wa: 'Usar meu WhatsApp', paste: 'Colar', paste_manual: 'Segure no campo e toque em Colar.',
  state: 'Estado', city_search: 'Digite 2 ou 3 letras da cidade', big_cities: 'Maiores cidades', pick_city: 'Escolher cidade', new_version: 'Nova versão — toque para atualizar', tomorrow: 'Amanhã', other_date: 'Outra data', other_time: 'Outra hora' });
Object.assign(I18N.en, { discard: 'Discard', discard_confirm: 'Discard this draft?', draft_saved: 'Draft saved automatically', my_items: 'My items', items_of: '{p} items', add_pix: 'Add Pix key', pix_saved: 'Pix key saved. The QR code now shows.',
  pix_after_setup: 'No Pix key yet — the QR code shows once you add one.', pick_contact: 'Pick from contacts', bad_ddd: 'This area code (DDD) does not exist.', phone_short: 'Type area code + number', bad_phone: 'Invalid mobile number.',
  discount_pick: 'Tap a percentage', discount_value: 'Or an amount (R$)', notes_tap: 'Tap to add', use_my_wa: 'Use my WhatsApp', paste: 'Paste', paste_manual: 'Long-press the field and tap Paste.',
  state: 'State', city_search: 'Type 2–3 letters of the city', big_cities: 'Largest cities', pick_city: 'Choose city', new_version: 'New version — tap to update', tomorrow: 'Tomorrow', other_date: 'Other date', other_time: 'Other time' });
Object.assign(I18N.es, { discard: 'Descartar', discard_confirm: '¿Descartar este borrador?', draft_saved: 'Borrador guardado automáticamente', my_items: 'Mis ítems', items_of: 'Ítems de {p}', add_pix: 'Agregar clave Pix', pix_saved: 'Clave Pix guardada. El QR ya aparece.',
  pix_after_setup: 'Aún sin clave Pix — el QR aparece cuando la agregues.', pick_contact: 'Elegir de contactos', bad_ddd: 'Ese código de área (DDD) no existe.', phone_short: 'Escribe DDD + número', bad_phone: 'Número de celular inválido.',
  discount_pick: 'Toca un porcentaje', discount_value: 'O un monto (R$)', notes_tap: 'Toca para agregar', use_my_wa: 'Usar mi WhatsApp', paste: 'Pegar', paste_manual: 'Mantén pulsado el campo y toca Pegar.',
  state: 'Estado', city_search: 'Escribe 2 o 3 letras de la ciudad', big_cities: 'Ciudades más grandes', pick_city: 'Elegir ciudad', new_version: 'Nueva versión — toca para actualizar', tomorrow: 'Mañana', other_date: 'Otra fecha', other_time: 'Otra hora' });
Object.assign(I18N.ko, { discard: '버리기', discard_confirm: '이 임시 저장을 버릴까요?', draft_saved: '자동으로 임시 저장됨', my_items: '내 품목', items_of: '{p} 품목', add_pix: 'Pix 키 넣기', pix_saved: 'Pix 키를 저장했어요. QR 이 바로 나와요.',
  pix_after_setup: '아직 Pix 키가 없어요 — 넣으면 QR 이 나와요.', pick_contact: '연락처에서 고르기', bad_ddd: '없는 지역번호(DDD)예요.', phone_short: 'DDD + 번호를 넣어 주세요', bad_phone: '휴대폰 번호가 올바르지 않아요.',
  discount_pick: '할인율을 누르세요', discount_value: '또는 금액 (R$)', notes_tap: '눌러서 추가', use_my_wa: '내 WhatsApp 번호 쓰기', paste: '붙여넣기', paste_manual: '칸을 길게 눌러 붙여넣기 하세요.',
  state: '주', city_search: '도시 이름 2~3글자', big_cities: '큰 도시', pick_city: '도시 고르기', new_version: '새 버전 — 눌러서 업데이트', tomorrow: '내일', other_date: '다른 날', other_time: '다른 시간' });
Object.assign(I18N.zh, { discard: '放弃', discard_confirm: '放弃这个草稿?', draft_saved: '已自动保存草稿', my_items: '我的项目', items_of: '{p}项目', add_pix: '添加 Pix 密钥', pix_saved: 'Pix 密钥已保存,二维码已显示。',
  pix_after_setup: '还没有 Pix 密钥 — 添加后显示二维码。', pick_contact: '从通讯录选择', bad_ddd: '这个区号(DDD)不存在。', phone_short: '输入区号 + 号码', bad_phone: '手机号码无效。',
  discount_pick: '点选折扣比例', discount_value: '或金额 (R$)', notes_tap: '点击添加', use_my_wa: '使用我的 WhatsApp', paste: '粘贴', paste_manual: '长按输入框,点“粘贴”。',
  state: '州', city_search: '输入城市名 2–3 个字母', big_cities: '大城市', pick_city: '选择城市', new_version: '新版本 — 点击更新', tomorrow: '明天', other_date: '其他日期', other_time: '其他时间' });
/* M2.2 (1128) — Meu negócio, cupons, clientes, importar, fale conosco */
Object.assign(I18N.pt, { coupon: 'Cupom', preview: 'Ver documento', send_short: 'Enviar', q_coupon: 'Aplicar cupom {c} ({v})', cp_not_found_client: 'Cupom {c} não existe nos seus cupons.', r_cupom: 'Tenho um cupom',
  new_client: 'Novo cliente', import_short: 'Importar', cont_title: 'Fale conosco', biz_needed: 'Complete seus dados para enviar: nome, chave Pix e cidade.', saved: 'Salvo',
  my_profs: 'Minhas profissões', my_profs_sub: 'Escolha uma ou mais. No orçamento você troca com um toque.', coupons: 'Cupons de desconto', new_coupon: 'Novo cupom', no_coupons: 'Nenhum cupom ainda.', continue_send: 'Continuar e enviar',
  cp_off: 'desativado', cp_expired: 'vencido', cp_until: 'até {d}', cp_no_limit: 'sem prazo', cp_uses: 'usado {u}/{m}', cp_used: 'usado {u}x', cp_code: 'Código', cp_value: 'Valor (R$)', cp_valid: 'Validade', days: 'dias',
  cp_max: 'Quantas vezes pode ser usado', cp_unlimited: 'Sem limite', cp_disable: 'Desativar este cupom', cp_del_confirm: 'Apagar este cupom?', cp_need: 'Coloque o código e o valor.', cp_dup: 'Já existe um cupom com esse código.',
  my_coupons: 'Meus cupons', cp_client_code: 'Código que o cliente passou', apply: 'Aplicar', cp_applied: 'Cupom {c} aplicado.', cp_not_found: 'Cupom não encontrado. Confira o código.',
  client_wa_q: 'WhatsApp de {n}?', send_no_number: 'Escolher no WhatsApp', client_saved: 'Cliente salvo.',
  import_title: 'Importar clientes', import_sub: 'Tudo fica só neste aparelho. Números repetidos viram um só.', import_contacts: 'Dos contatos do celular', import_contacts_sub: 'Marque várias pessoas de uma vez', import_contacts_no: 'Este navegador não deixa (use o Chrome no Android)',
  import_vcf: 'Arquivo de contatos (.vcf)', import_vcf_sub: 'No app Contatos: Exportar → arquivo .vcf', import_csv: 'Planilha (Excel / Google Sheets)', import_csv_sub: 'Salve como CSV: colunas nome, telefone, cidade', import_template: 'Baixar planilha modelo',
  import_done: '{a} novos, {m} já existiam, {s} pulados', cont_sub: 'Sugestões, erros ou parcerias', cont_mail: 'E-mail oficial', copy: 'Copiar', cont_name: 'Seu nome', cont_msg: 'Mensagem', cont_msg_ph: 'Conte tudo! Cada opinião ajuda a melhorar o app.',
  cont_note: 'Abre seu app de e-mail com a mensagem pronta para contato@duriup.com.br', cont_send: 'Enviar por e-mail', copied: 'Copiado!', fill_all: 'Preencha nome e mensagem.',
  ct_sug: 'Sugestão', ct_bug: 'Erro', ct_par: 'Parceria', ct_out: 'Outro' });

Object.assign(I18N.en, { coupon: 'Coupon', preview: 'View document', send_short: 'Send', q_coupon: 'Apply coupon {c} ({v})', cp_not_found_client: 'Coupon {c} is not among your coupons.', r_cupom: 'I have a coupon',
  new_client: 'New client', import_short: 'Import', cont_title: 'Contact us', biz_needed: 'Complete your details to send: name, Pix key and city.', saved: 'Saved',
  my_profs: 'My trades', my_profs_sub: 'Pick one or more. You can switch in the quote with one tap.', coupons: 'Discount coupons', new_coupon: 'New coupon', no_coupons: 'No coupons yet.', continue_send: 'Continue and send',
  cp_off: 'disabled', cp_expired: 'expired', cp_until: 'until {d}', cp_no_limit: 'no end date', cp_uses: 'used {u}/{m}', cp_used: 'used {u}x', cp_code: 'Code', cp_value: 'Amount (R$)', cp_valid: 'Valid for', days: 'days',
  cp_max: 'How many times it can be used', cp_unlimited: 'No limit', cp_disable: 'Disable this coupon', cp_del_confirm: 'Delete this coupon?', cp_need: 'Enter the code and the amount.', cp_dup: 'A coupon with this code already exists.',
  my_coupons: 'My coupons', cp_client_code: 'Code the client gave you', apply: 'Apply', cp_applied: 'Coupon {c} applied.', cp_not_found: 'Coupon not found. Check the code.',
  client_wa_q: 'WhatsApp of {n}?', send_no_number: 'Choose in WhatsApp', client_saved: 'Client saved.',
  import_title: 'Import clients', import_sub: 'Everything stays on this device only. Repeated numbers become one.', import_contacts: 'From phone contacts', import_contacts_sub: 'Select several people at once', import_contacts_no: 'This browser does not allow it (use Chrome on Android)',
  import_vcf: 'Contacts file (.vcf)', import_vcf_sub: 'In the Contacts app: Export → .vcf file', import_csv: 'Spreadsheet (Excel / Google Sheets)', import_csv_sub: 'Save as CSV: columns name, phone, city', import_template: 'Download template spreadsheet',
  import_done: '{a} new, {m} already existed, {s} skipped', cont_sub: 'Suggestions, bugs or partnerships', cont_mail: 'Official e-mail', copy: 'Copy', cont_name: 'Your name', cont_msg: 'Message', cont_msg_ph: 'Tell us everything! Every opinion helps improve the app.',
  cont_note: 'Opens your e-mail app with the message ready for contato@duriup.com.br', cont_send: 'Send by e-mail', copied: 'Copied!', fill_all: 'Fill in your name and message.',
  ct_sug: 'Suggestion', ct_bug: 'Bug', ct_par: 'Partnership', ct_out: 'Other' });
Object.assign(I18N.es, { coupon: 'Cupón', preview: 'Ver documento', send_short: 'Enviar', q_coupon: 'Aplicar cupón {c} ({v})', cp_not_found_client: 'El cupón {c} no está entre tus cupones.', r_cupom: 'Tengo un cupón',
  new_client: 'Nuevo cliente', import_short: 'Importar', cont_title: 'Contáctanos', biz_needed: 'Completa tus datos para enviar: nombre, clave Pix y ciudad.', saved: 'Guardado',
  my_profs: 'Mis oficios', my_profs_sub: 'Elige uno o más. En el presupuesto cambias con un toque.', coupons: 'Cupones de descuento', new_coupon: 'Nuevo cupón', no_coupons: 'Aún no hay cupones.', continue_send: 'Continuar y enviar',
  cp_off: 'desactivado', cp_expired: 'vencido', cp_until: 'hasta {d}', cp_no_limit: 'sin plazo', cp_uses: 'usado {u}/{m}', cp_used: 'usado {u}x', cp_code: 'Código', cp_value: 'Valor (R$)', cp_valid: 'Validez', days: 'días',
  cp_max: 'Cuántas veces se puede usar', cp_unlimited: 'Sin límite', cp_disable: 'Desactivar este cupón', cp_del_confirm: '¿Borrar este cupón?', cp_need: 'Escribe el código y el valor.', cp_dup: 'Ya existe un cupón con ese código.',
  my_coupons: 'Mis cupones', cp_client_code: 'Código que dio el cliente', apply: 'Aplicar', cp_applied: 'Cupón {c} aplicado.', cp_not_found: 'Cupón no encontrado. Revisa el código.',
  client_wa_q: '¿WhatsApp de {n}?', send_no_number: 'Elegir en WhatsApp', client_saved: 'Cliente guardado.',
  import_title: 'Importar clientes', import_sub: 'Todo queda solo en este dispositivo. Los números repetidos se unen en uno.', import_contacts: 'De los contactos del celular', import_contacts_sub: 'Marca varias personas a la vez', import_contacts_no: 'Este navegador no lo permite (usa Chrome en Android)',
  import_vcf: 'Archivo de contactos (.vcf)', import_vcf_sub: 'En la app Contactos: Exportar → archivo .vcf', import_csv: 'Hoja de cálculo (Excel / Google Sheets)', import_csv_sub: 'Guarda como CSV: columnas nombre, teléfono, ciudad', import_template: 'Descargar hoja modelo',
  import_done: '{a} nuevos, {m} ya existían, {s} omitidos', cont_sub: 'Sugerencias, errores o alianzas', cont_mail: 'Correo oficial', copy: 'Copiar', cont_name: 'Tu nombre', cont_msg: 'Mensaje', cont_msg_ph: '¡Cuéntanos todo! Cada opinión ayuda a mejorar la app.',
  cont_note: 'Abre tu app de correo con el mensaje listo para contato@duriup.com.br', cont_send: 'Enviar por correo', copied: '¡Copiado!', fill_all: 'Completa nombre y mensaje.',
  ct_sug: 'Sugerencia', ct_bug: 'Error', ct_par: 'Alianza', ct_out: 'Otro' });
Object.assign(I18N.ko, { coupon: '쿠폰', preview: '문서 보기', send_short: '보내기', q_coupon: '쿠폰 {c} 적용 ({v})', cp_not_found_client: '쿠폰 {c} 은(는) 내 쿠폰에 없어요.', r_cupom: '쿠폰이 있어요',
  new_client: '새 고객', import_short: '가져오기', cont_title: '문의하기', biz_needed: '보내려면 정보를 채워 주세요: 이름, Pix 키, 도시.', saved: '저장됨',
  my_profs: '내 직업', my_profs_sub: '하나 이상 고르세요. 견적서에서 한 번 눌러 바꿀 수 있어요.', coupons: '할인 쿠폰', new_coupon: '새 쿠폰', no_coupons: '아직 쿠폰이 없어요.', continue_send: '계속하고 보내기',
  cp_off: '사용 중지', cp_expired: '만료됨', cp_until: '{d}까지', cp_no_limit: '기한 없음', cp_uses: '사용 {u}/{m}', cp_used: '{u}번 사용', cp_code: '코드', cp_value: '금액 (R$)', cp_valid: '유효 기간', days: '일',
  cp_max: '사용 가능 횟수', cp_unlimited: '제한 없음', cp_disable: '이 쿠폰 사용 중지', cp_del_confirm: '이 쿠폰을 삭제할까요?', cp_need: '코드와 금액을 입력하세요.', cp_dup: '같은 코드의 쿠폰이 이미 있어요.',
  my_coupons: '내 쿠폰', cp_client_code: '고객이 알려 준 코드', apply: '적용', cp_applied: '쿠폰 {c} 적용됨.', cp_not_found: '쿠폰을 찾을 수 없어요. 코드를 확인하세요.',
  client_wa_q: '{n} 님의 WhatsApp 번호는?', send_no_number: 'WhatsApp 에서 고르기', client_saved: '고객을 저장했어요.',
  import_title: '고객 가져오기', import_sub: '모두 이 기기에만 저장돼요. 같은 번호는 하나로 합쳐져요.', import_contacts: '휴대폰 연락처에서', import_contacts_sub: '여러 명을 한 번에 선택', import_contacts_no: '이 브라우저는 지원하지 않아요 (Android 의 Chrome 사용)',
  import_vcf: '연락처 파일 (.vcf)', import_vcf_sub: '연락처 앱에서: 내보내기 → .vcf 파일', import_csv: '스프레드시트 (Excel / Google Sheets)', import_csv_sub: 'CSV 로 저장: 열은 이름, 전화, 도시', import_template: '샘플 스프레드시트 받기',
  import_done: '새로 {a}명, 이미 있음 {m}명, 건너뜀 {s}명', cont_sub: '제안, 오류, 제휴', cont_mail: '공식 이메일', copy: '복사', cont_name: '이름', cont_msg: '메시지', cont_msg_ph: '무엇이든 알려 주세요! 의견 하나하나가 앱을 좋게 만들어요.',
  cont_note: '메시지가 채워진 이메일 앱이 열려요 (contato@duriup.com.br)', cont_send: '이메일로 보내기', copied: '복사됨!', fill_all: '이름과 메시지를 입력하세요.',
  ct_sug: '제안', ct_bug: '오류', ct_par: '제휴', ct_out: '기타' });
Object.assign(I18N.zh, { coupon: '优惠券', preview: '查看文档', send_short: '发送', q_coupon: '使用优惠券 {c}（{v}）', cp_not_found_client: '您的优惠券中没有 {c}。', r_cupom: '我有优惠券',
  new_client: '新客户', import_short: '导入', cont_title: '联系我们', biz_needed: '请补全信息后再发送：名称、Pix 密钥和城市。', saved: '已保存',
  my_profs: '我的行业', my_profs_sub: '可选一个或多个。报价单里一点即可切换。', coupons: '折扣优惠券', new_coupon: '新建优惠券', no_coupons: '还没有优惠券。', continue_send: '继续并发送',
  cp_off: '已停用', cp_expired: '已过期', cp_until: '至 {d}', cp_no_limit: '无期限', cp_uses: '已用 {u}/{m}', cp_used: '已用 {u} 次', cp_code: '代码', cp_value: '金额 (R$)', cp_valid: '有效期', days: '天',
  cp_max: '可使用次数', cp_unlimited: '不限', cp_disable: '停用此优惠券', cp_del_confirm: '删除此优惠券？', cp_need: '请填写代码和金额。', cp_dup: '已有相同代码的优惠券。',
  my_coupons: '我的优惠券', cp_client_code: '客户提供的代码', apply: '使用', cp_applied: '已使用优惠券 {c}。', cp_not_found: '未找到优惠券，请检查代码。',
  client_wa_q: '{n} 的 WhatsApp？', send_no_number: '在 WhatsApp 中选择', client_saved: '客户已保存。',
  import_title: '导入客户', import_sub: '数据只保存在本设备。重复的号码会合并为一个。', import_contacts: '从手机通讯录', import_contacts_sub: '可一次勾选多人', import_contacts_no: '此浏览器不支持（请在 Android 上使用 Chrome）',
  import_vcf: '通讯录文件 (.vcf)', import_vcf_sub: '在通讯录 App 中：导出 → .vcf 文件', import_csv: '表格 (Excel / Google Sheets)', import_csv_sub: '另存为 CSV：列为姓名、电话、城市', import_template: '下载模板表格',
  import_done: '新增 {a} 个，已存在 {m} 个，跳过 {s} 个', cont_sub: '建议、问题或合作', cont_mail: '官方邮箱', copy: '复制', cont_name: '您的姓名', cont_msg: '留言', cont_msg_ph: '尽管告诉我们！每条意见都有助于改进应用。',
  cont_note: '将打开邮件应用，并填好发往 contato@duriup.com.br 的内容', cont_send: '通过邮件发送', copied: '已复制！', fill_all: '请填写姓名和留言。',
  ct_sug: '建议', ct_bug: '问题', ct_par: '合作', ct_out: '其他' });
/* M2.3 (1128) — idioma do documento, OS/recibo, profissões, Mais igual SorteMax */
Object.assign(I18N.pt, { doc_lang: 'Idioma do documento', doc_lang_sub: 'Em que idioma {n} vai ler o PDF, o link e a mensagem? (a tela continua no seu idioma)', tap_item_fix: 'Toque no nome de um item para corrigir a tradução.', translate: 'Traduzir',
  n_items: '{n} itens prontos', my_items_only: 'só meus itens', copy_code: 'Copiar código', cp_share: 'Cupom {c} ({v}) de {b} no OrçaPix — mostre este código ao pedir o orçamento.',
  pt_names: 'Nome em português', pt_names_sub: 'O cliente vai ler em português. Escreva o nome destes itens uma vez — fica guardado.', no_br_phone: 'Este contato não tem número de celular do Brasil.', pick_number: 'Qual número?', mobile: 'celular', landline: 'fixo',
  add_prof: 'Adicionar profissão', other_prof: 'Outra profissão', prof_name: 'Nome da profissão', prof_name_ph: 'Ex.: Marido de aluguel', similar: 'Parecidas:', which_prof: 'Para qual trabalho é este orçamento?',
  prof_added: 'Itens de {p} adicionados.', prof_added_empty: '{p} adicionada. Crie seus itens em "Outro item".',
  os_what: 'Ordem de serviço: o que vai ser feito, quando e onde. Tem lista para marcar, fotos de antes e depois e a assinatura do cliente no fim.', rec_about: 'Recibo: comprova o dinheiro que você recebeu — sinal, restante ou total, com forma de pagamento e data.',
  from_approved: 'A partir de um orçamento aprovado', approve_first: 'Primeiro aprove um orçamento — ou comece em branco.', os_blank: 'Começar em branco', rec_blank: 'Recibo avulso (sem orçamento)',
  os_exec: 'Execução', os_address: 'Endereço do serviço', optional: 'opcional', os_checklist: 'Marque o que já foi feito', os_photos: 'Fotos (antes e depois)', before: 'Antes', after: 'Depois',
  os_done: 'Concluída em {d}', os_finish: 'Concluir e pegar assinatura', os_sign_sub: 'Peça para {n} assinar com o dedo.', os_confirm: 'Confirmar conclusão',
  rec_payment: 'Pagamento', rec_ref: 'Orçamento nº {n} · total {v}', rec_paid_before: 'já recebido {v}', rec_what: 'O que foi pago', rec_amount: 'Valor recebido (R$)', rec_method: 'Forma de pagamento', rec_left: 'Falta receber {v}', rec_settled: 'Tudo pago.', s_done: 'Concluída',
  sh_title: 'Indique o OrçaPix para um amigo', sh_sub: 'Para abrir o app, aponte a câmera do celular para o QR code:', sh_or: 'Ou envie o convite pelo WhatsApp ou outro app. Esta é a mensagem que seu amigo vai receber:', sh_copy: 'Copiar convite', sh_more: 'Outros apps',
  nt_title: 'Avisos de novidades', nt_sub: 'Quer saber quando sair uma versão nova do OrçaPix? Deixe seu e-mail uma vez só.', nt_btn: 'Quero avisos', nt_note: 'Opcional. Só avisos de novidades do app, sem spam. Para sair, escreva para contato@duriup.com.br.', nt_done: 'Pronto! Vamos te avisar das novidades.', nt_bad: 'E-mail inválido.',
  cont_form: 'Escrever um e-mail', channels: 'Nossos canais', fb_kit: 'Enviar opinião' });
Object.assign(I18N.en, { doc_lang: 'Document language', doc_lang_sub: 'In which language will {n} read the PDF, the link and the message? (the screen stays in your language)', tap_item_fix: 'Tap an item name to fix the translation.', translate: 'Translate',
  n_items: '{n} items ready', my_items_only: 'my items only', copy_code: 'Copy code', cp_share: 'Coupon {c} ({v}) from {b} on OrçaPix — show this code when asking for the quote.',
  pt_names: 'Name in Portuguese', pt_names_sub: 'Your client will read it in Portuguese. Write the name of these items once — it is saved.', no_br_phone: 'This contact has no Brazilian mobile number.', pick_number: 'Which number?', mobile: 'mobile', landline: 'landline',
  add_prof: 'Add trade', other_prof: 'Other trade', prof_name: 'Trade name', prof_name_ph: 'E.g.: Handyman', similar: 'Similar:', which_prof: 'What job is this quote for?',
  prof_added: 'Items for {p} added.', prof_added_empty: '{p} added. Create your items in "Other item".',
  os_what: 'Work order: what will be done, when and where. It has a checklist, before and after photos and the client\'s signature at the end.', rec_about: 'Receipt: proof of the money you received — deposit, balance or total, with payment method and date.',
  from_approved: 'From an approved quote', approve_first: 'Approve a quote first — or start blank.', os_blank: 'Start blank', rec_blank: 'Standalone receipt (no quote)',
  os_exec: 'Execution', os_address: 'Service address', optional: 'optional', os_checklist: 'Check what is already done', os_photos: 'Photos (before and after)', before: 'Before', after: 'After',
  os_done: 'Completed on {d}', os_finish: 'Finish and get signature', os_sign_sub: 'Ask {n} to sign with a finger.', os_confirm: 'Confirm completion',
  rec_payment: 'Payment', rec_ref: 'Quote no. {n} · total {v}', rec_paid_before: 'already received {v}', rec_what: 'What was paid', rec_amount: 'Amount received (R$)', rec_method: 'Payment method', rec_left: '{v} still to receive', rec_settled: 'All paid.', s_done: 'Completed',
  sh_title: 'Recommend OrçaPix to a friend', sh_sub: 'To open the app, point your phone camera at the QR code:', sh_or: 'Or send the invitation by WhatsApp or another app. This is the message your friend will get:', sh_copy: 'Copy invitation', sh_more: 'Other apps',
  nt_title: 'News alerts', nt_sub: 'Want to know when a new OrçaPix version comes out? Leave your email just once.', nt_btn: 'Notify me', nt_note: 'Optional. Only app news, no spam. To unsubscribe, write to contato@duriup.com.br.', nt_done: 'Done! We will let you know about news.', nt_bad: 'Invalid email.',
  cont_form: 'Write an email', channels: 'Our channels', fb_kit: 'Send feedback' });
Object.assign(I18N.es, { doc_lang: 'Idioma del documento', doc_lang_sub: '¿En qué idioma leerá {n} el PDF, el enlace y el mensaje? (la pantalla sigue en tu idioma)', tap_item_fix: 'Toca el nombre de un ítem para corregir la traducción.', translate: 'Traducir',
  n_items: '{n} ítems listos', my_items_only: 'solo mis ítems', copy_code: 'Copiar código', cp_share: 'Cupón {c} ({v}) de {b} en OrçaPix — muestra este código al pedir el presupuesto.',
  pt_names: 'Nombre en portugués', pt_names_sub: 'Tu cliente lo leerá en portugués. Escribe el nombre de estos ítems una vez — queda guardado.', no_br_phone: 'Este contacto no tiene número de celular de Brasil.', pick_number: '¿Qué número?', mobile: 'celular', landline: 'fijo',
  add_prof: 'Agregar oficio', other_prof: 'Otro oficio', prof_name: 'Nombre del oficio', prof_name_ph: 'Ej.: Manitas', similar: 'Parecidos:', which_prof: '¿Para qué trabajo es este presupuesto?',
  prof_added: 'Ítems de {p} agregados.', prof_added_empty: '{p} agregado. Crea tus ítems en "Otro ítem".',
  os_what: 'Orden de servicio: qué se va a hacer, cuándo y dónde. Tiene lista para marcar, fotos de antes y después y la firma del cliente al final.', rec_about: 'Recibo: comprueba el dinero que recibiste — seña, resto o total, con forma de pago y fecha.',
  from_approved: 'A partir de un presupuesto aprobado', approve_first: 'Primero aprueba un presupuesto — o empieza en blanco.', os_blank: 'Empezar en blanco', rec_blank: 'Recibo suelto (sin presupuesto)',
  os_exec: 'Ejecución', os_address: 'Dirección del servicio', optional: 'opcional', os_checklist: 'Marca lo que ya se hizo', os_photos: 'Fotos (antes y después)', before: 'Antes', after: 'Después',
  os_done: 'Concluida el {d}', os_finish: 'Concluir y pedir firma', os_sign_sub: 'Pide a {n} que firme con el dedo.', os_confirm: 'Confirmar conclusión',
  rec_payment: 'Pago', rec_ref: 'Presupuesto n.º {n} · total {v}', rec_paid_before: 'ya recibido {v}', rec_what: 'Qué se pagó', rec_amount: 'Valor recibido (R$)', rec_method: 'Forma de pago', rec_left: 'Falta recibir {v}', rec_settled: 'Todo pagado.', s_done: 'Concluida',
  sh_title: 'Recomienda OrçaPix a un amigo', sh_sub: 'Para abrir la app, apunta la cámara del celular al código QR:', sh_or: 'O envía la invitación por WhatsApp u otra app. Este es el mensaje que recibirá tu amigo:', sh_copy: 'Copiar invitación', sh_more: 'Otras apps',
  nt_title: 'Avisos de novedades', nt_sub: '¿Quieres saber cuándo salga una versión nueva de OrçaPix? Deja tu correo una sola vez.', nt_btn: 'Quiero avisos', nt_note: 'Opcional. Solo avisos de novedades de la app, sin spam. Para salir, escribe a contato@duriup.com.br.', nt_done: '¡Listo! Te avisaremos de las novedades.', nt_bad: 'Correo inválido.',
  cont_form: 'Escribir un correo', channels: 'Nuestros canales', fb_kit: 'Enviar opinión' });
Object.assign(I18N.ko, { doc_lang: '문서 언어', doc_lang_sub: '{n}님이 PDF, 링크, 메시지를 어떤 언어로 읽나요? (화면은 내 언어 그대로예요)', tap_item_fix: '품목 이름을 눌러 번역을 고치세요.', translate: '번역',
  n_items: '품목 {n}개 준비됨', my_items_only: '내 품목만', copy_code: '코드 복사', cp_share: 'OrçaPix 의 {b} 쿠폰 {c} ({v}) — 견적을 요청할 때 이 코드를 보여 주세요.',
  pt_names: '포르투갈어 이름', pt_names_sub: '고객은 포르투갈어로 읽어요. 이 품목들의 이름을 한 번만 적으세요. 저장돼요.', no_br_phone: '이 연락처에는 브라질 휴대폰 번호가 없어요.', pick_number: '어떤 번호인가요?', mobile: '휴대폰', landline: '일반전화',
  add_prof: '직업 추가', other_prof: '다른 직업', prof_name: '직업 이름', prof_name_ph: '예: 집수리 만능', similar: '비슷한 것:', which_prof: '이 견적서는 어떤 일인가요?',
  prof_added: '{p} 품목을 추가했어요.', prof_added_empty: '{p}을(를) 추가했어요. "다른 품목"에서 품목을 만드세요.',
  os_what: '작업 지시서: 무엇을 언제 어디서 할지 적어요. 체크 목록, 작업 전후 사진, 끝에 고객 서명이 있어요.', rec_about: '영수증: 받은 돈을 증명해요 — 선금, 잔금 또는 전액, 결제 방법과 날짜가 들어가요.',
  from_approved: '승인된 견적서로 만들기', approve_first: '먼저 견적서를 승인하세요. 아니면 빈 문서로 시작하세요.', os_blank: '빈 문서로 시작', rec_blank: '단독 영수증 (견적서 없이)',
  os_exec: '작업', os_address: '작업 주소', optional: '선택', os_checklist: '끝난 일을 체크하세요', os_photos: '사진 (작업 전후)', before: '작업 전', after: '작업 후',
  os_done: '{d} 완료', os_finish: '완료하고 서명 받기', os_sign_sub: '{n}님께 손가락으로 서명해 달라고 하세요.', os_confirm: '완료 확인',
  rec_payment: '결제', rec_ref: '견적서 {n}번 · 합계 {v}', rec_paid_before: '이미 받음 {v}', rec_what: '무엇을 결제했나요', rec_amount: '받은 금액 (R$)', rec_method: '결제 방법', rec_left: '받을 돈 {v}', rec_settled: '모두 결제됐어요.', s_done: '완료',
  sh_title: '친구에게 OrçaPix 를 알려 주세요', sh_sub: '앱을 열려면 휴대폰 카메라로 QR 코드를 비추세요:', sh_or: '또는 WhatsApp 이나 다른 앱으로 초대를 보내세요. 친구가 받을 메시지예요:', sh_copy: '초대 복사', sh_more: '다른 앱',
  nt_title: '새 소식 알림', nt_sub: 'OrçaPix 새 버전이 나오면 알려 드릴까요? 이메일을 한 번만 남기세요.', nt_btn: '알림 받기', nt_note: '선택 사항이에요. 앱 새 소식만 보내고 스팸은 없어요. 해지하려면 contato@duriup.com.br 로 써 주세요.', nt_done: '완료! 새 소식을 알려 드릴게요.', nt_bad: '이메일이 올바르지 않아요.',
  cont_form: '이메일 쓰기', channels: '공식 채널', fb_kit: '의견 보내기' });
Object.assign(I18N.zh, { doc_lang: '文件语言', doc_lang_sub: '{n} 将用哪种语言阅读 PDF、链接和消息？（界面仍用您的语言）', tap_item_fix: '点项目名称可修改翻译。', translate: '翻译',
  n_items: '已备好 {n} 个项目', my_items_only: '仅我的项目', copy_code: '复制代码', cp_share: 'OrçaPix 上 {b} 的优惠券 {c}（{v}）— 索取报价时出示此代码。',
  pt_names: '葡萄牙语名称', pt_names_sub: '客户会用葡萄牙语阅读。请为这些项目写一次名称，会被保存。', no_br_phone: '此联系人没有巴西手机号。', pick_number: '用哪个号码？', mobile: '手机', landline: '座机',
  add_prof: '添加行业', other_prof: '其他行业', prof_name: '行业名称', prof_name_ph: '例：万能维修工', similar: '相近：', which_prof: '这份报价单用于什么工作？',
  prof_added: '已添加 {p} 的项目。', prof_added_empty: '已添加 {p}。请在“其他项目”中创建项目。',
  os_what: '工单：要做什么、何时何地做。含勾选清单、前后照片，末尾有客户签名。', rec_about: '收据：证明您收到的款项——定金、余款或全款，含付款方式和日期。',
  from_approved: '从已批准的报价单创建', approve_first: '请先批准报价单，或从空白开始。', os_blank: '从空白开始', rec_blank: '独立收据（无报价单）',
  os_exec: '执行', os_address: '服务地址', optional: '可选', os_checklist: '勾选已完成的事项', os_photos: '照片（前后）', before: '之前', after: '之后',
  os_done: '{d} 完成', os_finish: '完成并获取签名', os_sign_sub: '请 {n} 用手指签名。', os_confirm: '确认完成',
  rec_payment: '付款', rec_ref: '报价单 {n} 号 · 总计 {v}', rec_paid_before: '已收 {v}', rec_what: '付的是什么', rec_amount: '收到金额 (R$)', rec_method: '付款方式', rec_left: '还需收款 {v}', rec_settled: '已全部付清。', s_done: '已完成',
  sh_title: '把 OrçaPix 推荐给朋友', sh_sub: '要打开应用，请用手机相机扫描二维码：', sh_or: '或通过 WhatsApp 或其他应用发送邀请。这是朋友会收到的消息：', sh_copy: '复制邀请', sh_more: '其他应用',
  nt_title: '新功能通知', nt_sub: '想在 OrçaPix 发布新版本时收到通知吗？只需留一次邮箱。', nt_btn: '我要通知', nt_note: '可选。只发应用新动态，没有垃圾邮件。如需退订，请写信至 contato@duriup.com.br。', nt_done: '好了！有新动态会通知您。', nt_bad: '邮箱无效。',
  cont_form: '写邮件', channels: '我们的渠道', fb_kit: '发送意见' });
Object.assign(I18N.pt, { today: 'Hoje' }); Object.assign(I18N.en, { today: 'Today' }); Object.assign(I18N.es, { today: 'Hoy' }); Object.assign(I18N.ko, { today: '오늘' }); Object.assign(I18N.zh, { today: '今天' });
/* M2.4: nome da última aba igual em todos os apps (kit 1.1) */
Object.assign(I18N.pt, { tab_more: 'Mais' }); Object.assign(I18N.es, { tab_more: 'Más' }); Object.assign(I18N.en, { tab_more: 'More' }); Object.assign(I18N.ko, { tab_more: '더 보기' }); Object.assign(I18N.zh, { tab_more: '更多' });
/* M2.5 (1128) — voltar, adicionar/remover item, detalhe do documento */
Object.assign(I18N.pt, { add_item_big: 'Adicionar item', search_item: 'Buscar item (ex.: tomada)', create_new_item: 'Criar item novo', create_q: 'Criar “{q}”', no_items_yet: 'Nenhum item ainda — crie o seu abaixo.',
  item_removed: 'Item removido', undo: 'Desfazer', item_hint: 'Toque no item ou em Editar para mudar preço e quantidade', del_item: 'Excluir item', continue_draft: 'Continuar orçamento nº {n} (rascunho)',
  d_items: 'Itens', d_history: 'O que aconteceu', d_responses: 'Ver respostas do cliente', d_edit: 'Editar', d_edit_v: 'Editar (vira versão {v}, mesmo link)', d_view_pdf: 'Ver documento (PDF)', d_delete: 'Excluir',
  d_delete_confirm: 'Excluir o documento nº {n}?', d_delete_sent: 'Ele já foi enviado: o link do cliente vai mostrar “Orçamento cancelado”.', doc_deleted: 'Documento nº {n} excluído' });
Object.assign(I18N.en, { add_item_big: 'Add item', search_item: 'Search item (e.g. outlet)', create_new_item: 'Create new item', create_q: 'Create “{q}”', no_items_yet: 'No items yet — create yours below.',
  item_removed: 'Item removed', undo: 'Undo', item_hint: 'Tap an item or Edit to change price and quantity', del_item: 'Delete item', continue_draft: 'Continue quote no. {n} (draft)',
  d_items: 'Items', d_history: 'What happened', d_responses: 'See client replies', d_edit: 'Edit', d_edit_v: 'Edit (becomes version {v}, same link)', d_view_pdf: 'View document (PDF)', d_delete: 'Delete',
  d_delete_confirm: 'Delete document no. {n}?', d_delete_sent: 'It was already sent: the client link will show “Quote canceled”.', doc_deleted: 'Document no. {n} deleted' });
Object.assign(I18N.es, { add_item_big: 'Agregar ítem', search_item: 'Buscar ítem (ej.: enchufe)', create_new_item: 'Crear ítem nuevo', create_q: 'Crear “{q}”', no_items_yet: 'Aún no hay ítems — crea el tuyo abajo.',
  item_removed: 'Ítem eliminado', undo: 'Deshacer', item_hint: 'Toca un ítem o Editar para cambiar precio y cantidad', del_item: 'Eliminar ítem', continue_draft: 'Continuar presupuesto n.º {n} (borrador)',
  d_items: 'Ítems', d_history: 'Qué pasó', d_responses: 'Ver respuestas del cliente', d_edit: 'Editar', d_edit_v: 'Editar (será la versión {v}, mismo enlace)', d_view_pdf: 'Ver documento (PDF)', d_delete: 'Eliminar',
  d_delete_confirm: '¿Eliminar el documento n.º {n}?', d_delete_sent: 'Ya fue enviado: el enlace del cliente mostrará “Presupuesto cancelado”.', doc_deleted: 'Documento n.º {n} eliminado' });
Object.assign(I18N.ko, { add_item_big: '품목 추가', search_item: '품목 찾기 (예: 콘센트)', create_new_item: '새 품목 만들기', create_q: '“{q}” 만들기', no_items_yet: '아직 품목이 없어요 — 아래에서 만드세요.',
  item_removed: '품목을 지웠어요', undo: '되돌리기', item_hint: '품목이나 수정을 누르면 가격·수량을 바꿔요', del_item: '품목 삭제', continue_draft: '견적서 nº {n} 이어서 쓰기 (임시 저장)',
  d_items: '품목', d_history: '진행 기록', d_responses: '고객 답 보기', d_edit: '수정', d_edit_v: '수정 (같은 링크로 {v}차본)', d_view_pdf: '문서 보기 (PDF)', d_delete: '삭제',
  d_delete_confirm: '문서 nº {n} 을 지울까요?', d_delete_sent: '이미 보낸 문서예요: 고객 링크에 “견적 취소”가 보여요.', doc_deleted: '문서 nº {n} 을 지웠어요' });
Object.assign(I18N.zh, { add_item_big: '添加项目', search_item: '搜索项目(例:插座)', create_new_item: '新建项目', create_q: '新建“{q}”', no_items_yet: '还没有项目 — 在下方新建。',
  item_removed: '已删除项目', undo: '撤销', item_hint: '点项目或「修改」可改价格和数量', del_item: '删除项目', continue_draft: '继续报价单 编号 {n}(草稿)',
  d_items: '项目', d_history: '进展记录', d_responses: '查看客户回复', d_edit: '修改', d_edit_v: '修改(同一链接的第 {v} 版)', d_view_pdf: '查看文件 (PDF)', d_delete: '删除',
  d_delete_confirm: '删除文件 编号 {n}?', d_delete_sent: '已经发送:客户链接会显示“报价已取消”。', doc_deleted: '已删除文件 编号 {n}' });
/* M2.6 (1128) — enviar: link primeiro, PDF opcional */
Object.assign(I18N.pt, { send_title: 'Enviar no WhatsApp', send_pdf_too: 'Enviar também o PDF', send_pdf_sub: 'O cliente abre o link direto, sem baixar nada. O PDF precisa ser baixado para abrir.', send_offline: 'Sem internet: vai a mensagem com os itens e o Pix copia e cola (sem link).' });
Object.assign(I18N.en, { send_title: 'Send on WhatsApp', send_pdf_too: 'Also send the PDF', send_pdf_sub: 'The client opens the link right away, no download. The PDF has to be downloaded to open.', send_offline: 'No internet: the message goes with the items and the Pix copy-and-paste code (no link).' });
Object.assign(I18N.es, { send_title: 'Enviar por WhatsApp', send_pdf_too: 'Enviar también el PDF', send_pdf_sub: 'El cliente abre el enlace al instante, sin descargar nada. El PDF hay que descargarlo para abrirlo.', send_offline: 'Sin internet: va el mensaje con los ítems y el Pix copia e cola (sin enlace).' });
Object.assign(I18N.ko, { send_title: 'WhatsApp 로 보내기', send_pdf_too: 'PDF 도 같이 보내기', send_pdf_sub: '고객은 링크를 누르면 내려받기 없이 바로 열려요. PDF 는 내려받아야 열려요.', send_offline: '인터넷이 없어요: 품목과 Pix 복사 코드를 담은 메시지로 보내요(링크 없음).' });
Object.assign(I18N.zh, { send_title: '通过 WhatsApp 发送', send_pdf_too: '同时发送 PDF', send_pdf_sub: '客户点链接即可直接打开,无需下载。PDF 需要下载后才能打开。', send_offline: '没有网络:发送含项目和 Pix 复制码的消息(无链接)。' });

/* M2.7 (1129) — novo sempre vazio, OS/recibo com propósito, contrato */
Object.assign(I18N.pt, { which_prof_q: 'Para qual serviço é este orçamento?', repeat_last: 'Repetir último orçamento deste cliente', repeated: 'Itens do último orçamento copiados',
  os_pick_title: 'Para qual trabalho?', os_why: 'Ordem de serviço: o papel para fazer, no local, um trabalho já aprovado (lista do que fazer, fotos e assinatura no fim).', os_none: 'Ainda não há orçamento aprovado.', os_quick: 'Sem orçamento (serviço rápido)', create_quote: 'Criar orçamento', signed_mark: 'contrato assinado',
  rec_why: 'Recibo: a prova de que você recebeu o dinheiro.', rec_from: 'Recebi de um orçamento', rec_from_sub: 'Sinal, saldo ou total — o que falta é calculado sozinho.', rec_loose: 'Recibo avulso (venda rápida)', rec_loose_sub: 'Sem orçamento: cliente, o que foi, valor e forma de pagamento.', rec_pick: 'De qual orçamento?', rec_none: 'Nenhum orçamento enviado ainda.',
  step_quote: 'Orçamento', step_date: 'Data', step_contract: 'Contrato', step_deposit: 'Sinal',
  both_signed: 'Contrato assinado pelos dois', send_deposit: 'Enviar Pix do sinal ({v})', see_contract_pdf: 'Ver contrato (PDF)', wait_client_sign: 'Aguardando a assinatura do cliente.', remind_wa: 'Lembrar no WhatsApp', att_client_signed: 'Assinou o contrato — falta a sua assinatura',
  my_sig: 'Minha assinatura', my_sig_sub: 'Desenhe uma vez; nos contratos é só tocar em "Assinar".', my_sig_draw: 'Desenhar minha assinatura', my_sig_redraw: 'Desenhar de novo', sign_saved_btn: 'Assinar com minha assinatura salva', save_sig_next: 'Salvar para os próximos contratos', sig_saved: 'Assinatura salva', sign_other: 'Assinar de outro jeito',
  cdata: 'Dados para contrato (opcional)', cdata_sub: 'Vão para o contrato já preenchidos — o cliente só confere e assina. Só saem do aparelho quando vocês fecharem o contrato.', real_name: 'Nome completo', doc_cpf_cnpj: 'CPF ou CNPJ', address: 'Endereço', bad_doc: 'CPF ou CNPJ inválido.' });
Object.assign(I18N.en, { which_prof_q: 'Which service is this quote for?', repeat_last: "Repeat this client's last quote", repeated: 'Items from the last quote copied',
  os_pick_title: 'For which job?', os_why: 'Work order: the sheet to do an approved job on site (checklist, photos and signature at the end).', os_none: 'No approved quote yet.', os_quick: 'Without a quote (quick job)', create_quote: 'Create quote', signed_mark: 'contract signed',
  rec_why: 'Receipt: proof that you received the money.', rec_from: 'Received from a quote', rec_from_sub: 'Deposit, balance or total — what is left is calculated for you.', rec_loose: 'Stand-alone receipt (quick sale)', rec_loose_sub: 'No quote: client, what it was, amount and payment method.', rec_pick: 'Which quote?', rec_none: 'No quote sent yet.',
  step_quote: 'Quote', step_date: 'Date', step_contract: 'Contract', step_deposit: 'Deposit',
  both_signed: 'Contract signed by both', send_deposit: 'Send deposit Pix ({v})', see_contract_pdf: 'View contract (PDF)', wait_client_sign: "Waiting for the client's signature.", remind_wa: 'Remind on WhatsApp', att_client_signed: 'Signed the contract — your signature is missing',
  my_sig: 'My signature', my_sig_sub: 'Draw it once; on contracts just tap "Sign".', my_sig_draw: 'Draw my signature', my_sig_redraw: 'Draw again', sign_saved_btn: 'Sign with my saved signature', save_sig_next: 'Save for next contracts', sig_saved: 'Signature saved', sign_other: 'Sign another way',
  cdata: 'Contract details (optional)', cdata_sub: 'They go into the contract already filled in — the client only checks and signs. They leave the phone only when you close the contract.', real_name: 'Full name', doc_cpf_cnpj: 'CPF or CNPJ', address: 'Address', bad_doc: 'Invalid CPF or CNPJ.' });
Object.assign(I18N.es, { which_prof_q: '¿Para qué servicio es este presupuesto?', repeat_last: 'Repetir el último presupuesto de este cliente', repeated: 'Ítems del último presupuesto copiados',
  os_pick_title: '¿Para qué trabajo?', os_why: 'Orden de servicio: la hoja para hacer en el lugar un trabajo ya aprobado (lista, fotos y firma al final).', os_none: 'Aún no hay presupuesto aprobado.', os_quick: 'Sin presupuesto (servicio rápido)', create_quote: 'Crear presupuesto', signed_mark: 'contrato firmado',
  rec_why: 'Recibo: la prueba de que recibiste el dinero.', rec_from: 'Recibí de un presupuesto', rec_from_sub: 'Anticipo, saldo o total — lo que falta se calcula solo.', rec_loose: 'Recibo suelto (venta rápida)', rec_loose_sub: 'Sin presupuesto: cliente, qué fue, valor y forma de pago.', rec_pick: '¿De qué presupuesto?', rec_none: 'Aún no hay presupuestos enviados.',
  step_quote: 'Presupuesto', step_date: 'Fecha', step_contract: 'Contrato', step_deposit: 'Anticipo',
  both_signed: 'Contrato firmado por los dos', send_deposit: 'Enviar Pix del anticipo ({v})', see_contract_pdf: 'Ver contrato (PDF)', wait_client_sign: 'Esperando la firma del cliente.', remind_wa: 'Recordar por WhatsApp', att_client_signed: 'Firmó el contrato — falta tu firma',
  my_sig: 'Mi firma', my_sig_sub: 'Dibújala una vez; en los contratos solo toca "Firmar".', my_sig_draw: 'Dibujar mi firma', my_sig_redraw: 'Dibujar de nuevo', sign_saved_btn: 'Firmar con mi firma guardada', save_sig_next: 'Guardar para los próximos contratos', sig_saved: 'Firma guardada', sign_other: 'Firmar de otra forma',
  cdata: 'Datos para el contrato (opcional)', cdata_sub: 'Van al contrato ya completos: el cliente solo revisa y firma. Solo salen del teléfono cuando cierran el contrato.', real_name: 'Nombre completo', doc_cpf_cnpj: 'CPF o CNPJ', address: 'Dirección', bad_doc: 'CPF o CNPJ inválido.' });
Object.assign(I18N.ko, { which_prof_q: '어떤 일의 견적을 만들까요?', repeat_last: '이 고객의 지난 견적 다시 쓰기', repeated: '지난 견적의 품목을 가져왔어요',
  os_pick_title: '어떤 일인가요?', os_why: '작업 지시서: 승인된 일을 현장에서 하기 위한 종이예요(할 일 목록·사진·끝날 때 서명).', os_none: '아직 승인된 견적이 없어요.', os_quick: '견적 없이 (간단한 일)', create_quote: '견적 만들기', signed_mark: '계약 서명됨',
  rec_why: '영수증: 돈을 받았다는 증명이에요.', rec_from: '견적에서 받은 돈', rec_from_sub: '선금·잔금·전액 — 남은 금액은 저절로 계산돼요.', rec_loose: '따로 영수증 (간단한 판매)', rec_loose_sub: '견적 없이: 고객·무엇·금액·받은 방법.', rec_pick: '어느 견적인가요?', rec_none: '아직 보낸 견적이 없어요.',
  step_quote: '견적', step_date: '날짜', step_contract: '계약', step_deposit: '선금',
  both_signed: '두 사람 모두 계약에 서명했어요', send_deposit: '선금 Pix 보내기 ({v})', see_contract_pdf: '계약서 보기 (PDF)', wait_client_sign: '고객 서명을 기다리고 있어요.', remind_wa: 'WhatsApp 으로 알려 주기', att_client_signed: '계약에 서명했어요 — 내 서명만 남았어요',
  my_sig: '내 서명', my_sig_sub: '한 번 그려 두면 계약 때 "서명" 만 누르면 돼요.', my_sig_draw: '내 서명 그리기', my_sig_redraw: '다시 그리기', sign_saved_btn: '저장한 서명으로 서명하기', save_sig_next: '다음 계약에도 쓰게 저장', sig_saved: '서명을 저장했어요', sign_other: '다른 서명으로',
  cdata: '계약용 정보 (선택)', cdata_sub: '계약서에 미리 채워져서 고객은 확인하고 서명만 해요. 계약할 때만 휴대폰 밖으로 나가요.', real_name: '실명', doc_cpf_cnpj: 'CPF 또는 CNPJ', address: '주소', bad_doc: 'CPF 나 CNPJ 가 맞지 않아요.' });
Object.assign(I18N.zh, { which_prof_q: '这份报价是哪项服务的？', repeat_last: '重复此客户的上一份报价', repeated: '已复制上一份报价的项目',
  os_pick_title: '哪项工作？', os_why: '工作单：在现场完成已批准工作的单子（待办清单、照片、完工签名）。', os_none: '还没有已批准的报价。', os_quick: '没有报价（快速服务）', create_quote: '新建报价', signed_mark: '合同已签',
  rec_why: '收据：证明你已收到款项。', rec_from: '来自某份报价的收款', rec_from_sub: '定金、余款或全款 — 剩余金额自动计算。', rec_loose: '单独收据（快速销售）', rec_loose_sub: '没有报价：客户、内容、金额和付款方式。', rec_pick: '哪份报价？', rec_none: '还没有已发送的报价。',
  step_quote: '报价', step_date: '日期', step_contract: '合同', step_deposit: '定金',
  both_signed: '双方已签署合同', send_deposit: '发送定金 Pix（{v}）', see_contract_pdf: '查看合同 (PDF)', wait_client_sign: '正在等待客户签名。', remind_wa: '用 WhatsApp 提醒', att_client_signed: '已签合同 — 只差你的签名',
  my_sig: '我的签名', my_sig_sub: '画一次即可，签合同时只需点“签名”。', my_sig_draw: '画我的签名', my_sig_redraw: '重新画', sign_saved_btn: '用保存的签名签署', save_sig_next: '保存给以后的合同用', sig_saved: '签名已保存', sign_other: '换一种方式签',
  cdata: '合同信息（可选）', cdata_sub: '会预先填进合同，客户只需核对并签名。只有在签合同时才会离开手机。', real_name: '全名', doc_cpf_cnpj: 'CPF 或 CNPJ', address: '地址', bad_doc: 'CPF 或 CNPJ 不正确。' });

/* M2.8 (1130) — voltar, avisos depois de cada ação, sino, recibo rápido, sem contrato */
Object.assign(I18N.pt, { exit_again: 'Toque de novo para sair', retry: 'Tentar de novo', cancel: 'Cancelar', delete: 'Excluir', restore_btn: 'Restaurar',
  err_offline: 'Sem internet. Confira a conexão.', err_rate: 'Muitas tentativas. Espere um pouco.', err_server: 'O servidor não respondeu. Tente de novo.', err_refused: 'Não deu certo. Tente de novo.', err_net: 'Falha na conexão. Tente de novo.',
  t_sent: 'WhatsApp aberto — toque em Enviar lá para {c} receber', t_sent_v: 'WhatsApp aberto (versão {v}) — toque em Enviar lá para {c} receber', t_doc_saved: '{k} nº {n} salvo', t_draft: 'Rascunho nº {n} salvo — continue pelo Início', t_dup: 'Cópia criada — nº {n}', t_new_from: '{k} nº {n} criado',
  t_discarded: 'Rascunho descartado', t_canceled: 'Orçamento nº {n} cancelado', t_sched: 'Data enviada para {c}', t_charge: 'Cobrança de {v} pronta no WhatsApp', t_wa_ready: 'Mensagem pronta no WhatsApp', t_dep_paid: 'Sinal marcado como recebido',
  t_pdf_saved: 'PDF baixado: {f}', t_pdf_shared: 'PDF compartilhado', t_logo: 'Logo salvo', t_logo_off: 'Logo removido', t_cp_saved: 'Cupom {c} salvo', t_cp_del: 'Cupom {c} apagado', t_backup: 'Cópia de segurança baixada ({n} documentos)', t_restored: '{n} documentos restaurados', import_fail: 'Não foi possível ler os contatos.',
  avisos: 'Avisos', mark_all_read: 'Marcar tudo como lido', t_all_read: 'Tudo marcado como lido', av_clear_all: 'Limpar tudo', av_clear_ask: 'Apagar todos os avisos? Os orçamentos e as respostas continuam guardados.', av_removed: 'Aviso removido', av_cleared: 'Avisos apagados', av_del: 'Apagar aviso', push_test_bad2: 'O aviso não saiu.', push_why_sub: 'Este celular não está mais inscrito — toque em Ativar avisos de novo.', push_why_srv: 'Problema no servidor de avisos — tente mais tarde.', push_why_rate: 'Muitos testes seguidos — espere uma hora.', push_why_other: 'Código {s}.', no_avisos: 'Nenhum aviso ainda. Quando o cliente abrir, responder ou assinar, aparece aqui.',
  push_card_t: 'Quer ser avisado quando o cliente responder?', push_activate: 'Ativar avisos', push_off_row: 'Avisos desligados — ative para saber na hora', push_on_row: 'Avisos ligados neste celular', push_test: 'Testar aviso',
  push_test_sent: 'Aviso de teste enviado — olhe no topo do celular', push_test_bad: 'O aviso não saiu ({s}). Ative de novo.', push_later_t: 'Dá para ativar depois em Mais', push_ios_hint: 'Para receber avisos no iPhone, adicione o OrçaPix à Tela de Início.', push_ios_reason: 'Assim você também recebe avisos quando o cliente responder.',
  quick_rec: 'Recibo rápido', t_quick_rec: 'Recibo novo — sem orçamento',
  no_contract: 'Sem contrato', no_contract_sub: 'Serviço simples: o cliente vai direto ao Pix do sinal.', skip_contract: 'Pular contrato (serviço simples)', skip_contract_q: 'Seguir sem contrato? O cliente vai direto ao Pix do sinal e a página dele mostra "Sem contrato".', skip_contract_ok: 'Seguir sem contrato', t_skipped: 'Sem contrato — já pode cobrar o sinal', h_nocontract: 'Seguiu sem contrato' });
Object.assign(I18N.en, { exit_again: 'Tap again to exit', retry: 'Try again', cancel: 'Cancel', delete: 'Delete', restore_btn: 'Restore',
  err_offline: 'No internet. Check your connection.', err_rate: 'Too many attempts. Wait a moment.', err_server: 'The server did not answer. Try again.', err_refused: 'That did not work. Try again.', err_net: 'Connection failed. Try again.',
  t_sent: 'WhatsApp opened — tap Send there so {c} gets it', t_sent_v: 'WhatsApp opened (version {v}) — tap Send there so {c} gets it', t_doc_saved: '{k} no. {n} saved', t_draft: 'Draft no. {n} saved — continue from Home', t_dup: 'Copy created — no. {n}', t_new_from: '{k} no. {n} created',
  t_discarded: 'Draft discarded', t_canceled: 'Quote no. {n} canceled', t_sched: 'Date sent to {c}', t_charge: 'Charge of {v} ready on WhatsApp', t_wa_ready: 'Message ready on WhatsApp', t_dep_paid: 'Deposit marked as received',
  t_pdf_saved: 'PDF downloaded: {f}', t_pdf_shared: 'PDF shared', t_logo: 'Logo saved', t_logo_off: 'Logo removed', t_cp_saved: 'Coupon {c} saved', t_cp_del: 'Coupon {c} deleted', t_backup: 'Backup downloaded ({n} documents)', t_restored: '{n} documents restored', import_fail: 'Could not read the contacts.',
  avisos: 'Alerts', mark_all_read: 'Mark all as read', t_all_read: 'All marked as read', av_clear_all: 'Clear all', av_clear_ask: 'Delete all alerts? Quotes and replies stay saved.', av_removed: 'Alert removed', av_cleared: 'Alerts cleared', av_del: 'Delete alert', push_test_bad2: 'The alert did not go out.', push_why_sub: 'This phone is no longer subscribed — tap Turn on alerts again.', push_why_srv: 'Problem on the alert server — try later.', push_why_rate: 'Too many tests in a row — wait an hour.', push_why_other: 'Code {s}.', no_avisos: 'No alerts yet. When the client opens, replies or signs, it shows up here.',
  push_card_t: 'Want to be alerted when the client replies?', push_activate: 'Turn on alerts', push_off_row: 'Alerts off — turn on to know right away', push_on_row: 'Alerts on for this phone', push_test: 'Test alert',
  push_test_sent: 'Test alert sent — look at the top of your phone', push_test_bad: 'The alert did not go out ({s}). Turn it on again.', push_later_t: 'You can turn it on later in More', push_ios_hint: 'To get alerts on iPhone, add OrçaPix to the Home Screen.', push_ios_reason: 'That way you also get alerts when the client replies.',
  quick_rec: 'Quick receipt', t_quick_rec: 'New receipt — no quote',
  no_contract: 'No contract', no_contract_sub: 'Simple job: the client goes straight to the deposit Pix.', skip_contract: 'Skip contract (simple job)', skip_contract_q: 'Continue without a contract? The client goes straight to the deposit Pix and their page shows "No contract".', skip_contract_ok: 'Continue without contract', t_skipped: 'No contract — you can charge the deposit now', h_nocontract: 'Continued without contract' });
Object.assign(I18N.es, { exit_again: 'Toca de nuevo para salir', retry: 'Intentar de nuevo', cancel: 'Cancelar', delete: 'Eliminar', restore_btn: 'Restaurar',
  err_offline: 'Sin internet. Revisa la conexión.', err_rate: 'Demasiados intentos. Espera un poco.', err_server: 'El servidor no respondió. Inténtalo de nuevo.', err_refused: 'No funcionó. Inténtalo de nuevo.', err_net: 'Falló la conexión. Inténtalo de nuevo.',
  t_sent: 'WhatsApp abierto — toca Enviar allí para que {c} lo reciba', t_sent_v: 'WhatsApp abierto (versión {v}) — toca Enviar allí para que {c} lo reciba', t_doc_saved: '{k} n.º {n} guardado', t_draft: 'Borrador n.º {n} guardado — sigue desde Inicio', t_dup: 'Copia creada — n.º {n}', t_new_from: '{k} n.º {n} creado',
  t_discarded: 'Borrador descartado', t_canceled: 'Presupuesto n.º {n} cancelado', t_sched: 'Fecha enviada a {c}', t_charge: 'Cobro de {v} listo en WhatsApp', t_wa_ready: 'Mensaje listo en WhatsApp', t_dep_paid: 'Anticipo marcado como recibido',
  t_pdf_saved: 'PDF descargado: {f}', t_pdf_shared: 'PDF compartido', t_logo: 'Logo guardado', t_logo_off: 'Logo quitado', t_cp_saved: 'Cupón {c} guardado', t_cp_del: 'Cupón {c} borrado', t_backup: 'Copia de seguridad descargada ({n} documentos)', t_restored: '{n} documentos restaurados', import_fail: 'No se pudieron leer los contactos.',
  avisos: 'Avisos', mark_all_read: 'Marcar todo como leído', t_all_read: 'Todo marcado como leído', av_clear_all: 'Borrar todo', av_clear_ask: '¿Borrar todos los avisos? Los presupuestos y las respuestas siguen guardados.', av_removed: 'Aviso borrado', av_cleared: 'Avisos borrados', av_del: 'Borrar aviso', push_test_bad2: 'El aviso no salió.', push_why_sub: 'Este teléfono ya no está suscrito — toca Activar avisos de nuevo.', push_why_srv: 'Problema en el servidor de avisos — inténtalo más tarde.', push_why_rate: 'Demasiadas pruebas seguidas — espera una hora.', push_why_other: 'Código {s}.', no_avisos: 'Aún no hay avisos. Cuando el cliente abra, responda o firme, aparecerá aquí.',
  push_card_t: '¿Quieres que te avisemos cuando el cliente responda?', push_activate: 'Activar avisos', push_off_row: 'Avisos apagados — actívalos para saber al momento', push_on_row: 'Avisos activados en este teléfono', push_test: 'Probar aviso',
  push_test_sent: 'Aviso de prueba enviado — mira arriba del teléfono', push_test_bad: 'El aviso no salió ({s}). Actívalo de nuevo.', push_later_t: 'Puedes activarlo luego en Más', push_ios_hint: 'Para recibir avisos en iPhone, agrega OrçaPix a la pantalla de inicio.', push_ios_reason: 'Así también recibes avisos cuando el cliente responda.',
  quick_rec: 'Recibo rápido', t_quick_rec: 'Recibo nuevo — sin presupuesto',
  no_contract: 'Sin contrato', no_contract_sub: 'Servicio simple: el cliente va directo al Pix del anticipo.', skip_contract: 'Saltar contrato (servicio simple)', skip_contract_q: '¿Seguir sin contrato? El cliente va directo al Pix del anticipo y su página muestra "Sin contrato".', skip_contract_ok: 'Seguir sin contrato', t_skipped: 'Sin contrato — ya puedes cobrar el anticipo', h_nocontract: 'Siguió sin contrato' });
Object.assign(I18N.ko, { exit_again: '한 번 더 누르면 나가요', retry: '다시 해 보기', cancel: '취소', delete: '삭제', restore_btn: '되살리기',
  err_offline: '인터넷이 안 돼요. 연결을 확인해 주세요.', err_rate: '시도가 너무 많아요. 잠시 기다려 주세요.', err_server: '서버가 답하지 않아요. 다시 해 보세요.', err_refused: '잘 안 됐어요. 다시 해 보세요.', err_net: '연결에 실패했어요. 다시 해 보세요.',
  t_sent: 'WhatsApp 을 열었어요 — 거기서 보내기를 눌러야 {c} 님에게 가요', t_sent_v: 'WhatsApp 을 열었어요({v}차) — 거기서 보내기를 눌러야 {c} 님에게 가요', t_doc_saved: '{k} {n}번 저장됨', t_draft: '초안 {n}번 저장됨 — 처음 화면에서 이어 쓰기', t_dup: '복제했어요 — {n}번', t_new_from: '{k} {n}번 만들었어요',
  t_discarded: '초안을 버렸어요', t_canceled: '견적 {n}번 취소됨', t_sched: '{c} 님께 날짜를 보냈어요', t_charge: '{v} 청구 메시지가 WhatsApp 에 준비됐어요', t_wa_ready: 'WhatsApp 에 메시지가 준비됐어요', t_dep_paid: '선금 받음으로 표시했어요',
  t_pdf_saved: 'PDF 내려받음: {f}', t_pdf_shared: 'PDF 를 공유했어요', t_logo: '로고 저장됨', t_logo_off: '로고를 뺐어요', t_cp_saved: '쿠폰 {c} 저장됨', t_cp_del: '쿠폰 {c} 지움', t_backup: '백업 파일을 내려받았어요 (문서 {n}개)', t_restored: '문서 {n}개를 되살렸어요', import_fail: '연락처를 읽지 못했어요.',
  avisos: '알림', mark_all_read: '모두 읽음으로', t_all_read: '모두 읽음으로 표시했어요', av_clear_all: '모두 지우기', av_clear_ask: '알림을 모두 지울까요? 견적서와 답은 그대로 남아요.', av_removed: '알림을 지웠어요', av_cleared: '알림을 모두 지웠어요', av_del: '알림 지우기', push_test_bad2: '알림이 나가지 않았어요.', push_why_sub: '이 휴대폰 알림 등록이 끊겼어요 — 알림 켜기를 다시 눌러 주세요.', push_why_srv: '알림 서버 문제예요 — 나중에 다시 해 주세요.', push_why_rate: '시험을 너무 많이 했어요 — 한 시간 뒤에 해 주세요.', push_why_other: '코드 {s}.', no_avisos: '아직 알림이 없어요. 고객이 열거나 답하거나 서명하면 여기에 보여요.',
  push_card_t: '고객이 답하면 알려 드릴까요?', push_activate: '알림 켜기', push_off_row: '알림 꺼짐 — 켜면 바로 알 수 있어요', push_on_row: '이 휴대폰에 알림이 켜져 있어요', push_test: '알림 시험',
  push_test_sent: '시험 알림을 보냈어요 — 휴대폰 위쪽을 보세요', push_test_bad: '알림이 나가지 않았어요({s}). 다시 켜 주세요.', push_later_t: '나중에 Mais 에서 켤 수 있어요', push_ios_hint: '아이폰에서 알림을 받으려면 OrçaPix 를 홈 화면에 추가하세요.', push_ios_reason: '그러면 고객이 답할 때 알림도 받을 수 있어요.',
  quick_rec: '빠른 영수증', t_quick_rec: '새 영수증 — 견적 없이',
  no_contract: '계약 없음', no_contract_sub: '간단한 일: 고객이 바로 선금 Pix 로 가요.', skip_contract: '계약 건너뛰기 (간단한 일)', skip_contract_q: '계약 없이 진행할까요? 고객은 바로 선금 Pix 로 가고, 고객 화면에 "계약 없음" 이 보여요.', skip_contract_ok: '계약 없이 진행', t_skipped: '계약 없음 — 이제 선금을 청구할 수 있어요', h_nocontract: '계약 없이 진행함' });
Object.assign(I18N.zh, { exit_again: '再按一次退出', retry: '重试', cancel: '取消', delete: '删除', restore_btn: '恢复',
  err_offline: '没有网络。请检查连接。', err_rate: '尝试次数太多。请稍等。', err_server: '服务器没有响应。请重试。', err_refused: '没有成功。请重试。', err_net: '连接失败。请重试。',
  t_sent: '已打开 WhatsApp — 在那里点“发送”，{c} 才会收到', t_sent_v: '已打开 WhatsApp（第 {v} 版）— 在那里点“发送”，{c} 才会收到', t_doc_saved: '{k} 第 {n} 号已保存', t_draft: '草稿 第 {n} 号已保存 — 可在首页继续', t_dup: '已复制 — 第 {n} 号', t_new_from: '已创建{k} 第 {n} 号',
  t_discarded: '草稿已丢弃', t_canceled: '报价 第 {n} 号已取消', t_sched: '日期已发送给 {c}', t_charge: '{v} 收款消息已在 WhatsApp 准备好', t_wa_ready: '消息已在 WhatsApp 准备好', t_dep_paid: '定金已标记为收到',
  t_pdf_saved: 'PDF 已下载：{f}', t_pdf_shared: 'PDF 已分享', t_logo: '标志已保存', t_logo_off: '标志已移除', t_cp_saved: '优惠码 {c} 已保存', t_cp_del: '优惠码 {c} 已删除', t_backup: '备份已下载（{n} 份文件）', t_restored: '已恢复 {n} 份文件', import_fail: '无法读取联系人。',
  avisos: '提醒', mark_all_read: '全部标为已读', t_all_read: '已全部标为已读', av_clear_all: '全部清除', av_clear_ask: '删除所有提醒？报价单和回复仍会保留。', av_removed: '已删除提醒', av_cleared: '已清除所有提醒', av_del: '删除提醒', push_test_bad2: '提醒没有发出。', push_why_sub: '这台手机的提醒登记已失效 — 请再点一次“开启提醒”。', push_why_srv: '提醒服务器出了问题 — 请稍后再试。', push_why_rate: '连续测试太多次 — 请一小时后再试。', push_why_other: '代码 {s}。', no_avisos: '还没有提醒。客户打开、回复或签名时会显示在这里。',
  push_card_t: '客户回复时要通知你吗？', push_activate: '开启提醒', push_off_row: '提醒已关闭 — 开启后可第一时间知道', push_on_row: '这台手机已开启提醒', push_test: '测试提醒',
  push_test_sent: '测试提醒已发送 — 请看手机顶部', push_test_bad: '提醒没有发出（{s}）。请重新开启。', push_later_t: '以后可以在“更多”里开启', push_ios_hint: '要在 iPhone 上收到提醒，请把 OrçaPix 添加到主屏幕。', push_ios_reason: '这样客户回复时你也能收到提醒。',
  quick_rec: '快速收据', t_quick_rec: '新收据 — 不需要报价',
  no_contract: '不签合同', no_contract_sub: '简单工作：客户直接去付定金 Pix。', skip_contract: '跳过合同（简单工作）', skip_contract_q: '不签合同继续吗？客户会直接去付定金 Pix，客户页面显示“不签合同”。', skip_contract_ok: '不签合同继续', t_skipped: '不签合同 — 现在可以收定金了', h_nocontract: '未签合同继续' });

/* M2.9 (1130) — Cobrança Pix x Recibo, confirmar recebimento, alterações do cliente, contrato (editar, completo), Atualizar */
Object.assign(I18N.pt, { k_cob: 'Cobrança Pix', rc_title: 'Já recebeu o dinheiro?', rc_yes: 'Sim, já recebi', rc_yes_sub: 'Faz o recibo (PAGO) para mandar ao cliente.', rc_no: 'Ainda não — cobrar agora', rc_no_sub: 'Manda o valor com Pix QR e o passo a passo para o cliente pagar.',
  t_new_cob: 'Cobrança nova — o cliente paga pelo Pix', cob_why: 'Cobrança Pix: o cliente vê o valor, o QR e como pagar. Só vira "Pago" quando você confere no banco e confirma.',
  s_to_receive: 'A receber', s_claimed: 'Cliente diz que pagou', att_claimed: 'Diz que pagou — confira no seu banco', att_claimed_dep: 'Diz que pagou o sinal — confira no seu banco', att_to_receive: 'A receber {v}',
  confirm_rec: 'Confirmar recebimento', confirm_rec_q: 'O dinheiro ({v}) de {n} já entrou na sua conta? Só confirme depois de ver no banco.', confirm_dep_q: 'O sinal ({v}) de {n} já entrou na sua conta? Só confirme depois de ver no banco.',
  t_cob_paid: 'Recebimento confirmado — recibo feito', cob_done: 'Recebido e confirmado por você. O cliente vê o recibo no link.', see_receipt: 'Ver recibo',
  claimed_line: '{n} diz que pagou — confira no seu banco antes de confirmar.', claimed_dep_line: '{n} diz que pagou o sinal ({v}) — confira no seu banco.', cob_wait: 'Esperando o pagamento do cliente.', cob_note: 'O Pix cai direto na sua conta. O OrçaPix não vê o seu banco: confirme você mesmo quando o dinheiro entrar.',
  preview_txt: 'Pré-visualizar', pdf_txt: 'PDF', t_news0: 'Nenhuma resposta nova', t_news1: '1 resposta nova', t_newsN: '{n} respostas novas',
  qty_changes: 'Quantidade mudada', qty_from_to: '{a} → {b}', q_apply: 'Aceitar alterações → versão {v} ({t})', q_adjust: 'Ajustar e enviar',
  edit_contract: 'Editar contrato', creq_title: '{n} pediu mudança no contrato', cw_data: 'Data', cw_prazo: 'Prazo', cw_pagamento: 'Pagamento', cw_outro: 'Outro',
  contract_full: 'Contrato assinado pelos dois', signed_at: 'assinou em {d}', extra_terms: 'Combinado a mais (opcional)', extra_terms_ph: 'Ex.: o cliente deixa o local liberado às 8h',
  edit_unsign: 'Ao mandar a nova versão, as assinaturas são desfeitas e os dois assinam de novo.', edit_unsign_q: 'O contrato já foi assinado. Mandar nova versão desfaz as assinaturas — os dois assinam de novo. Continuar?', send_contract_v: 'Enviar nova versão',
  t_contract_v: 'Contrato v{v} enviado para {c}', h_contract_v: 'Contrato v{v} enviado', r_pago: 'Já paguei', r_contrato: 'Pediu mudança no contrato' });
Object.assign(I18N.en, { k_cob: 'Pix payment request', rc_title: 'Have you received the money?', rc_yes: 'Yes, I already got it', rc_yes_sub: 'Makes the receipt (PAID) to send to the client.', rc_no: 'Not yet — charge now', rc_no_sub: 'Sends the amount with a Pix QR and steps for the client to pay.',
  t_new_cob: 'New payment request — the client pays by Pix', cob_why: 'Pix payment request: the client sees the amount, the QR and how to pay. It becomes "Paid" only when you check your bank and confirm.',
  s_to_receive: 'To receive', s_claimed: 'Client says they paid', att_claimed: 'Says they paid — check your bank', att_claimed_dep: 'Says they paid the deposit — check your bank', att_to_receive: 'To receive {v}',
  confirm_rec: 'Confirm payment received', confirm_rec_q: 'Has the money ({v}) from {n} reached your account? Only confirm after seeing it in your bank.', confirm_dep_q: 'Has the deposit ({v}) from {n} reached your account? Only confirm after seeing it in your bank.',
  t_cob_paid: 'Payment confirmed — receipt made', cob_done: 'Received and confirmed by you. The client sees the receipt on the link.', see_receipt: 'See receipt',
  claimed_line: '{n} says they paid — check your bank before confirming.', claimed_dep_line: '{n} says they paid the deposit ({v}) — check your bank.', cob_wait: 'Waiting for the client to pay.', cob_note: 'Pix goes straight to your account. OrçaPix cannot see your bank: confirm yourself when the money arrives.',
  preview_txt: 'Preview', pdf_txt: 'PDF', t_news0: 'No new replies', t_news1: '1 new reply', t_newsN: '{n} new replies',
  qty_changes: 'Quantity changed', qty_from_to: '{a} → {b}', q_apply: 'Accept changes → version {v} ({t})', q_adjust: 'Adjust and send',
  edit_contract: 'Edit contract', creq_title: '{n} asked to change the contract', cw_data: 'Date', cw_prazo: 'Duration', cw_pagamento: 'Payment', cw_outro: 'Other',
  contract_full: 'Contract signed by both', signed_at: 'signed on {d}', extra_terms: 'Also agreed (optional)', extra_terms_ph: 'E.g. the client leaves the place open at 8 am',
  edit_unsign: 'Sending the new version undoes the signatures and both sign again.', edit_unsign_q: 'The contract is already signed. Sending a new version undoes the signatures — both sign again. Continue?', send_contract_v: 'Send new version',
  t_contract_v: 'Contract v{v} sent to {c}', h_contract_v: 'Contract v{v} sent', r_pago: 'I have paid', r_contrato: 'Asked to change the contract' });
Object.assign(I18N.es, { k_cob: 'Cobro Pix', rc_title: '¿Ya recibiste el dinero?', rc_yes: 'Sí, ya lo recibí', rc_yes_sub: 'Hace el recibo (PAGADO) para enviar al cliente.', rc_no: 'Todavía no — cobrar ahora', rc_no_sub: 'Envía el valor con QR Pix y el paso a paso para que el cliente pague.',
  t_new_cob: 'Cobro nuevo — el cliente paga por Pix', cob_why: 'Cobro Pix: el cliente ve el valor, el QR y cómo pagar. Solo pasa a "Pagado" cuando revisas tu banco y confirmas.',
  s_to_receive: 'Por cobrar', s_claimed: 'El cliente dice que pagó', att_claimed: 'Dice que pagó — revisa tu banco', att_claimed_dep: 'Dice que pagó el anticipo — revisa tu banco', att_to_receive: 'Por cobrar {v}',
  confirm_rec: 'Confirmar recibido', confirm_rec_q: '¿El dinero ({v}) de {n} ya entró en tu cuenta? Confirma solo después de verlo en el banco.', confirm_dep_q: '¿El anticipo ({v}) de {n} ya entró en tu cuenta? Confirma solo después de verlo en el banco.',
  t_cob_paid: 'Cobro confirmado — recibo hecho', cob_done: 'Recibido y confirmado por ti. El cliente ve el recibo en el enlace.', see_receipt: 'Ver recibo',
  claimed_line: '{n} dice que pagó — revisa tu banco antes de confirmar.', claimed_dep_line: '{n} dice que pagó el anticipo ({v}) — revisa tu banco.', cob_wait: 'Esperando el pago del cliente.', cob_note: 'El Pix llega directo a tu cuenta. OrçaPix no ve tu banco: confirma tú cuando entre el dinero.',
  preview_txt: 'Vista previa', pdf_txt: 'PDF', t_news0: 'No hay respuestas nuevas', t_news1: '1 respuesta nueva', t_newsN: '{n} respuestas nuevas',
  qty_changes: 'Cantidad cambiada', qty_from_to: '{a} → {b}', q_apply: 'Aceptar cambios → versión {v} ({t})', q_adjust: 'Ajustar y enviar',
  edit_contract: 'Editar contrato', creq_title: '{n} pidió cambiar el contrato', cw_data: 'Fecha', cw_prazo: 'Plazo', cw_pagamento: 'Pago', cw_outro: 'Otro',
  contract_full: 'Contrato firmado por los dos', signed_at: 'firmó el {d}', extra_terms: 'Acordado además (opcional)', extra_terms_ph: 'Ej.: el cliente deja el lugar libre a las 8 h',
  edit_unsign: 'Al enviar la nueva versión, las firmas se deshacen y los dos firman de nuevo.', edit_unsign_q: 'El contrato ya está firmado. Enviar una nueva versión deshace las firmas — los dos firman de nuevo. ¿Continuar?', send_contract_v: 'Enviar nueva versión',
  t_contract_v: 'Contrato v{v} enviado a {c}', h_contract_v: 'Contrato v{v} enviado', r_pago: 'Ya pagué', r_contrato: 'Pidió cambiar el contrato' });
Object.assign(I18N.ko, { k_cob: 'Pix 청구서', rc_title: '돈을 이미 받으셨나요?', rc_yes: '네, 받았어요', rc_yes_sub: '손님에게 보낼 영수증(받음)을 만들어요.', rc_no: '아직이요 — 지금 청구하기', rc_no_sub: '금액과 Pix QR, 내는 방법을 손님에게 보내요.',
  t_new_cob: '새 청구서 — 손님이 Pix 로 내요', cob_why: 'Pix 청구서: 손님은 금액·QR·내는 방법을 봐요. 은행에서 확인하고 직접 확정해야 "받음"이 돼요.',
  s_to_receive: '받을 돈', s_claimed: '손님이 냈다고 함', att_claimed: '냈다고 해요 — 은행에서 확인하세요', att_claimed_dep: '선금을 냈다고 해요 — 은행에서 확인하세요', att_to_receive: '받을 돈 {v}',
  confirm_rec: '받은 것 확인', confirm_rec_q: '{n} 님의 돈({v})이 계좌에 들어왔나요? 은행에서 본 뒤에만 확인하세요.', confirm_dep_q: '{n} 님의 선금({v})이 계좌에 들어왔나요? 은행에서 본 뒤에만 확인하세요.',
  t_cob_paid: '받은 것 확인 — 영수증을 만들었어요', cob_done: '받았고 직접 확인했어요. 손님은 링크에서 영수증을 봐요.', see_receipt: '영수증 보기',
  claimed_line: '{n} 님이 냈다고 해요 — 확인 전에 은행을 보세요.', claimed_dep_line: '{n} 님이 선금({v})을 냈다고 해요 — 은행을 보세요.', cob_wait: '손님이 내기를 기다리는 중이에요.', cob_note: 'Pix 는 바로 내 계좌로 들어와요. OrçaPix 는 은행을 볼 수 없어서, 돈이 들어오면 직접 확인해 주세요.',
  preview_txt: '미리 보기', pdf_txt: 'PDF', t_news0: '새 답이 없어요', t_news1: '새 답 1개', t_newsN: '새 답 {n}개',
  qty_changes: '수량 바뀜', qty_from_to: '{a} → {b}', q_apply: '바꾼 대로 받기 → {v}차 ({t})', q_adjust: '고쳐서 보내기',
  edit_contract: '계약서 고치기', creq_title: '{n} 님이 계약서를 바꿔 달라고 해요', cw_data: '날짜', cw_prazo: '기간', cw_pagamento: '결제', cw_outro: '기타',
  contract_full: '두 사람 모두 서명한 계약서', signed_at: '{d} 서명', extra_terms: '그 밖에 정한 것 (선택)', extra_terms_ph: '예: 손님이 8시에 현장을 열어 둠',
  edit_unsign: '새 판을 보내면 서명이 풀리고 두 사람이 다시 서명해요.', edit_unsign_q: '이미 서명한 계약서예요. 새 판을 보내면 서명이 풀려 두 사람이 다시 서명해요. 계속할까요?', send_contract_v: '새 판 보내기',
  t_contract_v: '계약서 {v}판을 {c} 님께 보냈어요', h_contract_v: '계약서 {v}판 보냄', r_pago: '냈어요', r_contrato: '계약서 변경 요청' });
Object.assign(I18N.zh, { k_cob: 'Pix 收款单', rc_title: '钱已经收到了吗？', rc_yes: '是的，已经收到', rc_yes_sub: '生成收据（已付）发给客户。', rc_no: '还没有 — 现在收款', rc_no_sub: '把金额、Pix 二维码和付款步骤发给客户。',
  t_new_cob: '新收款单 — 客户用 Pix 付款', cob_why: 'Pix 收款单：客户能看到金额、二维码和付款方法。只有你在银行核对并确认后才算“已付”。',
  s_to_receive: '待收款', s_claimed: '客户说已付', att_claimed: '说已付款 — 请查看银行', att_claimed_dep: '说已付定金 — 请查看银行', att_to_receive: '待收 {v}',
  confirm_rec: '确认收款', confirm_rec_q: '{n} 的钱（{v}）到账了吗？请在银行看到后再确认。', confirm_dep_q: '{n} 的定金（{v}）到账了吗？请在银行看到后再确认。',
  t_cob_paid: '已确认收款 — 收据已生成', cob_done: '已收到并由你确认。客户在链接里能看到收据。', see_receipt: '查看收据',
  claimed_line: '{n} 说已付款 — 确认前请先查看银行。', claimed_dep_line: '{n} 说已付定金（{v}）— 请查看银行。', cob_wait: '等待客户付款。', cob_note: 'Pix 直接到你的账户。OrçaPix 看不到你的银行：钱到账后请你自己确认。',
  preview_txt: '预览', pdf_txt: 'PDF', t_news0: '没有新回复', t_news1: '1 条新回复', t_newsN: '{n} 条新回复',
  qty_changes: '数量有改动', qty_from_to: '{a} → {b}', q_apply: '接受修改 → 第 {v} 版（{t}）', q_adjust: '调整后发送',
  edit_contract: '修改合同', creq_title: '{n} 请求修改合同', cw_data: '日期', cw_prazo: '工期', cw_pagamento: '付款', cw_outro: '其他',
  contract_full: '双方已签署的合同', signed_at: '{d} 签名', extra_terms: '另外约定（可选）', extra_terms_ph: '例如：客户 8 点前打开现场',
  edit_unsign: '发送新版本后签名会作废，双方需重新签名。', edit_unsign_q: '合同已签署。发送新版本会作废签名，双方需重新签名。继续吗？', send_contract_v: '发送新版本',
  t_contract_v: '合同第 {v} 版已发给 {c}', h_contract_v: '已发送合同第 {v} 版', r_pago: '我已付款', r_contrato: '请求修改合同' });

/* M2.12 (1201) — criador de conteúdo: telas do documento (editar, detalhe, PDF, respostas) de um orçamento da profissão "criador"
 * trocam Cliente → Marca, Serviço → Entrega. Só esses textos; o resto do app fica igual. Novos textos do modo criador também aqui. */
var I18N_CRI = {
  pt: { client: 'Marca', pick_client: 'Marca', client_phone: 'WhatsApp da marca (opcional)', deposit: 'Sinal da entrega', max10: 'máx. 50%',
    h_sched_ok: 'A marca confirmou a data', h_sched_no: 'A marca pediu outra data: {d}', h_sign_client: 'A marca assinou ({n})', date_sent_wait: 'Proposta enviada: {d}. Aguardando a marca.',
    client_proposed: 'A marca propôs: {d}', contract: 'Contrato de publi', client_signed: 'A marca assinou: {n}', client_not_signed: 'A marca ainda não assinou', need_date_first: 'A marca precisa confirmar a data antes.',
    d_responses: 'Ver respostas da marca', repeat_last: 'Repetir último orçamento desta marca', wait_client_sign: 'Aguardando a assinatura da marca.',
    cdata_sub: 'Vão para o contrato já preenchidos — a marca só confere e assina. Só saem do aparelho quando vocês fecharem o contrato.',
    skip_contract: 'Pular contrato (entrega simples)', no_contract_sub: 'Entrega simples: a marca vai direto ao Pix do sinal.', skip_contract_q: 'Seguir sem contrato? A marca vai direto ao Pix do sinal e a página dela mostra "Sem contrato".',
    start_day: 'Dia da publicação' },
  en: { client: 'Brand', pick_client: 'Brand', client_phone: 'Brand WhatsApp (optional)', deposit: 'Delivery deposit', max10: 'max. 50%',
    h_sched_ok: 'The brand confirmed the date', h_sched_no: 'The brand asked for another date: {d}', h_sign_client: 'The brand signed ({n})', date_sent_wait: 'Proposal sent: {d}. Waiting for the brand.',
    client_proposed: 'The brand proposed: {d}', contract: 'Sponsorship contract', client_signed: 'The brand signed: {n}', client_not_signed: 'The brand has not signed yet', need_date_first: 'The brand must confirm the date first.',
    d_responses: 'See brand replies', repeat_last: "Repeat this brand's last quote", wait_client_sign: "Waiting for the brand's signature.",
    cdata_sub: 'They go into the contract already filled in — the brand only checks and signs. They leave the phone only when you close the contract.',
    skip_contract: 'Skip contract (simple delivery)', no_contract_sub: 'Simple delivery: the brand goes straight to the deposit Pix.', skip_contract_q: 'Continue without a contract? The brand goes straight to the deposit Pix and its page shows "No contract".',
    start_day: 'Posting day' },
  es: { client: 'Marca', pick_client: 'Marca', client_phone: 'WhatsApp de la marca (opcional)', deposit: 'Anticipo de la entrega', max10: 'máx. 50%',
    h_sched_ok: 'La marca confirmó la fecha', h_sched_no: 'La marca pidió otra fecha: {d}', h_sign_client: 'La marca firmó ({n})', date_sent_wait: 'Propuesta enviada: {d}. Esperando a la marca.',
    client_proposed: 'La marca propuso: {d}', contract: 'Contrato de publicidad', client_signed: 'La marca firmó: {n}', client_not_signed: 'La marca aún no firmó', need_date_first: 'La marca debe confirmar la fecha antes.',
    d_responses: 'Ver respuestas de la marca', repeat_last: 'Repetir el último presupuesto de esta marca', wait_client_sign: 'Esperando la firma de la marca.',
    cdata_sub: 'Van al contrato ya completos: la marca solo revisa y firma. Solo salen del teléfono cuando cierran el contrato.',
    skip_contract: 'Saltar contrato (entrega simple)', no_contract_sub: 'Entrega simple: la marca va directo al Pix del anticipo.', skip_contract_q: '¿Seguir sin contrato? La marca va directo al Pix del anticipo y su página muestra "Sin contrato".',
    start_day: 'Día de publicación' },
  ko: { client: '브랜드', pick_client: '브랜드', client_phone: '브랜드 WhatsApp (선택)', deposit: '납품 선금', max10: '최대 50%',
    h_sched_ok: '브랜드가 날짜를 확인했어요', h_sched_no: '브랜드가 다른 날짜를 요청: {d}', h_sign_client: '브랜드 서명 ({n})', date_sent_wait: '제안을 보냈어요: {d}. 브랜드 답변을 기다려요.',
    client_proposed: '브랜드 제안: {d}', contract: '협찬 계약서', client_signed: '브랜드 서명: {n}', client_not_signed: '브랜드가 아직 서명하지 않았어요', need_date_first: '먼저 브랜드가 날짜를 확인해야 해요.',
    d_responses: '브랜드 답 보기', repeat_last: '이 브랜드의 지난 견적 다시 쓰기', wait_client_sign: '브랜드 서명을 기다리고 있어요.',
    cdata_sub: '계약서에 미리 채워져서 브랜드는 확인하고 서명만 해요. 계약할 때만 휴대폰 밖으로 나가요.',
    skip_contract: '계약 건너뛰기 (간단한 납품)', no_contract_sub: '간단한 납품: 브랜드가 바로 선금 Pix 로 가요.', skip_contract_q: '계약 없이 진행할까요? 브랜드는 바로 선금 Pix 로 가고, 브랜드 화면에 "계약 없음" 이 보여요.',
    start_day: '게시 날짜' },
  zh: { client: '品牌方', pick_client: '品牌方', client_phone: '品牌方的 WhatsApp（可选）', deposit: '交付定金', max10: '最多 50%',
    h_sched_ok: '品牌方确认了日期', h_sched_no: '品牌方要求改日期：{d}', h_sign_client: '品牌方已签名 ({n})', date_sent_wait: '已发送建议：{d}。等待品牌方回复。',
    client_proposed: '品牌方建议：{d}', contract: '推广合作合同', client_signed: '品牌方已签名：{n}', client_not_signed: '品牌方还没签名', need_date_first: '需要品牌方先确认日期。',
    d_responses: '查看品牌方回复', repeat_last: '重复此品牌方的上一份报价', wait_client_sign: '正在等待品牌方签名。',
    cdata_sub: '会预先填进合同，品牌方只需核对并签名。只有在签合同时才会离开手机。',
    skip_contract: '跳过合同（简单交付）', no_contract_sub: '简单交付：品牌方直接去付定金 Pix。', skip_contract_q: '不签合同继续吗？品牌方会直接去付定金 Pix，其页面显示“不签合同”。',
    start_day: '发布日期' }
};
/* textos novos do modo criador (todas as telas) */
(function () {
  var N = {
    pt: { pub_rev: 'Alterações incluídas', pub_appr: 'A marca aprova em até', pub_when: 'O resto é pago', pub_entrega: 'Na entrega', pub_after: '{n} dias após a postagem', pub_none: 'Nenhuma', fair_alt: 'Sinal combinado: {p}%', onb_criador: 'Também para criadores de conteúdo: orçamento de publi, contrato e Pix.' },
    en: { pub_rev: 'Revisions included', pub_appr: 'The brand approves within', pub_when: 'The rest is paid', pub_entrega: 'On delivery', pub_after: '{n} days after posting', pub_none: 'None', fair_alt: 'Agreed deposit: {p}%', onb_criador: 'Also for content creators: sponsorship quotes, contract and Pix.' },
    es: { pub_rev: 'Cambios incluidos', pub_appr: 'La marca aprueba en hasta', pub_when: 'El resto se paga', pub_entrega: 'En la entrega', pub_after: '{n} días después de publicar', pub_none: 'Ninguno', fair_alt: 'Anticipo acordado: {p}%', onb_criador: 'También para creadores de contenido: presupuesto de publicidad, contrato y Pix.' },
    ko: { pub_rev: '포함된 수정', pub_appr: '브랜드 승인 기한', pub_when: '나머지 받는 때', pub_entrega: '납품 때', pub_after: '게시 {n}일 뒤', pub_none: '없음', fair_alt: '합의한 선금: {p}%', onb_criador: '콘텐츠 크리에이터도 쓸 수 있어요: 협찬 견적·계약서·Pix.' },
    zh: { pub_rev: '包含修改', pub_appr: '品牌方审核期限', pub_when: '余款支付时间', pub_entrega: '交付时', pub_after: '发布后 {n} 天', pub_none: '无', fair_alt: '约定定金：{p}%', onb_criador: '内容创作者也能用：推广报价、合同和 Pix。' }
  };
  Object.keys(N).forEach(function (l) { if (I18N[l]) Object.assign(I18N[l], N[l]); });
})();

/* M2.13 (1201) — "Enviar com contrato" (contrato junto com o orçamento) e "Meu modelo de contrato" (cláusulas do profissional). */
(function () {
  var N = {
    pt: { ct_send: 'Enviar com contrato', ct_send_sub: 'O cliente lê o contrato junto com o orçamento e, se assinar, já aprova.', ct_conds: 'Condições do contrato',
      ct_which: 'Contrato: {x}', ct_k_default: 'modelo OrçaPix', ct_k_model: 'meu modelo', ct_k_doc: 'editado para este orçamento', ct_k_own: 'meu próprio contrato', ct_k_pdf: 'meu PDF',
      ct_edit_doc: 'Editar contrato deste orçamento', ct_model: 'Meu modelo de contrato', ct_model_sub: 'Ligue, desligue, reescreva ou crie cláusulas. Vale para os próximos contratos desta profissão.',
      ct_doc_sub: 'Só para este orçamento. Seu modelo fica igual.', ct_fixed: 'Sempre no contrato (automático): as duas pessoas e o nº do orçamento, os itens, o resumo de valor, sinal e datas, e as assinaturas.',
      ct_edit_text: 'Editar texto', ct_up: 'Subir', ct_down: 'Descer', ct_add: '+ Adicionar cláusula', ct_sug: 'Sugestões (toque para preencher)', ct_h: 'Título', ct_p: 'Texto da cláusula',
      ct_restore: 'Restaurar modelo OrçaPix', ct_restore_q: 'Voltar ao modelo OrçaPix? Suas mudanças neste modelo somem.', ct_restored: 'Modelo OrçaPix restaurado',
      ct_incomplete: 'Sem esta cláusula o contrato fica incompleto', ct_preview: 'Ver como fica', ct_mode_cl: 'Cláusulas', ct_mode_own: 'Meu próprio contrato',
      ct_own_sub: 'O cliente vê seu contrato do jeito que está (sem tradução) e assina embaixo no OrçaPix: "Li e concordo".', ct_paste: 'Cole aqui o texto do seu contrato',
      ct_pdf: 'Enviar PDF (até 1 MB)', ct_pdf_doc_only: 'PDF: só no contrato de um orçamento (em "Editar contrato deste orçamento").', ct_pdf_big: 'O PDF tem {s}. O limite é 1 MB — diminua o arquivo e tente de novo.',
      ct_pdf_bad: 'Esse arquivo não é PDF.', ct_pdf_file: 'Arquivo: {f} ({s})', ct_pdf_rm: 'Tirar o PDF', ct_del: 'Excluir cláusula', ct_del_q: 'Excluir a cláusula "{h}"?', ct_back_orig: 'Voltar ao texto OrçaPix',
      ct_tr: 'Tradução ({l}) — é o que o cliente lê', ct_tr_none: 'Sem tradutor neste aparelho: o cliente vê o seu texto com "Texto original em …".',
      ct_tag_edit: 'editada', ct_tag_new: 'nova', ct_send_btn: 'Enviar contrato', ct_send_new: 'Enviar nova versão do contrato', t_ct_sent: 'Contrato enviado para {c}', t_ct_saved: 'Contrato salvo',
      ct_reset_doc: 'Voltar ao meu modelo', ct_reset_doc_q: 'Usar de novo o seu modelo neste orçamento?', step_qc: 'Orçamento + contrato', step_signs: 'Assinaturas', h_ct_sent: 'Contrato enviado com o orçamento',
      ct_detail_sub: 'O cliente lê e assina no mesmo link. Assinar = aprovar.', ct_need_text: 'Escreva o título e o texto.', ct_open_model: 'Abrir',
      ct_sug_list: [['garantia', 'Garantia', 'O serviço tem garantia de 90 dias a partir da entrega. A garantia não cobre mau uso nem consertos feitos por outra pessoa.'],
        ['cancel', 'Cancelamento', 'Quem quiser cancelar avisa o outro com pelo menos 48 horas de antecedência. Material já comprado é pago pelo Cliente.'],
        ['multa', 'Multa por atraso', 'Se o pagamento atrasar, o valor em atraso tem multa de 2% e juros de 1% ao mês.'],
        ['materiais', 'Materiais por conta do cliente', 'O Cliente compra os materiais da lista combinada e deixa no local antes do início. Atraso na compra muda a data do serviço.'],
        ['confid', 'Confidencialidade', 'Os dois não contam a outras pessoas informações deste trabalho que não sejam públicas.'],
        ['imagem', 'Uso de imagem', 'O Profissional pode mostrar fotos do trabalho pronto no portfólio e nas redes, sem mostrar pessoas nem endereço, a menos que o Cliente diga que não.']] },
    en: { ct_send: 'Send with contract', ct_send_sub: 'The client reads the contract with the quote and, by signing, already approves it.', ct_conds: 'Contract terms',
      ct_which: 'Contract: {x}', ct_k_default: 'OrçaPix template', ct_k_model: 'my template', ct_k_doc: 'edited for this quote', ct_k_own: 'my own contract', ct_k_pdf: 'my PDF',
      ct_edit_doc: 'Edit contract for this quote', ct_model: 'My contract template', ct_model_sub: 'Turn clauses on or off, rewrite them or create new ones. It applies to the next contracts of this profession.',
      ct_doc_sub: 'Only for this quote. Your template stays the same.', ct_fixed: 'Always in the contract (automatic): both people and the quote no., the items, the summary of price, deposit and dates, and the signatures.',
      ct_edit_text: 'Edit text', ct_up: 'Move up', ct_down: 'Move down', ct_add: '+ Add clause', ct_sug: 'Suggestions (tap to fill in)', ct_h: 'Title', ct_p: 'Clause text',
      ct_restore: 'Restore OrçaPix template', ct_restore_q: 'Go back to the OrçaPix template? Your changes to this template will be lost.', ct_restored: 'OrçaPix template restored',
      ct_incomplete: 'Without this clause the contract is incomplete', ct_preview: 'See how it looks', ct_mode_cl: 'Clauses', ct_mode_own: 'My own contract',
      ct_own_sub: 'The client sees your contract as it is (not translated) and signs below in OrçaPix: "I read and agree".', ct_paste: 'Paste your contract text here',
      ct_pdf: 'Send PDF (up to 1 MB)', ct_pdf_doc_only: 'PDF: only in a quote\'s contract (in "Edit contract for this quote").', ct_pdf_big: 'The PDF is {s}. The limit is 1 MB — make the file smaller and try again.',
      ct_pdf_bad: 'This file is not a PDF.', ct_pdf_file: 'File: {f} ({s})', ct_pdf_rm: 'Remove the PDF', ct_del: 'Delete clause', ct_del_q: 'Delete the clause "{h}"?', ct_back_orig: 'Back to the OrçaPix text',
      ct_tr: 'Translation ({l}) — this is what the client reads', ct_tr_none: 'No translator on this device: the client sees your text with "Original text in …".',
      ct_tag_edit: 'edited', ct_tag_new: 'new', ct_send_btn: 'Send contract', ct_send_new: 'Send new contract version', t_ct_sent: 'Contract sent to {c}', t_ct_saved: 'Contract saved',
      ct_reset_doc: 'Back to my template', ct_reset_doc_q: 'Use your template again on this quote?', step_qc: 'Quote + contract', step_signs: 'Signatures', h_ct_sent: 'Contract sent with the quote',
      ct_detail_sub: 'The client reads and signs on the same link. Signing = approving.', ct_need_text: 'Write the title and the text.', ct_open_model: 'Open',
      ct_sug_list: [['garantia', 'Guarantee', 'The work has a 90-day guarantee from delivery. It does not cover misuse or repairs made by someone else.'],
        ['cancel', 'Cancellation', 'Whoever wants to cancel tells the other at least 48 hours ahead. Material already bought is paid by the Client.'],
        ['multa', 'Late payment fee', 'If payment is late, the late amount has a 2% fee and 1% interest per month.'],
        ['materiais', 'Materials bought by the client', 'The Client buys the materials on the agreed list and leaves them on site before the start. A late purchase changes the work date.'],
        ['confid', 'Confidentiality', 'Neither side tells other people non-public information about this work.'],
        ['imagem', 'Use of images', 'The Professional may show photos of the finished work in the portfolio and on social media, without showing people or the address, unless the Client says no.']] },
    es: { ct_send: 'Enviar con contrato', ct_send_sub: 'El cliente lee el contrato junto con el presupuesto y, si firma, ya lo aprueba.', ct_conds: 'Condiciones del contrato',
      ct_which: 'Contrato: {x}', ct_k_default: 'modelo OrçaPix', ct_k_model: 'mi modelo', ct_k_doc: 'editado para este presupuesto', ct_k_own: 'mi propio contrato', ct_k_pdf: 'mi PDF',
      ct_edit_doc: 'Editar contrato de este presupuesto', ct_model: 'Mi modelo de contrato', ct_model_sub: 'Activa, desactiva, reescribe o crea cláusulas. Vale para los próximos contratos de esta profesión.',
      ct_doc_sub: 'Solo para este presupuesto. Tu modelo no cambia.', ct_fixed: 'Siempre en el contrato (automático): las dos personas y el n.º del presupuesto, los ítems, el resumen de valor, anticipo y fechas, y las firmas.',
      ct_edit_text: 'Editar texto', ct_up: 'Subir', ct_down: 'Bajar', ct_add: '+ Agregar cláusula', ct_sug: 'Sugerencias (toca para completar)', ct_h: 'Título', ct_p: 'Texto de la cláusula',
      ct_restore: 'Restaurar modelo OrçaPix', ct_restore_q: '¿Volver al modelo OrçaPix? Se pierden tus cambios en este modelo.', ct_restored: 'Modelo OrçaPix restaurado',
      ct_incomplete: 'Sin esta cláusula el contrato queda incompleto', ct_preview: 'Ver cómo queda', ct_mode_cl: 'Cláusulas', ct_mode_own: 'Mi propio contrato',
      ct_own_sub: 'El cliente ve tu contrato tal como está (sin traducir) y firma abajo en OrçaPix: "Leí y estoy de acuerdo".', ct_paste: 'Pega aquí el texto de tu contrato',
      ct_pdf: 'Enviar PDF (hasta 1 MB)', ct_pdf_doc_only: 'PDF: solo en el contrato de un presupuesto (en "Editar contrato de este presupuesto").', ct_pdf_big: 'El PDF tiene {s}. El límite es 1 MB: reduce el archivo e inténtalo de nuevo.',
      ct_pdf_bad: 'Este archivo no es PDF.', ct_pdf_file: 'Archivo: {f} ({s})', ct_pdf_rm: 'Quitar el PDF', ct_del: 'Eliminar cláusula', ct_del_q: '¿Eliminar la cláusula "{h}"?', ct_back_orig: 'Volver al texto OrçaPix',
      ct_tr: 'Traducción ({l}) — es lo que lee el cliente', ct_tr_none: 'Sin traductor en este dispositivo: el cliente ve tu texto con "Texto original en …".',
      ct_tag_edit: 'editada', ct_tag_new: 'nueva', ct_send_btn: 'Enviar contrato', ct_send_new: 'Enviar nueva versión del contrato', t_ct_sent: 'Contrato enviado a {c}', t_ct_saved: 'Contrato guardado',
      ct_reset_doc: 'Volver a mi modelo', ct_reset_doc_q: '¿Usar otra vez tu modelo en este presupuesto?', step_qc: 'Presupuesto + contrato', step_signs: 'Firmas', h_ct_sent: 'Contrato enviado con el presupuesto',
      ct_detail_sub: 'El cliente lee y firma en el mismo enlace. Firmar = aprobar.', ct_need_text: 'Escribe el título y el texto.', ct_open_model: 'Abrir',
      ct_sug_list: [['garantia', 'Garantía', 'El servicio tiene garantía de 90 días desde la entrega. No cubre mal uso ni arreglos hechos por otra persona.'],
        ['cancel', 'Cancelación', 'Quien quiera cancelar avisa al otro con al menos 48 horas de anticipación. El material ya comprado lo paga el Cliente.'],
        ['multa', 'Multa por atraso', 'Si el pago se atrasa, el valor atrasado tiene una multa del 2% e interés del 1% al mes.'],
        ['materiais', 'Materiales a cargo del cliente', 'El Cliente compra los materiales de la lista acordada y los deja en el lugar antes del inicio. Si se atrasa la compra, cambia la fecha del servicio.'],
        ['confid', 'Confidencialidad', 'Ninguno de los dos cuenta a otras personas información no pública de este trabajo.'],
        ['imagem', 'Uso de imagen', 'El Profesional puede mostrar fotos del trabajo terminado en su portafolio y redes, sin mostrar personas ni la dirección, salvo que el Cliente diga que no.']] },
    ko: { ct_send: '계약서도 같이 보내기', ct_send_sub: '고객이 견적과 함께 계약서를 읽고, 서명하면 바로 승낙이 돼요.', ct_conds: '계약 조건',
      ct_which: '계약서: {x}', ct_k_default: 'OrçaPix 기본 틀', ct_k_model: '내 틀', ct_k_doc: '이 견적만 고침', ct_k_own: '내 계약서', ct_k_pdf: '내 PDF',
      ct_edit_doc: '이 견적의 계약서 고치기', ct_model: '내 계약서 틀', ct_model_sub: '조항을 켜고 끄고, 고쳐 쓰고, 새로 만들어요. 이 직업의 다음 계약서부터 적용돼요.',
      ct_doc_sub: '이 견적에만 적용돼요. 내 틀은 그대로예요.', ct_fixed: '늘 자동으로 들어가요: 두 사람과 견적 번호, 품목, 금액·선금·날짜 요약, 서명.',
      ct_edit_text: '글 고치기', ct_up: '위로', ct_down: '아래로', ct_add: '+ 조항 추가', ct_sug: '자주 쓰는 조항 (누르면 채워져요)', ct_h: '제목', ct_p: '조항 내용',
      ct_restore: 'OrçaPix 기본 틀로 되돌리기', ct_restore_q: 'OrçaPix 기본 틀로 되돌릴까요? 이 틀에서 바꾼 것이 사라져요.', ct_restored: 'OrçaPix 기본 틀로 되돌렸어요',
      ct_incomplete: '이 조항이 없으면 계약서가 부족해요', ct_preview: '어떻게 보이는지 보기', ct_mode_cl: '조항', ct_mode_own: '내 계약서 그대로',
      ct_own_sub: '고객은 내 계약서를 그대로(번역 없이) 보고, 아래 OrçaPix 서명 칸에서 "읽었고 동의합니다" 로 서명해요.', ct_paste: '내 계약서 글을 여기에 붙여 넣으세요',
      ct_pdf: 'PDF 올리기 (1 MB 까지)', ct_pdf_doc_only: 'PDF 는 견적 하나의 계약서에서만 돼요("이 견적의 계약서 고치기").', ct_pdf_big: 'PDF 가 {s} 예요. 1 MB 까지만 돼요 — 파일을 줄여서 다시 올려 주세요.',
      ct_pdf_bad: 'PDF 파일이 아니에요.', ct_pdf_file: '파일: {f} ({s})', ct_pdf_rm: 'PDF 빼기', ct_del: '조항 지우기', ct_del_q: '"{h}" 조항을 지울까요?', ct_back_orig: 'OrçaPix 글로 되돌리기',
      ct_tr: '번역 ({l}) — 고객이 읽는 글', ct_tr_none: '이 기기에 번역기가 없어요: 고객에게는 "원문: …" 표시와 함께 내 글이 보여요.',
      ct_tag_edit: '고침', ct_tag_new: '새 조항', ct_send_btn: '계약서 보내기', ct_send_new: '계약서 새 판 보내기', t_ct_sent: '{c} 님에게 계약서를 보냈어요', t_ct_saved: '계약서를 저장했어요',
      ct_reset_doc: '내 틀로 되돌리기', ct_reset_doc_q: '이 견적에 다시 내 틀을 쓸까요?', step_qc: '견적 + 계약서', step_signs: '서명', h_ct_sent: '견적과 계약서를 같이 보냄',
      ct_detail_sub: '고객이 같은 링크에서 읽고 서명해요. 서명 = 승낙.', ct_need_text: '제목과 내용을 써 주세요.', ct_open_model: '열기',
      ct_sug_list: [['garantia', 'Garantia (보증)', 'O serviço tem garantia de 90 dias a partir da entrega. A garantia não cobre mau uso nem consertos feitos por outra pessoa.'],
        ['cancel', 'Cancelamento (취소)', 'Quem quiser cancelar avisa o outro com pelo menos 48 horas de antecedência. Material já comprado é pago pelo Cliente.'],
        ['multa', 'Multa por atraso (연체료)', 'Se o pagamento atrasar, o valor em atraso tem multa de 2% e juros de 1% ao mês.'],
        ['materiais', 'Materiais por conta do cliente (자재는 고객이)', 'O Cliente compra os materiais da lista combinada e deixa no local antes do início. Atraso na compra muda a data do serviço.'],
        ['confid', 'Confidencialidade (비밀 유지)', 'Os dois não contam a outras pessoas informações deste trabalho que não sejam públicas.'],
        ['imagem', 'Uso de imagem (사진 사용)', 'O Profissional pode mostrar fotos do trabalho pronto no portfólio e nas redes, sem mostrar pessoas nem endereço, a menos que o Cliente diga que não.']] },
    zh: { ct_send: '同时发送合同', ct_send_sub: '客户随报价一起阅读合同，签名即表示接受报价。', ct_conds: '合同条件',
      ct_which: '合同：{x}', ct_k_default: 'OrçaPix 模板', ct_k_model: '我的模板', ct_k_doc: '仅此报价已修改', ct_k_own: '我自己的合同', ct_k_pdf: '我的 PDF',
      ct_edit_doc: '修改此报价的合同', ct_model: '我的合同模板', ct_model_sub: '开启、关闭、改写或新建条款。适用于此职业之后的合同。',
      ct_doc_sub: '只用于此报价。你的模板不变。', ct_fixed: '合同中始终自动包含：双方和报价编号、项目、金额·定金·日期摘要、签名。',
      ct_edit_text: '修改文字', ct_up: '上移', ct_down: '下移', ct_add: '+ 添加条款', ct_sug: '常用条款（点一下自动填写）', ct_h: '标题', ct_p: '条款内容',
      ct_restore: '恢复 OrçaPix 模板', ct_restore_q: '恢复 OrçaPix 模板吗？你对这个模板的修改会丢失。', ct_restored: '已恢复 OrçaPix 模板',
      ct_incomplete: '没有这条，合同就不完整', ct_preview: '预览效果', ct_mode_cl: '条款', ct_mode_own: '使用我自己的合同',
      ct_own_sub: '客户看到的是你的合同原样（不翻译），并在下方 OrçaPix 签名处签名：“已阅读并同意”。', ct_paste: '在这里粘贴你的合同文字',
      ct_pdf: '上传 PDF（最多 1 MB）', ct_pdf_doc_only: 'PDF 只能用在某个报价的合同里（在“修改此报价的合同”中）。', ct_pdf_big: 'PDF 大小为 {s}。上限 1 MB — 请压缩后再试。',
      ct_pdf_bad: '这不是 PDF 文件。', ct_pdf_file: '文件：{f}（{s}）', ct_pdf_rm: '移除 PDF', ct_del: '删除条款', ct_del_q: '删除条款“{h}”吗？', ct_back_orig: '恢复 OrçaPix 文字',
      ct_tr: '翻译（{l}）— 客户看到的就是这段', ct_tr_none: '此设备没有翻译器：客户会看到你的原文，并附“原文：…”。',
      ct_tag_edit: '已修改', ct_tag_new: '新条款', ct_send_btn: '发送合同', ct_send_new: '发送新版合同', t_ct_sent: '合同已发给 {c}', t_ct_saved: '合同已保存',
      ct_reset_doc: '恢复我的模板', ct_reset_doc_q: '此报价重新使用你的模板吗？', step_qc: '报价 + 合同', step_signs: '签名', h_ct_sent: '报价与合同一起发送',
      ct_detail_sub: '客户在同一链接里阅读并签名。签名 = 接受。', ct_need_text: '请填写标题和内容。', ct_open_model: '打开',
      ct_sug_list: [['garantia', 'Garantia（保修）', 'O serviço tem garantia de 90 dias a partir da entrega. A garantia não cobre mau uso nem consertos feitos por outra pessoa.'],
        ['cancel', 'Cancelamento（取消）', 'Quem quiser cancelar avisa o outro com pelo menos 48 horas de antecedência. Material já comprado é pago pelo Cliente.'],
        ['multa', 'Multa por atraso（逾期罚金）', 'Se o pagamento atrasar, o valor em atraso tem multa de 2% e juros de 1% ao mês.'],
        ['materiais', 'Materiais por conta do cliente（材料由客户购买）', 'O Cliente compra os materiais da lista combinada e deixa no local antes do início. Atraso na compra muda a data do serviço.'],
        ['confid', 'Confidencialidade（保密）', 'Os dois não contam a outras pessoas informações deste trabalho que não sejam públicas.'],
        ['imagem', 'Uso de imagem（图片使用）', 'O Profissional pode mostrar fotos do trabalho pronto no portfólio e nas redes, sem mostrar pessoas nem endereço, a menos que o Cliente diga que não.']] }
  };
  Object.keys(N).forEach(function (l) { if (I18N[l]) Object.assign(I18N[l], N[l]); });
})();

/* M2.15 (1204) — "Fácil de usar" v2: Início = "Agora" (minha vez / esperando o cliente), barra de passos no documento,
 * guia da primeira proposta, modo treino. Texto-base em coreano (KIL 1204); os outros idiomas dizem o mesmo. */
(function () {
  var N = {
    ko: { tab_home: '지금', hm_hello: '안녕하세요, {b}', hm_title: '지금 할 일', hm_mine: '내 차례 · {n}', hm_wait: '손님을 기다리는 중 · {n}', hm_new: '새 견적 만들기', hm_empty: '견적을 보내면 다음 할 일이 여기에 나와요.',
      hm_summary: '이번 달 요약 · 받을 돈 {v}', hm_draft_t: '쓰다 만 견적이 있어요', hm_draft_b: '{c} · 항목 {n}개', hm_draft_btn: '이어서 쓰기', hm_draft_nocli: '손님 아직 안 고름',
      sl_send: '견적 만들어 WhatsApp 으로 넘김', sl_reply: '손님 답', sl_deal: '날짜·계약', sl_qc: '견적·계약서 보냄', sl_sign: '서명', sl_dep: '선금 받기 (Pix)', sl_work: '일하기', sl_rest: '잔금 받기',
      sl_cob_send: 'WhatsApp 으로 넘김', sl_cob_pay: "손님 '냈어요'", sl_cob_ok: '입금 확인', sl_os_plan: '일정', sl_os_work: '일하기', sl_os_sign: '손님 확인 서명', sl_rec: 'WhatsApp 으로 넘김',
      ns_me: '지금 내 차례', ns_client: '지금은 손님 차례', ns_end: '끝',
      ns_wait_t: '지금은 {c} 님 차례예요', ns_unseen_b: '{c} 님이 아직 견적을 안 열어 봤어요 — 열어 보면 알림이 와요.', ns_viewed_b: '{c} 님이 견적을 열어 봤어요 — 답하면 알림이 와요.', ns_remind: '다시 알리기',
      ns_send_t: '견적을 보내세요', ns_send_b: '{c} 님에게 WhatsApp 으로 링크를 보내요. 손님은 가입 없이 열어서 답해요.', ns_send_btn: '{c} 님에게 견적 보내기', ns_finish_btn: '견적 마저 쓰기',
      ns_replied_t: '{c} 님이 답했어요: “{r}”', ns_replied_b: '답을 보고 응답하세요. 고친 견적은 같은 링크로 가요.', ns_replied_btn: '답을 보고 응답하기',
      ns_deal_t: '날짜와 계약 정하기', ns_deal_b: '언제 일할지 고르세요. {c} 님은 같은 링크로 날짜와 계약서를 받아 보고 서명해요.', ns_deal_btn: '날짜 고르고 계약서 보내기', ns_skip: '간단한 일인가요? 계약 건너뛰기',
      ns_date_wait_b: '{c} 님이 날짜를 확인하면 계약서 서명으로 넘어가요 — 답하면 알림이 와요.',
      ns_altdate_t: '{c} 님이 다른 날짜를 원해요', ns_altdate_b: '제안한 날짜를 보고 받아들이거나 새 날짜를 보내세요.', ns_altdate_btn: '제안한 날짜 보기',
      ns_creq_t: '{c} 님이 계약서를 고쳐 달래요', ns_creq_b: '무엇을 바꾸고 싶은지 보고 새 판을 보내세요.', ns_creq_btn: '요청 보고 계약서 고치기',
      ns_csigned_t: '{c} 님이 계약서에 서명했어요', ns_csigned_b: '내 서명만 하면 {c} 님이 선금을 낼 수 있어요.', ns_sign_btn: '{c} 님 계약서에 서명하기',
      ns_sign_t: '계약서에 서명하세요', ns_sign_b: '나와 {c} 님이 둘 다 서명하면 다음으로 넘어가요. 먼저 서명해 둬도 돼요.', ns_sign_first_btn: '계약서에 먼저 서명하기', ns_sign_wait_b: '{c} 님이 계약서에 서명하면 알림이 와요.',
      ns_dep_wait_b: '링크에 선금 Pix({v})가 열렸어요 — {c} 님이 내면 알림이 와요.', ns_dep_again: '선금 요청 다시 보내기',
      ns_claimed_t: '{c} 님이 {v} 냈대요', ns_claimed_b: '은행 앱에서 돈이 들어왔는지 먼저 보고 눌러 주세요.', ns_got_btn: '{v} 입금 받았어요',
      ns_work_t: '일하기', ns_work_b: '일이 끝나면 {c} 님에게 잔금 요청을 보내세요. Pix QR 은 링크에 있어요.', ns_work_btn: '일 끝남 — 잔금 {v} 요청하기', ns_got_alt: '이미 받았어요', ns_rest_wait_b: '잔금 요청을 보냈어요 — {c} 님이 내면 알림이 와요.',
      ns_done_t: '다 끝났어요', ns_done_b: '입금까지 끝난 문서예요. 영수증은 아래 "더 보기"에서 만들 수 있어요.', ns_canceled_t: '취소된 문서', ns_canceled_b: '손님 링크도 닫혔어요.',
      ns_rec_t: '영수증을 보내세요', ns_rec_b: '{c} 님에게 WhatsApp 으로 영수증 링크를 보내요.', ns_rec_btn: '{c} 님에게 영수증 보내기', ns_rec_sent_t: '영수증을 보냈어요', ns_rec_sent_b: '받은 돈 기록이에요. 더 할 일은 없어요.',
      ns_cob_send_t: 'Pix 청구를 보내세요', ns_cob_send_b: '{c} 님은 링크에서 QR 이나 복사 코드로 내요.', ns_cob_send_btn: '{c} 님에게 {v} 청구 보내기', ns_cob_wait_b: '{c} 님이 내고 "냈어요"를 누르면 알림이 와요.',
      ns_os_t: '일하고 손님 확인 서명 받기', ns_os_b: '일이 끝나면 작업 지시서를 열어 {c} 님에게 이 휴대폰 화면에 서명을 받으세요.', ns_os_btn: '작업 지시서 열고 서명 받기', ns_os_done_t: '손님이 확인 서명했어요', ns_os_done_b: '작업 지시서가 끝났어요.',
      dt_view: '{k} 보기', dt_more: '더 보기 ▾', dt_hist: '기록 보기', dt_items: '항목',
      tip_reply: '처음 받은 손님 답이에요. 답을 열면 손님이 고른 것(비싸요·바꾸고 싶어요…)이 보이고, 버튼 하나로 2차 견적을 보낼 수 있어요.', tip_deal: '처음 계약이에요. 날짜를 고르면 계약서가 자동으로 만들어져요. 손님과 나 둘 다 서명하면 선금 Pix 가 열려요.',
      tip_dep: '처음 입금 확인이에요. 손님이 "냈어요"를 눌러도 앱은 은행을 볼 수 없어요. 은행 앱에서 확인한 뒤에만 "받았어요"를 누르세요.', tip_ok: '알겠어요',
      gd_steps: ['고객', '할 일', '확인', '보내기'], gd_of: '4단계 중 {n}단계', gd_1: '여기를 눌러 견적 받을 손님을 고르세요. 이름만 있어도 돼요.', gd_2: '여기를 눌러 {c} 님에게 해 줄 일을 고르세요. 가격은 다음에 쓸 수 있게 저장돼요.',
      gd_3: '합계를 확인하세요. 할인·선금·유효기간은 "추가 옵션"에 있어요(기본값이 이미 들어 있어요).', gd_4: '이제 {c} 님에게 보내세요. 손님은 링크를 열어 바로 답할 수 있어요.', gd_ok: '알겠어요', gd_skip: '안내 건너뛰기',
      gd_practice_tip: '마지막에 내 번호로 보내서 손님이 보는 화면을 직접 볼 수 있어요.', gd_practice: '연습: 손님 화면 직접 보기', gd_practice_sub: '이 견적을 "연습"으로 보내고, 이 휴대폰에서 손님 화면을 열어 직접 눌러 봐요.',
      prac_tag: '연습', prac_clear: '연습 문서 모두 지우기', prac_clear_q: '연습 문서 {n}개를 지울까요?', prac_open: '이 휴대폰에서 손님 화면 열기', prac_wa: '내 WhatsApp 으로 보내기', prac_done: '연습 끝 — 연습 문서는 Documentos 에서 한 번에 지울 수 있어요',
      m_guide: '안내 다시 보기', m_guide_sub: '첫 견적 안내와 단계 말풍선을 다시 보여 줘요', t_guide_reset: '안내를 처음부터 다시 보여 줄게요',
      opts: '추가 옵션 ▾', opts_sub: '할인·선금·유효기간·재료비·메모·쿠폰·Pix 키 — 기본값이 이미 들어 있어요', ed_send: '{c} 님에게 보내기', ed_send_v: '{c} 님에게 {v}판 보내기', ed_send_nocli: '손님 고르고 보내기' },
    pt: { tab_home: 'Agora', hm_hello: 'Olá, {b}', hm_title: 'O que fazer agora', hm_mine: 'Minha vez · {n}', hm_wait: 'Esperando o cliente · {n}', hm_new: 'Novo orçamento', hm_empty: 'Quando você enviar um orçamento, o próximo passo aparece aqui.',
      hm_summary: 'Resumo do mês · a receber {v}', hm_draft_t: 'Você tem um orçamento pela metade', hm_draft_b: '{c} · {n} itens', hm_draft_btn: 'Continuar orçamento', hm_draft_nocli: 'cliente ainda não escolhido',
      sl_send: 'Orçamento feito e passado ao WhatsApp', sl_reply: 'Resposta do cliente', sl_deal: 'Data e contrato', sl_qc: 'Orçamento e contrato enviados', sl_sign: 'Assinaturas', sl_dep: 'Receber o sinal (Pix)', sl_work: 'Fazer o serviço', sl_rest: 'Receber o resto',
      sl_cob_send: 'Passado ao WhatsApp', sl_cob_pay: 'Cliente diz "Já paguei"', sl_cob_ok: 'Confirmar o dinheiro', sl_os_plan: 'Agenda', sl_os_work: 'Fazer o serviço', sl_os_sign: 'Assinatura do cliente', sl_rec: 'Passado ao WhatsApp',
      ns_me: 'Agora é sua vez', ns_client: 'Agora é a vez do cliente', ns_end: 'Fim',
      ns_wait_t: 'Agora é a vez de {c}', ns_unseen_b: '{c} ainda não abriu o orçamento — você recebe um aviso quando abrir.', ns_viewed_b: '{c} abriu o orçamento — você recebe um aviso quando responder.', ns_remind: 'Lembrar de novo',
      ns_send_t: 'Envie o orçamento', ns_send_b: 'Vai um link pelo WhatsApp para {c}. O cliente abre e responde sem cadastro.', ns_send_btn: 'Enviar orçamento para {c}', ns_finish_btn: 'Terminar o orçamento',
      ns_replied_t: '{c} respondeu: “{r}”', ns_replied_b: 'Veja a resposta e responda. O orçamento corrigido vai no mesmo link.', ns_replied_btn: 'Ver a resposta e responder',
      ns_deal_t: 'Combinar data e contrato', ns_deal_b: 'Escolha quando vai trabalhar. {c} recebe a data e o contrato no mesmo link e assina.', ns_deal_btn: 'Escolher a data e enviar o contrato', ns_skip: 'Serviço simples? Pular contrato',
      ns_date_wait_b: 'Quando {c} confirmar a data, vem a assinatura do contrato — você recebe um aviso.',
      ns_altdate_t: '{c} quer outra data', ns_altdate_b: 'Veja a data proposta: aceite ou envie outra.', ns_altdate_btn: 'Ver a data proposta',
      ns_creq_t: '{c} pediu mudança no contrato', ns_creq_b: 'Veja o que quer mudar e envie uma nova versão.', ns_creq_btn: 'Ver o pedido e corrigir o contrato',
      ns_csigned_t: '{c} assinou o contrato', ns_csigned_b: 'Falta só a sua assinatura para {c} poder pagar o sinal.', ns_sign_btn: 'Assinar o contrato de {c}',
      ns_sign_t: 'Assine o contrato', ns_sign_b: 'Quando você e {c} assinarem, vem o próximo passo. Pode assinar primeiro.', ns_sign_first_btn: 'Assinar o contrato primeiro', ns_sign_wait_b: 'Você recebe um aviso quando {c} assinar o contrato.',
      ns_dep_wait_b: 'O Pix do sinal ({v}) já está no link — você recebe um aviso quando {c} pagar.', ns_dep_again: 'Enviar o pedido do sinal de novo',
      ns_claimed_t: '{c} diz que pagou {v}', ns_claimed_b: 'Veja primeiro no app do banco se o dinheiro entrou, depois toque.', ns_got_btn: 'Recebi {v}',
      ns_work_t: 'Fazer o serviço', ns_work_b: 'Quando terminar, envie a cobrança do resto para {c}. O QR do Pix está no link.', ns_work_btn: 'Terminei — cobrar o resto de {v}', ns_got_alt: 'Já recebi', ns_rest_wait_b: 'Cobrança do resto enviada — você recebe um aviso quando {c} pagar.',
      ns_done_t: 'Tudo pronto', ns_done_b: 'Documento pago. Dá para fazer o recibo em "Mais" aqui embaixo.', ns_canceled_t: 'Documento cancelado', ns_canceled_b: 'O link do cliente também foi fechado.',
      ns_rec_t: 'Envie o recibo', ns_rec_b: 'Vai um link do recibo pelo WhatsApp para {c}.', ns_rec_btn: 'Enviar recibo para {c}', ns_rec_sent_t: 'Recibo enviado', ns_rec_sent_b: 'É o registro do dinheiro recebido. Não falta nada.',
      ns_cob_send_t: 'Envie a cobrança Pix', ns_cob_send_b: '{c} paga no link pelo QR ou pelo código copia e cola.', ns_cob_send_btn: 'Cobrar {v} de {c}', ns_cob_wait_b: 'Você recebe um aviso quando {c} pagar e tocar "Já paguei".',
      ns_os_t: 'Fazer o serviço e pegar a assinatura', ns_os_b: 'Ao terminar, abra a ordem de serviço e peça a {c} para assinar na tela deste celular.', ns_os_btn: 'Abrir a ordem e pegar a assinatura', ns_os_done_t: 'O cliente assinou', ns_os_done_b: 'A ordem de serviço está concluída.',
      dt_view: 'Ver {k}', dt_more: 'Mais ▾', dt_hist: 'Ver histórico', dt_items: 'Itens',
      tip_reply: 'É a primeira resposta de um cliente. Abrindo, você vê o que ele escolheu (caro, quer mudar…) e manda a versão 2 com um botão.', tip_deal: 'É o primeiro contrato. Escolhendo a data, o contrato é feito sozinho. Quando os dois assinarem, abre o Pix do sinal.',
      tip_dep: 'É a primeira confirmação de dinheiro. Mesmo com "Já paguei", o app não vê o seu banco. Toque "Recebi" só depois de ver no app do banco.', tip_ok: 'Entendi',
      gd_steps: ['Cliente', 'Serviços', 'Conferir', 'Enviar'], gd_of: 'Passo {n} de 4', gd_1: 'Toque aqui para escolher o cliente do orçamento. Só o nome já basta.', gd_2: 'Toque aqui para escolher o que vai fazer para {c}. O preço fica salvo para a próxima vez.',
      gd_3: 'Confira o total. Desconto, sinal e validade estão em "Mais opções" (já vêm preenchidos).', gd_4: 'Agora envie para {c}. O cliente abre o link e já responde.', gd_ok: 'Entendi', gd_skip: 'Pular o guia',
      gd_practice_tip: 'No fim, dá para ver a tela do cliente você mesmo.', gd_practice: 'Treinar: ver a tela do cliente', gd_practice_sub: 'Envia este orçamento como "treino" e abre a tela do cliente neste celular para você tocar.',
      prac_tag: 'Treino', prac_clear: 'Apagar todos os treinos', prac_clear_q: 'Apagar {n} documento(s) de treino?', prac_open: 'Abrir a tela do cliente neste celular', prac_wa: 'Enviar para o meu WhatsApp', prac_done: 'Treino feito — apague os treinos de uma vez em Documentos',
      m_guide: 'Ver o guia de novo', m_guide_sub: 'Mostra de novo o guia do primeiro orçamento e as dicas', t_guide_reset: 'O guia vai aparecer de novo desde o começo',
      opts: 'Mais opções ▾', opts_sub: 'Desconto, sinal, validade, materiais, observações, cupom, chave Pix — já vêm preenchidos', ed_send: 'Enviar para {c}', ed_send_v: 'Enviar versão {v} para {c}', ed_send_nocli: 'Escolher cliente e enviar' },
    en: { tab_home: 'Now', hm_hello: 'Hi, {b}', hm_title: 'What to do now', hm_mine: 'My turn · {n}', hm_wait: 'Waiting for the client · {n}', hm_new: 'New quote', hm_empty: 'Once you send a quote, the next step shows up here.',
      hm_summary: 'This month · to receive {v}', hm_draft_t: 'You have an unfinished quote', hm_draft_b: '{c} · {n} items', hm_draft_btn: 'Continue the quote', hm_draft_nocli: 'no client yet',
      sl_send: 'Quote made and handed to WhatsApp', sl_reply: 'Client reply', sl_deal: 'Date and contract', sl_qc: 'Quote and contract sent', sl_sign: 'Signatures', sl_dep: 'Get the deposit (Pix)', sl_work: 'Do the work', sl_rest: 'Get the rest',
      sl_cob_send: 'Handed to WhatsApp', sl_cob_pay: 'Client says "I paid"', sl_cob_ok: 'Confirm the money', sl_os_plan: 'Schedule', sl_os_work: 'Do the work', sl_os_sign: 'Client signature', sl_rec: 'Handed to WhatsApp',
      ns_me: 'Your turn now', ns_client: "Client's turn now", ns_end: 'Done',
      ns_wait_t: "Now it's {c}'s turn", ns_unseen_b: "{c} hasn't opened the quote yet — you get an alert when they do.", ns_viewed_b: '{c} opened the quote — you get an alert when they reply.', ns_remind: 'Remind again',
      ns_send_t: 'Send the quote', ns_send_b: '{c} gets a link on WhatsApp and replies without signing up.', ns_send_btn: 'Send the quote to {c}', ns_finish_btn: 'Finish the quote',
      ns_replied_t: '{c} replied: “{r}”', ns_replied_b: 'See the reply and answer. The fixed quote goes on the same link.', ns_replied_btn: 'See the reply and answer',
      ns_deal_t: 'Set the date and contract', ns_deal_b: 'Pick when you will work. {c} gets the date and contract on the same link and signs.', ns_deal_btn: 'Pick a date and send the contract', ns_skip: 'Simple job? Skip the contract',
      ns_date_wait_b: 'When {c} confirms the date, the contract signing comes next — you get an alert.',
      ns_altdate_t: '{c} wants another date', ns_altdate_b: 'See the proposed date: accept it or send another.', ns_altdate_btn: 'See the proposed date',
      ns_creq_t: '{c} asked to change the contract', ns_creq_b: 'See what they want to change and send a new version.', ns_creq_btn: 'See the request and fix the contract',
      ns_csigned_t: '{c} signed the contract', ns_csigned_b: 'Only your signature is missing for {c} to pay the deposit.', ns_sign_btn: "Sign {c}'s contract",
      ns_sign_t: 'Sign the contract', ns_sign_b: 'When you and {c} both sign, the next step starts. You can sign first.', ns_sign_first_btn: 'Sign the contract first', ns_sign_wait_b: 'You get an alert when {c} signs the contract.',
      ns_dep_wait_b: 'The deposit Pix ({v}) is open on the link — you get an alert when {c} pays.', ns_dep_again: 'Send the deposit request again',
      ns_claimed_t: '{c} says they paid {v}', ns_claimed_b: 'First check in your bank app that the money arrived, then tap.', ns_got_btn: 'I received {v}',
      ns_work_t: 'Do the work', ns_work_b: 'When you finish, send {c} the request for the rest. The Pix QR is on the link.', ns_work_btn: 'Done — ask for the rest ({v})', ns_got_alt: 'Already received', ns_rest_wait_b: 'Request for the rest sent — you get an alert when {c} pays.',
      ns_done_t: 'All done', ns_done_b: 'This document is paid. You can make the receipt in "More" below.', ns_canceled_t: 'Canceled document', ns_canceled_b: "The client's link is closed too.",
      ns_rec_t: 'Send the receipt', ns_rec_b: '{c} gets a receipt link on WhatsApp.', ns_rec_btn: 'Send the receipt to {c}', ns_rec_sent_t: 'Receipt sent', ns_rec_sent_b: 'It records money you received. Nothing else to do.',
      ns_cob_send_t: 'Send the Pix charge', ns_cob_send_b: '{c} pays on the link with the QR or copy code.', ns_cob_send_btn: 'Charge {v} to {c}', ns_cob_wait_b: '{c} pays and taps "I paid" — you get an alert.',
      ns_os_t: 'Do the work and get the signature', ns_os_b: "When you finish, open the work order and ask {c} to sign on this phone's screen.", ns_os_btn: 'Open the work order and get the signature', ns_os_done_t: 'The client signed', ns_os_done_b: 'The work order is finished.',
      dt_view: 'See {k}', dt_more: 'More ▾', dt_hist: 'See history', dt_items: 'Items',
      tip_reply: "It's your first client reply. Open it to see what they picked (too expensive, want changes…) and send version 2 with one button.", tip_deal: "It's your first contract. Picking a date makes the contract for you. When both sign, the deposit Pix opens.",
      tip_dep: 'First money check. Even after "I paid", the app cannot see your bank. Tap "I received" only after checking your bank app.', tip_ok: 'Got it',
      gd_steps: ['Client', 'Work', 'Check', 'Send'], gd_of: 'Step {n} of 4', gd_1: 'Tap here to pick the client for this quote. A name is enough.', gd_2: 'Tap here to pick the work for {c}. Prices are saved for next time.',
      gd_3: 'Check the total. Discount, deposit and validity are in "More options" (already filled in).', gd_4: 'Now send it to {c}. The client opens the link and replies right away.', gd_ok: 'Got it', gd_skip: 'Skip the guide',
      gd_practice_tip: "At the end you can see the client's screen yourself.", gd_practice: "Practice: see the client's screen", gd_practice_sub: "Sends this quote as \"practice\" and opens the client's screen on this phone so you can tap through.",
      prac_tag: 'Practice', prac_clear: 'Delete all practice', prac_clear_q: 'Delete {n} practice document(s)?', prac_open: "Open the client's screen on this phone", prac_wa: 'Send to my WhatsApp', prac_done: 'Practice done — delete practice documents at once in Documents',
      m_guide: 'Show the guide again', m_guide_sub: 'Shows the first-quote guide and tips again', t_guide_reset: 'The guide will show again from the start',
      opts: 'More options ▾', opts_sub: 'Discount, deposit, validity, materials, notes, coupon, Pix key — already filled in', ed_send: 'Send to {c}', ed_send_v: 'Send version {v} to {c}', ed_send_nocli: 'Pick a client and send' },
    es: { tab_home: 'Ahora', hm_hello: 'Hola, {b}', hm_title: 'Qué hacer ahora', hm_mine: 'Mi turno · {n}', hm_wait: 'Esperando al cliente · {n}', hm_new: 'Nuevo presupuesto', hm_empty: 'Cuando envíes un presupuesto, el próximo paso aparece aquí.',
      hm_summary: 'Resumen del mes · por cobrar {v}', hm_draft_t: 'Tienes un presupuesto a medias', hm_draft_b: '{c} · {n} ítems', hm_draft_btn: 'Seguir el presupuesto', hm_draft_nocli: 'cliente aún sin elegir',
      sl_send: 'Presupuesto hecho y pasado a WhatsApp', sl_reply: 'Respuesta del cliente', sl_deal: 'Fecha y contrato', sl_qc: 'Presupuesto y contrato enviados', sl_sign: 'Firmas', sl_dep: 'Cobrar el anticipo (Pix)', sl_work: 'Hacer el trabajo', sl_rest: 'Cobrar el resto',
      sl_cob_send: 'Pasado a WhatsApp', sl_cob_pay: 'Cliente dice "Ya pagué"', sl_cob_ok: 'Confirmar el dinero', sl_os_plan: 'Agenda', sl_os_work: 'Hacer el trabajo', sl_os_sign: 'Firma del cliente', sl_rec: 'Pasado a WhatsApp',
      ns_me: 'Ahora es tu turno', ns_client: 'Ahora es turno del cliente', ns_end: 'Fin',
      ns_wait_t: 'Ahora es el turno de {c}', ns_unseen_b: '{c} aún no abrió el presupuesto — te llega un aviso cuando lo abra.', ns_viewed_b: '{c} abrió el presupuesto — te llega un aviso cuando responda.', ns_remind: 'Recordar de nuevo',
      ns_send_t: 'Envía el presupuesto', ns_send_b: '{c} recibe un enlace por WhatsApp y responde sin registrarse.', ns_send_btn: 'Enviar presupuesto a {c}', ns_finish_btn: 'Terminar el presupuesto',
      ns_replied_t: '{c} respondió: “{r}”', ns_replied_b: 'Mira la respuesta y contesta. El presupuesto corregido va en el mismo enlace.', ns_replied_btn: 'Ver la respuesta y contestar',
      ns_deal_t: 'Acordar fecha y contrato', ns_deal_b: 'Elige cuándo vas a trabajar. {c} recibe la fecha y el contrato en el mismo enlace y firma.', ns_deal_btn: 'Elegir fecha y enviar el contrato', ns_skip: '¿Trabajo simple? Saltar contrato',
      ns_date_wait_b: 'Cuando {c} confirme la fecha, sigue la firma del contrato — te llega un aviso.',
      ns_altdate_t: '{c} quiere otra fecha', ns_altdate_b: 'Mira la fecha propuesta: acéptala o envía otra.', ns_altdate_btn: 'Ver la fecha propuesta',
      ns_creq_t: '{c} pidió cambiar el contrato', ns_creq_b: 'Mira qué quiere cambiar y envía una nueva versión.', ns_creq_btn: 'Ver el pedido y corregir el contrato',
      ns_csigned_t: '{c} firmó el contrato', ns_csigned_b: 'Solo falta tu firma para que {c} pague el anticipo.', ns_sign_btn: 'Firmar el contrato de {c}',
      ns_sign_t: 'Firma el contrato', ns_sign_b: 'Cuando tú y {c} firmen, sigue el próximo paso. Puedes firmar primero.', ns_sign_first_btn: 'Firmar el contrato primero', ns_sign_wait_b: 'Te llega un aviso cuando {c} firme el contrato.',
      ns_dep_wait_b: 'El Pix del anticipo ({v}) ya está en el enlace — te llega un aviso cuando {c} pague.', ns_dep_again: 'Enviar de nuevo el pedido del anticipo',
      ns_claimed_t: '{c} dice que pagó {v}', ns_claimed_b: 'Primero mira en la app del banco si entró el dinero, luego toca.', ns_got_btn: 'Recibí {v}',
      ns_work_t: 'Hacer el trabajo', ns_work_b: 'Al terminar, envía a {c} el cobro del resto. El QR del Pix está en el enlace.', ns_work_btn: 'Terminé — cobrar el resto ({v})', ns_got_alt: 'Ya lo recibí', ns_rest_wait_b: 'Cobro del resto enviado — te llega un aviso cuando {c} pague.',
      ns_done_t: 'Todo listo', ns_done_b: 'Documento pagado. Puedes hacer el recibo en "Más" abajo.', ns_canceled_t: 'Documento cancelado', ns_canceled_b: 'El enlace del cliente también se cerró.',
      ns_rec_t: 'Envía el recibo', ns_rec_b: '{c} recibe un enlace del recibo por WhatsApp.', ns_rec_btn: 'Enviar recibo a {c}', ns_rec_sent_t: 'Recibo enviado', ns_rec_sent_b: 'Es el registro del dinero recibido. No falta nada.',
      ns_cob_send_t: 'Envía el cobro Pix', ns_cob_send_b: '{c} paga en el enlace con el QR o el código copia y pega.', ns_cob_send_btn: 'Cobrar {v} a {c}', ns_cob_wait_b: 'Te llega un aviso cuando {c} pague y toque "Ya pagué".',
      ns_os_t: 'Hacer el trabajo y pedir la firma', ns_os_b: 'Al terminar, abre la orden de servicio y pide a {c} que firme en la pantalla de este celular.', ns_os_btn: 'Abrir la orden y pedir la firma', ns_os_done_t: 'El cliente firmó', ns_os_done_b: 'La orden de servicio está terminada.',
      dt_view: 'Ver {k}', dt_more: 'Más ▾', dt_hist: 'Ver historial', dt_items: 'Ítems',
      tip_reply: 'Es la primera respuesta de un cliente. Al abrirla ves lo que eligió (caro, quiere cambiar…) y envías la versión 2 con un botón.', tip_deal: 'Es el primer contrato. Al elegir la fecha, el contrato se hace solo. Cuando los dos firman, se abre el Pix del anticipo.',
      tip_dep: 'Es la primera confirmación de dinero. Aunque toque "Ya pagué", la app no ve tu banco. Toca "Recibí" solo después de verlo en la app del banco.', tip_ok: 'Entendido',
      gd_steps: ['Cliente', 'Trabajos', 'Revisar', 'Enviar'], gd_of: 'Paso {n} de 4', gd_1: 'Toca aquí para elegir el cliente del presupuesto. Con el nombre basta.', gd_2: 'Toca aquí para elegir lo que harás para {c}. El precio queda guardado para la próxima vez.',
      gd_3: 'Revisa el total. Descuento, anticipo y validez están en "Más opciones" (ya vienen llenos).', gd_4: 'Ahora envíalo a {c}. El cliente abre el enlace y responde enseguida.', gd_ok: 'Entendido', gd_skip: 'Saltar la guía',
      gd_practice_tip: 'Al final puedes ver tú mismo la pantalla del cliente.', gd_practice: 'Practicar: ver la pantalla del cliente', gd_practice_sub: 'Envía este presupuesto como "práctica" y abre la pantalla del cliente en este celular para que la pruebes.',
      prac_tag: 'Práctica', prac_clear: 'Borrar todas las prácticas', prac_clear_q: '¿Borrar {n} documento(s) de práctica?', prac_open: 'Abrir la pantalla del cliente en este celular', prac_wa: 'Enviar a mi WhatsApp', prac_done: 'Práctica hecha — borra las prácticas de una vez en Documentos',
      m_guide: 'Ver la guía de nuevo', m_guide_sub: 'Muestra otra vez la guía del primer presupuesto y los consejos', t_guide_reset: 'La guía volverá a aparecer desde el inicio',
      opts: 'Más opciones ▾', opts_sub: 'Descuento, anticipo, validez, materiales, notas, cupón, clave Pix — ya vienen llenos', ed_send: 'Enviar a {c}', ed_send_v: 'Enviar versión {v} a {c}', ed_send_nocli: 'Elegir cliente y enviar' },
    zh: { tab_home: '现在', hm_hello: '你好，{b}', hm_title: '现在要做的事', hm_mine: '轮到我 · {n}', hm_wait: '等客户 · {n}', hm_new: '新建报价', hm_empty: '发出报价后，下一步会显示在这里。',
      hm_summary: '本月摘要 · 待收 {v}', hm_draft_t: '有一份没写完的报价', hm_draft_b: '{c} · {n} 个项目', hm_draft_btn: '继续写报价', hm_draft_nocli: '还没选客户',
      sl_send: '报价已做好并转到 WhatsApp', sl_reply: '客户回复', sl_deal: '日期与合同', sl_qc: '报价和合同已发出', sl_sign: '签名', sl_dep: '收定金 (Pix)', sl_work: '干活', sl_rest: '收尾款',
      sl_cob_send: '已转到 WhatsApp', sl_cob_pay: '客户说"已付款"', sl_cob_ok: '确认收款', sl_os_plan: '日程', sl_os_work: '干活', sl_os_sign: '客户确认签名', sl_rec: '已转到 WhatsApp',
      ns_me: '现在轮到我', ns_client: '现在轮到客户', ns_end: '完成',
      ns_wait_t: '现在轮到{c}', ns_unseen_b: '{c}还没打开报价 — 打开时你会收到通知。', ns_viewed_b: '{c}已打开报价 — 回复时你会收到通知。', ns_remind: '再提醒一次',
      ns_send_t: '发出报价', ns_send_b: '通过 WhatsApp 给{c}发一个链接。客户无需注册就能打开并回复。', ns_send_btn: '把报价发给{c}', ns_finish_btn: '把报价写完',
      ns_replied_t: '{c}回复了：“{r}”', ns_replied_b: '看回复并作答。修改后的报价用同一个链接发出。', ns_replied_btn: '看回复并作答',
      ns_deal_t: '定日期和合同', ns_deal_b: '选择干活的时间。{c}会在同一链接收到日期和合同并签名。', ns_deal_btn: '选日期并发合同', ns_skip: '简单的活？跳过合同',
      ns_date_wait_b: '{c}确认日期后，就进入合同签名 — 你会收到通知。',
      ns_altdate_t: '{c}想换个日期', ns_altdate_b: '看看对方提议的日期：接受或另发一个。', ns_altdate_btn: '看提议的日期',
      ns_creq_t: '{c}要求修改合同', ns_creq_b: '看看想改什么，然后发新版本。', ns_creq_btn: '看要求并修改合同',
      ns_csigned_t: '{c}已签合同', ns_csigned_b: '只差你签名，{c}就能付定金。', ns_sign_btn: '签{c}的合同',
      ns_sign_t: '请签合同', ns_sign_b: '你和{c}都签名后进入下一步。你可以先签。', ns_sign_first_btn: '先签合同', ns_sign_wait_b: '{c}签合同时你会收到通知。',
      ns_dep_wait_b: '链接里已开放定金 Pix（{v}）— {c}付款时你会收到通知。', ns_dep_again: '再发一次定金请求',
      ns_claimed_t: '{c}说已付 {v}', ns_claimed_b: '先在银行 App 里确认钱到账，再点。', ns_got_btn: '已收到 {v}',
      ns_work_t: '干活', ns_work_b: '干完后给{c}发尾款请求。Pix 二维码在链接里。', ns_work_btn: '干完了 — 请求尾款 {v}', ns_got_alt: '已经收到了', ns_rest_wait_b: '尾款请求已发出 — {c}付款时你会收到通知。',
      ns_done_t: '全部完成', ns_done_b: '这份文件已付清。可以在下面"更多"里开收据。', ns_canceled_t: '已取消的文件', ns_canceled_b: '客户链接也已关闭。',
      ns_rec_t: '发出收据', ns_rec_b: '通过 WhatsApp 给{c}发收据链接。', ns_rec_btn: '把收据发给{c}', ns_rec_sent_t: '收据已发出', ns_rec_sent_b: '这是收到钱的记录，没有别的事要做。',
      ns_cob_send_t: '发出 Pix 收款', ns_cob_send_b: '{c}在链接里用二维码或复制码付款。', ns_cob_send_btn: '向{c}收 {v}', ns_cob_wait_b: '{c}付款并点"已付款"时你会收到通知。',
      ns_os_t: '干活并请客户签名确认', ns_os_b: '干完后打开施工单，请{c}在这部手机屏幕上签名。', ns_os_btn: '打开施工单并请客户签名', ns_os_done_t: '客户已签名确认', ns_os_done_b: '施工单已完成。',
      dt_view: '查看{k}', dt_more: '更多 ▾', dt_hist: '查看记录', dt_items: '项目',
      tip_reply: '这是第一次收到客户回复。打开就能看到客户选了什么（太贵、想修改…），一个按钮就能发第 2 版。', tip_deal: '这是第一份合同。选好日期后合同会自动生成。双方都签名后，定金 Pix 就会开放。',
      tip_dep: '这是第一次确认收款。即使客户点了"已付款"，App 也看不到你的银行。请在银行 App 里确认后再点"已收到"。', tip_ok: '知道了',
      gd_steps: ['客户', '要做的事', '确认', '发送'], gd_of: '第 {n} 步，共 4 步', gd_1: '点这里选择这份报价的客户。有名字就够了。', gd_2: '点这里选择要给{c}做的事。价格会保存下来，下次可以用。',
      gd_3: '确认合计。折扣、定金、有效期在"更多选项"里（已填好默认值）。', gd_4: '现在发给{c}。客户打开链接就能马上回复。', gd_ok: '知道了', gd_skip: '跳过引导',
      gd_practice_tip: '最后你可以自己看看客户看到的画面。', gd_practice: '练习：亲自看客户画面', gd_practice_sub: '把这份报价作为"练习"发出，并在这部手机上打开客户画面，亲手点一点。',
      prac_tag: '练习', prac_clear: '删除所有练习', prac_clear_q: '删除 {n} 份练习文件吗？', prac_open: '在这部手机上打开客户画面', prac_wa: '发到我的 WhatsApp', prac_done: '练习完成 — 可在"文件"里一次删除练习文件',
      m_guide: '重新看引导', m_guide_sub: '重新显示第一份报价的引导和提示', t_guide_reset: '引导会从头再显示一次',
      opts: '更多选项 ▾', opts_sub: '折扣、定金、有效期、材料、备注、优惠券、Pix 键 — 已填好默认值', ed_send: '发给{c}', ed_send_v: '把第 {v} 版发给{c}', ed_send_nocli: '选客户并发送' }
  };
  Object.keys(N).forEach(function (l) { if (I18N[l]) Object.assign(I18N[l], N[l]); });
  // criador: "publicar" no lugar de "fazer o serviço"
  var C = { ko: { sl_work: '게시하기', sl_rest: '잔금 받기 (입금 기한)', ns_work_t: '게시하기', ns_work_b: '게시가 끝나면 {c} 님에게 잔금 요청을 보내세요. Pix QR 은 링크에 있어요.', ns_work_btn: '게시 끝남 — 잔금 {v} 요청하기' },
    pt: { sl_work: 'Publicar', sl_rest: 'Receber o resto (prazo)', ns_work_t: 'Publicar', ns_work_b: 'Depois de publicar, envie a cobrança do resto para {c}. O QR do Pix está no link.', ns_work_btn: 'Publiquei — cobrar o resto de {v}' },
    en: { sl_work: 'Post', sl_rest: 'Get the rest (due date)', ns_work_t: 'Post', ns_work_b: 'After posting, send {c} the request for the rest. The Pix QR is on the link.', ns_work_btn: 'Posted — ask for the rest ({v})' },
    es: { sl_work: 'Publicar', sl_rest: 'Cobrar el resto (plazo)', ns_work_t: 'Publicar', ns_work_b: 'Después de publicar, envía a {c} el cobro del resto. El QR del Pix está en el enlace.', ns_work_btn: 'Publiqué — cobrar el resto ({v})' },
    zh: { sl_work: '发布', sl_rest: '收尾款（期限）', ns_work_t: '发布', ns_work_b: '发布后给{c}发尾款请求。Pix 二维码在链接里。', ns_work_btn: '已发布 — 请求尾款 {v}' } };
  if (typeof I18N_CRI !== 'undefined') Object.keys(C).forEach(function (l) { if (I18N_CRI[l]) Object.assign(I18N_CRI[l], C[l]); });
})();

/* M2.16 (1204) — chamar a atenção para a minha vez, "novidade" no que chegou, avisar o cliente pelo WhatsApp. */
(function () {
  var N = {
    ko: { here: '여기', news: '새 소식', wa_tell: '{c} 님에게 WhatsApp 으로 알리기', wa_tell_sub: '손님 화면은 이미 바뀌었어요. {c} 님이 안 보고 있을 수 있으니 한 번 알려 주세요.', wa_tell_push: '알림이 갔어요 · WhatsApp 으로도 알리기', wa_tell_close: '닫기' },
    pt: { here: 'Aqui', news: 'Novidade', wa_tell: 'Avisar {c} pelo WhatsApp', wa_tell_sub: 'A tela do cliente já mudou. {c} pode não estar olhando — avise uma vez.', wa_tell_push: 'O aviso foi · avisar também pelo WhatsApp', wa_tell_close: 'Fechar' },
    en: { here: 'Here', news: 'New', wa_tell: 'Tell {c} on WhatsApp', wa_tell_sub: "The client's screen already changed. {c} may not be looking — let them know once.", wa_tell_push: 'Alert sent · also tell on WhatsApp', wa_tell_close: 'Close' },
    es: { here: 'Aquí', news: 'Novedad', wa_tell: 'Avisar a {c} por WhatsApp', wa_tell_sub: 'La pantalla del cliente ya cambió. {c} puede no estar mirando — avísale una vez.', wa_tell_push: 'El aviso llegó · avisar también por WhatsApp', wa_tell_close: 'Cerrar' },
    zh: { here: '这里', news: '新消息', wa_tell: '通过 WhatsApp 告诉{c}', wa_tell_sub: '客户的页面已经更新了。{c}可能没在看 — 提醒一次吧。', wa_tell_push: '通知已发出 · 也用 WhatsApp 告诉', wa_tell_close: '关闭' }
  };
  Object.keys(N).forEach(function (l) { if (I18N[l]) Object.assign(I18N[l], N[l]); });
})();

/* M2.17 (1205) — "Recibo rápido" vira "Cobrar sem orçamento": primeiro cliente, o que fez e quanto; depois "Cobrar por Pix" ou "Só mandar recibo". */
(function () {
  var N = {
    ko: { quick_rec: '견적 없이 바로 돈 받기', qk_btn: '견적 없이 바로 돈 받기', qk_btn_sub: '작은 일·바로 끝난 일은 견적 없이 Pix로 받으세요', qk_title: '견적 없이 바로 돈 받기', qk_why: '견적·계약 없이 바로 끝나는 일에 쓰세요.',
      qk_what: '무엇을 했나요', qk_amount: '받을 금액', qk_how_got: '받은 방법(영수증만 보낼 때)', qk_cob: 'Pix로 청구하기', qk_cob_sub: '아직 돈을 안 받았어요. 손님에게 Pix 결제 링크를 보내요.',
      qk_rec: '영수증만 보내기', qk_rec_sub: '이미 돈을 받았어요(현금·Pix 등). 받았다는 영수증을 보내요.', qk_need: '손님과 할 일(금액)을 먼저 넣어 주세요.', qk_need_amt: '받을 금액이 0원이에요. 품목을 넣고 가격을 정해 주세요.', t_qk_cob: 'Pix 청구를 만들었어요 — 보내기 창이 열려요', t_qk_rec: '영수증을 만들었어요 — 보내기 창이 열려요' },
    pt: { quick_rec: 'Cobrar sem orçamento', qk_btn: 'Cobrar sem orçamento', qk_btn_sub: 'Serviço pequeno ou já feito: receba por Pix sem orçamento', qk_title: 'Cobrar sem orçamento', qk_why: 'Use para serviços que terminam na hora, sem orçamento nem contrato.',
      qk_what: 'O que você fez', qk_amount: 'Valor a receber', qk_how_got: 'Como recebeu (só para o recibo)', qk_cob: 'Cobrar por Pix', qk_cob_sub: 'Ainda não recebi. Manda ao cliente um link de pagamento Pix.',
      qk_rec: 'Só mandar o recibo', qk_rec_sub: 'Já recebi (dinheiro, Pix etc.). Manda o recibo de que recebeu.', qk_need: 'Escolha o cliente e o serviço (com valor) primeiro.', qk_need_amt: 'O valor está R$ 0,00. Adicione o item e o preço.', t_qk_cob: 'Cobrança Pix pronta — abrindo o envio', t_qk_rec: 'Recibo pronto — abrindo o envio' },
    en: { quick_rec: 'Get paid without a quote', qk_btn: 'Get paid without a quote', qk_btn_sub: 'Small or finished jobs: get paid by Pix without a quote', qk_title: 'Get paid without a quote', qk_why: 'Use it for jobs that end right away, without a quote or contract.',
      qk_what: 'What you did', qk_amount: 'Amount to receive', qk_how_got: 'How you got paid (only for the receipt)', qk_cob: 'Charge by Pix', qk_cob_sub: "I haven't been paid yet. Send the client a Pix payment link.",
      qk_rec: 'Just send the receipt', qk_rec_sub: 'I already got paid (cash, Pix etc.). Send a receipt saying so.', qk_need: 'Pick the client and the work (with a price) first.', qk_need_amt: 'The amount is R$ 0.00. Add the item and its price.', t_qk_cob: 'Pix charge ready — opening send', t_qk_rec: 'Receipt ready — opening send' },
    es: { quick_rec: 'Cobrar sin presupuesto', qk_btn: 'Cobrar sin presupuesto', qk_btn_sub: 'Trabajo pequeño o ya hecho: cobra por Pix sin presupuesto', qk_title: 'Cobrar sin presupuesto', qk_why: 'Úsalo para trabajos que terminan enseguida, sin presupuesto ni contrato.',
      qk_what: 'Qué hiciste', qk_amount: 'Monto a cobrar', qk_how_got: 'Cómo te pagaron (solo para el recibo)', qk_cob: 'Cobrar por Pix', qk_cob_sub: 'Todavía no me pagaron. Envía al cliente un enlace de pago Pix.',
      qk_rec: 'Solo enviar el recibo', qk_rec_sub: 'Ya me pagaron (efectivo, Pix, etc.). Envía el recibo de que lo recibiste.', qk_need: 'Elige primero el cliente y el trabajo (con precio).', qk_need_amt: 'El monto está en R$ 0,00. Agrega el trabajo y su precio.', t_qk_cob: 'Cobro Pix listo — abriendo el envío', t_qk_rec: 'Recibo listo — abriendo el envío' },
    zh: { quick_rec: '不用报价直接收钱', qk_btn: '不用报价直接收钱', qk_btn_sub: '小活或已经做完的活：不用报价，直接用 Pix 收钱', qk_title: '不用报价直接收钱', qk_why: '用于马上就能完成、不需要报价和合同的活。',
      qk_what: '做了什么', qk_amount: '要收的金额', qk_how_got: '收款方式（只用于收据）', qk_cob: '用 Pix 收款', qk_cob_sub: '还没收到钱。给客户发 Pix 付款链接。',
      qk_rec: '只发收据', qk_rec_sub: '已经收到钱了（现金、Pix 等）。发一张收款收据。', qk_need: '请先选择客户和要做的事（含价格）。', qk_need_amt: '金额为 R$ 0,00。请添加项目并填写价格。', t_qk_cob: 'Pix 收款单已生成 — 正在打开发送', t_qk_rec: '收据已生成 — 正在打开发送' }
  };
  Object.keys(N).forEach(function (l) { if (I18N[l]) Object.assign(I18N[l], N[l]); });
})();

/* M2.17 — rótulo curto no topo de Documentos (o longo empurrava o "?" para fora da tela de 360px) */
(function () { var N = { ko: '견적 없이 받기', pt: 'Sem orçamento', en: 'No quote', es: 'Sin presupuesto', zh: '直接收钱' }; Object.keys(N).forEach(function (l) { if (I18N[l]) I18N[l].qk_short = N[l]; }); })();

/* M2.18 (1205) — registro do profissional: convite, "Meu negócio" público, página /p/, fundadores, convite de colegas. */
(function () {
  var N = {
    ko: { bz_inv_k_sent: '첫 견적을 만들었어요!', bz_inv_k_doc: '첫 문서를 만들었어요!', bz_inv_k_paid: '첫 입금을 확인했어요!', bz_inv_t: '{b}, 손님이 찾을 수 있게 할까요?', bz_inv_1: '근처에서 "{p}" 찾는 손님에게 {b} 페이지를 보여 드려요.', bz_inv_1_cri: '크리에이터를 찾는 브랜드에게 {b} 페이지를 보여 드려요.',
      bz_inv_2: '내 업체 페이지 주소가 생겨요. 인스타·WhatsApp 에 붙여 쓰세요.', bz_inv_3: '일을 끝낸 손님의 진짜 평점이 쌓여요.', bz_inv_note: '무료 · 가입 없음 · 언제든 내릴 수 있어요. 손님 정보는 공개되지 않아요.', bz_inv_go: '내 업체 등록하기 (1분)', bz_inv_later: '다음에 할게요',
      bz_reg_t: '내 업체 등록', bz_reg_sub: '이미 넣어 둔 정보로 채웠어요. 확인만 하세요.', bz_reg_logo: '로고·이름은 내 업체에서 가져옴', bz_reg_profs: '하는 일', bz_reg_area: '일하는 지역 (손님이 이 동네에서 찾을 때 보여요)', bz_reg_city: '도시 고르기',
      bz_reg_hood_add: '+ 동네 추가', bz_reg_hood_ph: '동네 이름', bz_reg_bio: '한 줄 소개 (선택)', bz_reg_bio_ph: '예: 전기 설치·수리 15년. 당일 방문 가능.',
      bz_fd_t: '창립 업체 혜택 (처음 {max}곳 · 남은 자리 {left})', bz_fd_b: '"창립 업체" 배지 · 나중에 유료(Pro)가 생기면 계속 {d}% 할인 · 동료를 초대하면 검색에서 먼저 보여요', bz_fd_closed: '창립 업체 모집이 끝났어요', bz_fd_you: '창립 업체 · {y} — 나중에 Pro 가 생기면 계속 {d}% 할인',
      bz_pub_y: '공개되는 것', bz_pub_y_b: '로고 · 이름 · 하는 일 · 지역 · 소개 · 평점 · "WhatsApp 으로 견적 요청" 버튼', bz_pub_n: '공개 안 되는 것', bz_pub_n_b: '전화번호는 버튼 뒤에만 · 손님 이름·견적 내용은 공개 안 됨',
      bz_reg_go: '등록하고 내 페이지 보기', bz_save: '바뀐 내용 저장하기', bz_invite: '동료 업체 초대하기 (WhatsApp)', bz_invite_msg: 'Uso o OrçaPix para mandar orçamento e receber por Pix, e ainda tenho minha página de negócio. É grátis: {l}', bz_reg_note: '언제든 "내 업체"에서 고치거나 내릴 수 있어요',
      bz_need_city: '일하는 도시를 골라 주세요', bz_need_wa: '먼저 내 업체에 WhatsApp 번호를 넣어 주세요', bz_card_t: '내 업체 페이지', bz_card_none: '아직 등록 안 했어요 — 등록하면 손님이 찾을 수 있는 내 페이지가 생겨요.', bz_card_reg: '업체 등록하기',
      bz_addr: '내 페이지 주소', bz_copy: '주소 복사하기', bz_copied: '주소를 복사했어요', bz_insta: '인스타 소개란에 넣는 법', bz_insta_1: '인스타그램 → 프로필 편집', bz_insta_2: '"링크" → "외부 링크 추가"', bz_insta_3: '복사한 주소를 붙여 넣고 저장',
      bz_edit: '페이지 고치기', bz_view: '내 페이지 보기', bz_off: '공개 끄기', bz_on: '다시 공개하기', bz_off_q: '내 페이지를 내릴까요? 주소로 들어오면 "지금은 공개하지 않아요"가 보여요.', bz_off_note: '지금은 공개하지 않아요(꺼짐)',
      bz_slug: '주소 바꾸기 (1번만)', bz_slug_ph: '새 주소 이름(영문·숫자)', bz_slug_go: '이 주소로 바꾸기', bz_slug_taken: '이미 쓰는 주소예요', bz_slug_once: '주소는 한 번만 바꿀 수 있어요', t_bz_reg: '등록했어요 — 내 페이지가 생겼어요', t_bz_saved: '저장했어요', bz_invites: '초대해서 등록한 업체: {n}곳' },
    pt: { bz_inv_k_sent: 'Você fez o primeiro orçamento!', bz_inv_k_doc: 'Você fez o primeiro documento!', bz_inv_k_paid: 'Você confirmou o primeiro pagamento!', bz_inv_t: 'Quer que clientes encontrem {b}?', bz_inv_1: 'Quando alguém perto procurar {p}, mostramos {b}.', bz_inv_1_cri: 'Quando uma marca procurar criadores, mostramos {b}.',
      bz_inv_2: 'Você ganha o endereço da sua página. Cole no Instagram e no WhatsApp.', bz_inv_3: 'As notas de verdade, de clientes com serviço terminado, vão se juntando.', bz_inv_note: 'Grátis · sem cadastro · dá para tirar quando quiser. Os dados dos clientes não aparecem.', bz_inv_go: 'Cadastrar meu negócio (1 min)', bz_inv_later: 'Depois',
      bz_reg_t: 'Cadastrar meu negócio', bz_reg_sub: 'Já preenchemos com o que você colocou. É só conferir.', bz_reg_logo: 'Logo e nome vêm de Meu negócio', bz_reg_profs: 'O que você faz', bz_reg_area: 'Onde você trabalha (aparece quando alguém procurar nesses bairros)', bz_reg_city: 'Escolher cidade',
      bz_reg_hood_add: '+ Bairro', bz_reg_hood_ph: 'Nome do bairro', bz_reg_bio: 'Uma frase sobre você (opcional)', bz_reg_bio_ph: 'Ex.: Instalação e conserto elétrico há 15 anos. Atendo no mesmo dia.',
      bz_fd_t: 'Vantagem de fundador (primeiros {max} · restam {left})', bz_fd_b: 'Selo "Fundador" · quando o Pro (pago) chegar, {d}% de desconto enquanto assinar · convidando colegas, você aparece antes na busca', bz_fd_closed: 'As vagas de fundador acabaram', bz_fd_you: 'Fundador · {y} — quando o Pro chegar, {d}% de desconto',
      bz_pub_y: 'O que aparece', bz_pub_y_b: 'Logo · nome · o que faz · região · frase · nota · botão "Pedir orçamento no WhatsApp"', bz_pub_n: 'O que não aparece', bz_pub_n_b: 'Telefone só atrás do botão · nome dos clientes e conteúdo dos orçamentos ficam fechados',
      bz_reg_go: 'Cadastrar e ver minha página', bz_save: 'Salvar as mudanças', bz_invite: 'Convidar colegas (WhatsApp)', bz_invite_msg: 'Uso o OrçaPix para mandar orçamento e receber por Pix, e ainda tenho minha página de negócio. É grátis: {l}', bz_reg_note: 'Dá para mudar ou tirar quando quiser em "Meu negócio"',
      bz_need_city: 'Escolha a cidade onde você trabalha', bz_need_wa: 'Coloque primeiro o seu WhatsApp em Meu negócio', bz_card_t: 'Minha página de negócio', bz_card_none: 'Ainda não cadastrou — cadastrando, você ganha uma página onde clientes te encontram.', bz_card_reg: 'Cadastrar meu negócio',
      bz_addr: 'Endereço da minha página', bz_copy: 'Copiar endereço', bz_copied: 'Endereço copiado', bz_insta: 'Como colocar na bio do Instagram', bz_insta_1: 'Instagram → Editar perfil', bz_insta_2: '"Links" → "Adicionar link externo"', bz_insta_3: 'Cole o endereço copiado e salve',
      bz_edit: 'Mudar a página', bz_view: 'Ver minha página', bz_off: 'Tirar do ar', bz_on: 'Publicar de novo', bz_off_q: 'Tirar sua página do ar? Quem entrar pelo endereço vê "No momento não está pública".', bz_off_note: 'No momento não está pública (desligada)',
      bz_slug: 'Mudar o endereço (1 vez)', bz_slug_ph: 'Novo nome do endereço (letras e números)', bz_slug_go: 'Usar este endereço', bz_slug_taken: 'Este endereço já existe', bz_slug_once: 'O endereço só pode mudar uma vez', t_bz_reg: 'Cadastrado — sua página está no ar', t_bz_saved: 'Salvo', bz_invites: 'Colegas que entraram pelo seu convite: {n}' },
    en: { bz_inv_k_sent: 'You made your first quote!', bz_inv_k_doc: 'You made your first document!', bz_inv_k_paid: 'You confirmed your first payment!', bz_inv_t: 'Let clients find {b}?', bz_inv_1: 'When someone nearby looks for {p}, we show {b}.', bz_inv_1_cri: 'When a brand looks for creators, we show {b}.',
      bz_inv_2: 'You get your own page address. Paste it on Instagram and WhatsApp.', bz_inv_3: 'Real ratings from clients with finished jobs build up.', bz_inv_note: 'Free · no sign-up · take it down any time. Client data is never shown.', bz_inv_go: 'Register my business (1 min)', bz_inv_later: 'Later',
      bz_reg_t: 'Register my business', bz_reg_sub: 'We filled it with what you already entered. Just check.', bz_reg_logo: 'Logo and name come from My business', bz_reg_profs: 'What you do', bz_reg_area: 'Where you work (shown when someone searches these neighborhoods)', bz_reg_city: 'Pick a city',
      bz_reg_hood_add: '+ Neighborhood', bz_reg_hood_ph: 'Neighborhood name', bz_reg_bio: 'One line about you (optional)', bz_reg_bio_ph: 'E.g.: Electrical installs and repairs for 15 years. Same-day visits.',
      bz_fd_t: 'Founder perk (first {max} · {left} left)', bz_fd_b: '"Founder" badge · when Pro (paid) comes, {d}% off while you subscribe · invite colleagues to show up first in search', bz_fd_closed: 'Founder sign-up has ended', bz_fd_you: 'Founder · {y} — {d}% off when Pro comes',
      bz_pub_y: 'What is public', bz_pub_y_b: 'Logo · name · what you do · area · line · rating · "Ask for a quote on WhatsApp" button', bz_pub_n: 'What is not public', bz_pub_n_b: 'Phone only behind the button · client names and quote content stay private',
      bz_reg_go: 'Register and see my page', bz_save: 'Save changes', bz_invite: 'Invite colleagues (WhatsApp)', bz_invite_msg: 'I use OrçaPix to send quotes and get paid by Pix, and I have my own business page. It is free: {l}', bz_reg_note: 'Change or take it down any time in "My business"',
      bz_need_city: 'Pick the city where you work', bz_need_wa: 'First add your WhatsApp in My business', bz_card_t: 'My business page', bz_card_none: 'Not registered yet — register to get a page where clients find you.', bz_card_reg: 'Register my business',
      bz_addr: 'My page address', bz_copy: 'Copy address', bz_copied: 'Address copied', bz_insta: 'How to put it in your Instagram bio', bz_insta_1: 'Instagram → Edit profile', bz_insta_2: '"Links" → "Add external link"', bz_insta_3: 'Paste the copied address and save',
      bz_edit: 'Edit page', bz_view: 'See my page', bz_off: 'Take it down', bz_on: 'Publish again', bz_off_q: 'Take your page down? Visitors to the address will see "Not public right now".', bz_off_note: 'Not public right now (off)',
      bz_slug: 'Change address (once)', bz_slug_ph: 'New address name (letters and numbers)', bz_slug_go: 'Use this address', bz_slug_taken: 'That address is taken', bz_slug_once: 'The address can only change once', t_bz_reg: 'Registered — your page is live', t_bz_saved: 'Saved', bz_invites: 'Colleagues who joined from your invite: {n}' },
    es: { bz_inv_k_sent: '¡Hiciste tu primer presupuesto!', bz_inv_k_doc: '¡Hiciste tu primer documento!', bz_inv_k_paid: '¡Confirmaste tu primer pago!', bz_inv_t: '¿Quieres que los clientes encuentren a {b}?', bz_inv_1: 'Cuando alguien cerca busque {p}, mostramos a {b}.', bz_inv_1_cri: 'Cuando una marca busque creadores, mostramos a {b}.',
      bz_inv_2: 'Tendrás la dirección de tu página. Pégala en Instagram y WhatsApp.', bz_inv_3: 'Se juntan calificaciones reales de clientes con trabajo terminado.', bz_inv_note: 'Gratis · sin registro · puedes quitarla cuando quieras. Los datos de los clientes no se muestran.', bz_inv_go: 'Registrar mi negocio (1 min)', bz_inv_later: 'Después',
      bz_reg_t: 'Registrar mi negocio', bz_reg_sub: 'Lo llenamos con lo que ya pusiste. Solo revisa.', bz_reg_logo: 'Logo y nombre vienen de Mi negocio', bz_reg_profs: 'Lo que haces', bz_reg_area: 'Dónde trabajas (aparece cuando alguien busca en esos barrios)', bz_reg_city: 'Elegir ciudad',
      bz_reg_hood_add: '+ Barrio', bz_reg_hood_ph: 'Nombre del barrio', bz_reg_bio: 'Una frase sobre ti (opcional)', bz_reg_bio_ph: 'Ej.: Instalación y arreglos eléctricos hace 15 años. Atiendo el mismo día.',
      bz_fd_t: 'Ventaja de fundador (primeros {max} · quedan {left})', bz_fd_b: 'Sello "Fundador" · cuando llegue el Pro (pago), {d}% de descuento mientras lo pagues · invitando colegas apareces antes en la búsqueda', bz_fd_closed: 'Terminó la inscripción de fundadores', bz_fd_you: 'Fundador · {y} — {d}% de descuento cuando llegue el Pro',
      bz_pub_y: 'Lo que se ve', bz_pub_y_b: 'Logo · nombre · lo que haces · zona · frase · calificación · botón "Pedir presupuesto por WhatsApp"', bz_pub_n: 'Lo que no se ve', bz_pub_n_b: 'El teléfono solo detrás del botón · nombres de clientes y presupuestos quedan cerrados',
      bz_reg_go: 'Registrar y ver mi página', bz_save: 'Guardar cambios', bz_invite: 'Invitar colegas (WhatsApp)', bz_invite_msg: 'Uso OrçaPix para enviar presupuestos y cobrar por Pix, y tengo mi página de negocio. Es gratis: {l}', bz_reg_note: 'Puedes cambiarla o quitarla cuando quieras en "Mi negocio"',
      bz_need_city: 'Elige la ciudad donde trabajas', bz_need_wa: 'Primero pon tu WhatsApp en Mi negocio', bz_card_t: 'Mi página de negocio', bz_card_none: 'Aún no te registraste — al registrarte tienes una página donde los clientes te encuentran.', bz_card_reg: 'Registrar mi negocio',
      bz_addr: 'Dirección de mi página', bz_copy: 'Copiar dirección', bz_copied: 'Dirección copiada', bz_insta: 'Cómo ponerla en la bio de Instagram', bz_insta_1: 'Instagram → Editar perfil', bz_insta_2: '"Enlaces" → "Agregar enlace externo"', bz_insta_3: 'Pega la dirección copiada y guarda',
      bz_edit: 'Cambiar la página', bz_view: 'Ver mi página', bz_off: 'Quitar del aire', bz_on: 'Publicar de nuevo', bz_off_q: '¿Quitar tu página? Quien entre por la dirección verá "Por ahora no es pública".', bz_off_note: 'Por ahora no es pública (apagada)',
      bz_slug: 'Cambiar dirección (1 vez)', bz_slug_ph: 'Nuevo nombre de la dirección (letras y números)', bz_slug_go: 'Usar esta dirección', bz_slug_taken: 'Esa dirección ya existe', bz_slug_once: 'La dirección solo se puede cambiar una vez', t_bz_reg: 'Registrado — tu página está en línea', t_bz_saved: 'Guardado', bz_invites: 'Colegas que entraron por tu invitación: {n}' },
    zh: { bz_inv_k_sent: '你做好了第一份报价！', bz_inv_k_doc: '你做好了第一份文件！', bz_inv_k_paid: '你确认了第一笔收款！', bz_inv_t: '要让客户找到{b}吗？', bz_inv_1: '附近有人找{p}时，我们会展示{b}。', bz_inv_1_cri: '品牌方找创作者时，我们会展示{b}。',
      bz_inv_2: '你会有自己的页面地址，可以贴到 Instagram 和 WhatsApp。', bz_inv_3: '完成工作的客户留下的真实评分会慢慢累积。', bz_inv_note: '免费 · 无需注册 · 随时可以下线。客户信息不会公开。', bz_inv_go: '登记我的店（1 分钟）', bz_inv_later: '以后再说',
      bz_reg_t: '登记我的店', bz_reg_sub: '已用你填过的信息填好，确认一下就行。', bz_reg_logo: '标志和名称来自"我的店"', bz_reg_profs: '做什么', bz_reg_area: '工作区域（客户在这些街区搜索时会显示）', bz_reg_city: '选择城市',
      bz_reg_hood_add: '+ 添加街区', bz_reg_hood_ph: '街区名称', bz_reg_bio: '一句话介绍（可选）', bz_reg_bio_ph: '例如：电路安装维修 15 年，当天上门。',
      bz_fd_t: '创始商家福利（前 {max} 家 · 剩 {left} 个名额）', bz_fd_b: '"创始商家"徽章 · 以后推出付费 Pro 时，只要持续订阅就一直 {d}% 折扣 · 邀请同行可在搜索中靠前', bz_fd_closed: '创始商家招募已结束', bz_fd_you: '创始商家 · {y} — 推出 Pro 后一直 {d}% 折扣',
      bz_pub_y: '会公开的', bz_pub_y_b: '标志 · 名称 · 做什么 · 区域 · 介绍 · 评分 · "通过 WhatsApp 要报价"按钮', bz_pub_n: '不会公开的', bz_pub_n_b: '电话只在按钮后面 · 客户姓名和报价内容不公开',
      bz_reg_go: '登记并查看我的页面', bz_save: '保存修改', bz_invite: '邀请同行（WhatsApp）', bz_invite_msg: 'Uso o OrçaPix para mandar orçamento e receber por Pix, e ainda tenho minha página de negócio. É grátis: {l}', bz_reg_note: '随时可以在"我的店"里修改或下线',
      bz_need_city: '请选择你工作的城市', bz_need_wa: '请先在"我的店"填写 WhatsApp 号码', bz_card_t: '我的店铺页面', bz_card_none: '还没登记 — 登记后会有一个让客户找到你的页面。', bz_card_reg: '登记我的店',
      bz_addr: '我的页面地址', bz_copy: '复制地址', bz_copied: '地址已复制', bz_insta: '如何放进 Instagram 简介', bz_insta_1: 'Instagram → 编辑主页', bz_insta_2: '"链接" → "添加外部链接"', bz_insta_3: '粘贴复制的地址并保存',
      bz_edit: '修改页面', bz_view: '查看我的页面', bz_off: '下线', bz_on: '重新上线', bz_off_q: '要把页面下线吗？通过地址进来的人会看到"目前未公开"。', bz_off_note: '目前未公开（已关闭）',
      bz_slug: '更改地址（仅 1 次）', bz_slug_ph: '新地址名称（字母和数字）', bz_slug_go: '使用这个地址', bz_slug_taken: '这个地址已被使用', bz_slug_once: '地址只能改一次', t_bz_reg: '已登记 — 你的页面上线了', t_bz_saved: '已保存', bz_invites: '通过你的邀请登记的同行：{n} 家' }
  };
  Object.keys(N).forEach(function (l) { if (I18N[l]) Object.assign(I18N[l], N[l]); });
  var C = { ko: { bz_inv_t: '{b}, 브랜드가 찾을 수 있게 할까요?' }, pt: { bz_inv_t: 'Quer que marcas encontrem {b}?' }, en: { bz_inv_t: 'Let brands find {b}?' }, es: { bz_inv_t: '¿Quieres que las marcas encuentren a {b}?' }, zh: { bz_inv_t: '要让品牌方找到{b}吗？' } };
  if (typeof I18N_CRI !== 'undefined') Object.keys(C).forEach(function (l) { if (I18N_CRI[l]) Object.assign(I18N_CRI[l], C[l]); });
})();

/* M2.21 (1205) — primeira tela conforme o caminho: dois cartões (orçamento / cadastrar) e cadastro em 4 passos. */
(function () {
  var N = {
    ko: { wl_title: '무엇부터 할까요?', wl_sub: '하나를 고르세요. 다른 쪽은 나중에 언제든 할 수 있어요.', wl_q_t: '견적 보내기', wl_q_b: '손님이 있을 때 — 1분 만에 견적을 만들어 WhatsApp 으로 보내요', wl_r_t: '내 업체 등록하기', wl_r_b: '손님이 나를 찾게 — 내 업체 페이지가 생겨요',
      rg_s1: '하는 일', rg_s2: '상호', rg_s3: '지역', rg_s4: 'WhatsApp', rg_tip: '1분이면 끝나요. 다 하면 손님이 나를 찾을 수 있는 내 업체 페이지가 생겨요.', rg_next: '다음',
      rg_q1: '어떤 일을 하세요?', rg_q1_b: '3개까지 고를 수 있어요.', rg_q2: '상호와 로고', rg_logo_auto: '로고가 없으면 상호 첫 글자로 만들어요', rg_q3: '어디에서 일하세요?', rg_q4: '견적 요청을 받을 WhatsApp', rg_q4_b: '손님이 내 페이지에서 "견적 받기"를 누르면 이 번호로 와요.',
      rg_need_prof: '하는 일을 하나 골라 주세요', rg_need_name: '상호를 써 주세요(2글자 이상)', rg_done_t: '등록했어요 — 내 페이지가 생겼어요', rg_done_b: '첫 견적을 보내 보면 손님 화면과 Pix 결제까지 한 번에 볼 수 있어요.', rg_first_quote: '첫 견적 만들어 보기', rg_later: '나중에 할게요' },
    pt: { wl_title: 'Por onde começar?', wl_sub: 'Escolha um. O outro dá para fazer depois, quando quiser.', wl_q_t: 'Mandar um orçamento', wl_q_b: 'Tem cliente agora — faça o orçamento em 1 minuto e mande pelo WhatsApp', wl_r_t: 'Cadastrar meu negócio', wl_r_b: 'Para os clientes acharem você — ganhe a página do seu negócio',
      rg_s1: 'Serviço', rg_s2: 'Nome', rg_s3: 'Região', rg_s4: 'WhatsApp', rg_tip: 'Leva 1 minuto. No fim você ganha a página do seu negócio, onde os clientes acham você.', rg_next: 'Continuar',
      rg_q1: 'O que você faz?', rg_q1_b: 'Pode escolher até 3.', rg_q2: 'Nome do negócio e logo', rg_logo_auto: 'Sem logo, usamos as iniciais do nome', rg_q3: 'Onde você trabalha?', rg_q4: 'WhatsApp para receber pedidos', rg_q4_b: 'Quando o cliente tocar "Pedir orçamento" na sua página, a mensagem chega neste número.',
      rg_need_prof: 'Escolha pelo menos um serviço', rg_need_name: 'Escreva o nome do negócio (2 letras ou mais)', rg_done_t: 'Cadastrado — sua página está no ar', rg_done_b: 'Mande o primeiro orçamento para ver a tela do cliente e o Pix de uma vez.', rg_first_quote: 'Fazer o primeiro orçamento', rg_later: 'Depois' },
    en: { wl_title: 'Where do you want to start?', wl_sub: 'Pick one. You can do the other any time later.', wl_q_t: 'Send a quote', wl_q_b: 'You have a client now — make a quote in 1 minute and send it on WhatsApp', wl_r_t: 'Register my business', wl_r_b: 'So clients can find you — get your business page',
      rg_s1: 'Work', rg_s2: 'Name', rg_s3: 'Area', rg_s4: 'WhatsApp', rg_tip: 'Takes 1 minute. At the end you get your business page, where clients find you.', rg_next: 'Next',
      rg_q1: 'What do you do?', rg_q1_b: 'You can pick up to 3.', rg_q2: 'Business name and logo', rg_logo_auto: 'No logo? We use the initials of the name', rg_q3: 'Where do you work?', rg_q4: 'WhatsApp for quote requests', rg_q4_b: 'When a client taps "Ask for a quote" on your page, it comes to this number.',
      rg_need_prof: 'Pick at least one kind of work', rg_need_name: 'Write the business name (2 letters or more)', rg_done_t: 'Registered — your page is live', rg_done_b: 'Send your first quote to see the client screen and the Pix payment at once.', rg_first_quote: 'Make my first quote', rg_later: 'Later' },
    es: { wl_title: '¿Por dónde empezar?', wl_sub: 'Elige uno. El otro lo puedes hacer después, cuando quieras.', wl_q_t: 'Enviar un presupuesto', wl_q_b: 'Tienes un cliente ahora — haz el presupuesto en 1 minuto y envíalo por WhatsApp', wl_r_t: 'Registrar mi negocio', wl_r_b: 'Para que los clientes te encuentren — obtén la página de tu negocio',
      rg_s1: 'Trabajo', rg_s2: 'Nombre', rg_s3: 'Zona', rg_s4: 'WhatsApp', rg_tip: 'Toma 1 minuto. Al final tienes la página de tu negocio, donde los clientes te encuentran.', rg_next: 'Siguiente',
      rg_q1: '¿Qué haces?', rg_q1_b: 'Puedes elegir hasta 3.', rg_q2: 'Nombre del negocio y logo', rg_logo_auto: 'Sin logo, usamos las iniciales del nombre', rg_q3: '¿Dónde trabajas?', rg_q4: 'WhatsApp para recibir pedidos', rg_q4_b: 'Cuando el cliente toque "Pedir presupuesto" en tu página, llega a este número.',
      rg_need_prof: 'Elige al menos un trabajo', rg_need_name: 'Escribe el nombre del negocio (2 letras o más)', rg_done_t: 'Registrado — tu página está en línea', rg_done_b: 'Envía tu primer presupuesto para ver la pantalla del cliente y el Pix de una vez.', rg_first_quote: 'Hacer mi primer presupuesto', rg_later: 'Después' },
    zh: { wl_title: '先做哪一件？', wl_sub: '选一个。另一个以后随时都能做。', wl_q_t: '发报价', wl_q_b: '现在有客户 — 1 分钟做好报价，用 WhatsApp 发出', wl_r_t: '登记我的店', wl_r_b: '让客户找到你 — 获得你的店铺页面',
      rg_s1: '工作', rg_s2: '店名', rg_s3: '地区', rg_s4: 'WhatsApp', rg_tip: '1 分钟就好。完成后你会有自己的店铺页面，客户可以找到你。', rg_next: '下一步',
      rg_q1: '你做什么工作？', rg_q1_b: '最多可选 3 个。', rg_q2: '店名和标志', rg_logo_auto: '没有标志时，用店名的首字母', rg_q3: '你在哪里工作？', rg_q4: '接收报价请求的 WhatsApp', rg_q4_b: '客户在你的页面点"要报价"时，消息会发到这个号码。',
      rg_need_prof: '请至少选一个工作', rg_need_name: '请填写店名（2 个字以上）', rg_done_t: '已登记 — 你的页面上线了', rg_done_b: '发出第一份报价，就能一次看到客户界面和 Pix 付款。', rg_first_quote: '做第一份报价', rg_later: '以后再说' }
  };
  Object.keys(N).forEach(function (l) { if (I18N[l]) Object.assign(I18N[l], N[l]); });
})();

/* M2.22 (1205) — cadastro: só diz "preenchido" no que foi mesmo preenchido; vagas de fundador sem número até 200; nº do fundador. */
(function () {
  var N = {
    ko: { rg_new: '4가지만 넣으면 끝나요 (1분)', rg_tip2: '다 하면 손님이 나를 찾을 수 있는 내 업체 페이지가 생겨요.', rg_filled: '채워 뒀어요 — 맞는지 보세요',
      bz_fd_t2: '창립 업체 혜택 — 처음 {max}곳만', bz_fd_left: '남은 자리 {left}곳', bz_fd_no: '{n}번째 창립 업체예요', bz_need_wa2: 'WhatsApp 번호를 넣어 주세요',
      bz_inv_t0: '손님이 내 업체를 찾을 수 있게 할까요?', bz_me: '내 업체' },
    pt: { rg_new: 'São só 4 coisas (1 minuto)', rg_tip2: 'No fim você ganha a página do seu negócio, onde os clientes acham você.', rg_filled: 'Já preenchido — confira se está certo',
      bz_fd_t2: 'Vantagem de fundador — só os primeiros {max}', bz_fd_left: 'Restam {left} vagas', bz_fd_no: 'Você é o fundador nº {n}', bz_need_wa2: 'Coloque o seu número de WhatsApp',
      bz_inv_t0: 'Quer que clientes encontrem o seu negócio?', bz_me: 'o seu negócio' },
    en: { rg_new: 'Just 4 things (1 minute)', rg_tip2: 'At the end you get your business page, where clients find you.', rg_filled: 'Filled in — check it is right',
      bz_fd_t2: 'Founder perk — first {max} only', bz_fd_left: '{left} spots left', bz_fd_no: 'You are founder no. {n}', bz_need_wa2: 'Add your WhatsApp number',
      bz_inv_t0: 'Let clients find your business?', bz_me: 'your business' },
    es: { rg_new: 'Solo 4 cosas (1 minuto)', rg_tip2: 'Al final tienes la página de tu negocio, donde los clientes te encuentran.', rg_filled: 'Ya completado — revisa que esté bien',
      bz_fd_t2: 'Ventaja de fundador — solo los primeros {max}', bz_fd_left: 'Quedan {left} lugares', bz_fd_no: 'Eres el fundador n.º {n}', bz_need_wa2: 'Pon tu número de WhatsApp',
      bz_inv_t0: '¿Quieres que los clientes encuentren tu negocio?', bz_me: 'tu negocio' },
    zh: { rg_new: '只要填 4 项（1 分钟）', rg_tip2: '完成后你会有自己的店铺页面，客户可以找到你。', rg_filled: '已帮你填好 — 请看看对不对',
      bz_fd_t2: '创始商家福利 — 仅限前 {max} 家', bz_fd_left: '还剩 {left} 个名额', bz_fd_no: '你是第 {n} 位创始商家', bz_need_wa2: '请填写 WhatsApp 号码',
      bz_inv_t0: '要让客户找到你的店吗？', bz_me: '你的店' }
  };
  Object.keys(N).forEach(function (l) { if (I18N[l]) Object.assign(I18N[l], N[l]); });
})();
// [M2.23] 새로 온 것 배지 · 새 버전 띠 · 동네 자동 완성·CEP · ○번째(이름과 함께)
(function () {
  var N = {
    ko: { news: '새로 왔어요', upd_t: '새 버전이 나왔어요', upd_s: '눌러서 바로 바꾸세요', upd_go: '지금 업데이트', upd_ing: '업데이트 중…', upd_x: '닫기', upd_done: '새 버전 v{v} 로 바뀌었어요',
      hd_ph: '동네 — 두세 글자만 치면 나와요', hd_add: "+ '{n}' 추가", hd_max: '동네는 6개까지예요', hd_cep: 'CEP 로 찾기', hd_cep_l: 'CEP (8자리)', hd_cep_wait: '찾는 중…',
      hd_cep_no: '못 찾았어요 — 동네 이름을 직접 넣어 주세요', hd_cep_other: '이 CEP 는 {c} 예요 — 도시를 먼저 바꿔 주세요', hd_cep_nob: '이 CEP 에는 동네가 없어요 — 직접 넣어 주세요',
      bz_fd_no2: '{b}{p} {n}번째 창립 업체예요' },
    pt: { news: 'NOVO', upd_t: 'Saiu uma versão nova', upd_s: 'Toque para trocar agora', upd_go: 'Atualizar agora', upd_ing: 'Atualizando…', upd_x: 'Fechar', upd_done: 'Pronto — agora é a versão v{v}',
      hd_ph: 'Bairro — digite 2 ou 3 letras', hd_add: "+ Adicionar '{n}'", hd_max: 'Até 6 bairros', hd_cep: 'Buscar pelo CEP', hd_cep_l: 'CEP (8 números)', hd_cep_wait: 'Buscando…',
      hd_cep_no: 'Não achamos — digite o nome do bairro', hd_cep_other: 'Este CEP é de {c} — troque a cidade primeiro', hd_cep_nob: 'Este CEP não tem bairro — digite o nome',
      bz_fd_no2: '{b} é o fundador nº {n}' },
    en: { news: 'NEW', upd_t: 'A new version is out', upd_s: 'Tap to switch now', upd_go: 'Update now', upd_ing: 'Updating…', upd_x: 'Close', upd_done: 'Updated to v{v}',
      hd_ph: 'Neighborhood — type 2 or 3 letters', hd_add: "+ Add '{n}'", hd_max: 'Up to 6 neighborhoods', hd_cep: 'Find by CEP', hd_cep_l: 'CEP (8 digits)', hd_cep_wait: 'Searching…',
      hd_cep_no: 'Not found — type the neighborhood name', hd_cep_other: 'This CEP is in {c} — change the city first', hd_cep_nob: 'This CEP has no neighborhood — type it',
      bz_fd_no2: '{b} is founder no. {n}' },
    es: { news: 'NUEVO', upd_t: 'Salió una versión nueva', upd_s: 'Toca para cambiar ahora', upd_go: 'Actualizar ahora', upd_ing: 'Actualizando…', upd_x: 'Cerrar', upd_done: 'Listo — ahora es la versión v{v}',
      hd_ph: 'Barrio — escribe 2 o 3 letras', hd_add: "+ Agregar '{n}'", hd_max: 'Hasta 6 barrios', hd_cep: 'Buscar por CEP', hd_cep_l: 'CEP (8 números)', hd_cep_wait: 'Buscando…',
      hd_cep_no: 'No lo encontramos — escribe el nombre del barrio', hd_cep_other: 'Este CEP es de {c} — cambia la ciudad primero', hd_cep_nob: 'Este CEP no tiene barrio — escríbelo',
      bz_fd_no2: '{b} es el fundador n.º {n}' },
    zh: { news: '新到', upd_t: '新版本来了', upd_s: '点一下马上更新', upd_go: '立即更新', upd_ing: '正在更新…', upd_x: '关闭', upd_done: '已更新到 v{v}',
      hd_ph: '街区 — 输入两三个字母即可', hd_add: "+ 添加“{n}”", hd_max: '最多 6 个街区', hd_cep: '用 CEP 查找', hd_cep_l: 'CEP（8 位数字）', hd_cep_wait: '查找中…',
      hd_cep_no: '没找到 — 请直接输入街区名', hd_cep_other: '这个 CEP 属于 {c} — 请先更改城市', hd_cep_nob: '这个 CEP 没有街区 — 请直接输入',
      bz_fd_no2: '{b}是第 {n} 位创始商家' }
  };
  Object.keys(N).forEach(function (l) { if (I18N[l]) Object.assign(I18N[l], N[l]); });
})();
// [M2.24] 동네 칸 이름표 · 쿠폰 화면 · 다음 할 일 말풍선
(function () {
  var N = {
    ko: { hd_lbl: '일하는 동네 (손님이 이 동네에서 찾을 때 보여요)', hd_nocity: '도시를 먼저 고르면 동네 후보가 나와요',
      m_coupons_sub: '할인 쿠폰 만들기·보내기', cp_n: '쓸 수 있는 쿠폰 {n}개', cp_intro: '손님에게 줄 할인 쿠폰을 만들고 WhatsApp 으로 보내세요. 견적서·영수증의 할인에서 고르면 손님 화면에도 "쿠폰 코드"가 보여요.',
      cp_name: '쿠폰 이름', cp_name_ph: '예: 여름 할인', cp_once: '1회', cp_min: '최소 금액 (선택)', cp_min_ph: '없음', cp_min_s: '{v} 이상일 때', cp_min_no: '이 쿠폰은 {v} 이상일 때만 써요',
      cp_send: 'WhatsApp 으로 보내기', cp_on: '켜기', cp_off_b: '끄기', cp_pick: '쿠폰 고르기', cp_nopage: '내 페이지를 등록하면 쿠폰 메시지에 내 페이지 링크가 같이 가요.',
      cp_share2: '{b}의 {n}: {v} 할인! 다음 견적을 받을 때 코드 {c} 를 알려 주세요.', cp_share_l: '견적 요청은 여기서:',
      nh_send: '다 넣었으면 {c} 님에게 보내세요 ↓', nh_qk: '주문을 다 넣었으면 Pix로 청구하세요 ↓' },
    pt: { hd_lbl: 'Bairros onde você trabalha (aparece quando alguém procurar neles)', hd_nocity: 'Escolha a cidade primeiro para ver os bairros',
      m_coupons_sub: 'Criar e enviar cupons de desconto', cp_n: '{n} cupom(ns) ativo(s)', cp_intro: 'Crie cupons de desconto e mande pelo WhatsApp. Escolha o cupom no desconto do orçamento ou recibo e o cliente vê "Cupom CÓDIGO" na página dele.',
      cp_name: 'Nome do cupom', cp_name_ph: 'Ex.: Promoção de verão', cp_once: '1 vez', cp_min: 'Valor mínimo (opcional)', cp_min_ph: 'Sem mínimo', cp_min_s: 'a partir de {v}', cp_min_no: 'Este cupom vale só a partir de {v}',
      cp_send: 'Enviar no WhatsApp', cp_on: 'Ativar', cp_off_b: 'Desativar', cp_pick: 'Escolher cupom', cp_nopage: 'Com a sua página cadastrada, o link dela vai junto na mensagem do cupom.',
      cp_share2: '{n} de {b}: {v} de desconto! No próximo orçamento, informe o código {c}.', cp_share_l: 'Peça seu orçamento aqui:',
      nh_send: 'Terminou? Envie para {c} ↓', nh_qk: 'Colocou tudo? Cobre por Pix ↓' },
    en: { hd_lbl: 'Neighborhoods you serve (shown when someone searches them)', hd_nocity: 'Pick the city first to see neighborhoods',
      m_coupons_sub: 'Create and send discount coupons', cp_n: '{n} active coupon(s)', cp_intro: 'Create discount coupons and send them on WhatsApp. Pick a coupon in the discount of a quote or receipt and the client sees "Coupon CODE" on their page.',
      cp_name: 'Coupon name', cp_name_ph: 'E.g. Summer deal', cp_once: 'Once', cp_min: 'Minimum amount (optional)', cp_min_ph: 'No minimum', cp_min_s: 'from {v}', cp_min_no: 'This coupon only works from {v}',
      cp_send: 'Send on WhatsApp', cp_on: 'Turn on', cp_off_b: 'Turn off', cp_pick: 'Pick a coupon', cp_nopage: 'Once your page is registered, its link goes along with the coupon message.',
      cp_share2: '{n} from {b}: {v} off! On your next quote, tell us the code {c}.', cp_share_l: 'Ask for a quote here:',
      nh_send: 'All set? Send it to {c} ↓', nh_qk: 'Everything in? Charge by Pix ↓' },
    es: { hd_lbl: 'Barrios donde trabajas (aparece cuando alguien busque en ellos)', hd_nocity: 'Elige la ciudad primero para ver los barrios',
      m_coupons_sub: 'Crear y enviar cupones de descuento', cp_n: '{n} cupón(es) activo(s)', cp_intro: 'Crea cupones de descuento y envíalos por WhatsApp. Elige el cupón en el descuento del presupuesto o recibo y el cliente ve "Cupón CÓDIGO" en su página.',
      cp_name: 'Nombre del cupón', cp_name_ph: 'Ej.: Oferta de verano', cp_once: '1 vez', cp_min: 'Monto mínimo (opcional)', cp_min_ph: 'Sin mínimo', cp_min_s: 'desde {v}', cp_min_no: 'Este cupón vale solo desde {v}',
      cp_send: 'Enviar por WhatsApp', cp_on: 'Activar', cp_off_b: 'Desactivar', cp_pick: 'Elegir cupón', cp_nopage: 'Con tu página registrada, su enlace va junto con el mensaje del cupón.',
      cp_share2: '{n} de {b}: ¡{v} de descuento! En tu próximo presupuesto, dinos el código {c}.', cp_share_l: 'Pide tu presupuesto aquí:',
      nh_send: '¿Listo? Envíalo a {c} ↓', nh_qk: '¿Pusiste todo? Cobra por Pix ↓' },
    zh: { hd_lbl: '服务的街区（有人搜索这些街区时会显示）', hd_nocity: '先选城市，才会出现街区候选',
      m_coupons_sub: '创建并发送优惠券', cp_n: '可用优惠券 {n} 张', cp_intro: '创建优惠券并通过 WhatsApp 发送。在报价或收据的折扣里选择优惠券，客户页面也会显示“优惠券 代码”。',
      cp_name: '优惠券名称', cp_name_ph: '例：夏季优惠', cp_once: '1 次', cp_min: '最低金额（可选）', cp_min_ph: '无', cp_min_s: '满 {v} 可用', cp_min_no: '这张优惠券满 {v} 才能用',
      cp_send: '用 WhatsApp 发送', cp_on: '启用', cp_off_b: '停用', cp_pick: '选择优惠券', cp_nopage: '登记了我的页面后，优惠券消息会附上页面链接。',
      cp_share2: '{b}的{n}：优惠 {v}！下次要报价时请告诉我们代码 {c}。', cp_share_l: '在这里要报价：',
      nh_send: '都填好了？发给{c} ↓', nh_qk: '都填好了？用 Pix 收款 ↓' }
  };
  Object.keys(N).forEach(function (l) { if (I18N[l]) Object.assign(I18N[l], N[l]); });
})();
// [M2.25] 동네 칸 글자 입력 · CEP 주소 · 부르는 이름 · 창립 카드 · 인스타/WhatsApp Business 링크
(function () {
  var N = {
    ko: { hd_ph2: '다른 동네', hd_more: '+ 동네 더 넣기', hd_lbl2: '일하는 동네 (손님이 이 동네로 찾으면 보여요)', hd_cep_no2: '이 CEP를 못 찾았어요. 동네를 직접 써 주세요',
      ad_rua: '거리', ad_num: '번지', ad_comp: '보충 (건물·호수)', opt: '선택', ad_note: '번지는 안 써도 돼요. 쓰더라도 손님에게는 동네와 도시만 보여요.', ad_show: '내 페이지에 거리·번지도 보여 주기',
      biz_name2: '상호 (가게·업체 이름)', call_l: '손님이 뭐라고 부르면 될까요?', call_ph: '예: 마르코스', call_h: '손님이 연락할 때 이 이름으로 불러요. 예: 마르코스, 아나 언니',
      call_tip_t: '부르는 이름을 넣어 보세요', call_tip_b: '지금은 손님에게 "{b}" 로 보여요. 사람 이름을 넣으면 손님이 더 편하게 연락해요.', call_tip_go: '이름 넣기',
      fd_card_t: '창립 업체 {max}곳', fd_card_1: 'Pro 가 나오면 평생 {d}% 할인', fd_card_2: '공개 페이지에 "창립 업체 2026" 배지', fd_yes: '창립 업체예요',
      ig_h: '인스타·WhatsApp 프로필에 내 페이지 넣기', ig_go: '내 페이지 링크 복사하고 인스타 열기', ig_done: "복사됐어요. 인스타에서 '링크' → '외부 링크 추가'에 붙여 넣으세요",
      ig_s1: '프로필 편집', ig_s2: "'링크' → '외부 링크 추가'", ig_s3: '붙여 넣고 저장', ig_cnt: '인스타에서 온 손님 {n}명',
      wb_go: '링크 복사 · WhatsApp Business', wb_done: "복사됐어요. WhatsApp Business 에서 '설정' → '비즈니스 도구' → '비즈니스 프로필' → '웹사이트'에 붙여 넣으세요", wb_cnt: 'WhatsApp 프로필에서 온 손님 {n}명' },
    pt: { hd_ph2: 'Outro bairro', hd_more: '+ Adicionar outro bairro', hd_lbl2: 'Bairros onde trabalha (aparece quando procuram esses bairros)', hd_cep_no2: 'Não encontramos este CEP. Escreva o bairro',
      ad_rua: 'Rua', ad_num: 'Número', ad_comp: 'Complemento', opt: 'opcional', ad_note: 'Não precisa pôr o número. Mesmo que ponha, o cliente só vê o bairro e a cidade.', ad_show: 'Mostrar rua e número na minha página',
      biz_name2: 'Nome do negócio', call_l: 'Como seus clientes podem te chamar?', call_ph: 'Ex.: Marcos', call_h: 'É o nome que aparece quando o cliente fala com você. Ex.: Marcos, Dona Ana',
      call_tip_t: 'Diga como os clientes podem te chamar', call_tip_b: 'Hoje o cliente vê "{b}". Com o seu nome, ele fala com você mais à vontade.', call_tip_go: 'Pôr meu nome',
      fd_card_t: '{max} negócios fundadores', fd_card_1: '{d}% de desconto para sempre quando o Pro chegar', fd_card_2: 'Selo "Fundador 2026" na sua página', fd_yes: 'Você é negócio fundador',
      ig_h: 'Sua página no perfil do Instagram e do WhatsApp', ig_go: 'Copiar link e abrir o Instagram', ig_done: "Copiado! No Instagram, toque em 'Links' → 'Adicionar link externo' e cole",
      ig_s1: 'Editar perfil', ig_s2: "'Links' → 'Adicionar link externo'", ig_s3: 'Colar e salvar', ig_cnt: '{n} clientes vieram do Instagram',
      wb_go: 'Copiar link · WhatsApp Business', wb_done: "Copiado! No WhatsApp Business: 'Configurações' → 'Ferramentas comerciais' → 'Perfil comercial' → 'Site' e cole", wb_cnt: '{n} clientes vieram do perfil do WhatsApp' },
    en: { hd_ph2: 'Another neighborhood', hd_more: '+ Add another neighborhood', hd_lbl2: 'Neighborhoods you work in (shown when people search them)', hd_cep_no2: "We couldn't find this CEP. Please type the neighborhood",
      ad_rua: 'Street', ad_num: 'Number', ad_comp: 'Unit / building', opt: 'optional', ad_note: "You don't need the number. Even if you add it, clients only see the neighborhood and city.", ad_show: 'Show street and number on my page',
      biz_name2: 'Business name', call_l: 'What can your clients call you?', call_ph: 'E.g.: Marcos', call_h: 'This is the name clients see when they talk to you. E.g.: Marcos, Ms. Ana',
      call_tip_t: 'Add the name clients can call you', call_tip_b: 'Clients now see "{b}". With your own name they feel freer to reach out.', call_tip_go: 'Add my name',
      fd_card_t: '{max} founding businesses', fd_card_1: '{d}% off for life when Pro launches', fd_card_2: '"Founder 2026" badge on your page', fd_yes: 'You are a founding business',
      ig_h: 'Put your page on your Instagram and WhatsApp profile', ig_go: 'Copy link & open Instagram', ig_done: "Copied! In Instagram, tap 'Links' → 'Add external link' and paste",
      ig_s1: 'Edit profile', ig_s2: "'Links' → 'Add external link'", ig_s3: 'Paste and save', ig_cnt: '{n} clients came from Instagram',
      wb_go: 'Copy link · WhatsApp Business', wb_done: "Copied! In WhatsApp Business: 'Settings' → 'Business tools' → 'Business profile' → 'Website' and paste", wb_cnt: '{n} clients came from your WhatsApp profile' },
    es: { hd_ph2: 'Otro barrio', hd_more: '+ Agregar otro barrio', hd_lbl2: 'Barrios donde trabajas (se ve cuando buscan esos barrios)', hd_cep_no2: 'No encontramos este CEP. Escribe el barrio',
      ad_rua: 'Calle', ad_num: 'Número', ad_comp: 'Complemento', opt: 'opcional', ad_note: 'No hace falta el número. Aunque lo pongas, el cliente solo ve el barrio y la ciudad.', ad_show: 'Mostrar calle y número en mi página',
      biz_name2: 'Nombre del negocio', call_l: '¿Cómo te pueden llamar tus clientes?', call_ph: 'Ej.: Marcos', call_h: 'Es el nombre que ve el cliente cuando habla contigo. Ej.: Marcos, Doña Ana',
      call_tip_t: 'Pon cómo te pueden llamar', call_tip_b: 'Ahora el cliente ve "{b}". Con tu nombre te escribe con más confianza.', call_tip_go: 'Poner mi nombre',
      fd_card_t: '{max} negocios fundadores', fd_card_1: '{d}% de descuento de por vida cuando llegue Pro', fd_card_2: 'Insignia "Fundador 2026" en tu página', fd_yes: 'Eres negocio fundador',
      ig_h: 'Pon tu página en tu perfil de Instagram y WhatsApp', ig_go: 'Copiar enlace y abrir Instagram', ig_done: "¡Copiado! En Instagram, toca 'Enlaces' → 'Agregar enlace externo' y pega",
      ig_s1: 'Editar perfil', ig_s2: "'Enlaces' → 'Agregar enlace externo'", ig_s3: 'Pegar y guardar', ig_cnt: '{n} clientes vinieron de Instagram',
      wb_go: 'Copiar enlace · WhatsApp Business', wb_done: "¡Copiado! En WhatsApp Business: 'Ajustes' → 'Herramientas para la empresa' → 'Perfil de empresa' → 'Sitio web' y pega", wb_cnt: '{n} clientes vinieron de tu perfil de WhatsApp' },
    zh: { hd_ph2: '其他街区', hd_more: '+ 再加一个街区', hd_lbl2: '服务的街区（有人搜索这些街区时会显示）', hd_cep_no2: '找不到这个 CEP，请直接填写街区',
      ad_rua: '街道', ad_num: '门牌号', ad_comp: '补充（楼栋·房号）', opt: '可选', ad_note: '门牌号可以不填。就算填了，客户也只看到街区和城市。', ad_show: '在我的页面显示街道和门牌号',
      biz_name2: '商号（店铺·公司名称）', call_l: '客户怎么称呼您？', call_ph: '例：马科斯', call_h: '客户联系您时会用这个名字称呼。例：马科斯、安娜姐',
      call_tip_t: '填写客户对您的称呼', call_tip_b: '现在客户看到的是“{b}”。填上您的名字，客户联系起来更自在。', call_tip_go: '填写名字',
      fd_card_t: '创始商家 {max} 家', fd_card_1: 'Pro 上线后终身 {d}% 折扣', fd_card_2: '公开页面显示“创始商家 2026”徽章', fd_yes: '您是创始商家',
      ig_h: '把我的页面放到 Instagram·WhatsApp 简介', ig_go: '复制链接并打开 Instagram', ig_done: '已复制。在 Instagram 点“链接”→“添加外部链接”并粘贴',
      ig_s1: '编辑主页', ig_s2: '“链接”→“添加外部链接”', ig_s3: '粘贴并保存', ig_cnt: '从 Instagram 来的客户 {n} 位',
      wb_go: '复制链接 · WhatsApp Business', wb_done: '已复制。在 WhatsApp Business：“设置”→“商务工具”→“商家资料”→“网站”并粘贴', wb_cnt: '从 WhatsApp 简介来的客户 {n} 位' }
  };
  Object.keys(N).forEach(function (l) { if (I18N[l]) Object.assign(I18N[l], N[l]); });
})();
// [M2.26] 버튼 글은 하는 일만(이름은 버튼 밖) · 보내기 버튼 이름 고정
(function () {
  var N = {
    ko: { ed_send: '손님에게 보내기', ed_to: '받는 사람: {c}', ed_to_v: '{v}차', nh_send: '다 넣었으면 손님에게 보내세요 ↓',
      ns_send_btn: '손님에게 견적 보내기', ns_sign_btn: '계약서에 서명하기', ns_rec_btn: '손님에게 영수증 보내기', ns_cob_send_btn: '손님에게 청구 보내기', wa_tell: 'WhatsApp 으로 알리기' },
    pt: { ed_send: 'Enviar ao cliente', ed_to: 'Para: {c}', ed_to_v: 'versão {v}', nh_send: 'Terminou? Envie ao cliente ↓',
      ns_send_btn: 'Enviar orçamento', ns_sign_btn: 'Assinar o contrato', ns_rec_btn: 'Enviar recibo', ns_cob_send_btn: 'Enviar cobrança', wa_tell: 'Avisar pelo WhatsApp' },
    en: { ed_send: 'Send to client', ed_to: 'To: {c}', ed_to_v: 'version {v}', nh_send: 'All set? Send it to the client ↓',
      ns_send_btn: 'Send the quote', ns_sign_btn: 'Sign the contract', ns_rec_btn: 'Send the receipt', ns_cob_send_btn: 'Send the charge', wa_tell: 'Tell on WhatsApp' },
    es: { ed_send: 'Enviar al cliente', ed_to: 'Para: {c}', ed_to_v: 'versión {v}', nh_send: '¿Listo? Envíalo al cliente ↓',
      ns_send_btn: 'Enviar presupuesto', ns_sign_btn: 'Firmar el contrato', ns_rec_btn: 'Enviar recibo', ns_cob_send_btn: 'Enviar cobro', wa_tell: 'Avisar por WhatsApp' },
    zh: { ed_send: '发给客户', ed_to: '收件人：{c}', ed_to_v: '第 {v} 版', nh_send: '都填好了？发给客户 ↓',
      ns_send_btn: '发送报价', ns_sign_btn: '签署合同', ns_rec_btn: '发送收据', ns_cob_send_btn: '发送收款请求', wa_tell: '通过 WhatsApp 告知' }
  };
  Object.keys(N).forEach(function (l) { if (I18N[l]) Object.assign(I18N[l], N[l]); });
})();
// [M2.27] 서명 뒤 잠금 · 손님 서명 → 빨간 할 일 · 화면 이름 · 미리 보기 글
(function () {
  var N = {
    ko: { ns_urg: '서명하고 손님에게 보내세요', todo_sign: '할 일: 서명하고 보내기', ct_more: '더 보기', ct_newver: '새 판 만들기 (양쪽 다시 서명)', ct_newver_t: '새 판 만들기',
      ct_locked: '서명한 계약서는 고칠 수 없어요. 꼭 바꿔야 하면 새 판을 만들어요 — 두 사람 모두 다시 서명해요.', ct_newver_q: '새 판을 만들까요? 지금 서명은 지워지고 두 사람 모두 다시 서명해야 해요.',
      sg_done_t: '서명했어요 ✓', sg_done_b: '이제 {c} 님에게 보내서 알려 주세요. 손님은 링크에서 선금을 낼 수 있어요.', sg_later: '나중에', scr_reply: '손님 답', pv_l: '미리 보기', ed_btn: '수정', del_btn: '삭제', del_item_q: '"{n}" 품목을 삭제할까요?', todo_tab: '급한 할 일', cl_edit_t: '손님 정보 수정', cl_del_q: '{n} 님을 손님 목록에서 삭제할까요? 보낸 문서는 그대로 남아요.', t_cl_del: '{n} 님을 삭제했어요', ns_all_t: '모두 끝났어요', ns_all_b: '입금까지 확인했어요. 더 할 일은 없어요.', ns_nothing: '할 일 없음', ns_mk_rec: '영수증 만들기 (선택)', ns_see_rec: '자동으로 만든 영수증 보기' },
    pt: { ns_urg: 'Assine e envie ao cliente', todo_sign: 'Fazer: assinar e enviar', ct_more: 'Mais', ct_newver: 'Fazer nova versão (os dois assinam de novo)', ct_newver_t: 'Nova versão',
      ct_locked: 'Contrato assinado não se edita. Se precisar mudar, faça uma versão nova — os dois assinam de novo.', ct_newver_q: 'Fazer uma versão nova? As assinaturas atuais caem e os dois precisam assinar de novo.',
      sg_done_t: 'Assinado ✓', sg_done_b: 'Agora envie para {c} saber. No link, o cliente já pode pagar o sinal.', sg_later: 'Depois', scr_reply: 'Resposta', pv_l: 'Prévia', ed_btn: 'Editar', del_btn: 'Excluir', del_item_q: 'Excluir o item "{n}"?', todo_tab: 'Tarefa urgente', cl_edit_t: 'Editar cliente', cl_del_q: 'Excluir {n} da lista de clientes? Os documentos enviados continuam.', t_cl_del: '{n} excluído(a)', ns_all_t: 'Tudo concluído', ns_all_b: 'O pagamento foi confirmado. Não falta nada.', ns_nothing: 'Nada a fazer', ns_mk_rec: 'Fazer recibo (opcional)', ns_see_rec: 'Ver o recibo feito sozinho' },
    en: { ns_urg: 'Sign and send to the client', todo_sign: 'To do: sign and send', ct_more: 'More', ct_newver: 'Make a new version (both sign again)', ct_newver_t: 'New version',
      ct_locked: 'A signed contract can\'t be edited. If it must change, make a new version — both of you sign again.', ct_newver_q: 'Make a new version? The current signatures are removed and both of you must sign again.',
      sg_done_t: 'Signed ✓', sg_done_b: 'Now send it so {c} knows. On the link, the client can already pay the deposit.', sg_later: 'Later', scr_reply: 'Reply', pv_l: 'Preview', ed_btn: 'Edit', del_btn: 'Delete', del_item_q: 'Delete the item "{n}"?', todo_tab: 'Urgent task', cl_edit_t: 'Edit client', cl_del_q: 'Delete {n} from your clients? Documents you sent stay.', t_cl_del: '{n} deleted', ns_all_t: 'All done', ns_all_b: 'Payment confirmed. Nothing left to do.', ns_nothing: 'Nothing to do', ns_mk_rec: 'Make a receipt (optional)', ns_see_rec: 'See the receipt made for you' },
    es: { ns_urg: 'Firma y envía al cliente', todo_sign: 'Pendiente: firmar y enviar', ct_more: 'Más', ct_newver: 'Hacer nueva versión (ambos firman de nuevo)', ct_newver_t: 'Nueva versión',
      ct_locked: 'Un contrato firmado no se edita. Si hay que cambiarlo, haz una versión nueva — ambos firman de nuevo.', ct_newver_q: '¿Hacer una versión nueva? Las firmas actuales se borran y ambos deben firmar de nuevo.',
      sg_done_t: 'Firmado ✓', sg_done_b: 'Ahora envíalo para que {c} lo sepa. En el enlace, el cliente ya puede pagar el anticipo.', sg_later: 'Después', scr_reply: 'Respuesta', pv_l: 'Vista', ed_btn: 'Editar', del_btn: 'Eliminar', del_item_q: '¿Eliminar el ítem "{n}"?', todo_tab: 'Tarea urgente', cl_edit_t: 'Editar cliente', cl_del_q: '¿Eliminar a {n} de tus clientes? Los documentos enviados se quedan.', t_cl_del: '{n} eliminado(a)', ns_all_t: 'Todo listo', ns_all_b: 'Pago confirmado. No falta nada.', ns_nothing: 'Nada que hacer', ns_mk_rec: 'Hacer recibo (opcional)', ns_see_rec: 'Ver el recibo hecho solo' },
    zh: { ns_urg: '签名并发给客户', todo_sign: '待办：签名并发送', ct_more: '更多', ct_newver: '制作新版本（双方重新签名）', ct_newver_t: '新版本',
      ct_locked: '已签的合同不能修改。如必须修改，请制作新版本 — 双方都要重新签名。', ct_newver_q: '要制作新版本吗？现有签名会被删除，双方都需要重新签名。',
      sg_done_t: '已签名 ✓', sg_done_b: '现在发给{c}告诉一声。客户在链接里就能付定金。', sg_later: '稍后', scr_reply: '客户回复', pv_l: '预览', ed_btn: '修改', del_btn: '删除', del_item_q: '删除项目"{n}"？', todo_tab: '紧急待办', cl_edit_t: '修改客户', cl_del_q: '把{n}从客户列表删除？已发送的单据会保留。', t_cl_del: '已删除{n}', ns_all_t: '全部完成', ns_all_b: '已确认收款，没有要做的了。', ns_nothing: '无待办', ns_mk_rec: '开收据（可选）', ns_see_rec: '查看自动生成的收据' }
  };
  Object.keys(N).forEach(function (l) { if (I18N[l]) Object.assign(I18N[l], N[l]); });
})();

// [M2.30] 이 기기의 모든 자료 지우기
(function () {
  var N = {
    pt: { m_wipe: 'Apagar todos os dados deste aparelho', m_wipe_sub: 'começar do zero', wipe_q1: 'Isto apaga deste aparelho os {n} documentos, clientes, cupons, sua assinatura e as configurações. Recomendamos exportar um backup antes. Os links que você já mandou continuam abertos para os clientes, mas você não vai mais conseguir acompanhá-los aqui.', wipe_bk: 'Exportar backup primeiro', wipe_go: 'Continuar', wipe_q2: 'Apagar tudo mesmo? Não dá para desfazer.', wipe_btn: 'Apagar tudo', t_wiped: 'Dados apagados. O OrçaPix está como novo.' },
    en: { m_wipe: 'Delete all data on this device', m_wipe_sub: 'start from scratch', wipe_q1: 'This deletes the {n} documents, clients, coupons, your signature and settings from this device. We recommend exporting a backup first. Links you already sent stay open for clients, but you won\'t be able to follow them here.', wipe_bk: 'Export backup first', wipe_go: 'Continue', wipe_q2: 'Really delete everything? This can\'t be undone.', wipe_btn: 'Delete everything', t_wiped: 'Data deleted. OrçaPix is like new.' },
    es: { m_wipe: 'Borrar todos los datos de este aparato', m_wipe_sub: 'empezar de cero', wipe_q1: 'Esto borra de este aparato los {n} documentos, clientes, cupones, tu firma y la configuración. Te recomendamos exportar una copia antes. Los enlaces que ya enviaste siguen abiertos para los clientes, pero ya no podrás seguirlos aquí.', wipe_bk: 'Exportar copia primero', wipe_go: 'Continuar', wipe_q2: '¿Borrar todo de verdad? No se puede deshacer.', wipe_btn: 'Borrar todo', t_wiped: 'Datos borrados. OrçaPix está como nuevo.' },
    ko: { m_wipe: '이 휴대폰의 모든 자료 삭제', m_wipe_sub: '처음부터 다시', wipe_q1: '이 휴대폰에서 문서 {n}개·손님·쿠폰·내 서명·설정을 모두 지워요. 먼저 백업을 받아 두기를 권해요. 이미 보낸 링크는 손님에게 그대로 열리지만, 여기서는 더 볼 수 없어요.', wipe_bk: '먼저 백업 받기', wipe_go: '계속', wipe_q2: '정말 모두 삭제할까요? 되돌릴 수 없어요.', wipe_btn: '모두 삭제', t_wiped: '자료를 지웠어요. 처음 상태예요.' },
    zh: { m_wipe: '删除本机全部数据', m_wipe_sub: '从头开始', wipe_q1: '这会从本机删除 {n} 份文档、客户、优惠券、你的签名和设置。建议先导出备份。已发出的链接客户仍可打开，但你在这里无法再跟进。', wipe_bk: '先导出备份', wipe_go: '继续', wipe_q2: '确定全部删除吗？无法撤销。', wipe_btn: '全部删除', t_wiped: '数据已删除。OrçaPix 恢复如新。' }
  };
  Object.keys(N).forEach(function (l) { if (I18N[l]) Object.assign(I18N[l], N[l]); });
})();
// [M2.34] 처음 쓰는 사람: 무엇을 할까요?(견적 / 바로 Pix / 영수증만) · 보낼 때 Pix 키만 묻기
(function () {
  var N = {
    pt: { client_wa_bad: 'Número incompleto: DDD + número. Ou deixe em branco e escolha no WhatsApp.', qk_how_got2: 'Como recebeu', wn_title: 'O que você quer fazer agora?', wn_orc_t: 'Mandar um orçamento', wn_orc_b: 'O cliente vê o preço e aceita. Depois você faz o serviço.', wn_cob_t: 'Receber por Pix agora', wn_cob_b: 'Mande um link com o QR Pix. Serviço pequeno ou já feito.', wn_rec_t: 'Só mandar um recibo', wn_rec_b: 'Já recebeu o dinheiro? Mande o comprovante.',
      need_pix_why: 'Falta só a sua chave Pix — é para onde o cliente vai pagar.', save_send: 'Salvar e enviar', rc_cob_t: 'Ainda não recebeu? Cobrar por Pix', rc_cob_b: 'Recibo é para dinheiro que já entrou. Para cobrar, mande o link com QR Pix.' },
    en: { client_wa_bad: 'Incomplete number: area code + number. Or leave it blank and pick in WhatsApp.', qk_how_got2: 'How you got paid', wn_title: 'What do you want to do now?', wn_orc_t: 'Send a quote', wn_orc_b: 'The client sees the price and accepts. Then you do the job.', wn_cob_t: 'Get paid by Pix now', wn_cob_b: 'Send a link with the Pix QR. Small job or already done.', wn_rec_t: 'Just send a receipt', wn_rec_b: 'Already got the money? Send the proof.',
      need_pix_why: 'Only your Pix key is missing — it is where the client will pay.', save_send: 'Save and send', rc_cob_t: 'Not paid yet? Charge by Pix', rc_cob_b: 'A receipt is for money already received. To charge, send the link with the Pix QR.' },
    es: { client_wa_bad: 'Número incompleto: código de área + número. O déjalo vacío y elige en WhatsApp.', qk_how_got2: 'Cómo cobraste', wn_title: '¿Qué quieres hacer ahora?', wn_orc_t: 'Enviar un presupuesto', wn_orc_b: 'El cliente ve el precio y acepta. Después haces el trabajo.', wn_cob_t: 'Cobrar por Pix ahora', wn_cob_b: 'Envía un enlace con el QR Pix. Trabajo pequeño o ya hecho.', wn_rec_t: 'Solo enviar un recibo', wn_rec_b: '¿Ya recibiste el dinero? Envía el comprobante.',
      need_pix_why: 'Solo falta tu clave Pix — es donde el cliente va a pagar.', save_send: 'Guardar y enviar', rc_cob_t: '¿Aún no te pagaron? Cobrar por Pix', rc_cob_b: 'El recibo es para dinero que ya entró. Para cobrar, envía el enlace con QR Pix.' },
    ko: { client_wa_bad: '번호가 모자라요: 지역번호 + 번호. 비워 두면 WhatsApp 에서 고를 수 있어요.', qk_how_got2: '어떻게 받았나요', wn_title: '지금 무엇을 할까요?', wn_orc_t: '견적 보내기', wn_orc_b: '손님이 가격을 보고 승낙해요. 그다음 일을 해요.', wn_cob_t: '지금 Pix 로 돈 받기', wn_cob_b: 'Pix QR 이 든 링크를 보내요. 작은 일이나 이미 끝낸 일.', wn_rec_t: '영수증만 보내기', wn_rec_b: '돈을 이미 받았나요? 받았다는 증명을 보내요.',
      need_pix_why: 'Pix 키만 넣으면 돼요 — 손님이 돈을 보낼 곳이에요.', save_send: '저장하고 보내기', rc_cob_t: '아직 안 받았나요? Pix 로 청구하기', rc_cob_b: '영수증은 이미 받은 돈에 써요. 받을 돈이면 Pix QR 링크를 보내요.' },
    zh: { client_wa_bad: '号码不完整：区号 + 号码。也可以留空，在 WhatsApp 里选。', qk_how_got2: '收款方式', wn_title: '现在要做什么？', wn_orc_t: '发报价', wn_orc_b: '客户看价格并接受，然后你再干活。', wn_cob_t: '现在用 Pix 收款', wn_cob_b: '发一个带 Pix 二维码的链接。小活或已完成的活。', wn_rec_t: '只发收据', wn_rec_b: '已经收到钱了？发一张收款证明。',
      need_pix_why: '只差你的 Pix 密钥 — 客户会付款到这里。', save_send: '保存并发送', rc_cob_t: '还没收到钱？用 Pix 收款', rc_cob_b: '收据用于已收到的钱。要收款，请发带 Pix 二维码的链接。' }
  };
  Object.keys(N).forEach(function (l) { if (I18N[l]) Object.assign(I18N[l], N[l]); });
})();

// [M2.35-2] 첫 문서는 언어 창 없이 보냄 — 상세에 작은 글
Object.assign(I18N.pt, { lang_auto: 'Mensagem em {l}. Dá para mudar o idioma e enviar de novo.', lang_auto_go: 'Mudar idioma' });
Object.assign(I18N.en, { lang_auto: 'Message in {l}. You can change the language and send again.', lang_auto_go: 'Change language' });
Object.assign(I18N.es, { lang_auto: 'Mensaje en {l}. Puedes cambiar el idioma y enviar de nuevo.', lang_auto_go: 'Cambiar idioma' });
Object.assign(I18N.ko, { lang_auto: '손님에게 가는 글은 {l}예요. 언어를 바꿔 다시 보낼 수 있어요.', lang_auto_go: '언어 바꾸기' });
Object.assign(I18N.zh, { lang_auto: '给客户的内容是{l}。可以换语言后再发一次。', lang_auto_go: '换语言' });

// [M2.36-1] 고객 탭 WhatsApp 아이콘: 최근 문서가 있으면 그 링크로, 없으면 고르기
Object.assign(I18N.pt, { cw_t: 'O que mandar para {c}?', cw_sub: '{c} ainda não recebeu nenhum documento.', cw_orc: 'Fazer orçamento', cw_orc_s: 'O cliente vê o preço e aceita', cw_cob: 'Receber por Pix', cw_cob_s: 'Serviço feito: mande o link com QR Pix', cw_hi: 'Só mandar um oi no WhatsApp', cw_wa: 'WhatsApp de {c}' });
Object.assign(I18N.en, { cw_t: 'What to send to {c}?', cw_sub: '{c} has not received any document yet.', cw_orc: 'Make a quote', cw_orc_s: 'The client sees the price and accepts', cw_cob: 'Get paid by Pix', cw_cob_s: 'Job done: send the link with the Pix QR', cw_hi: 'Just say hi on WhatsApp', cw_wa: 'WhatsApp {c}' });
Object.assign(I18N.es, { cw_t: '¿Qué enviar a {c}?', cw_sub: '{c} aún no recibió ningún documento.', cw_orc: 'Hacer presupuesto', cw_orc_s: 'El cliente ve el precio y acepta', cw_cob: 'Cobrar por Pix', cw_cob_s: 'Trabajo hecho: envía el enlace con QR Pix', cw_hi: 'Solo saludar por WhatsApp', cw_wa: 'WhatsApp de {c}' });
Object.assign(I18N.ko, { cw_t: '{c} 님에게 무엇을 보낼까요?', cw_sub: '{c} 님에게 보낸 문서가 아직 없어요.', cw_orc: '견적 만들기', cw_orc_s: '손님이 가격을 보고 승낙해요', cw_cob: 'Pix 로 돈 받기', cw_cob_s: '일을 마쳤으면 Pix QR 링크를 보내요', cw_hi: 'WhatsApp 으로 인사만 하기', cw_wa: '{c} 님 WhatsApp' });
Object.assign(I18N.zh, { cw_t: '要给{c}发什么？', cw_sub: '{c}还没收到过文档。', cw_orc: '做报价', cw_orc_s: '客户看价格并接受', cw_cob: '用 Pix 收款', cw_cob_s: '活干完了：发带 Pix 二维码的链接', cw_hi: '只在 WhatsApp 打个招呼', cw_wa: '{c} 的 WhatsApp' });

// [M2.37-1] 앱은 WhatsApp 을 연 것만 안다(M2.35 원칙) — 남은 "보냄/보냈어요" 를 "넘김"·"링크에 올림" 으로
(function () {
  var N = {
    pt: { h_sent: 'Passado ao WhatsApp (v{v})', st_sent: 'Passados', f_sent: 'Passados', not_uploaded: 'Passado ao WhatsApp sem link (sem internet). Mande de novo para o cliente poder responder.', date_sent_wait: 'Data proposta no link: {d}. Aguardando o cliente.', t_sched: 'Data posta no link e WhatsApp aberto — toque em enviar lá para chegar a {c}', t_contract_v: 'Contrato v{v} posto no link e WhatsApp aberto — toque em enviar lá para chegar a {c}', h_contract_v: 'Contrato v{v} posto no link', t_ct_sent: 'Contrato posto no link e WhatsApp aberto — toque em enviar lá para chegar a {c}', h_ct_sent: 'Contrato posto no link com o orçamento', sl_qc: 'Orçamento e contrato passados ao WhatsApp', ns_rest_wait_b: 'Cobrança do resto posta no link — você recebe um aviso quando {c} pagar.', ns_rec_sent_t: 'Recibo passado ao WhatsApp' },
    en: { h_sent: 'Handed to WhatsApp (v{v})', st_sent: 'Handed over', f_sent: 'Handed over', not_uploaded: 'Handed to WhatsApp without a link (offline). Send again so the client can reply.', date_sent_wait: 'Date proposed on the link: {d}. Waiting for the client.', t_sched: 'Date put on the link and WhatsApp opened — tap send there so it reaches {c}', t_contract_v: 'Contract v{v} put on the link and WhatsApp opened — tap send there so it reaches {c}', h_contract_v: 'Contract v{v} put on the link', t_ct_sent: 'Contract put on the link and WhatsApp opened — tap send there so it reaches {c}', h_ct_sent: 'Contract put on the link with the quote', sl_qc: 'Quote and contract handed to WhatsApp', ns_rest_wait_b: 'Request for the rest is on the link — you get an alert when {c} pays.', ns_rec_sent_t: 'Receipt handed to WhatsApp' },
    es: { h_sent: 'Pasado a WhatsApp (v{v})', st_sent: 'Pasados', f_sent: 'Pasados', not_uploaded: 'Pasado a WhatsApp sin enlace (sin internet). Envía de nuevo para que el cliente pueda responder.', date_sent_wait: 'Fecha propuesta en el enlace: {d}. Esperando al cliente.', t_sched: 'Fecha puesta en el enlace y WhatsApp abierto — toca enviar allí para que llegue a {c}', t_contract_v: 'Contrato v{v} puesto en el enlace y WhatsApp abierto — toca enviar allí para que llegue a {c}', h_contract_v: 'Contrato v{v} puesto en el enlace', t_ct_sent: 'Contrato puesto en el enlace y WhatsApp abierto — toca enviar allí para que llegue a {c}', h_ct_sent: 'Contrato puesto en el enlace con el presupuesto', sl_qc: 'Presupuesto y contrato pasados a WhatsApp', ns_rest_wait_b: 'El cobro del resto está en el enlace — te llega un aviso cuando {c} pague.', ns_rec_sent_t: 'Recibo pasado a WhatsApp' },
    ko: { h_sent: 'WhatsApp 으로 넘김 (v{v})', st_sent: '넘김', f_sent: '넘김', not_uploaded: '링크 없이 WhatsApp 으로 넘김 (인터넷 없음). 손님이 답할 수 있게 다시 보내세요.', date_sent_wait: '날짜 제안을 링크에 올렸어요: {d}. 손님 답을 기다려요.', t_sched: '날짜를 링크에 올리고 WhatsApp 을 열었어요 — 거기서 보내기를 눌러야 {c} 님에게 가요', t_contract_v: '계약서 {v}판을 링크에 올리고 WhatsApp 을 열었어요 — 거기서 보내기를 눌러야 {c} 님에게 가요', h_contract_v: '계약서 {v}판을 링크에 올림', t_ct_sent: '계약서를 링크에 올리고 WhatsApp 을 열었어요 — 거기서 보내기를 눌러야 {c} 님에게 가요', h_ct_sent: '견적과 계약서를 같이 링크에 올림', sl_qc: '견적·계약서를 WhatsApp 으로 넘김', ns_rest_wait_b: '잔금 요청을 링크에 올렸어요 — {c} 님이 내면 알림이 와요.', ns_rec_sent_t: '영수증을 WhatsApp 으로 넘겼어요' },
    zh: { h_sent: '已转到 WhatsApp (v{v})', st_sent: '已转出', f_sent: '已转出', not_uploaded: '已转到 WhatsApp 但没有链接（没网）。请再发一次，客户才能回复。', date_sent_wait: '日期建议已放到链接上：{d}。等待客户回复。', t_sched: '日期已放到链接上并打开了 WhatsApp — 在那里点发送才会到{c}', t_contract_v: '合同第 {v} 版已放到链接上并打开了 WhatsApp — 在那里点发送才会到{c}', h_contract_v: '合同第 {v} 版已放到链接上', t_ct_sent: '合同已放到链接上并打开了 WhatsApp — 在那里点发送才会到{c}', h_ct_sent: '报价与合同一起放到链接上', sl_qc: '报价和合同已转到 WhatsApp', ns_rest_wait_b: '尾款请求已放到链接上 — {c}付款时你会收到通知。', ns_rec_sent_t: '收据已转到 WhatsApp' }
  };
  var C = { pt: { date_sent_wait: 'Data proposta no link: {d}. Aguardando a marca.' }, en: { date_sent_wait: 'Date proposed on the link: {d}. Waiting for the brand.' }, es: { date_sent_wait: 'Fecha propuesta en el enlace: {d}. Esperando a la marca.' }, ko: { date_sent_wait: '날짜 제안을 링크에 올렸어요: {d}. 브랜드 답을 기다려요.' }, zh: { date_sent_wait: '日期建议已放到链接上：{d}。等待品牌方回复。' } };
  Object.keys(N).forEach(function (l) { if (I18N[l]) Object.assign(I18N[l], N[l]); });
  if (typeof I18N_CRI !== 'undefined') Object.keys(C).forEach(function (l) { if (I18N_CRI[l]) Object.assign(I18N_CRI[l], C[l]); });
})();

// [M2.37-2] 쿠폰 글은 손님 언어 — 처음 한 번은 포어로 바로, 작은 글로 다시 보내기
Object.assign(I18N.pt, { cp_lang_t: 'Idioma da mensagem', cp_lang_sub: 'Em que idioma o cliente lê? (a tela continua no seu idioma)', cp_lang_auto: 'Mensagem enviada em {l}. Dá para mandar em outro idioma.', cp_lang_go: 'Mandar em outro idioma' });
Object.assign(I18N.en, { cp_lang_t: 'Message language', cp_lang_sub: 'Which language does the client read? (the screen stays in yours)', cp_lang_auto: 'Message went in {l}. You can send it in another language.', cp_lang_go: 'Send in another language' });
Object.assign(I18N.es, { cp_lang_t: 'Idioma del mensaje', cp_lang_sub: '¿En qué idioma lee el cliente? (la pantalla sigue en tu idioma)', cp_lang_auto: 'El mensaje salió en {l}. Puedes enviarlo en otro idioma.', cp_lang_go: 'Enviar en otro idioma' });
Object.assign(I18N.ko, { cp_lang_t: '메시지 언어', cp_lang_sub: '손님이 어떤 언어로 읽나요? (화면은 내 언어 그대로예요)', cp_lang_auto: '손님에게 가는 글은 {l}였어요. 다른 언어로 다시 보낼 수 있어요.', cp_lang_go: '다른 언어로 보내기' });
Object.assign(I18N.zh, { cp_lang_t: '消息语言', cp_lang_sub: '客户读哪种语言？（屏幕仍是你的语言）', cp_lang_auto: '这条消息是{l}。可以换语言再发一次。', cp_lang_go: '换语言再发' });
// [M2.37-1] 링크가 이미 있는 문서 지우기·인터넷 없음 글도 같은 원칙
Object.assign(I18N.pt, { d_delete_sent: 'Ele já tem link: o link do cliente vai mostrar “Orçamento cancelado”.', cp_lang_auto: 'Mensagem em {l}. Dá para mandar em outro idioma.' });
Object.assign(I18N.en, { d_delete_sent: 'It already has a link: the client link will show “Quote canceled”.', offline_no_link: 'No internet: goes without a reply link.' });
Object.assign(I18N.es, { d_delete_sent: 'Ya tiene enlace: el enlace del cliente mostrará “Presupuesto cancelado”.' });
Object.assign(I18N.ko, { d_delete_sent: '이미 링크가 있는 문서예요: 손님 링크에 “견적 취소”가 보여요.' });
Object.assign(I18N.zh, { d_delete_sent: '已经有链接：客户链接会显示“报价已取消”。' });
// [iOS 1212] 상호 빈 칸 글(키가 없어 'need_name' 이 그대로 보였음) · 복사가 막힌 앱 안 브라우저용 글 상자
Object.assign(I18N.pt, { need_name: 'Escreva o nome do negócio', cpy_t: 'Copie daqui', cpy_s: 'Este navegador não deixou copiar. Toque e segure o texto abaixo e escolha "Copiar".', cpy_close: 'Fechar', cpy_ok: 'Copiado! Agora cole onde quiser.' });
Object.assign(I18N.en, { need_name: 'Type the business name', cpy_t: 'Copy from here', cpy_s: 'This browser did not allow copying. Touch and hold the text below and choose "Copy".', cpy_close: 'Close', cpy_ok: 'Copied! Now paste it where you want.' });
Object.assign(I18N.es, { need_name: 'Escribe el nombre del negocio', cpy_t: 'Copia desde aquí', cpy_s: 'Este navegador no dejó copiar. Mantén presionado el texto de abajo y elige "Copiar".', cpy_close: 'Cerrar', cpy_ok: '¡Copiado! Ahora pégalo donde quieras.' });
Object.assign(I18N.ko, { need_name: '상호를 써 주세요', cpy_t: '여기서 복사하세요', cpy_s: '이 브라우저가 복사를 막았어요. 아래 글을 길게 눌러 "복사"를 고르세요.', cpy_close: '닫기', cpy_ok: '복사했어요. 원하는 곳에 붙여 넣으세요.' });
Object.assign(I18N.zh, { need_name: '请填写商家名称', cpy_t: '从这里复制', cpy_s: '这个浏览器不允许复制。长按下面的文字，选择"拷贝"。', cpy_close: '关闭', cpy_ok: '已复制，粘贴到需要的地方即可。' });
// [아이폰 1222] 알림 최소 iOS·백업 공유 창·홈 화면 앱 자료 따로
Object.assign(I18N.pt, { push_ios_old: 'Os avisos no iPhone precisam do iOS 16.4 ou mais novo. Neste aparelho, abra o app para ver as respostas.', t_backup_ios: 'Cópia de segurança pronta ({n} documentos)', ios_mv_t: 'Já usava o OrçaPix no Safari?', ios_mv_b: 'O app da Tela de Início guarda os dados separado do Safari. Para trazer: no Safari, Mais → Fazer cópia de segurança → Salvar em Arquivos. Depois toque aqui.', ios_mv_btn: 'Trazer minha cópia' });
Object.assign(I18N.en, { push_ios_old: 'Alerts on iPhone need iOS 16.4 or newer. On this phone, open the app to see replies.', t_backup_ios: 'Backup ready ({n} documents)', ios_mv_t: 'Already used OrçaPix in Safari?', ios_mv_b: 'The Home Screen app keeps its data apart from Safari. To bring it over: in Safari, More → Back up → Save to Files. Then tap here.', ios_mv_btn: 'Bring my backup' });
Object.assign(I18N.es, { push_ios_old: 'Los avisos en iPhone necesitan iOS 16.4 o más nuevo. En este teléfono, abre la app para ver las respuestas.', t_backup_ios: 'Copia de seguridad lista ({n} documentos)', ios_mv_t: '¿Ya usabas OrçaPix en Safari?', ios_mv_b: 'La app de la pantalla de inicio guarda los datos aparte de Safari. Para traerlos: en Safari, Más → Hacer copia de seguridad → Guardar en Archivos. Después toca aquí.', ios_mv_btn: 'Traer mi copia' });
Object.assign(I18N.ko, { push_ios_old: '아이폰 알림은 iOS 16.4 부터 돼요. 이 휴대폰에서는 앱을 열면 답을 볼 수 있어요.', t_backup_ios: '백업 파일을 만들었어요 (문서 {n}개)', ios_mv_t: '사파리에서 쓰던 자료가 있나요?', ios_mv_b: '홈 화면 앱은 사파리와 자료를 따로 저장해요. 옮기려면 사파리에서 더 보기 → 백업 만들기 → 파일에 저장을 한 뒤, 아래를 누르세요.', ios_mv_btn: '백업 파일 가져오기' });
Object.assign(I18N.zh, { push_ios_old: 'iPhone 需要 iOS 16.4 或更新版本才能收到提醒。在这台手机上，打开应用即可查看回复。', t_backup_ios: '备份文件已生成（{n} 份文件）', ios_mv_t: '之前在 Safari 里用过 OrçaPix？', ios_mv_b: '主屏幕应用的数据和 Safari 是分开的。要搬过来：在 Safari 里打开“更多 → 备份 → 存储到“文件””，然后点下面。', ios_mv_btn: '导入备份' });
// [1223] 답 없는 견적 카드(steps.js chase)·"Já resolvi"
Object.assign(I18N.pt, {"ns_ch_seen_t": "{c} viu seu orçamento e ainda não respondeu", "ns_ch_seen_b": "São {v}. Mande um lembrete: a mensagem já está pronta.", "ns_ch_unseen_t": "{c} ainda não abriu seu orçamento", "ns_ch_unseen_b": "São {v}. Confira se chegou no WhatsApp.", "ns_ch_exp_t": "O orçamento para {c} vence amanhã", "ns_ch_exp0_t": "O orçamento para {c} vence hoje", "ns_ch_exp_b": "São {v}. Um lembrete agora ajuda a fechar.", "ns_ch_btn": "Mandar lembrete", "ns_ch_done": "Já resolvi", "t_ch_off": "Certo! Não vou mais lembrar do orçamento para {c}."});
Object.assign(I18N.en, {"ns_ch_seen_t": "{c} saw your quote and hasn't replied yet", "ns_ch_seen_b": "It's {v}. Send a reminder: the message is ready.", "ns_ch_unseen_t": "{c} hasn't opened your quote yet", "ns_ch_unseen_b": "It's {v}. Check whether it arrived on WhatsApp.", "ns_ch_exp_t": "The quote for {c} expires tomorrow", "ns_ch_exp0_t": "The quote for {c} expires today", "ns_ch_exp_b": "It's {v}. A reminder now helps close the deal.", "ns_ch_btn": "Send a reminder", "ns_ch_done": "Already settled", "t_ch_off": "OK! No more reminders about the quote for {c}."});
Object.assign(I18N.es, {"ns_ch_seen_t": "{c} vio tu presupuesto y aún no respondió", "ns_ch_seen_b": "Son {v}. Envía un recordatorio: el mensaje ya está listo.", "ns_ch_unseen_t": "{c} aún no abrió tu presupuesto", "ns_ch_unseen_b": "Son {v}. Revisa si llegó por WhatsApp.", "ns_ch_exp_t": "El presupuesto para {c} vence mañana", "ns_ch_exp0_t": "El presupuesto para {c} vence hoy", "ns_ch_exp_b": "Son {v}. Un recordatorio ahora ayuda a cerrar.", "ns_ch_btn": "Enviar recordatorio", "ns_ch_done": "Ya está resuelto", "t_ch_off": "¡Listo! No te recordaré más el presupuesto para {c}."});
Object.assign(I18N.ko, {"ns_ch_seen_t": "{c} 님이 견적을 봤는데 아직 답이 없어요", "ns_ch_seen_b": "{v} 견적이에요. 다시 알려 보세요. 글은 써 뒀어요.", "ns_ch_unseen_t": "{c} 님이 아직 견적을 안 열었어요", "ns_ch_unseen_b": "{v} 견적이에요. WhatsApp 에 갔는지 확인해 보세요.", "ns_ch_exp_t": "{c} 님 견적이 내일 만료돼요", "ns_ch_exp0_t": "{c} 님 견적이 오늘 만료돼요", "ns_ch_exp_b": "{v} 견적이에요. 지금 한 번 더 알려 보세요.", "ns_ch_btn": "다시 알리기", "ns_ch_done": "이미 끝났어요", "t_ch_off": "알겠어요. {c} 님 견적은 더 알리지 않을게요."});
Object.assign(I18N.zh, {"ns_ch_seen_t": "{c} 看了你的报价，还没回复", "ns_ch_seen_b": "金额 {v}。发个提醒吧，消息已经写好了。", "ns_ch_unseen_t": "{c} 还没打开你的报价", "ns_ch_unseen_b": "金额 {v}。看看 WhatsApp 是否已送达。", "ns_ch_exp_t": "给 {c} 的报价明天到期", "ns_ch_exp0_t": "给 {c} 的报价今天到期", "ns_ch_exp_b": "金额 {v}。现在提醒一下，更容易成交。", "ns_ch_btn": "发送提醒", "ns_ch_done": "已经解决", "t_ch_off": "好的，不再提醒给 {c} 的报价。"});
// [1223] 내일 일·받을 돈 카드, 알림 켜기 글("답이 없어도 챙겨 드려요"), 금액 숨기기
Object.assign(I18N.pt, {"ns_job_tm_t": "Amanhã{h}: serviço para {c}", "ns_job_td_t": "Hoje{h}: serviço para {c}", "ns_job_end_t": "Terminou o serviço para {c}? Faltam {v}", "ns_job_b": "Falta receber {v}. Quando terminar, toque no botão para cobrar por Pix.", "push_card_t": "Quer que eu acompanhe seus orçamentos?", "push_sub": "Aviso na hora em que o cliente responde e também quando ele não responde. E lembro do serviço de amanhã e do que falta receber.", "push_off_row": "Avisos desligados — ligue e eu acompanho até quem não respondeu", "push_hide": "Esconder valores na tela bloqueada", "push_hide_s": "O aviso mostra o nome do cliente, sem o valor", "t_push_hide": "Pronto: os avisos não mostram mais valores.", "t_push_show": "Pronto: os avisos voltam a mostrar valores."});
Object.assign(I18N.en, {"ns_job_tm_t": "Tomorrow{h}: job for {c}", "ns_job_td_t": "Today{h}: job for {c}", "ns_job_end_t": "Finished the job for {c}? {v} left", "ns_job_b": "{v} left to receive. When you finish, tap the button to ask for it by Pix.", "push_card_t": "Want me to keep an eye on your quotes?", "push_sub": "I alert you when the client replies, and also when they don't. Plus tomorrow's job and what is left to receive.", "push_off_row": "Alerts are off — turn on and I'll follow up even on silent clients", "push_hide": "Hide amounts on the lock screen", "push_hide_s": "Alerts show the client's name, without the amount", "t_push_hide": "Done: alerts no longer show amounts.", "t_push_show": "Done: alerts show amounts again."});
Object.assign(I18N.es, {"ns_job_tm_t": "Mañana{h}: trabajo para {c}", "ns_job_td_t": "Hoy{h}: trabajo para {c}", "ns_job_end_t": "¿Terminaste el trabajo para {c}? Faltan {v}", "ns_job_b": "Falta cobrar {v}. Al terminar, toca el botón para cobrar por Pix.", "push_card_t": "¿Quieres que siga tus presupuestos?", "push_sub": "Te aviso cuando el cliente responde y también cuando no responde. Y te recuerdo el trabajo de mañana y lo que falta cobrar.", "push_off_row": "Avisos apagados — actívalos y sigo hasta a quien no respondió", "push_hide": "Ocultar valores en la pantalla bloqueada", "push_hide_s": "El aviso muestra el nombre del cliente, sin el valor", "t_push_hide": "Listo: los avisos ya no muestran valores.", "t_push_show": "Listo: los avisos vuelven a mostrar valores."});
Object.assign(I18N.ko, {"ns_job_tm_t": "내일{h} {c} 님 일이 있어요", "ns_job_td_t": "오늘{h} {c} 님 일이 있어요", "ns_job_end_t": "{c} 님 일이 끝났어요? {v} 남았어요", "ns_job_b": "받을 돈 {v} 남았어요. 끝나면 버튼을 눌러 Pix 로 청구하세요.", "push_card_t": "답이 없어도 챙겨 드릴까요?", "push_sub": "손님이 답하면 바로, 답이 없으면 이틀 뒤에 알려 드려요. 내일 할 일과 받을 돈도 챙겨 드려요.", "push_off_row": "알림이 꺼져 있어요 — 켜면 답 없는 손님도 챙겨 드려요", "push_hide": "잠금 화면에 금액 숨기기", "push_hide_s": "알림에 손님 이름만 나오고 금액은 안 나와요", "t_push_hide": "이제 알림에 금액이 안 나와요.", "t_push_show": "이제 알림에 금액이 다시 나와요."});
Object.assign(I18N.zh, {"ns_job_tm_t": "明天{h}：为 {c} 干活", "ns_job_td_t": "今天{h}：为 {c} 干活", "ns_job_end_t": "{c} 的活干完了吗？还差 {v}", "ns_job_b": "还有 {v} 没收。干完后点按钮用 Pix 收款。", "push_card_t": "要我帮你跟进报价吗？", "push_sub": "客户回复时马上通知；一直没回复，两天后也会提醒你。明天的活和未收的钱也会提醒。", "push_off_row": "提醒已关闭 — 开启后，没回复的客户我也帮你跟进", "push_hide": "锁屏上隐藏金额", "push_hide_s": "提醒只显示客户名字，不显示金额", "t_push_hide": "好了：提醒不再显示金额。", "t_push_show": "好了：提醒会重新显示金额。"});
if (typeof I18N_CRI !== 'undefined') (function (C) { Object.keys(C).forEach(function (l) { if (I18N_CRI[l]) Object.assign(I18N_CRI[l], C[l]); }); })({"pt": {"ns_job_tm_t": "Amanhã{h}: publicação para {c}", "ns_job_td_t": "Hoje{h}: publicação para {c}", "ns_job_end_t": "Publicou para {c}? Faltam {v}"}, "en": {"ns_job_tm_t": "Tomorrow{h}: post for {c}", "ns_job_td_t": "Today{h}: post for {c}", "ns_job_end_t": "Posted for {c}? {v} left"}, "es": {"ns_job_tm_t": "Mañana{h}: publicación para {c}", "ns_job_td_t": "Hoy{h}: publicación para {c}", "ns_job_end_t": "¿Publicaste para {c}? Faltan {v}"}, "ko": {"ns_job_tm_t": "내일{h} {c} 게시가 있어요", "ns_job_td_t": "오늘{h} {c} 게시가 있어요", "ns_job_end_t": "{c} 게시가 끝났어요? {v} 남았어요"}, "zh": {"ns_job_tm_t": "明天{h}：为 {c} 发布", "ns_job_td_t": "今天{h}：为 {c} 发布", "ns_job_end_t": "{c} 的内容发布了吗？还差 {v}"}});
// [1226] 하나일 때 글(키_1): t() 가 n 이 1 이면 먼저 씀 — 전에는 "1 itens"·"1 dias"
Object.assign(I18N.pt, {"n_docs_1": "1 documento", "n_days_1": "1 dia", "n_items_1": "1 item pronto", "hm_draft_b_1": "{c} · 1 item", "date_agreed_1": "Início {d} · 1 dia", "date_agreed": "Início {d} · {n} dias", "client_line_1": "1 documento · recebido {v}", "client_line": "{n} documentos · recebido {v}", "prac_clear_q_1": "Apagar 1 documento de treino?", "prac_clear_q": "Apagar {n} documentos de treino?", "cp_n_1": "1 cupom ativo", "cp_n": "{n} cupons ativos", "ig_cnt_1": "1 cliente veio do Instagram", "wb_cnt_1": "1 cliente veio do perfil do WhatsApp", "t_backup_1": "Cópia de segurança baixada (1 documento)", "t_backup_ios_1": "Cópia de segurança pronta (1 documento)", "t_restored_1": "1 documento restaurado"});
Object.assign(I18N.en, {"n_docs_1": "1 document", "n_days_1": "1 day", "n_items_1": "1 item ready", "hm_draft_b_1": "{c} · 1 item", "date_agreed_1": "Start {d} · 1 day", "date_agreed": "Start {d} · {n} days", "client_line_1": "1 document · received {v}", "client_line": "{n} documents · received {v}", "prac_clear_q_1": "Delete 1 practice document?", "prac_clear_q": "Delete {n} practice documents?", "cp_n_1": "1 active coupon", "cp_n": "{n} active coupons", "ig_cnt_1": "1 client came from Instagram", "wb_cnt_1": "1 client came from your WhatsApp profile", "t_backup_1": "Backup downloaded (1 document)", "t_backup_ios_1": "Backup ready (1 document)", "t_restored_1": "1 document restored"});
Object.assign(I18N.es, {"n_docs_1": "1 documento", "n_days_1": "1 día", "n_items_1": "1 ítem listo", "hm_draft_b_1": "{c} · 1 ítem", "date_agreed_1": "Inicio {d} · 1 día", "date_agreed": "Inicio {d} · {n} días", "client_line_1": "1 documento · recibido {v}", "client_line": "{n} documentos · recibido {v}", "prac_clear_q_1": "¿Borrar 1 documento de práctica?", "prac_clear_q": "¿Borrar {n} documentos de práctica?", "cp_n_1": "1 cupón activo", "cp_n": "{n} cupones activos", "ig_cnt_1": "1 cliente vino de Instagram", "wb_cnt_1": "1 cliente vino de tu perfil de WhatsApp", "t_backup_1": "Copia de seguridad descargada (1 documento)", "t_backup_ios_1": "Copia de seguridad lista (1 documento)", "t_restored_1": "1 documento restaurado"});
I18N.pt.wipe_q1_1 = I18N.pt.wipe_q1.replace('os {n} documentos', '1 documento'); I18N.en.wipe_q1_1 = I18N.en.wipe_q1.replace('the {n} documents', '1 document'); I18N.es.wipe_q1_1 = I18N.es.wipe_q1.replace('los {n} documentos', '1 documento');
// [1226 o13] 미리 보기·보내기: 이름·품목이 빠졌을 때 그 칸 아래 글
Object.assign(I18N.pt, { pv_need_cli: 'Para ver a prévia, escreva o nome do cliente', cli_need: 'Escreva o nome do cliente', need_item: 'Primeiro, adicione um item' });
Object.assign(I18N.en, { pv_need_cli: 'To see the preview, type the client name', cli_need: 'Type the client name', need_item: 'Add an item first' });
Object.assign(I18N.es, { pv_need_cli: 'Para ver la vista previa, escribe el nombre del cliente', cli_need: 'Escribe el nombre del cliente', need_item: 'Primero agrega un ítem' });
Object.assign(I18N.ko, { pv_need_cli: '미리 보려면 손님 이름을 써 주세요', cli_need: '손님 이름을 써 주세요', need_item: '먼저 품목을 넣어 주세요' });
Object.assign(I18N.zh, { pv_need_cli: '要预览，请先填写客户姓名', cli_need: '请填写客户姓名', need_item: '请先添加项目' });

/* [1228 KIL] 보내는 방법 셋 · 판매/주문 제작 조건 · 자주 하는 일 · 몇 번째 소식 */
Object.assign(I18N.pt, {"sm_t": "Como enviar?", "sm_bill_t": "Conta simples", "sm_bill_b": "Só o valor e o QR do Pix. Sem assinatura.", "sm_quote_t": "Orçamento", "sm_quote_b": "O cliente vê e responde primeiro.", "sm_ct_t": "Orçamento + contrato", "sm_ct_b": "Combina o prazo e o cliente assina.", "md_t": "Que tipo de trabalho é?", "md_svc": "Vou lá e faço", "md_make": "Faço sob encomenda", "md_sale": "Vendo pronto", "gd_due": "Entrega até quando?", "gd_in": "{n} dias", "dlv_t": "Como o cliente recebe?", "dlv_ship": "Envio", "dlv_hand": "Em mãos", "dlv_pick": "Cliente retira", "pw_t": "Quando você recebe?", "pw_pre": "Tudo antes de enviar", "pw_end": "Na entrega", "pay_how": "Como você recebe?", "date_due": "Entregar até {d}", "claimed_rest_line": "{n} diz que pagou {v} — confira no seu banco.", "ns_notyet": "Ainda não caiu — pedir de novo", "ns_pre_wait_b": "O Pix de {v} já está na página de {c}. Você recebe um aviso quando {c} disser que pagou.", "ns_gd_t": "Entregar para {c}", "ns_gd_tm_t": "Até amanhã: entregar para {c}", "ns_gd_td_t": "Hoje é o prazo: entregar para {c}", "ns_gd_end_t": "Já entregou para {c}?", "ns_gd_b": "Entregou? Toque no botão para cobrar {v} por Pix.", "ns_gd_btn": "Entreguei — cobrar {v}", "ns_ship_t": "Agora entregue para {c}", "ns_ship_b": "O pagamento já foi confirmado. Depois de entregar, toque para avisar.", "ns_ship_btn": "Entreguei — avisar", "ns_ship_done": "Entreguei, sem avisar", "t_shipped": "Entrega marcada", "sl_ship": "Entregar", "av_n": "Novidade {n}", "av_last": "a mais nova", "wk_t": "O que você mais faz", "wk_b": "Aparece na sua página, para os clientes verem. Opcional.", "wk_pick": "Escolher da lista", "wk_go": "Escolher", "wk_ph": "Ou escreva aqui", "wk_need": "Escreva primeiro o que você faz.", "wk_max": "São 8 no máximo.", "wk_sheet": "Toque para pôr ou tirar."});
Object.assign(I18N.en, {"sm_t": "How to send it?", "sm_bill_t": "Simple bill", "sm_bill_b": "Just the amount and the Pix QR. No signature.", "sm_quote_t": "Quote", "sm_quote_b": "The client looks and replies first.", "sm_ct_t": "Quote + contract", "sm_ct_b": "Set the deadline and the client signs.", "md_t": "What kind of work is it?", "md_svc": "I go and do it", "md_make": "I make it to order", "md_sale": "I sell it ready", "gd_due": "Deliver by when?", "gd_in": "{n} days", "dlv_t": "How does the client get it?", "dlv_ship": "Shipping", "dlv_hand": "In person", "dlv_pick": "Client picks up", "pw_t": "When do you get paid?", "pw_pre": "All before sending", "pw_end": "On delivery", "pay_how": "How do you get paid?", "date_due": "Deliver by {d}", "claimed_rest_line": "{n} says they paid {v} — check your bank.", "ns_notyet": "Not there yet — ask again", "ns_pre_wait_b": "The Pix of {v} is already on {c}'s page. You get a notice when {c} says it's paid.", "ns_gd_t": "Deliver to {c}", "ns_gd_tm_t": "Due tomorrow: deliver to {c}", "ns_gd_td_t": "Due today: deliver to {c}", "ns_gd_end_t": "Did you deliver to {c}?", "ns_gd_b": "Delivered? Tap the button to charge {v} by Pix.", "ns_gd_btn": "Delivered — charge {v}", "ns_ship_t": "Now deliver to {c}", "ns_ship_b": "The payment is confirmed. After delivering, tap to let them know.", "ns_ship_btn": "Delivered — tell them", "ns_ship_done": "Delivered, no message", "t_shipped": "Delivery marked", "sl_ship": "Deliver", "av_n": "Update {n}", "av_last": "latest", "wk_t": "What you do most", "wk_b": "Shown on your page for clients. Optional.", "wk_pick": "Pick from the list", "wk_go": "Pick", "wk_ph": "Or type here", "wk_need": "Type what you do first.", "wk_max": "Up to 8.", "wk_sheet": "Tap to add or remove."});
Object.assign(I18N.es, {"sm_t": "¿Cómo enviarlo?", "sm_bill_t": "Cuenta simple", "sm_bill_b": "Solo el valor y el QR del Pix. Sin firma.", "sm_quote_t": "Presupuesto", "sm_quote_b": "El cliente mira y responde primero.", "sm_ct_t": "Presupuesto + contrato", "sm_ct_b": "Acuerdas el plazo y el cliente firma.", "md_t": "¿Qué tipo de trabajo es?", "md_svc": "Voy y lo hago", "md_make": "Lo hago por encargo", "md_sale": "Lo vendo listo", "gd_due": "¿Entrega hasta cuándo?", "gd_in": "{n} días", "dlv_t": "¿Cómo lo recibe el cliente?", "dlv_ship": "Envío", "dlv_hand": "En mano", "dlv_pick": "El cliente retira", "pw_t": "¿Cuándo cobras?", "pw_pre": "Todo antes de enviar", "pw_end": "En la entrega", "pay_how": "¿Cómo cobras?", "date_due": "Entregar hasta {d}", "claimed_rest_line": "{n} dice que pagó {v} — revisa tu banco.", "ns_notyet": "Aún no llegó — pedir de nuevo", "ns_pre_wait_b": "El Pix de {v} ya está en la página de {c}. Recibes un aviso cuando {c} diga que pagó.", "ns_gd_t": "Entregar a {c}", "ns_gd_tm_t": "Hasta mañana: entregar a {c}", "ns_gd_td_t": "Hoy es el plazo: entregar a {c}", "ns_gd_end_t": "¿Ya entregaste a {c}?", "ns_gd_b": "¿Entregaste? Toca el botón para cobrar {v} por Pix.", "ns_gd_btn": "Entregué — cobrar {v}", "ns_ship_t": "Ahora entrega a {c}", "ns_ship_b": "El pago ya está confirmado. Después de entregar, toca para avisar.", "ns_ship_btn": "Entregué — avisar", "ns_ship_done": "Entregué, sin avisar", "t_shipped": "Entrega marcada", "sl_ship": "Entregar", "av_n": "Novedad {n}", "av_last": "la más nueva", "wk_t": "Lo que más haces", "wk_b": "Aparece en tu página para los clientes. Opcional.", "wk_pick": "Elegir de la lista", "wk_go": "Elegir", "wk_ph": "O escribe aquí", "wk_need": "Escribe primero lo que haces.", "wk_max": "Máximo 8.", "wk_sheet": "Toca para poner o quitar."});
Object.assign(I18N.ko, {"sm_t": "어떻게 보낼까요?", "sm_bill_t": "간편 계산서", "sm_bill_b": "금액과 Pix QR 만 보내요. 서명은 없어요.", "sm_quote_t": "견적서", "sm_quote_b": "손님이 먼저 보고 답해요.", "sm_ct_t": "견적서 + 계약서", "sm_ct_b": "날짜를 정하고 서명까지 받아요.", "md_t": "어떤 일이에요?", "md_svc": "가서 해 줘요", "md_make": "주문받아 만들어요", "md_sale": "있는 물건을 팔아요", "gd_due": "언제까지 보내 드려요?", "gd_in": "{n}일 뒤", "dlv_t": "어떻게 전해요?", "dlv_ship": "택배·배송", "dlv_hand": "직접 전달", "dlv_pick": "손님이 가지러 와요", "pw_t": "돈은 언제 받아요?", "pw_pre": "보내기 전에 모두", "pw_end": "물건 줄 때", "pay_how": "무엇으로 받아요?", "date_due": "{d}까지 보내기", "claimed_rest_line": "{n} 님이 {v} 냈다고 해요 — 은행을 보세요.", "ns_notyet": "아직 안 들어왔어요 — 다시 요청", "ns_pre_wait_b": "{c} 님 화면에 {v} Pix 가 나와 있어요. 냈다고 누르면 알림이 와요.", "ns_gd_t": "{c} 님에게 물건 보내기", "ns_gd_tm_t": "내일까지 {c} 님에게 보내야 해요", "ns_gd_td_t": "오늘까지 {c} 님에게 보내야 해요", "ns_gd_end_t": "{c} 님에게 보냈나요?", "ns_gd_b": "보냈으면 버튼을 눌러 {v} 을 Pix 로 청구하세요.", "ns_gd_btn": "보냈어요 — {v} 요청하기", "ns_ship_t": "이제 {c} 님에게 보내 주세요", "ns_ship_b": "돈은 다 받았어요. 물건을 보낸 뒤 눌러서 알려 주세요.", "ns_ship_btn": "보냈다고 알리기", "ns_ship_done": "알리지 않고 끝내기", "t_shipped": "보낸 것으로 표시했어요", "sl_ship": "물건 보내기", "av_n": "{n}번째 소식", "av_last": "최신", "wk_t": "자주 하는 일", "wk_b": "내 페이지에서 손님이 보는 글이에요. 안 적어도 돼요.", "wk_pick": "목록에서 고르기", "wk_go": "고르기", "wk_ph": "직접 적기", "wk_need": "먼저 하는 일을 적어 주세요.", "wk_max": "8개까지 넣을 수 있어요.", "wk_sheet": "누르면 들어가고, 다시 누르면 빠져요."});
Object.assign(I18N.zh, {"sm_t": "怎么发送？", "sm_bill_t": "简单账单", "sm_bill_b": "只有金额和 Pix 二维码，无需签名。", "sm_quote_t": "报价单", "sm_quote_b": "客户先看，再回复。", "sm_ct_t": "报价单 + 合同", "sm_ct_b": "定好日期，客户签名。", "md_t": "是哪种工作？", "md_svc": "上门服务", "md_make": "按订单制作", "md_sale": "卖现货", "gd_due": "最晚哪天交货？", "gd_in": "{n}天后", "dlv_t": "怎么交货？", "dlv_ship": "快递配送", "dlv_hand": "当面交付", "dlv_pick": "客户自取", "pw_t": "什么时候收款？", "pw_pre": "发货前付清", "pw_end": "交货时", "pay_how": "用什么收款？", "date_due": "{d} 前交货", "claimed_rest_line": "{n}说已付 {v}，请查看银行。", "ns_notyet": "还没到账，再次提醒", "ns_pre_wait_b": "{c} 的页面上已显示 {v} 的 Pix。对方点\"已付款\"后会通知您。", "ns_gd_t": "给 {c} 交货", "ns_gd_tm_t": "明天前要给 {c} 交货", "ns_gd_td_t": "今天要给 {c} 交货", "ns_gd_end_t": "已经交货给 {c} 了吗？", "ns_gd_b": "交货后点按钮，用 Pix 收取 {v}。", "ns_gd_btn": "已交货 — 收取 {v}", "ns_ship_t": "现在给 {c} 交货", "ns_ship_b": "款已收齐。交货后点一下通知对方。", "ns_ship_btn": "已交货 — 通知", "ns_ship_done": "已交货，不通知", "t_shipped": "已标记交货", "sl_ship": "交货", "av_n": "第 {n} 条", "av_last": "最新", "wk_t": "常做的工作", "wk_b": "显示在您的页面上，客户能看到。可不填。", "wk_pick": "从列表选", "wk_go": "选择", "wk_ph": "或自己填写", "wk_need": "请先填写内容。", "wk_max": "最多 8 个。", "wk_sheet": "点一下添加，再点一下移除。"});
/* [1228] 선금이 없는 문서의 돈 받는 단계 — "잔금"이라고 하지 않음 */
I18N.pt.sl_all = "Receber o pagamento";
I18N.en.sl_all = "Get paid";
I18N.es.sl_all = "Cobrar";
I18N.ko.sl_all = "돈 받기";
I18N.zh.sl_all = "收款";

/* [1229 KIL] 쉽게 줄이기: 새 문서 한 화면·약속한 내용 */
Object.assign(I18N.pt, {"v2_new": "Nova cobrança", "v2_who": "Para quem", "v2_newcli": "+ Novo cliente", "v2_what": "O quê", "v2_other": "Outra coisa", "v2_how": "Quanto", "v2_amt_after": "Toque em “O quê” para pôr o valor.", "v2_deal_none": "Se quiser, toque para escolher", "v2_change": "Escolher", "v2_note_ph": "Uma linha (opcional)", "v2_direct": "Sem combinado e cliente antigo: o Pix aparece direto para o cliente.", "v2_more": "Mais opções (idioma, desconto)", "v2_lang": "Idioma que o cliente lê", "v2_send": "Enviar no WhatsApp", "v2_need_who": "Escolha para quem", "v2_need_what": "Escolha o que é", "v2_need_amt": "Digite o valor", "v2_need_date": "Escolha o dia", "v2_again": "Enviar de novo a clientes", "v2_again_btn": "Repetir", "v2_edit": "Alterar", "v2_hist": "Histórico", "v2_chg_t": "{c} quer mudar", "v2_chg_t_date": "{c} quer mudar a data", "v2_chg_t_price": "{c} quer mudar o preço", "v2_chg_t_content": "{c} quer mudar o que é feito", "v2_chg_b": "Altere e envie: o mesmo link muda.", "v2_chg_btn": "Alterar e enviar", "v2_done_b": "Tudo recebido. O link do cliente virou recibo.", "v2_pre_b": "{c} disse que sim. Toque quando {v} cair na conta.", "v2_after_b": "{c} disse que sim. Quando receber {v}, toque no botão.", "v2_job_b": "Quando receber {v}, toque no botão.", "v2_got": "Recebi {v}"});
Object.assign(I18N.en, {"v2_new": "New", "v2_who": "Who", "v2_newcli": "+ New client", "v2_what": "What", "v2_other": "Something else", "v2_how": "How much", "v2_amt_after": "Tap “What” to enter the amount.", "v2_deal_none": "Optional — tap to choose", "v2_change": "Choose", "v2_note_ph": "One line (optional)", "v2_direct": "No agreement and a returning client: the Pix shows right away.", "v2_more": "More (language, discount)", "v2_lang": "Client’s language", "v2_send": "Send on WhatsApp", "v2_need_who": "Choose who it is for", "v2_need_what": "Choose what it is", "v2_need_amt": "Enter the amount", "v2_need_date": "Pick the day", "v2_again": "Send again to clients", "v2_again_btn": "Repeat", "v2_edit": "Change", "v2_hist": "History", "v2_chg_t": "{c} wants a change", "v2_chg_t_date": "{c} wants another date", "v2_chg_t_price": "{c} wants another price", "v2_chg_t_content": "{c} wants to change the job", "v2_chg_b": "Change it and send: the same link updates.", "v2_chg_btn": "Change and send", "v2_done_b": "All received. The client’s link is now a receipt.", "v2_pre_b": "{c} said yes. Tap when {v} arrives.", "v2_after_b": "{c} said yes. When you get {v}, tap the button.", "v2_job_b": "When you get {v}, tap the button.", "v2_got": "I got {v}"});
Object.assign(I18N.es, {"v2_new": "Nuevo", "v2_who": "Para quién", "v2_newcli": "+ Cliente nuevo", "v2_what": "Qué", "v2_other": "Otra cosa", "v2_how": "Cuánto", "v2_amt_after": "Toca “Qué” para poner el valor.", "v2_deal_none": "Si quieres, toca para elegir", "v2_change": "Elegir", "v2_note_ph": "Una línea (opcional)", "v2_direct": "Sin acuerdo y cliente habitual: el Pix aparece directo.", "v2_more": "Más opciones (idioma, descuento)", "v2_lang": "Idioma del cliente", "v2_send": "Enviar por WhatsApp", "v2_need_who": "Elige para quién", "v2_need_what": "Elige qué es", "v2_need_amt": "Escribe el valor", "v2_need_date": "Elige el día", "v2_again": "Volver a enviar a clientes", "v2_again_btn": "Repetir", "v2_edit": "Cambiar", "v2_hist": "Historial", "v2_chg_t": "{c} quiere cambiar", "v2_chg_t_date": "{c} quiere cambiar la fecha", "v2_chg_t_price": "{c} quiere cambiar el precio", "v2_chg_t_content": "{c} quiere cambiar el trabajo", "v2_chg_b": "Cambia y envía: el mismo enlace se actualiza.", "v2_chg_btn": "Cambiar y enviar", "v2_done_b": "Todo cobrado. El enlace del cliente ya es un recibo.", "v2_pre_b": "{c} dijo que sí. Toca cuando lleguen {v}.", "v2_after_b": "{c} dijo que sí. Cuando cobres {v}, toca el botón.", "v2_job_b": "Cuando cobres {v}, toca el botón.", "v2_got": "Recibí {v}"});
Object.assign(I18N.ko, {"v2_new": "새로 보내기", "v2_who": "누구에게", "v2_newcli": "+ 새 손님", "v2_what": "무엇을", "v2_other": "다른 것", "v2_how": "얼마", "v2_amt_after": "\"무엇을\"을 누르면 금액 칸이 나와요.", "v2_deal_none": "안 골라도 돼요", "v2_change": "고르기", "v2_note_ph": "한 줄 (안 적어도 돼요)", "v2_direct": "약속한 내용이 없는 단골이라, 손님에게 Pix 가 바로 보여요.", "v2_more": "더 정하기 (언어 · 할인)", "v2_lang": "손님이 읽는 언어", "v2_send": "WhatsApp 으로 보내기", "v2_need_who": "누구에게 보낼지 골라 주세요", "v2_need_what": "무엇인지 골라 주세요", "v2_need_amt": "금액을 넣어 주세요", "v2_need_date": "날짜를 골라 주세요", "v2_again": "단골에게 다시", "v2_again_btn": "다시 보내기", "v2_edit": "고치기", "v2_hist": "지난 기록", "v2_chg_t": "{c} 님이 바꾸고 싶대요", "v2_chg_t_date": "{c} 님이 날짜를 바꾸고 싶대요", "v2_chg_t_price": "{c} 님이 가격을 바꾸고 싶대요", "v2_chg_t_content": "{c} 님이 내용을 바꾸고 싶대요", "v2_chg_b": "고쳐서 보내면 같은 링크가 바뀌어요.", "v2_chg_btn": "고쳐서 보내기", "v2_done_b": "다 받았어요. 손님 링크가 영수증이 됐어요.", "v2_pre_b": "{c} 님이 좋아요를 눌렀어요. {v} 이 들어오면 눌러 주세요.", "v2_after_b": "{c} 님이 좋아요를 눌렀어요. {v} 을 받으면 눌러 주세요.", "v2_job_b": "{v} 을 받으면 눌러 주세요.", "v2_got": "{v} 받았어요"});
Object.assign(I18N.zh, {"v2_new": "新建发送", "v2_who": "发给谁", "v2_newcli": "+ 新客户", "v2_what": "做什么", "v2_other": "其他", "v2_how": "多少钱", "v2_amt_after": "先点“做什么”，再填金额。", "v2_deal_none": "可不选", "v2_change": "选择", "v2_note_ph": "一句话（可不填）", "v2_direct": "老客户且未选约定：客户直接看到 Pix。", "v2_more": "更多（语言、折扣）", "v2_lang": "客户阅读语言", "v2_send": "用 WhatsApp 发送", "v2_need_who": "请选择发给谁", "v2_need_what": "请选择项目", "v2_need_amt": "请填写金额", "v2_need_date": "请选择日期", "v2_again": "再发给老客户", "v2_again_btn": "再发一次", "v2_edit": "修改", "v2_hist": "历史记录", "v2_chg_t": "{c} 想改一下", "v2_chg_t_date": "{c} 想改日期", "v2_chg_t_price": "{c} 想改价格", "v2_chg_t_content": "{c} 想改内容", "v2_chg_b": "修改后发送，同一链接会更新。", "v2_chg_btn": "修改并发送", "v2_done_b": "款项已收齐，客户链接已变成收据。", "v2_pre_b": "{c} 已同意。{v} 到账后点按。", "v2_after_b": "{c} 已同意。收到 {v} 后点按钮。", "v2_job_b": "收到 {v} 后点按钮。", "v2_got": "已收到 {v}"});
/* [1229 KIL] 계약 말 지우기 */
Object.assign(I18N.pt, { onb_criador: 'Também para criadores de conteúdo: valor da publi e Pix.', qk_why: 'Para registrar o que você já recebeu.' });
Object.assign(I18N.en, { onb_criador: 'For content creators too: sponsored post price and Pix.', qk_why: 'To record what you already received.' });
Object.assign(I18N.es, { onb_criador: 'También para creadores de contenido: precio de la publicidad y Pix.', qk_why: 'Para registrar lo que ya cobraste.' });
Object.assign(I18N.ko, { onb_criador: '콘텐츠 크리에이터도 쓸 수 있어요: 협찬 금액과 Pix.', qk_why: '이미 받은 돈을 적어 두는 곳이에요.' });
Object.assign(I18N.zh, { onb_criador: '内容创作者也适用：合作报价和 Pix。', qk_why: '用于记录已经收到的钱。' });

// [1230] Pix 키 지우기 · 끝난 문서의 '같은 내용으로 새로'(ko·zh 는 '다시 보내기'와 글이 같았음)
Object.assign(I18N.pt, { pix_del: 'Apagar a chave Pix', pix_del_q: 'Apagar a chave Pix? O QR some também dos links já enviados. Para cobrar de novo, cadastre outra.' });
Object.assign(I18N.en, { pix_del: 'Delete Pix key', pix_del_q: 'Delete the Pix key? The QR also disappears from links you already sent. To charge again, add another one.' });
Object.assign(I18N.es, { pix_del: 'Borrar la clave Pix', pix_del_q: '¿Borrar la clave Pix? El QR también desaparece de los enlaces ya enviados. Para volver a cobrar, registra otra.' });
Object.assign(I18N.ko, { pix_del: 'Pix 키 지우기', pix_del_q: 'Pix 키를 지울까요? 이미 보낸 손님 링크에서도 QR 이 사라져요. 다시 받으려면 새로 넣으면 돼요.', v2_again_btn: '같은 내용으로 새로' });
Object.assign(I18N.zh, { pix_del: '删除 Pix 密钥', pix_del_q: '删除 Pix 密钥？已发送链接中的二维码也会消失。再次收款时重新添加即可。', v2_again_btn: '按原内容新建' });
// [0101] 새로 확인하지 못함
Object.assign(I18N.ko, {"sync_stale": "지금은 새로 확인하지 못했어요. 아래는 {t}에 확인한 내용이에요.", "sync_never": "아직 한 번도 확인하지 못했어요. 아래 내용은 지금과 다를 수 있어요.", "sync_again": "다시 보기"});
Object.assign(I18N.pt, {"sync_stale": "Não deu para atualizar agora. O que aparece é de {t}.", "sync_never": "Ainda não deu para verificar. O que aparece pode estar desatualizado.", "sync_again": "Ver de novo"});
Object.assign(I18N.en, {"sync_stale": "Couldn't update just now. What you see is from {t}.", "sync_never": "Not checked yet. What you see may be out of date.", "sync_again": "Check again"});
Object.assign(I18N.es, {"sync_stale": "No se pudo actualizar ahora. Lo que ves es de {t}.", "sync_never": "Aún no se pudo comprobar. Lo que ves puede estar desactualizado.", "sync_again": "Ver de nuevo"});
Object.assign(I18N.zh, {"sync_stale": "暂时无法更新。下面显示的是 {t} 确认的内容。", "sync_never": "还未能确认。下面的内容可能不是最新的。", "sync_again": "再看一次"});

/* [0101] WhatsApp 이 안 열렸을 때 */
Object.assign(I18N.ko, { wa_open_t: "WhatsApp 이 안 열렸나요?", wa_open_b: "WhatsApp 열기" });
Object.assign(I18N.pt, { wa_open_t: "O WhatsApp não abriu?", wa_open_b: "Abrir o WhatsApp" });
Object.assign(I18N.en, { wa_open_t: "WhatsApp did not open?", wa_open_b: "Open WhatsApp" });
Object.assign(I18N.es, { wa_open_t: "¿No se abrió WhatsApp?", wa_open_b: "Abrir WhatsApp" });
Object.assign(I18N.zh, { wa_open_t: "WhatsApp 没有打开？", wa_open_b: "打开 WhatsApp" });
