import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import './styles.css';
import fancy from './fancy.js';

createRoot(document.getElementById('root')).render(<App />);

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  new Lenis({ autoRaf: true, anchors: true });
}

setTimeout(fancy, 100);
