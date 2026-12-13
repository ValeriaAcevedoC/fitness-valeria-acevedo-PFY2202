import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { worker } from './mocks/browser';
import App from './App.jsx';
import './index.css';

async function iniciarAplicacion() {
  await worker.start({
    onUnhandledFrame: 'bypass',
    serviceWorker: {
      url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
    },
  });

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <HashRouter>
        <App />
      </HashRouter>
    </StrictMode>
  );
}

iniciarAplicacion().catch((error) => {
  console.error('Error al iniciar ActivaFit:', error);

  document.getElementById('root').textContent =
    'No fue posible iniciar la aplicación.';
});