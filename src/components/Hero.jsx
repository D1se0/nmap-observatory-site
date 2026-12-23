import { motion } from 'motion/react';
import Icon from '../Icon.jsx';
import { PATHS } from '../icons-data.js';
import { CountUp, Reveal } from './ui.jsx';
import { STATS } from '../data/content.js';
import { useReducedMotion } from '../hooks.js';

const EASE = [0.2, 0.8, 0.2, 1];

function Letters({ text, base = 0 }) {
  let k = 0;
  return text.split(' ').map((word, wi, arr) => (
    <span key={wi} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
      {word.split('').map((c) => (
        <motion.span key={k} className="ch" initial={{ y: '115%', rotate: 8 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 1, delay: base + k++ * .035, ease: EASE }}>{c}</motion.span>
      ))}
      {wi < arr.length - 1 ? '\u00a0' : ''}
    </span>
  ));
}

/** Sistema solar de hosts: órbitas con satélites (puertos) y una «órbe» central con el icono de la llama. */
function Orrery() {
  const reduced = useReducedMotion();
  const sats = [
    { r: 90, d: 22, s: 'var(--accent-hi)', rad: 6, ic: 'terminal-window', ang: 20 },
    { r: 90, d: 22, s: 'var(--suspicious)', rad: 4, ang: 200 },
    { r: 150, d: 38, s: 'var(--info)', rad: 5, ic: 'database', ang: 110 },
    { r: 150, d: 38, s: 'var(--critical)', rad: 7, ic: 'flame', ang: 290 },
    { r: 215, d: 60, s: 'var(--normal)', rad: 5, ic: 'globe-hemisphere-west', ang: 60 },
    { r: 215, d: 60, s: 'var(--accent)', rad: 4, ang: 240 },
  ];
  return (
    <div className="orrery" aria-hidden="true">
      <svg viewBox="0 0 500 500">
        <defs>
          <radialGradient id="core"><stop offset="0" stopColor="var(--accent-hi)" stopOpacity=".95" /><stop offset=".6" stopColor="var(--accent)" stopOpacity=".5" /><stop offset="1" stopColor="var(--accent)" stopOpacity="0" /></radialGradient>
        </defs>
        {[90, 150, 215].map((r) => <circle key={r} className="orbit" cx="250" cy="250" r={r} />)}
        <circle cx="250" cy="250" r="64" fill="url(#core)" opacity=".5" />
        <circle cx="250" cy="250" r="34" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
        <path transform="translate(250 252) scale(.5) translate(-128 -128)" fill="var(--accent-hi)" d={PATHS.flame} />
        {sats.map((s, i) => (
          <g key={i} className="spin" style={{ animationDuration: `${s.d}s`, animationDirection: i % 2 ? 'reverse' : 'normal', animationPlayState: reduced ? 'paused' : 'running' }}>
            <g transform={`rotate(${s.ang} 250 250)`}>
              <circle cx="250" cy={250 - s.r} r={s.rad + 7} fill={s.s} opacity=".14" />
              <circle cx="250" cy={250 - s.r} r={s.rad} fill={s.s} />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="wrap">
        <div>
          <Reveal className="kicker" y={8}><i />Documentación y seguimiento</Reveal>
          <h1 aria-label="Tu red como un cielo nocturno">
            <span className="row" aria-hidden="true"><Letters text="Tu red como" base={.1} /></span>
            <span className="row" aria-hidden="true"><Letters text="un cielo" base={.5} /> <em><Letters text="nocturno" base={.8} /></em></span>
          </h1>
          <motion.p className="tag" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: .9, ease: EASE }}>
            <b>NMAP OBSERVATORY</b> automatiza Nmap, clasifica cada hallazgo con su <b>porqué</b> y empareja CVE con su nivel de confianza. Interfaz nativa en Rust, sin webviews.
          </motion.p>
          <motion.div className="cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: .9, ease: EASE }}>
            <a className="btn primary" href="#radar"><Icon name="crosshair" size={18} /> Probar el radar</a>
            <a className="btn" href="#instalar"><Icon name="download-simple" size={18} /> Instalar</a>
            <a className="btn" href="#hoja-de-ruta"><Icon name="path" size={18} /> Hoja de ruta</a>
          </motion.div>
          <motion.p className="warn" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }}>
            <Icon name="warning" fill size={18} />
            <span>Solo para redes propias o con autorización explícita. No incluye ni genera exploits ni payloads.</span>
          </motion.p>
        </div>
        <Orrery />
      </div>
      <div className="scroll-hint" aria-hidden="true">Desciende<i /></div>
    </section>
  );
}

export function Stats() {
  return (
    <div className="wrap">
      <div className="stats">
        {STATS.map((s) => (
          <Reveal key={s.label} className="stat">
            <div className="n"><CountUp to={s.value} /></div>
            <div className="l">{s.label}</div>
            <div className="d">{s.note}</div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
