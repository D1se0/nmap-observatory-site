import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Icon from '../Icon.jsx';
import { SECTIONS } from '../data/content.js';

/** Paleta de navegación con Ctrl+K, como la de la propia aplicación. */
export default function Palette({ open, onClose }) {
  const [q, setQ] = useState(''), [i, setI] = useState(0);
  const input = useRef(null);
  const items = useMemo(() => SECTIONS.filter((s) => s.label.toLowerCase().includes(q.toLowerCase())), [q]);
  useEffect(() => { if (open) { setQ(''); setI(0); setTimeout(() => input.current?.focus(), 30); } }, [open]);
  const go = (s) => { onClose(); document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' }); history.replaceState(null, '', `#${s.id}`); };
  const key = (e) => {
    if (e.key === 'Escape') onClose();
    else if (e.key === 'ArrowDown') { e.preventDefault(); setI((v) => Math.min(v + 1, items.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setI((v) => Math.max(v - 1, 0)); }
    else if (e.key === 'Enter' && items[i]) go(items[i]);
  };
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="pal-back" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
          <motion.div className="pal" role="dialog" aria-modal="true" aria-label="Ir a una sección" initial={{ y: -20, scale: .97 }} animate={{ y: 0, scale: 1 }} exit={{ y: -10, opacity: 0 }}
            onMouseDown={(e) => e.stopPropagation()} onKeyDown={key}>
            <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setI(0); }} placeholder="Ir a… (radar, CLI, hoja de ruta)" aria-label="Buscar sección" />
            <ul>{items.map((s, n) => (
              <li key={s.id} className={n === i ? 'on' : ''}><button onClick={() => go(s)} onMouseEnter={() => setI(n)}><Icon name={s.icon} size={18} />{s.label}</button></li>
            ))}{!items.length && <li><button disabled>Sin resultados</button></li>}</ul>
            <div className="hint"><span>↑↓ moverse</span><span>Enter ir</span><span>Esc cerrar</span></div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
