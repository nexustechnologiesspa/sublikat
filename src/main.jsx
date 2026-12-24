import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/fuentes.css';
import './styles/base.css';
import './styles/tokens.css';
import './styles/components.css';
import './styles/motion.css';
import './styles/process.css';
import './styles/galeria-resenas.css';
import './styles/tailwind.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('No se encontró el elemento raíz de React (#root).');
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Publicado, el HTML ya viene escrito (build/prerender.mjs) y React solo lo activa.
// En desarrollo #root está vacío y se dibuja como siempre.
if (rootElement.firstElementChild) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
