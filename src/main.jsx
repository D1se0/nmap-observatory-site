import { createRoot } from 'react-dom/client';
import { MotionGlobalConfig } from 'motion/react';
import App from './App.jsx';
import './styles.css';

// ?still → sin animaciones (estado final): útil para capturas y para comprobar el contenido.
if (new URLSearchParams(location.search).has('still')) { MotionGlobalConfig.skipAnimations = true; window.__still = true; }

createRoot(document.getElementById('root')).render(<App />);
