import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks.js';

/**
 * Cielo: tres capas de estrellas con paralaje, estrellas fugaces y, cerca del puntero,
 * líneas que unen las estrellas más próximas (como la topología de una red que se «escanea»).
 */
export default function Sky() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, raf = 0, stars = [], shots = [];
    const mouse = { x: -999, y: -999 };
    let scroll = 0;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const color = () => getComputedStyle(document.documentElement).getPropertyValue('--star').trim() || '#f3f0e8';
    const accent = () => getComputedStyle(document.documentElement).getPropertyValue('--accent-hi').trim() || '#f09a74';
    const resize = () => {
      w = innerWidth; h = innerHeight;
      cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + 'px'; cv.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(150, (w * h) / 9500));
      stars = Array.from({ length: n }, () => {
        const z = Math.random();
        return { x: Math.random() * w, y: Math.random() * h * 1.6, z, r: 0.4 + z * 1.4, tw: Math.random() * 6.28, sp: 0.4 + Math.random() * 1.2, warm: Math.random() < 0.18 };
      });
    };
    const move = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const sc = () => { scroll = scrollY; };
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      const c = color(), a = accent();
      const pts = [];
      for (const s of stars) {
        const y = (((s.y - scroll * (0.05 + s.z * 0.22)) % (h * 1.6)) + h * 1.6) % (h * 1.6) - h * 0.3;
        const tw = reduced ? 0.8 : 0.55 + 0.45 * Math.sin(t / 1000 * s.sp + s.tw);
        ctx.globalAlpha = (0.25 + s.z * 0.65) * tw;
        ctx.fillStyle = s.warm ? a : c;
        ctx.beginPath(); ctx.arc(s.x, y, s.r, 0, 6.283); ctx.fill();
        const dx = s.x - mouse.x, dy = y - mouse.y;
        if (dx * dx + dy * dy < 150 * 150) pts.push([s.x, y, dx * dx + dy * dy]);
      }
      // «escaneo» del puntero: une las estrellas cercanas
      ctx.lineWidth = 0.7;
      for (let i = 0; i < pts.length; i++) {
        const [x1, y1, d1] = pts[i];
        ctx.globalAlpha = (1 - d1 / 22500) * 0.55; ctx.strokeStyle = a;
        ctx.beginPath(); ctx.moveTo(mouse.x, mouse.y); ctx.lineTo(x1, y1); ctx.stroke();
        for (let j = i + 1; j < pts.length; j++) {
          const [x2, y2] = pts[j]; const d = (x1 - x2) ** 2 + (y1 - y2) ** 2;
          if (d < 90 * 90) { ctx.globalAlpha = (1 - d / 8100) * 0.3; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
        }
      }
      if (!reduced) {
        if (Math.random() < 0.004 && shots.length < 2) shots.push({ x: Math.random() * w, y: Math.random() * h * 0.4, vx: 6 + Math.random() * 4, vy: 2.5 + Math.random() * 2, life: 1 });
        shots = shots.filter((s) => s.life > 0);
        for (const s of shots) {
          s.x += s.vx; s.y += s.vy; s.life -= 0.018;
          const g = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 14, s.y - s.vy * 14);
          g.addColorStop(0, a); g.addColorStop(1, 'transparent');
          ctx.globalAlpha = Math.max(s.life, 0); ctx.strokeStyle = g; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * 14, s.y - s.vy * 14); ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    resize(); addEventListener('resize', resize); addEventListener('pointermove', move, { passive: true }); addEventListener('scroll', sc, { passive: true });
    raf = requestAnimationFrame(draw);
    if (reduced) { const redraw = () => requestAnimationFrame(draw); addEventListener('scroll', redraw, { passive: true }); }
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', move); removeEventListener('scroll', sc); };
  }, [reduced]);
  return <div className="sky" aria-hidden="true"><canvas ref={ref} /></div>;
}
