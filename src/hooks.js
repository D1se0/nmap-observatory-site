import { useEffect, useState } from 'react';

export const asset = (p) => `${import.meta.env.BASE_URL}${p}`;

/** Respeta «prefers-reduced-motion», igual que la aplicación respeta «Reducir movimiento». */
export function useReducedMotion() {
  const [r, setR] = useState(() => !!window.__still || (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches));
  useEffect(() => {
    const m = matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setR(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return r;
}

export function useCopy() {
  const [done, setDone] = useState(null);
  const copy = async (text, key = 'x') => {
    try { await navigator.clipboard.writeText(text); } catch { /* sin permiso: no pasa nada */ }
    setDone(key);
    setTimeout(() => setDone(null), 1400);
  };
  return [done, copy];
}
