import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/global.css';

const container = document.getElementById('root');
const tree = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

if (container.hasChildNodes() && container.innerHTML.trim().length > 0 && !container.innerHTML.includes('<!--APP_HTML-->')) {
  hydrateRoot(container, tree);
} else {
  createRoot(container).render(tree);
}
