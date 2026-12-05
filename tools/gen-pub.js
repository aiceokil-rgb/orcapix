#!/usr/bin/env node
/* M2.18 (1205) — páginas estáticas dos profissionais para o Google (GitHub Pages não tem rotas nem servidor).
 * Roda no GitHub Actions (.github/workflows/pub-pages.yml, a cada 15 min) ou à mão: node tools/gen-pub.js [api]
 * 1) GET /v1/pub-list (só páginas públicas)  2) GET /v1/pub/<nome> de cada uma (até MAX por vez — limite de leitura do servidor)
 * 3) escreve p/<nome>/index.html = p/index.html + título/descrição/og + JSON-LD (LocalBusiness, AggregateRating só com avaliação real)
 *    + corpo já desenhado (o pub.js atualiza ao abrir)  4) sitemap.xml  5) p/_gen.json (quando cada uma foi feita).
 * Página que saiu do ar: o arquivo vira "não está pública" + noindex e sai do sitemap (não apaga nada). */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const API = process.argv[2] || process.env.ORCAPIX_API || 'https://orcapix.duriup-cambio-server.workers.dev';
const SITE = 'https://orcapix.duriup.com.br';
const MAX = 300;
const OUTR = process.env.PUB_OUT || ROOT; // (시험: 다른 폴더에 써서 사이트를 더럽히지 않음)

// carrega doc-i18n.js + p/pub.js como no navegador (sem document → só as funções)
const ctx = { console, URLSearchParams, Date, Math, JSON, String, Object, Array, encodeURIComponent };
ctx.globalThis = ctx; ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'doc-i18n.js'), 'utf8') + '\n;this.DOC_T = DOC_T;', ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'p', 'pub.js'), 'utf8'), ctx);
const Pub = ctx.PubPage, esc = Pub.esc;

const TPL = fs.readFileSync(path.join(ROOT, 'p', 'index.html'), 'utf8');
const genFile = path.join(OUTR, 'p', '_gen.json');
const gen = fs.existsSync(genFile) ? JSON.parse(fs.readFileSync(genFile, 'utf8')) : {};

async function getJson(u) {
  const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 15000);
  try { const r = await fetch(u, { signal: ctl.signal, headers: { 'User-Agent': 'orcapix-pages' } }); if (!r.ok) { const e = new Error('http ' + r.status); e.status = r.status; throw e; } return await r.json(); }
  finally { clearTimeout(tm); }
}
function page(slug, d) {
  const m = Pub.meta(d, slug);
  const head = d && d.published
    ? `<title>${esc(m.title)}</title>\n<meta name="robots" content="${m.robots}">\n<meta name="description" content="${esc(m.desc)}">\n<link rel="canonical" href="${m.url}">\n` +
      `<meta property="og:title" content="${esc(m.title)}">\n<meta property="og:description" content="${esc(m.desc)}">\n<meta property="og:url" content="${m.url}">\n` +
      `<meta property="og:image" content="${SITE}/icons/icon-512.png">\n<script type="application/ld+json">${JSON.stringify(m.ld).replace(/</g, '\\u003c')}</script>`
    : `<title>OrçaPix</title>\n<meta name="robots" content="noindex">`;
  const body = Pub.html(d, 'pt');
  // dados já embutidos: o pub.js desenha na hora e depois atualiza pelo servidor
  const data = d && d.published ? `<script>window.PUB_DATA=${JSON.stringify(d).replace(/</g, '\\u003c')};</script>` : '';
  return TPL.replace(/<!--META-->[\s\S]*?<!--\/META-->/, head)
    .replace(/<!--BODY-->[\s\S]*?<!--\/BODY-->/, body)
    .replace('<!--DATA-->', data);
}
function write(slug, html) {
  const dir = path.join(OUTR, 'p', slug);
  fs.mkdirSync(dir, { recursive: true });
  const f = path.join(dir, 'index.html');
  if (fs.existsSync(f) && fs.readFileSync(f, 'utf8') === html) return false;
  fs.writeFileSync(f, html); return true;
}

(async () => {
  const list = (await getJson(API + '/v1/pub-list')).list || [];
  const live = new Set(list.map((x) => x.slug));
  // ordem: mudou desde a última vez → nunca feita → a mais antiga
  const todo = list.slice().sort((a, b) => {
    const ga = gen[a.slug] || 0, gb = gen[b.slug] || 0, ca = a.updated > ga ? 1 : 0, cb = b.updated > gb ? 1 : 0;
    return cb - ca || ga - gb;
  }).slice(0, MAX);
  let changed = 0, failed = 0;
  for (const x of todo) {
    try { const d = await getJson(API + '/v1/pub/' + x.slug); if (write(x.slug, page(x.slug, d))) changed++; gen[x.slug] = Date.now(); }
    catch (e) { failed++; console.error('falhou', x.slug, e.message); if (e.status === 429) break; }
  }
  // páginas que saíram do ar (ou mudaram de nome): vira "não está pública"
  for (const s of Object.keys(gen)) if (!live.has(s)) { if (write(s, page(s, { slug: s, published: false }))) changed++; delete gen[s]; }
  fs.mkdirSync(path.dirname(genFile), { recursive: true });
  fs.writeFileSync(genFile, JSON.stringify(gen, null, 0) + '\n');
  const day = (ms) => new Date(ms).toISOString().slice(0, 10);
  const urls = [`  <url><loc>${SITE}/</loc></url>`, `  <url><loc>${SITE}/privacidade/</loc></url>`]
    .concat(list.map((x) => `  <url><loc>${SITE}/p/${x.slug}/</loc><lastmod>${day(x.updated)}</lastmod></url>`));
  const sm = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(OUTR, 'sitemap.xml'), sm);
  console.log(`páginas públicas ${list.length} · feitas ${todo.length} · mudaram ${changed} · falharam ${failed}`);
})().catch((e) => { console.error(e); process.exit(1); });
