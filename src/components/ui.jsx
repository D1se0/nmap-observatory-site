import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'motion/react';
import Icon from '../Icon.jsx';
import { useReducedMotion } from '../hooks.js';

const EASE = [0.2, 0.8, 0.2, 1];

/** Aparece al entrar en pantalla. */
export function Reveal({ children, delay = 0, y = 28, as = 'div', className = '', ...rest }) {
  const M = motion[as];
  return <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8% 0px' }} transition={{ duration: .8, delay, ease: EASE }} {...rest}>{children}</M>;
}

/** Título que sube palabra a palabra desde una máscara. */
export function SplitTitle({ text, as: T = 'h2' }) {
  const words = text.split(' ');
  return (
    <T aria-label={text}>
      {words.map((w, i) => (
        <span className="w" key={i} aria-hidden="true">
          <motion.span initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: .9, delay: i * .07, ease: EASE }}>{w}{i < words.length - 1 ? ' ' : ''}</motion.span>
        </span>
      ))}
    </T>
  );
}

/** Capítulo de la «bitácora»: número, título animado y entradilla. */
export function Chapter({ id, n, kicker, title, lead, children }) {
  return (
    <section id={id} className="chapter">
      <div className="wrap">
        <span className="numeral" aria-hidden="true">{String(n).padStart(2, '0')}</span>
        <Reveal className="kicker" y={10}><i />Observación {String(n).padStart(2, '0')} · {kicker}</Reveal>
        <SplitTitle text={title} />
        {lead && <Reveal delay={.15}><p className="lead">{lead}</p></Reveal>}
        {children}
      </div>
    </section>
  );
}

/** Número que cuenta hasta su valor cuando se ve. */
export function CountUp({ to }) {
  const ref = useRef(null); const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0); const reduced = useReducedMotion();
  useEffect(() => {
    if (!inView) return;
    if (reduced) { setV(to); return; }
    const c = animate(0, to, { duration: 1.6, ease: EASE, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to, reduced]);
  return <span ref={ref}>{v}</span>;
}

export function Card({ icon, title, children, className = '', delay = 0 }) {
  return (
    <Reveal delay={delay} className={`card ${className}`}>
      {icon && <span className="badge-ic"><Icon name={icon} size={24} /></span>}
      {title && <h3>{title}</h3>}
      {typeof children === 'string' ? <p>{children}</p> : children}
    </Reveal>
  );
}

export function Sev({ s, label, size = 16 }) {
  return <span className={`pill sev-${s}`}><Icon name={{ normal: 'check-circle', info: 'info', suspicious: 'warning', critical: 'flame' }[s]} fill size={size} />{label}</span>;
}

export function OptTable({ rows }) {
  return <table className="opts"><tbody>{rows.map(([a, b]) => <tr key={a}><td><code>{a}</code></td><td>{b}</td></tr>)}</tbody></table>;
}
