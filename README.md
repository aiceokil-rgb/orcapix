# OrçaPix — web app

Orçamento, ordem de serviço e recibo com QR Code Pix, enviados pelo WhatsApp. O cliente responde por um link (sem cadastro).
https://orcapix.duriup.com.br · Duriup · contato@duriup.com.br

- Tudo do profissional fica no navegador (IndexedDB). O servidor do link (Cloudflare Workers + D1) guarda só apelido do cliente, itens e valores, e apaga em 90 dias.
- Este repositório é só a parte pública (páginas estáticas). Bibliotecas: qrcode-generator (MIT, Kazuhiko Arase), jsPDF (MIT).
