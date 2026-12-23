import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import Icon from '../Icon.jsx';
import { SECTIONS } from '../data/content.js';

export function Logo({ size = 34 }) {
  return (
    <svg className="orb" viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      <circle cx="32" cy="34" r="19" fill="none" stroke="var(--accent)" strokeWidth="3" />
      <path d="M32 22c6 7 8 11 8 15a8 8 0 0 1-16 0c0-3 2-6 5-9 1 3 2 4 3 4 1-3 1-6 0-10z" fill="var(--accent-hi)" />
      <circle cx="47" cy="19" r="4" fill="var(--suspicious)" />
    </svg>
  );
}

export function useActiveSection() {
  const [active, setActive] = useState('inicio');
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return active;
}

export default function Rail({ active, theme, setTheme, openPalette }) {
  const { scrollYProgress } = useScroll();
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const idx = SECTIONS.findIndex((s) => s.id === active);
  return (
    <>
      <motion.div className="progress" style={{ scaleX: fill }} />
      <nav className="rail" aria-label="Índice de la web">
        <a className="brand" href="#inicio"><Logo /> <span>OBSERVATORY</span></a>
        <ol>
          <motion.span className="fill" style={{ scaleY: fill }} />
          {SECTIONS.map((s, i) => (
            <li key={s.id} className={`${s.id === active ? 'on' : ''} ${i < idx ? 'done' : ''}`}>
              <a href={`#${s.id}`} aria-current={s.id === active ? 'true' : undefined}><Icon name={s.icon} size={16} />{s.label}</a>
            </li>
          ))}
        </ol>
        <div className="tools">
          <button className="btn" onClick={openPalette} aria-label="Abrir la paleta de navegación"><kbd>Ctrl K</kbd></button>
          <button className="btn icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
          </button>
        </div>
      </nav>
      <header className="topbar">
        <a className="brand" href="#inicio"><Logo /> <span>OBSERVATORY</span></a>
        <button className="btn icon" onClick={openPalette} aria-label="Abrir el índice"><Icon name="list" size={18} /></button>
        <button className="btn icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Cambiar tema"><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} /></button>
      </header>
    </>
  );
}
