import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import Icon from '../Icon.jsx';
import { Card, Chapter, OptTable, Reveal, Sev } from './ui.jsx';
import Radar from './Radar.jsx';
import Terminal from './Terminal.jsx';
import * as C from '../data/content.js';
import { asset, useCopy } from '../hooks.js';

const TECHNIQUES = ['T1210 Exploitation of Remote Services', 'T1190 Exploit Public-Facing Application', 'T1040 Network Sniffing', 'T1078 Valid Accounts', 'T1021.002 SMB/Windows Admin Shares', 'T1213 Data from Information Repositories', 'T1021.005 VNC', 'T1557 Adversary-in-the-Middle', 'T1135 Network Share Discovery', 'T1571 Non-Standard Port', 'T1036 Masquerading', 'T1056 Input Capture'];

export function Marquee() {
  const items = [...TECHNIQUES, ...TECHNIQUES];
  return (
    <div className="wrap"><div className="marquee" aria-label="Técnicas MITRE ATT&CK que aparecieron en un escaneo real del laboratorio">
      <div className="track" aria-hidden="true">{items.map((t, i) => <span key={i}><b>{t.split(' ')[0]}</b>{t.split(' ').slice(1).join(' ')}</span>)}</div>
    </div></div>
  );
}

export function WhatIs() {
  return (
    <Chapter id="que-es" n={1} kicker="Qué es" title="Una brújula para tu red" lead={<>Nmap es potente pero habla en flags. <strong>NMAP OBSERVATORY</strong> pone encima una interfaz nativa que escanea, explica y prioriza: te dice qué es normal, qué es sospechoso, <strong>por qué</strong> y qué arreglar primero.</>}>
      <div className="grid g3" style={{ marginTop: 40 }}>
        {C.PILLARS.map((p, i) => <Card key={p.title} icon={p.icon} title={p.title} delay={(i % 3) * .08}>{p.text}</Card>)}
      </div>
    </Chapter>
  );
}

export function RadarChapter() {
  return (
    <Chapter id="radar" n={2} kicker="Radar de prueba" title="Un escaneo real, a tu alcance" lead={<>Estos siete hosts son del <strong>laboratorio Docker</strong> incluido: datos reales de un escaneo con la herramienta, no una maqueta. Pulsa un host, abre sus hallazgos y mira cómo la herramienta explica cada uno.</>}>
      <Radar />
    </Chapter>
  );
}

export function Scan() {
  const [p, setP] = useState('estandar');
  const level = { rapido: 1, estandar: 2, profundo: 4, sigiloso: 2, udp: 3, vuln: 3, descubrimiento: 1, lab: 4, auditoria: 5 };
  const cur = C.PROFILES.find((x) => x[0] === p);
  const [done, copy] = useCopy();
  const cmd = `nmap-observatory scan -t 192.168.1.0/24 -p ${p} -o scan.json --dry-run`;
  return (
    <Chapter id="escanear" n={3} kicker="Escanear" title="Escanear sin recordar flags" lead="Elige un perfil, mira el comando exacto que se va a ejecutar y lanza. El progreso es real (porcentaje y ETA de --stats-every) y puedes cancelar cuando quieras.">
      <div className="profiles" style={{ marginTop: 36 }} role="radiogroup" aria-label="Perfiles de escaneo">
        {C.PROFILES.map(([id, name, desc]) => (
          <motion.button key={id} layout className={`profile ${p === id ? 'on' : ''}`} role="radio" aria-checked={p === id} onClick={() => setP(id)} whileTap={{ scale: .98 }}>
            <code>{id}</code><h4>{name}</h4><p>{desc}</p>
            <div className="dial" aria-hidden="true">{[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= level[id] ? 'f' : ''} />)}</div>
          </motion.button>
        ))}
      </div>
      <p className="dim" style={{ fontSize: 13.5, marginTop: 10 }}>La barra indica de forma orientativa cuánto escanea cada perfil (alcance y profundidad), no su duración exacta.</p>
      <div className="cmdline">
        <div className="codeblock"><span className="cm"># Perfil «{cur[1]}»: ver el comando exacto sin ejecutar nada</span>{'\n'}{cmd}</div>
        <button className="btn" style={{ marginTop: 10 }} onClick={() => copy(cmd, 'c')}><Icon name="copy" size={16} /> {done === 'c' ? 'Copiado' : 'Copiar comando'}</button>
      </div>

      <h3 className="sub">Un guardián de alcance en cada paso</h3>
      <p className="subtext">Escanear lo que no debes es el error caro. Estas protecciones están en el código, no solo en la documentación.</p>
      <div className="rows">
        {C.SCOPE_RULES.map(([t, d], i) => <Reveal key={t} className="row2" y={14}><h4><span className="n01">{String(i + 1).padStart(2, '0')}</span>{t}</h4><p>{d}</p></Reveal>)}
      </div>
    </Chapter>
  );
}

export function Understand() {
  return (
    <Chapter id="entender" n={4} kicker="Entender" title="Cada hallazgo, explicado" lead="Cuatro niveles de severidad con formas e iconos distintos —el color nunca es la única señal— y un motor de 52 reglas declarativas (TOML, en español e inglés) cada una con su porqué, su evidencia y su recomendación.">
      <div className="sevs" style={{ marginTop: 40 }}>
        {Object.entries(C.SEV).map(([k, v], i) => (
          <Reveal key={k} delay={i * .08} className={`sev sev-${k}`}><Icon name={v.icon} fill size={40} /><h3>{v.label}</h3><p>{v.text}</p></Reveal>
        ))}
      </div>

      <h3 className="sub">Qué vigilan las reglas</h3>
      <div className="grid g4">
        {C.RULE_CATEGORIES.map(([t, d, ic], i) => <Card key={t} icon={ic} title={t} delay={(i % 4) * .06}>{d}</Card>)}
      </div>
      <p className="subtext" style={{ marginTop: 18 }}>«Marcar como esperado» atenúa una alerta sin ocultarla y deja una nota. Añadir una regla exige un caso positivo, uno negativo y textos en ambos idiomas: un test falla si falta algo.</p>

      <h3 className="sub">CVE con nivel de confianza</h3>
      <p className="subtext">Un banner no demuestra que algo esté sin parchear. Por eso cada coincidencia dice cuánto se fía la herramienta.</p>
      <div className="conf">
        {C.CONFIDENCE.map((c, i) => <Card key={c.key} icon={c.icon} title={c.title} delay={i * .08}>{c.text}</Card>)}
      </div>
      <h3 className="sub" style={{ fontSize: 22 }}>Y se ordenan por qué arreglar primero</h3>
      <div className="prio">{C.PRIORITY.map(([a, b]) => <div key={a}><b>{a}</b><span>{b}</span></div>)}</div>
    </Chapter>
  );
}

export function Audit() {
  return (
    <Chapter id="auditar" n={5} kicker="Auditar" title="Pensada para el encargo" lead="Para auditorías y red team: todo sale de datos reales del escaneo, el alcance se aplica por código y no hay exploits.">
      <div className="grid g3" style={{ marginTop: 40 }}>
        {C.AUDIT.map((a, i) => <Card key={a.title} icon={a.icon} title={a.title} delay={(i % 3) * .08}>{a.text}</Card>)}
      </div>
      <h3 className="sub">Notas A–E</h3>
      <p className="subtext">La red y cada host reciben una nota según su riesgo (0–100).</p>
      <div className="grades">
        {C.GRADES.map(([g, r, d], i) => (
          <Reveal key={g} delay={i * .07} className="grade" ><div className="g" style={{ color: ['var(--normal)', 'var(--info)', 'var(--suspicious)', '#ee8a52', 'var(--critical)'][i] }}>{g}</div><small>riesgo {r}</small><span>{d}</span></Reveal>
        ))}
      </div>
    </Chapter>
  );
}

function Shot({ src, alt }) {
  const ref = useRef(null);
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 150, damping: 18 }), sy = useSpring(ry, { stiffness: 150, damping: 18 });
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
    ry.set(px * 7); rx.set(-py * 7);
    ref.current.style.setProperty('--sx', `${100 - (px + .5) * 220}%`);
  };
  return (
    <motion.div ref={ref} className="shot" style={{ rotateX: sx, rotateY: sy, transformPerspective: 1100 }} onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      <div className="bar" aria-hidden="true"><i /><i /><i /></div>
      <img src={asset(`img/${src}`)} alt={alt} loading="lazy" />
    </motion.div>
  );
}

export function Interface() {
  const [id, setId] = useState('mapa');
  const v = C.VIEWS.find((x) => x.id === id);
  return (
    <Chapter id="interfaz" n={6} kicker="Interfaz" title="Un mapa que se lee de un vistazo" lead="Capturas reales de la aplicación escaneando el laboratorio. Cada host es una órbe con el icono de su rol; el detalle se despliega en tres niveles para que nunca te ahogue la información.">
      <div className="viewer">
        <div className="vlist" role="tablist" aria-label="Vistas de la aplicación">
          {C.VIEWS.map((x) => <button key={x.id} role="tab" aria-selected={x.id === id} className={x.id === id ? 'on' : ''} onClick={() => setId(x.id)}><Icon name={x.icon} size={20} />{x.title}</button>)}
        </div>
        <div role="tabpanel">
          <AnimatePresence mode="wait">
            <motion.div key={id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .35 }}>
              <Shot src={v.img} alt={`Captura de la vista ${v.title}`} />
              <div className="vtext"><h3>{v.title}</h3>{v.text}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <h3 className="sub">Teclado primero</h3>
      <div className="kbds">{C.SHORTCUTS.map(([k, d]) => <div key={k}><kbd>{k}</kbd>{d}</div>)}</div>
      <p className="subtext" style={{ marginTop: 18 }}>Además: tema claro y oscuro, español e inglés, y «Reducir movimiento» (sin órbitas, pulsos ni transiciones). La interfaz nunca se ejecuta como root.</p>
    </Chapter>
  );
}

export function Cli() {
  const [t, setT] = useState('scan'); const [q, setQ] = useState('');
  const sets = { scan: ['scan', C.CLI.scan], analyze: ['analyze', C.CLI.analyze], report: ['report', C.CLI.report], gui: ['Interfaz (argumentos)', C.GUI_FLAGS] };
  const rows = sets[t][1].filter(([a, b]) => (a + b).toLowerCase().includes(q.toLowerCase()));
  return (
    <Chapter id="cli" n={7} kicker="CLI y opciones" title="Todo se puede automatizar" lead="La CLI hace lo mismo sin interfaz: ideal para integración continua y para el laboratorio. Estas son todas las opciones, tomadas de --help.">
      <div style={{ marginTop: 36 }}><Terminal tabs={C.TERMINAL_TABS} /></div>
      <h3 className="sub">Comandos</h3>
      <OptTable rows={C.CLI.commands} />
      <h3 className="sub">Opciones por comando</h3>
      <div className="tabs" role="tablist">{Object.entries(sets).map(([k, [name]]) => <button key={k} role="tab" aria-selected={t === k} className={`chip ${t === k ? 'on' : ''}`} onClick={() => setT(k)}>{k === 'gui' ? name : <code style={{ background: 'none', color: 'inherit', padding: 0 }}>{name}</code>}</button>)}</div>
      <input className="search" placeholder="Filtrar opciones…" aria-label="Filtrar opciones" value={q} onChange={(e) => setQ(e.target.value)} />
      <AnimatePresence mode="wait"><motion.div key={t} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .2 }}>
        {rows.length ? <OptTable rows={rows} /> : <p className="dim">Ninguna opción coincide.</p>}
      </motion.div></AnimatePresence>
      <h3 className="sub">Privilegios y clave de NVD</h3>
      <div className="grid g2">
        <Card icon="lock-open" title="Privilegios de Nmap">Sin privilegios, SYN, UDP y detección de SO no están disponibles y se degrada a <code>-sT</code>, avisándolo. Para tenerlos: <code>sudo setcap cap_net_raw,cap_net_admin+eip $(which nmap)</code>, o elevación puntual con <code>--pkexec</code> solo para el proceso de Nmap.</Card>
        <Card icon="key" title="Clave de NVD (opcional)">Sin clave, NVD permite 5 peticiones cada 30 s; con clave, 50. Define <code>NVD_API_KEY</code> o guarda la clave en <code>~/.config/nmap-observatory/nvd_api_key</code> con permisos 600 (si son más abiertos, se ignora). Nunca se escribe en logs.</Card>
      </div>
    </Chapter>
  );
}

export function Reports() {
  return (
    <Chapter id="informes" n={8} kicker="Informes" title="Entregables listos para usar" lead="Seis formatos desde el mismo escaneo. Todos incluyen, cuando existen, el encargo, las notas A–E, la tabla ATT&CK, el triaje y los comandos de verificación.">
      <div className="rows" style={{ marginTop: 36 }}>
        {C.REPORTS.map(([name, fmt, d]) => <Reveal key={name} className="row2" y={14}><h4><Icon name="file-text" size={18} />{name} <code>-f {fmt}</code></h4><p>{d}</p></Reveal>)}
      </div>
      <div className="codeblock" style={{ marginTop: 22 }}><span className="cm"># Un informe con los cambios frente a una auditoría anterior</span>{'\n'}nmap-observatory report scan.json -f html -o informe.html --baseline anterior.json --lang es</div>
      <Card icon="shield-check" title="Los informes no se pueden usar contra ti" className="" ><p>Los banners y títulos que devuelve la red son entrada no confiable: el HTML escapa todo y solo admite enlaces http(s), el CSV neutraliza las fórmulas, y el Markdown escapa las tablas. Hay pruebas con un banner hostil.</p></Card>
    </Chapter>
  );
}

export function Install() {
  const [done, copy] = useCopy();
  return (
    <Chapter id="instalar" n={9} kicker="Instalar y portátil" title="Llévala en un pendrive" lead="El AppImage incluye Nmap con sus scripts y librerías. Con un fichero portable.flag al lado, todo —ajustes, escaneos, caché de CVE, informes— viaja junto al ejecutable.">
      <div className="inst" style={{ marginTop: 40 }}>
        {C.INSTALL.map((o, i) => (
          <Card key={o.id} icon={o.icon} title={o.title} delay={i * .08}>
            <span className="pill">{o.tag}</span>
            <p style={{ marginTop: 12 }}>{o.text}</p>
            <div className="codeblock">{o.code.map((l, k) => <div key={k}>{l.startsWith('#') ? <span className="cm">{l}</span> : l}</div>)}</div>
            <button className="btn" style={{ marginTop: 10 }} onClick={() => copy(o.code.filter((l) => !l.startsWith('#')).join('\n'), o.id)}><Icon name="copy" size={15} /> {done === o.id ? 'Copiado' : 'Copiar'}</button>
          </Card>
        ))}
      </div>
      <div className="portable">
        <Reveal className="stick">
          <div className="tree"><b>📁</b> PENDRIVE/<br />├─ <span className="f">NMAP_OBSERVATORY-x86_64.AppImage</span><br />├─ <span className="f">portable.flag</span> <span className="cm">← activa el modo portátil</span><br />└─ <b>nmap-observatory-data/</b><br />&nbsp;&nbsp;&nbsp;├─ data/ <span className="cm">escaneos, CVE, triaje, informes</span><br />&nbsp;&nbsp;&nbsp;└─ config/ <span className="cm">ajustes, clave NVD</span></div>
        </Reveal>
        <div className="rows" style={{ borderTop: 0 }}>
          {C.PORTABLE.map(([a, b]) => <div key={a} className="row2" style={{ gridTemplateColumns: '1fr', gap: 4, padding: '14px 0' }}><h4><code>{a}</code></h4><p style={{ fontSize: 14.5 }}>{b}</p></div>)}
        </div>
      </div>
    </Chapter>
  );
}

export function Safety() {
  return (
    <Chapter id="seguridad" n={10} kicker="Seguridad y límites" title="Honestidad ante todo" lead="Una herramienta de seguridad que exagera es peligrosa. Esto es lo que hace por tu seguridad y lo que todavía no puede prometer.">
      <h3 className="sub">Principios</h3>
      <div className="rows">{C.ETHICS.map(([a, b], i) => <Reveal key={a} className="row2" y={14}><h4><span className="n01">{String(i + 1).padStart(2, '0')}</span>{a}</h4><p>{b}</p></Reveal>)}</div>
      <h3 className="sub">Límites conocidos</h3>
      <div className="grid g2">{C.LIMITS.map(([a, b], i) => <Card key={a} icon="warning" title={a} delay={(i % 2) * .08}>{b}</Card>)}</div>
    </Chapter>
  );
}

export function Lab() {
  return (
    <Chapter id="laboratorio" n={11} kicker="Laboratorio" title="Probar sin riesgo" lead="Un laboratorio Docker con hosts deliberadamente vulnerables, en una red interna aislada. Sirve para probar la herramienta y para medir su precisión, con ejemplos conocidos.">
      <div className="labstats">{C.LAB_FACTS.map(([n, l], i) => <Reveal key={l} delay={i * .07} className="card"><div className="n">{n}</div><div className="l">{l}</div></Reveal>)}</div>
      <div className="codeblock"><span className="cm"># Levanta, escanea y destruye sin dejar nada</span>{'\n'}lab/lab.sh up{'\n'}nmap-observatory scan --lab -t 172.28.0.0/24 -p lab -o lab.json{'\n'}lab/lab.sh down <span className="cm">  # también: status | reset | purge</span></div>
      <h3 className="sub">Resultados del último e2e</h3>
      <p className="subtext">Contra <code>lab/expected.toml</code>, sin clave NVD (735 s). Medido antes del rediseño visual; la lógica de análisis no cambió, salvo el módulo de roles.</p>
      <div className="bars">{C.E2E.map(([a, b], i) => (
        <div className="bar" key={a}><span>{a}</span><span className="track"><motion.i initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: i * .08, ease: [.2, .8, .2, 1] }} /></span><span>{b}</span></div>
      ))}</div>
      <p className="subtext" style={{ marginTop: 22 }}>Solo se toca lo etiquetado <code>com.nmap-observatory.lab=true</code>, y los tests del laboratorio limitan los objetivos a su subred por código. No evaluado: UDP, IPv6 y la elevación con pkexec.</p>
    </Chapter>
  );
}

export function Architecture() {
  return (
    <Chapter id="arquitectura" n={12} kicker="Arquitectura" title="Un workspace de Rust" lead="Siete crates con responsabilidades claras. La interfaz nunca se bloquea: recibe eventos por canales mientras el trabajo pesado corre fuera de su hilo.">
      <div className="arch">
        <svg viewBox="0 0 900 330" role="img" aria-label="Diagrama: la interfaz se comunica por canales tokio con el orquestador, que usa core-scanner, nmap-parser, vulndb y analyzer; report genera los informes.">
          {[['app-ui', 'egui · glow', 20, 120, 150], ['orquestador', 'canales tokio', 230, 120, 150], ['core-scanner', 'nmap · scope guard', 450, 20, 170], ['nmap-parser', 'XML → modelo', 450, 100, 170], ['vulndb', 'NVD · KEV · EPSS', 450, 180, 170], ['analyzer', 'reglas · baseline', 450, 260, 170], ['report', 'html json md csv sarif', 700, 120, 180]].map(([t, s, x, y, w]) => (
            <g key={t} className="node"><rect className="n" x={x} y={y} width={w} height={56} /><text x={x + 14} y={y + 25}>{t}</text><text className="sm" x={x + 14} y={y + 43}>{s}</text></g>
          ))}
          {['M170 148 H230', 'M380 148 C415 148 415 48 450 48', 'M380 148 H450 ', 'M380 148 C415 148 415 208 450 208', 'M380 148 C415 148 415 288 450 288', 'M620 288 C670 288 670 160 700 160', 'M620 208 C660 208 670 170 700 168'].map((d, i) => <path key={i} className="e" d={d} />)}
          <text className="sm" x="20" y="215">el estado vive en la UI;</text><text className="sm" x="20" y="231">el trabajo, en tareas tokio</text>
        </svg>
      </div>
      <div className="crates">{C.CRATES.map(([a, b]) => <div className="row2" key={a} style={{ gridTemplateColumns: '150px 1fr', gap: 14, padding: '14px 0' }}><h4><code>{a}</code></h4><p style={{ fontSize: 14.5 }}>{b}</p></div>)}</div>
      <h3 className="sub">Decisiones que importan</h3>
      <div className="grid g2">{C.ARCH_NOTES.map(([a, b], i) => <Card key={a} icon="cpu" title={a} delay={(i % 2) * .08}>{b}</Card>)}</div>
    </Chapter>
  );
}

import { ROADMAP, LINKS, STATUS, LOG } from '../data/roadmap.js';

export function Roadmap() {
  const [flt, setFlt] = useState('todos'); const [sel, setSel] = useState('e2e-rediseno');
  const byId = useMemo(() => Object.fromEntries(ROADMAP.map((r) => [r.id, r])), []);
  const cur = byId[sel];
  const counts = Object.keys(STATUS).map((k) => [k, ROADMAP.filter((r) => r.status === k).length]);
  return (
    <Chapter id="hoja-de-ruta" n={13} kicker="Hoja de ruta" title="Lo que viene" lead="Cada estrella es una mejora. Las marcadas como «planificado» e «idea» son propuestas, no compromisos con fecha: salen de los límites que la propia herramienta reconoce.">
      <div className="legendrow">
        <button className={`chip ${flt === 'todos' ? 'on' : ''}`} onClick={() => setFlt('todos')}>Todas · {ROADMAP.length}</button>
        {counts.map(([k, n]) => <button key={k} className={`chip ${flt === k ? 'on' : ''}`} onClick={() => setFlt(k)} style={flt === k ? {} : { color: STATUS[k].color }}><span className="dotc" style={{ color: STATUS[k].color }} />{STATUS[k].label} · {n}</button>)}
      </div>
      <Reveal className="const" aria-label="Constelación de mejoras">
        <svg viewBox="0 0 100 56" preserveAspectRatio="none" aria-hidden="true">
          {LINKS.map(([a, b], i) => {
            const A = byId[a], B = byId[b]; const hot = sel === a || sel === b;
            return <motion.line key={i} className={hot ? 'hot' : ''} x1={A.x} y1={A.y * .56} x2={B.x} y2={B.y * .56} initial={{ opacity: 0 }} whileInView={{ opacity: hot ? 1 : .55 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: .3 + i * .08 }} />;
          })}
        </svg>
        {ROADMAP.map((r, i) => (
          <motion.button key={r.id} className={`cnode ${r.status} ${sel === r.id ? 'sel' : ''} ${flt !== 'todos' && flt !== r.status ? 'dim' : ''}`} style={{ left: `${r.x}%`, top: `${r.y}%`, color: STATUS[r.status].color }} onClick={() => setSel(r.id)} aria-label={`${r.title} (${STATUS[r.status].label})`} aria-pressed={sel === r.id}
            initial={{ opacity: 0, scale: .2 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: .1 + i * .07, type: 'spring', stiffness: 220, damping: 16 }}>
            <span className="star" /><span className="t">{r.title}</span>
          </motion.button>
        ))}
      </Reveal>
      <AnimatePresence mode="wait">
        <motion.div key={cur.id} className="card detailbox" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .25 }}>
          <span className="pill" style={{ color: STATUS[cur.status].color }}><span className="dotc" />{STATUS[cur.status].label}</span> <span className="pill">{cur.area}</span>
          <h3>{cur.title}</h3><p>{cur.detail}</p>
        </motion.div>
      </AnimatePresence>
      <div className="rlist">{ROADMAP.filter((r) => flt === 'todos' || r.status === flt).map((r) => (
        <div className="card" key={r.id}><span className="pill" style={{ color: STATUS[r.status].color }}><span className="dotc" />{STATUS[r.status].label}</span><h3 style={{ fontSize: 20 }}>{r.title}</h3><p>{r.detail}</p></div>
      ))}</div>
    </Chapter>
  );
}

export function Log() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] });
  const sy = useSpring(scrollYProgress, { stiffness: 100, damping: 22 });
  return (
    <Chapter id="bitacora" n={14} kicker="Bitácora" title="Cómo se ha llegado hasta aquí" lead="El desarrollo avanzó por fases, cada una verificada con comandos reales antes de pasar a la siguiente.">
      <div className="timeline" ref={ref}>
        <motion.span className="tl-fill" style={{ scaleY: sy }} />
        {[...LOG].reverse().map((e, i) => (
          <Reveal key={e.fase} className="entry" delay={(i % 3) * .05} y={20}>
            <div className="meta">{e.fase} · {e.fecha}</div><h3>{e.titulo}</h3><p>{e.texto}</p>
          </Reveal>
        ))}
      </div>
      <Card icon="sparkle" title="Cómo se actualiza esta web" className="howto">
        <p>Todo el contenido vive en <code>src/data/content.js</code> y el seguimiento en <code>src/data/roadmap.js</code>. Cambia el estado de una mejora (<code>hecho</code>, <code>curso</code>, <code>planificado</code>, <code>idea</code>) o añade una entrada a la bitácora, haz push a <code>main</code> y GitHub Actions lo publica solo.</p>
      </Card>
    </Chapter>
  );
}
