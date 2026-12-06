/* OrçaPix — [M2.23-3] lista de bairros por cidade (um JSON pequeno por cidade, baixado só quando a cidade é escolhida).
 * Fontes (nesta ordem — nome oficial primeiro):
 *   1) IBGE Censo 2022 "Agregados por bairros" (bairros legalmente instituídos — 896 municípios)
 *   2) IBGE distritos (servicodados /localidades/distritos) — onde a cidade tem mais de um distrito (ex.: São Paulo 96)
 *   3) OpenStreetMap (place=suburb|neighbourhood|quarter, © colaboradores do OpenStreetMap, ODbL) — só as maiores cidades sem (1)
 * Uso: node tools/gen-bairros.js <pasta com b.csv(utf-8) e distritos.json> [--osm N]
 *   saída: data/bairros/<UF>/<slug-da-cidade>.json  {v, src, n:[nomes]}
 * O app acha o arquivo pelo mesmo slug (app.js hoodSlug). Cidade sem arquivo = só digitar / CEP. */
'use strict';
const fs = require('fs'), path = require('path'), https = require('https');
const SRC = process.argv[2], OSM_N = +(process.argv[process.argv.indexOf('--osm') + 1] || 0) || 0;
if (!SRC) { console.error('uso: node tools/gen-bairros.js <pasta> [--osm N]'); process.exit(1); }
const OUT = path.join(__dirname, '..', 'data', 'bairros');
const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const norm = s => slug(s).replace(/-/g, '');

// cidades do app (nome|uf) e ordem por população (cidades.json)
const cid = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'cidades.json'), 'utf8'));
const dist = JSON.parse(fs.readFileSync(path.join(SRC, 'distritos.json'), 'utf8'));
const munOf = {}; // código → {nome, uf}
dist.forEach(d => { const m = d.municipio; munOf[m.id] = { nome: m.nome, uf: m.microrregiao ? m.microrregiao.mesorregiao.UF.sigla : (m['regiao-imediata'] && m['regiao-imediata']['regiao-intermediaria'].UF.sigla) }; });
const codeOf = {}; Object.keys(munOf).forEach(c => { codeOf[munOf[c].uf + '|' + norm(munOf[c].nome)] = c; });

const lists = {}; // código → {src:Set, n:Map(norm→nome)}
function add(code, name, src) {
  name = (name || '').trim().replace(/\s+/g, ' ');
  if (!name || name.length < 2 || name.length > 40) return;
  const L = lists[code] || (lists[code] = { src: new Set(), n: new Map() });
  const k = norm(name); if (!k || k === norm(munOf[code] ? munOf[code].nome : '')) return;
  if (!L.n.has(k)) { L.n.set(k, name); L.src.add(src); }
}
// 1) IBGE bairros
const csv = fs.readFileSync(path.join(SRC, 'b.csv'), 'utf8').split(/\r?\n/).slice(1);
csv.forEach(line => { if (!line) return; const f = line.split(';').map(x => x.replace(/^"|"$/g, '')); add(f[6], f[1], 'IBGE'); });
const ibgeB = new Set(Object.keys(lists));
// 2) IBGE distritos (só cidades com mais de um)
const byMun = {}; dist.forEach(d => { (byMun[d.municipio.id] = byMun[d.municipio.id] || []).push(d.nome); });
Object.keys(byMun).forEach(c => { if (byMun[c].length > 1) byMun[c].forEach(n => add(c, n, 'IBGE')); });

// 3) OSM — as N maiores cidades de cada UF sem bairros do IBGE
function overpass(code) {
  const cache = path.join(SRC, 'osm', code + '.json');
  if (fs.existsSync(cache)) return Promise.resolve(JSON.parse(fs.readFileSync(cache, 'utf8')));
  const q = '[out:json][timeout:90];area["IBGE:GEOCODIGO"="' + code + '"]["admin_level"="8"]->.a;(node["place"~"^(suburb|neighbourhood|quarter)$"](area.a);way["place"~"^(suburb|neighbourhood|quarter)$"](area.a);relation["place"~"^(suburb|neighbourhood|quarter)$"](area.a););out tags;';
  return new Promise((res) => {
    const body = 'data=' + encodeURIComponent(q);
    const r = https.request('https://overpass-api.de/api/interpreter', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'orcapix-build' } }, x => {
      let s = ''; x.on('data', c => s += c); x.on('end', () => { try { const j = JSON.parse(s); fs.mkdirSync(path.dirname(cache), { recursive: true }); fs.writeFileSync(cache, s); res(j); } catch (e) { console.error('osm falhou', code, x.statusCode); res(null); } });
    });
    r.on('error', () => res(null)); r.end(body);
  });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  if (OSM_N) {
    const want = [];
    Object.keys(cid.uf).forEach(uf => { cid.uf[uf].split('|').slice(0, OSM_N).forEach(n => { const c = codeOf[uf + '|' + norm(n)]; if (c && !ibgeB.has(c)) want.push(c); }); });
    console.log('OSM: ' + want.length + ' cidades');
    for (const c of want) {
      const had = fs.existsSync(path.join(SRC, 'osm', c + '.json'));
      const j = await overpass(c);
      if (j) j.elements.forEach(e => add(c, e.tags && (e.tags['name:pt'] || e.tags.name), 'OSM'));
      if (!had) await sleep(2500);
    }
  }
  // 지우지 않고 덮어씀(옛 도시 파일이 남으면 그대로 둠)
  let files = 0, bytes = 0, max = 0, maxC = '';
  Object.keys(lists).forEach(c => {
    const m = munOf[c]; if (!m || !m.uf) return;
    const L = lists[c]; if (L.n.size < 2) return;
    const names = Array.from(L.n.values()).sort((a, b) => a.localeCompare(b, 'pt'));
    const s = JSON.stringify({ v: 1, src: Array.from(L.src).join('+'), n: names });
    const f = path.join(OUT, m.uf, slug(m.nome) + '.json'); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s);
    files++; bytes += s.length; if (s.length > max) { max = s.length; maxC = m.nome + '-' + m.uf + ' (' + names.length + ')'; }
  });
  console.log('arquivos ' + files + ' · total ' + Math.round(bytes / 1024) + ' KB · maior ' + Math.round(max / 1024) + ' KB ' + maxC);
})();
