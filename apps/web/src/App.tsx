import { useEffect, useSyncExternalStore, type ReactElement } from 'react';
import { DashboardLayout } from './components/app/DashboardLayout';
import { HomeHeader } from './components/home/HomeHeader';
import { HomeHero } from './components/home/HomeHero';
import { HomeSections } from './components/home/HomeSections';
import {
  AuthPage,
  ChallengesPage,
  ComponentStatesPage,
  ConceptPage,
  CouplePage,
  DashboardHome,
  EventsPage,
  GiftsPage,
  LeaderboardPage,
  LoadingPage,
  MatchingPage,
  MessagesPage,
  NotFoundPage,
  ProfilePage,
  SettingsPage,
  SubscriptionPage,
  NotificationsPage,
  type AuthMode,
} from './pages/MemberPages';

const subscribeToHash = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
};

const getHashRoute = () =>
  window.location.hash.replace(/^#\/?/, '').split(/[?&]/, 1)[0] || 'accueil';
const getServerRoute = () => 'accueil';

const authRoutes: Record<string, AuthMode> = {
  connexion: 'connexion',
  inscription: 'inscription',
  'mot-de-passe-oublie': 'mot-de-passe-oublie',
  reinitialisation: 'reinitialisation',
};

const memberRoutes: Record<string, () => ReactElement> = {
  concept: ConceptPage,
  fonctionnement: ConceptPage,
  composants: ComponentStatesPage,
  chargement: LoadingPage,
  dashboard: DashboardHome,
  matching: MatchingPage,
  profil: ProfilePage,
  messages: MessagesPage,
  couple: CouplePage,
  defis: ChallengesPage,
  competitions: ChallengesPage,
  evenements: EventsPage,
  classement: LeaderboardPage,
  abonnement: SubscriptionPage,
  cadeaux: GiftsPage,
  notifications: NotificationsPage,
  parametres: SettingsPage,
};

function PublicHome({ route }: { route: string }) {
  useEffect(() => {
    if (!route.startsWith('section-')) return;
    document.getElementById(route)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [route]);
  return (
    <main className="bdl-app">
      <div className="bdl-backdrop" aria-hidden="true" />
      <div className="bdl-window">
        <div className="bdl-window__chrome" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <HomeHeader />
        <HomeHero />
        <div className="bdl-stats" aria-label="Indicateurs présentés dans la maquette">
          <div className="bdl-stats__item">
            <span className="bdl-stats__icon bdl-stats__icon--heart" aria-hidden="true">
              ♥
            </span>
            <p>
              <strong>98%</strong>
              <span>Compatibilité</span>
            </p>
          </div>
          <div className="bdl-stats__item">
            <span className="bdl-stats__icon bdl-stats__icon--trophy" aria-hidden="true">
              🏆
            </span>
            <p>
              <strong>+10K</strong>
              <span>Couples</span>
            </p>
          </div>
          <div className="bdl-stats__item">
            <span className="bdl-stats__icon bdl-stats__icon--live" aria-hidden="true">
              LIVE
            </span>
            <p>
              <strong>LIVE</strong>
              <span>Chaque semaine</span>
            </p>
          </div>
        </div>
      </div>
      <HomeSections />
      <MobileNavigation activeRoute="accueil" />
    </main>
  );
}

const mobileLinks = [
  { route: 'accueil', label: 'Accueil', icon: '⌂' },
  { route: 'matching', label: 'Matching', icon: '♡' },
  { route: 'messages', label: 'Messages', icon: '▤', badge: true },
  { route: 'defis', label: 'Défis', icon: '♜' },
  { route: 'profil', label: 'Profil', icon: '♙' },
];

function MobileNavigation({ activeRoute }: { activeRoute: string }) {
  return (
    <nav className="bdl-mobile-nav" aria-label="Navigation mobile">
      {mobileLinks.map((tab) => (
        <a
          key={tab.route}
          href={`#${tab.route}`}
          className={`bdl-mobile-nav__item${activeRoute === tab.route ? ' is-active' : ''}`}
          aria-current={activeRoute === tab.route ? 'page' : undefined}
        >
          <span className="bdl-mobile-nav__icon" aria-hidden="true">
            {tab.icon}
          </span>
          {tab.badge && (
            <span className="bdl-mobile-nav__badge" aria-label="1 non lu">
              1
            </span>
          )}
          <span>{tab.label}</span>
        </a>
      ))}
    </nav>
  );
}

export function App() {
  const route = useSyncExternalStore(subscribeToHash, getHashRoute, getServerRoute);
  const authMode = authRoutes[route];
  if (authMode) return <AuthPage mode={authMode} />;
  if (route === 'accueil' || route.startsWith('section-')) {
    return <PublicHome route={route} />;
  }

  const Page = memberRoutes[route];
  if (!Page) return <NotFoundPage route={route} />;

  return (
    <DashboardLayout activeRoute={route}>
      <Page />
    </DashboardLayout>
  );
}
