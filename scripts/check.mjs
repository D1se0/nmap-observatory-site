// Pruebas técnicas de la web: integridad de datos, referencias y recursos. Sin dependencias.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
let fails = 0;
const ok = (c, msg) => { console.log(`${c ? '  ok ' : 'FALLA'} ${msg}`); if (!c) fails++; };
const load = (p) => import(pathToFileURL(join(root, p)).href);

const content = await load('src/data/content.js');
const road = await load('src/data/roadmap.js');
const radar = await load('src/data/radar.js');
const icons = await load('src/icons-data.js');

// 1) Hoja de ruta
const ids = new Set(road.ROADMAP.map((r) => r.id));
ok(ids.size === road.ROADMAP.length, 'ids de la hoja de ruta únicos');
ok(road.ROADMAP.every((r) => road.STATUS[r.status]), 'todos los estados son válidos (hecho|curso|planificado|idea)');
ok(road.LINKS.every(([a, b]) => ids.has(a) && ids.has(b)), 'los enlaces de la constelación apuntan a ids existentes');
ok(road.ROADMAP.every((r) => r.x >= 4 && r.x <= 96 && r.y >= 8 && r.y <= 92), 'ninguna estrella queda fuera del recuadro');
ok(road.ROADMAP.every((r) => r.title && r.detail && r.area), 'cada mejora tiene título, detalle y área');
ok(road.LOG.every((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.fecha)), 'fechas de la bitácora en formato AAAA-MM-DD');

// 2) Secciones: cada id del índice existe en los componentes
const src = readFileSync(join(root, 'src/components/Sections.jsx'), 'utf8') + readFileSync(join(root, 'src/components/Hero.jsx'), 'utf8');
for (const s of content.SECTIONS) ok(src.includes(`id="${s.id}"`), `la sección «${s.id}» existe`);
const nums = [...src.matchAll(/<Chapter id="[^"]+" n=\{(\d+)\}/g)].map((m) => +m[1]);
ok(nums.every((n, i) => n === i + 1), 'los capítulos están numerados 1..N sin saltos');

// 3) Iconos: todos los usados existen
const used = new Set();
for (const f of readdirSync(join(root, 'src/components')).concat(['../data/content.js', '../data/radar.js'])) {
  const t = readFileSync(join(root, 'src/components', f), 'utf8');
  for (const m of t.matchAll(/(?:name|icon|roleIcon|ic)[=:]\s*["']([a-z-]+)["']/g)) used.add(m[1]);
  for (const m of t.matchAll(/\['[^']+', '[^']*', '([a-z-]+)'\]/g)) used.add(m[1]);
}
for (const s of content.SECTIONS) used.add(s.icon);
for (const p of content.PILLARS.concat(content.AUDIT, content.INSTALL, content.VIEWS)) used.add(p.icon);
const missing = [...used].filter((n) => !icons.PATHS[n]);
ok(missing.length === 0, `todos los iconos usados existen (${used.size} comprobados${missing.length ? '; faltan: ' + missing.join(', ') : ''})`);

// 4) Capturas y fuentes
for (const v of content.VIEWS) ok(existsSync(join(root, 'public/img', v.img)), `captura ${v.img}`);
for (const f of ['Inter', 'Newsreader', 'JetBrainsMono-Regular']) ok(existsSync(join(root, 'public/fonts', f + '.woff2')), `fuente ${f}`);

// 5) Radar: datos coherentes
ok(radar.RADAR_HOSTS.length === 7, 'el radar tiene los 7 hosts del laboratorio');
ok(radar.RADAR_HOSTS.every((h) => h.findings.length && h.ports.length && 'ABCDE'.includes(h.grade)), 'cada host tiene puertos, hallazgos y nota A–E');
ok(radar.RADAR_HOSTS.every((h) => h.ip.startsWith('172.28.0.')), 'todas las IP pertenecen a la subred del laboratorio');

// 6) Sin recursos de terceros en el código (privacidad, funciona offline)
const bad = [];
const walk = (d) => readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = join(d, e.name);
  if (e.isDirectory()) return walk(p);
  if (!/\.(jsx?|css|html)$/.test(e.name) || e.name === 'icons-data.js') return;
  const t = readFileSync(p, 'utf8');
  for (const m of t.matchAll(/(?:src|href)=["'](https?:\/\/[^"']+)|url\(["']?(https?:\/\/[^)"']+)|@import\s+["']?(https?:)/g)) bad.push(`${p}: ${m[1] || m[2] || m[3]}`);
});
walk(join(root, 'src')); bad.push(...(readFileSync(join(root, 'index.html'), 'utf8').match(/(?:src|href)="https?:[^"]+/g) || []));
ok(bad.length === 0, `sin fuentes, scripts ni estilos de terceros${bad.length ? ': ' + bad.join(', ') : ''}`);

// 7) Si hay build, comprobar que se generó bien
if (existsSync(join(root, 'dist/index.html'))) {
  const h = readFileSync(join(root, 'dist/index.html'), 'utf8');
  ok(!/(?:src|href)="\//.test(h), 'dist: rutas relativas (válido en https://usuario.github.io/repo/)');
}
console.log(fails ? `\n${fails} comprobaciones fallaron` : '\nTodo correcto');
process.exit(fails ? 1 : 0);
