import { useEffect, useState } from 'react';
import Icon from '../Icon.jsx';
import { useCopy, useReducedMotion } from '../hooks.js';

/** Terminal con pestañas y escritura progresiva (instantánea con «reducir movimiento»). */
export default function Terminal({ tabs }) {
  const [id, setId] = useState(tabs[0].id);
  const [n, setN] = useState(0);
  const [done, copy] = useCopy();
  const reduced = useReducedMotion();
  const tab = tabs.find((t) => t.id === id);
  const full = tab.lines.map(([p, t]) => `${p} ${t}`).join('\n');
  useEffect(() => {
    if (reduced) { setN(full.length); return; }
    setN(0); let i = 0;
    const t = setInterval(() => { i += 2; setN(i); if (i >= full.length) clearInterval(t); }, 16);
    return () => clearInterval(t);
  }, [id, full, reduced]);
  const shown = full.slice(0, n).split('\n');
  const plain = tab.lines.filter(([p]) => p === '$').map(([, t]) => t).join('\n');
  return (
    <div className="term">
      <div className="term-bar" role="tablist" aria-label="Ejemplos de uso">
        <span className="dots" aria-hidden="true"><i /><i /><i /></span>
        {tabs.map((t) => <button key={t.id} role="tab" aria-selected={t.id === id} className={`tab ${t.id === id ? 'on' : ''}`} onClick={() => setId(t.id)}>{t.title}</button>)}
        <button className="tab copy" onClick={() => copy(plain, id)} aria-label="Copiar los comandos"><Icon name="copy" size={14} /> {done === id ? 'Copiado' : 'Copiar'}</button>
      </div>
      <pre role="tabpanel" aria-label={tab.title}>
        {shown.map((l, i) => {
          const p = l[0], rest = l.slice(2);
          return <div key={i}>{p === '#' ? <span className="cm"># {rest}</span> : <><span className="ps">{p}</span>{rest}</>}{i === shown.length - 1 && n < full.length && <span className="caret" />}</div>;
        })}
        {n >= full.length && <span className="caret" />}
      </pre>
    </div>
  );
}
