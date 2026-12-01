import { lazy, Suspense } from 'react';
import { Header } from './components/layout/Header';
import { HomeHero } from './components/home/HomeHero';
import { OfflineBanner } from './components/ui/OfflineBanner';
import { ToastProvider } from './components/ui/ToastProvider';

const Gallery = import.meta.env.DEV
  ? lazy(() => import('./dev/Gallery').then((module) => ({ default: module.Gallery })))
  : null;

export function App() {
  const afficherGalerie = Gallery !== null && window.location.hash === '#galerie';

  return (
    <ToastProvider>
      <OfflineBanner />
      {afficherGalerie && Gallery ? (
        <Suspense fallback={null}>
          <Gallery />
        </Suspense>
      ) : (
        <main className="min-h-screen overflow-hidden">
          <Header />
          <HomeHero />
        </main>
      )}
    </ToastProvider>
  );
}
