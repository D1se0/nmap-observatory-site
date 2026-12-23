import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Icon from '../Icon.jsx';
import { RADAR_HOSTS } from '../data/radar.js';
import { SEV } from '../data/content.js';
import { Sev } from './ui.jsx';
import { useReducedMotion } from '../hooks.js';

const worst = (h) => (h.findings[0] ? h.findings[0][0] : 'normal');
const T = 8; // segundos por vuelta del barrido

export default function Radar() {
  const [sel, setSel] = useState(RADAR_HOSTS[0].ip);
  const [phase, setPhase] = useState(0); // nº de hosts descubiertos
  const [run, setRun] = useState(0);
  const [open, setOpen] = useState(0);
  const root = useRef(null);
  const dish = useRef(null);
  const reduced = useReducedMotion();
  const host = RADAR_HOSTS.find((h) => h.ip === sel);

  // Cuando el radar entra en pantalla, «descubre» los hosts uno a uno.
  useEffect(() => {
    const el = dish.current; if (!el) return;
    let timers = [];
    const start = () => {
      setPhase(0);
      if (reduced) { setPhase(RADAR_HOSTS.length); return; }
      RADAR_HOSTS.forEach((_, i) => timers.push(setTimeout(() => setPhase(i + 1), 500 + i * 420)));
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { start(); io.disconnect(); } }, { threshold: .35 });
    if (run === 0) io.observe(el); else start();
    return () => { io.disconnect(); timers.forEach(clearTimeout); };
  }, [run, reduced]);

  const log = phase < RADAR_HOSTS.length ? `descubriendo… ${phase}/${RADAR_HOSTS.length} hosts` : `${RADAR_HOSTS.length} hosts · ${RADAR_HOSTS.reduce((a, h) => a + h.ports.length, 0)} puertos abiertos`;

  return (
    <div className="radar-shell" ref={root}>
      <div>
        <div ref={dish} className="radar" role="group" aria-label="Radar con los hosts del laboratorio">
          <svg className="base" viewBox="0 0 600 600" aria-hidden="true">
            {[100, 200, 290].map((r, i) => <circle key={r} className={`ring ${i === 1 ? 's' : ''}`} cx="300" cy="300" r={r} />)}
            <line className="axis" x1="300" y1="10" x2="300" y2="590" /><line className="axis" x1="10" y1="300" x2="590" y2="300" />
            <line className="axis" x1="95" y1="95" x2="505" y2="505" opacity=".4" /><line className="axis" x1="505" y1="95" x2="95" y2="505" opacity=".4" />
            <text className="rlabel" x="306" y="212">/26</text><text className="rlabel" x="306" y="112">/25</text><text className="rlabel" x="306" y="22">172.28.0.0/24</text>
          </svg>
          {!reduced && <div className="sweep" aria-hidden="true" />}
          {RADAR_HOSTS.map((h, i) => {
            const a = (h.angle * Math.PI) / 180;
            const x = 50 + Math.sin(a) * h.dist * 48, y = 50 - Math.cos(a) * h.dist * 48;
            const w = worst(h);
            const visible = i < phase;
            return (
              <div key={h.ip} className={`blip sev-${w} ${sel === h.ip ? 'sel' : ''}`} style={{ left: `${x}%`, top: `${y}%`, opacity: visible ? 1 : 0, transform: visible ? 'scale(1)' : 'scale(.2)', transition: 'opacity .5s, transform .6s cubic-bezier(.2,.8,.2,1)', pointerEvents: visible ? 'auto' : 'none' }}>
                <button style={{ animationDelay: `${(h.angle / 360) * T - T}s`, animationPlayState: reduced ? 'paused' : 'running' }} onClick={() => { setSel(h.ip); setOpen(0); }} aria-label={`${h.ip}, ${h.role}, nota ${h.grade}`} aria-pressed={sel === h.ip}>
                  <Icon name={h.roleIcon} size={22} />
                </button>
                <span className="bgrade"><b>{h.grade}</b></span>
                <span className="lbl">.{h.ip.split('.')[3]}</span>
              </div>
            );
          })}
          <div className="log" aria-live="polite">{log}</div>
        </div>
        <div className="legend">
          {Object.entries(SEV).map(([k, v]) => <Sev key={k} s={k} label={v.label} />)}
          <button className="btn" onClick={() => { setRun((r) => r + 1); }} style={{ marginLeft: 'auto' }}><Icon name="crosshair" size={16} /> Repetir escaneo</button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={host.ip} className="card panel" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: .35 }}>
          <div className={`panel-head sev-${worst(host)}`}>
            <span className="orbbig"><Icon name={host.roleIcon} size={32} /></span>
            <div>
              <h3 style={{ color: 'var(--text)' }}>{host.ip}</h3>
              <span className="pill" style={{ color: 'var(--accent-hi)' }}><Icon name={host.roleIcon} size={14} />{host.role}</span>
            </div>
            <div className="gradebig"><div className="g">{host.grade}</div><small>{host.risk}/100</small></div>
          </div>
          <p className="dim" style={{ margin: '14px 0 6px' }}>{host.summary}</p>
          <div className="ports">{host.ports.map((p) => <span key={p}>{p}</span>)}</div>
          <div className="callout"><small>Empieza por esto</small><div>{host.findings[0][2]}</div><span className="dim" style={{ fontSize: 14.5 }}>{host.first}</span></div>
          <div>
            {host.findings.map((f, i) => (
              <div className="finding" key={f[2]}>
                <button className={`sev-${f[0]}`} onClick={() => setOpen(open === i + 1 ? 0 : i + 1)} aria-expanded={open === i + 1}>
                  <Icon name={SEV[f[0]].icon} fill size={18} /><span style={{ color: 'var(--text)' }}>{f[2]}</span><span className="score">{f[1]}</span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i + 1 && (
                    <motion.div className="more" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                      <p><b>Por qué:</b> {f[3]}</p><p style={{ margin: 0 }}><b>Qué hacer:</b> {f[4]}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            {host.total > host.findings.length && <p className="dim" style={{ fontSize: 13.5, margin: '8px 2px 0' }}>+{host.total - host.findings.length} hallazgos más en la herramienta («ver el host»).</p>}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
