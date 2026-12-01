import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import '@fontsource-variable/plus-jakarta-sans';
import './index.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Élément #root introuvable');
}

const root = createRoot(container);

if (import.meta.env.DEV && new URLSearchParams(window.location.search).has('gallery')) {
  void import('./dev/UiGallery').then(({ UiGallery }) => {
    root.render(
      <StrictMode>
        <UiGallery />
      </StrictMode>,
    );
  });
} else {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener(
    'load',
    () => {
      void navigator.serviceWorker.register('/sw.js').catch(() => undefined);
    },
    { once: true },
  );
}
