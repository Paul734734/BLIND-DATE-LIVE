import { lazy, Suspense } from 'react';
import { HomeHeader } from './components/home/HomeHeader';
import { HomeHero } from './components/home/HomeHero';

const Gallery = import.meta.env.DEV
  ? lazy(() => import('./dev/Gallery').then((module) => ({ default: module.Gallery })))
  : null;

export function App() {
  if (Gallery && window.location.hash === '#galerie') {
    return (
      <Suspense fallback={null}>
        <Gallery />
      </Suspense>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden">
      <HomeHeader />
      <HomeHero />
    </main>
  );
}
