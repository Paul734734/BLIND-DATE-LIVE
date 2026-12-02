import { lazy, Suspense, useEffect, useState } from 'react';
import { AuthFlowPage } from './screens/AuthFlowPage';
import { MemberHome } from './screens/MemberHome';
import { ProfileSettingsPage } from './screens/ProfileSettingsPage';
import { QuestionnairePage } from './screens/QuestionnairePage';
import { CouplePage } from './screens/CouplePage';
import { NotificationsPage } from './screens/NotificationsPage';
import { CompetitionPage } from './screens/CompetitionPage';
import { CompetitionAdminPage } from './screens/CompetitionAdminPage';
import { useAuth } from './auth/useAuth';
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

const ROUTES_MEMBRES = new Set([
  'matching',
  'messages',
  'defis',
  'evenements',
  'classement',
  'couple',
  'notifications',
  'abonnement',
  'parametres',
  'profil',
  'admin-competition',
]);

const ROUTES_AUTH = new Set(['inscription', 'connexion', 'verification', 'onboarding']);

function useCurrentHash() {
  const [hash, setHash] = useState(() => window.location.hash || '#accueil');

  useEffect(() => {
    const update = () => setHash(window.location.hash || '#accueil');
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);

  return hash;
}

function ModuleEnPreparation({ nom }: { nom: string }) {
  return (
    <section className="mx-auto flex min-h-[50vh] max-w-3xl flex-col items-center justify-center py-12 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-tag text-violet">
        <span className="text-2xl font-extrabold">BDL</span>
      </span>
      <h1 className="mt-5 text-2xl font-extrabold text-ink">{nom}</h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-doux">
        Ce module est en cours de développement. Il sera activé après la mise en place et la
        validation de ses fonctionnalités.
      </p>
    </section>
  );
}

export function App() {
  const hash = useCurrentHash();
  const { user, isReady, logout } = useAuth();
  const routeKey = hash.replace(/^#/, '');
  const afficherGalerie = Gallery !== null && hash === '#galerie';
  const routeAuth = ROUTES_AUTH.has(routeKey);
  const routeMembre = ROUTES_MEMBRES.has(routeKey);

  useEffect(() => {
    if (!MODE_DEMO && isReady && !user && routeMembre) {
      window.location.hash = '#connexion';
    }
  }, [isReady, routeMembre, user]);

  return (
    <ToastProvider>
      <OfflineBanner />
      <InstallPrompt />
      {afficherGalerie && Gallery ? (
        <Suspense fallback={null}>
          <Gallery />
        </Suspense>
      ) : routeAuth ? (
        <AuthFlowPage />
      ) : user ? (
        <AppShell membre={{ nom: user.firstName ?? 'Membre' }}>
          {(cle) =>
            cle === 'accueil' ? (
              <MemberHome
                user={user}
                onLogout={() => {
                  void logout();
                  window.location.hash = '#accueil';
                }}
              />
            ) : cle === 'matching' ? (
              <QuestionnairePage />
            ) : cle === 'couple' || cle === 'messages' ? (
              <CouplePage />
            ) : cle === 'notifications' ? (
              <NotificationsPage />
            ) : cle === 'defis' || cle === 'classement' ? (
              <CompetitionPage classement={cle === 'classement'} />
            ) : cle === 'admin-competition' ? (
              <CompetitionAdminPage />
            ) : cle === 'profil' ? (
              <ProfileSettingsPage />
            ) : (
              <ModuleEnPreparation
                nom={
                  cle === 'matching'
                    ? 'Matching'
                    : cle === 'messages'
                      ? 'Messages'
                      : cle === 'defis'
                        ? 'Défis'
                        : cle === 'evenements'
                          ? 'Événements'
                          : cle === 'classement'
                            ? 'Classement'
                            : cle === 'couple'
                              ? 'Mon Couple'
                              : cle === 'abonnement'
                                ? 'Abonnement'
                                : 'Paramètres'
                }
              />
            )
          }
        </AppShell>
      ) : !MODE_DEMO && routeMembre ? (
        <main className="grid min-h-dvh place-items-center px-5 text-center text-sm font-semibold text-ink-doux">
          Redirection vers la connexion…
        </main>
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
