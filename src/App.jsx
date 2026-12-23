import { useEffect, useState } from 'react';
import Sky from './components/Sky.jsx';
import Reticle from './components/Reticle.jsx';
import Rail, { useActiveSection } from './components/Rail.jsx';
import Palette from './components/Palette.jsx';
import Hero, { Stats } from './components/Hero.jsx';
import Footer from './components/Footer.jsx';
import { Marquee, WhatIs, RadarChapter, Scan, Understand, Audit, Interface, Cli, Reports, Install, Safety, Lab, Architecture, Roadmap, Log } from './components/Sections.jsx';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('obs-theme') || 'dark');
  const [pal, setPal] = useState(false);
  const active = useActiveSection();
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('obs-theme', theme); }, [theme]);
  useEffect(() => {
    const on = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPal((v) => !v); } };
    // Foco de luz de las tarjetas: delegación de eventos, un solo listener.
    const spot = (e) => {
      const c = e.target.closest?.('.card'); if (!c) return;
      const r = c.getBoundingClientRect(); c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    addEventListener('keydown', on); addEventListener('pointermove', spot, { passive: true });
    return () => { removeEventListener('keydown', on); removeEventListener('pointermove', spot); };
  }, []);
  return (
    <div className="app">
      <Sky /><div className="grain" aria-hidden="true" /><Reticle />
      <Rail active={active} theme={theme} setTheme={setTheme} openPalette={() => setPal(true)} />
      <Palette open={pal} onClose={() => setPal(false)} />
      <main>
        <Hero /><Stats /><Marquee />
        <WhatIs /><RadarChapter /><Scan /><Understand /><Audit /><Interface /><Cli /><Reports /><Install /><Safety /><Lab /><Architecture /><Roadmap /><Log />
      </main>
      <Footer />
    </div>
  );
}
