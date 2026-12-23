import { useEffect, useRef, useState } from 'react';

/** Retícula de telescopio: sigue al puntero, se transforma sobre lo interactivo y muestra coordenadas «celestes». */
export default function Reticle() {
  const box = useRef(null), txt = useRef(null);
  const [hot, setHot] = useState(false);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || innerWidth < 901) return;
    document.body.classList.add('has-reticle');
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf = 0;
    const move = (e) => {
      x = e.clientX; y = e.clientY; setOn(true);
      setHot(!!e.target.closest?.('a,button,input,.profile,.cnode,.blip,summary'));
      const ra = ((x / innerWidth) * 24).toFixed(2).padStart(5, '0');
      const dec = (90 - (y / innerHeight) * 180).toFixed(1);
      if (txt.current) txt.current.textContent = `AR ${ra}h  DEC ${dec >= 0 ? '+' : ''}${dec}°`;
    };
    const loop = () => {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      if (box.current) box.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => { document.body.classList.remove('has-reticle'); removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className={`reticle ${on ? 'on' : ''} ${hot ? 'hot' : ''}`} ref={box} aria-hidden="true">
      <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.3">
        <circle cx="22" cy="22" r="13" /><circle cx="22" cy="22" r="1.6" fill="currentColor" />
        <path d="M22 2v10M22 32v10M2 22h10M32 22h10" strokeLinecap="round" />
      </svg>
      <span className="coords" ref={txt}>AR 12.00h  DEC +0.0°</span>
    </div>
  );
}
