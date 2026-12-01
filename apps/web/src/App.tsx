import { lazy, Suspense } from 'react';
import { InstallPrompt } from './components/install/InstallPrompt';
import { Header } from './components/layout/Header';
import { HomeHero } from './components/home/HomeHero';
import { HomeHeroMobile } from './components/home/HomeHeroMobile';
import { Couple } from './screens/Couple';
import { Home } from './screens/Home';
import { Matching } from './screens/Matching';
import { ProfileDetail } from './screens/ProfileDetail';
import { AppShell } from './components/layout/AppShell';
import { TabBar } from './components/layout/TabBar';
import {
  DEMO_COUPLE,
  DEMO_EVENEMENTS,
  DEMO_LIVE,
  DEMO_MEMBRE,
  DEMO_PROFIL,
  DEMO_COMMUNAUTE,
  DEMO_STATISTIQUES,
  MODE_DEMO,
} from './lib/demoData';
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
      <InstallPrompt />
      {afficherGalerie && Gallery ? (
        <Suspense fallback={null}>
          <Gallery />
        </Suspense>
      ) : MODE_DEMO ? (
        <AppShell membre={DEMO_MEMBRE}>
          {(cle) =>
            cle === 'accueil' ? (
              <Home live={DEMO_LIVE} evenements={DEMO_EVENEMENTS} />
            ) : cle === 'matching' ? (
              <Matching />
            ) : cle === 'couple' ? (
              <Couple couple={DEMO_COUPLE} />
            ) : cle === 'profil' ? (
              <ProfileDetail profil={DEMO_PROFIL} />
            ) : (
              <p className="text-ink-doux">Écran « {cle} » (démo)</p>
            )
          }
        </AppShell>
      ) : (
        <main className="min-h-screen overflow-hidden">
          <div className="hidden lg:block">
            <Header />
            <HomeHero
              communaute={MODE_DEMO ? DEMO_COMMUNAUTE : null}
              statistiques={MODE_DEMO ? DEMO_STATISTIQUES : null}
            />
          </div>
          <HomeHeroMobile />
          <TabBar />
        </main>
      )}
    </ToastProvider>
  );
}
