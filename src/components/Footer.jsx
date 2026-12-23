import { Reveal } from './ui.jsx';
import Icon from '../Icon.jsx';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Reveal><div className="big">Que tu red <em>no tenga</em> secretos para ti.</div></Reveal>
        <div className="foot">
          <span><Icon name="scales" size={16} /> Licencia MIT OR Apache-2.0</span>
          <span>Datos: NVD (NIST), CISA KEV y EPSS (FIRST.org)</span>
          <span>Iconos Phosphor (MIT) · Fuentes Inter, Newsreader y JetBrains Mono (SIL OFL 1.1)</span>
          <span>Solo para redes propias o con autorización.</span>
        </div>
      </div>
    </footer>
  );
}
