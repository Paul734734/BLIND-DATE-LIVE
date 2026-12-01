import type { ReactNode } from 'react';

const links = [
  { label: 'Accueil', route: 'dashboard', icon: '⌂' },
  { label: 'Matching', route: 'matching', icon: '♡' },
  { label: 'Messages', route: 'messages', icon: '▤', badge: true },
  { label: 'Défis', route: 'defis', icon: '♜' },
  { label: 'Événements', route: 'evenements', icon: '▦' },
  { label: 'Classement', route: 'classement', icon: '♧' },
  { label: 'Mon Couple', route: 'couple', icon: '♡' },
  { label: 'Abonnement', route: 'abonnement', icon: '♢' },
  { label: 'Paramètres', route: 'parametres', icon: '⚙' },
];

type DashboardLayoutProps = {
  activeRoute: string;
  children: ReactNode;
};

export function DashboardLayout({ activeRoute, children }: DashboardLayoutProps) {
  return (
    <div className="bdl-dashboard">
      <aside className="bdl-sidebar" aria-label="Espace membre">
        <a href="#dashboard" className="bdl-sidebar__brand" aria-label="BDL — accueil membre">
          <span className="bdl-sidebar__brand-mark">BDL</span>
          <span className="bdl-sidebar__brand-name">BLIND DATE LIVE</span>
        </a>
        <nav className="bdl-sidebar__nav" aria-label="Navigation de l’espace membre">
          {links.map((link) => (
            <a
              key={link.route}
              className={`bdl-sidebar__link${activeRoute === link.route ? ' is-active' : ''}`}
              href={`#${link.route}`}
              aria-current={activeRoute === link.route ? 'page' : undefined}
            >
              <span className="bdl-sidebar__icon" aria-hidden="true">
                {link.icon}
              </span>
              <span>{link.label}</span>
              {link.badge && (
                <span className="bdl-sidebar__badge" aria-label="1 non lu">
                  1
                </span>
              )}
            </a>
          ))}
        </nav>
        <div className="bdl-sidebar__premium">
          <span aria-hidden="true">♛</span>
          <p>
            <strong>Premium</strong>
            <small>Découvrez tous vos avantages !</small>
          </p>
          <a href="#abonnement" aria-label="Découvrir Premium">
            →
          </a>
        </div>
      </aside>

      <div className="bdl-dashboard__body">
        <header className="bdl-dashboard__topbar">
          <a
            href="#dashboard"
            className="bdl-dashboard__mobile-brand"
            aria-label="Retour au dashboard"
          >
            BDL
          </a>
          <form
            className="bdl-dashboard__search"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <span aria-hidden="true">⌕</span>
            <input type="search" aria-label="Rechercher" placeholder="Rechercher..." />
          </form>
          <div className="bdl-dashboard__top-actions">
            <a
              className="bdl-dashboard__notification"
              href="#notifications"
              aria-label="Notifications non lues"
            >
              <span aria-hidden="true">♧</span>
              <i />
            </a>
            <a href="#profil" className="bdl-dashboard__avatar" aria-label="Mon profil">
              P
            </a>
          </div>
        </header>

        <main className="bdl-dashboard__main">{children}</main>

        <nav
          className="bdl-dashboard__bottom-nav"
          aria-label="Navigation mobile de l’espace membre"
        >
          {links.slice(0, 5).map((link) => (
            <a
              key={link.route}
              href={`#${link.route}`}
              aria-current={activeRoute === link.route ? 'page' : undefined}
            >
              <span aria-hidden="true">{link.icon}</span>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
