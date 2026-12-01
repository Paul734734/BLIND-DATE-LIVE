import { useMemo, useState } from 'react';
import { Logo } from '../Logo';

const navigation = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Découvrir', href: '#section-concept', dropdown: 'discover' },
  { label: 'Compétitions', href: '#competitions', dropdown: 'competition' },
  { label: 'Événements', href: '#evenements' },
  { label: 'Classement', href: '#classement' },
] as const;

const dropdownLinks = {
  discover: [
    { label: 'Le concept', href: '#section-concept' },
    { label: 'Matching', href: '#section-matching' },
    { label: 'Profil', href: '#profil' },
  ],
  competition: [
    { label: 'Défis', href: '#section-defis' },
    { label: 'Événements', href: '#section-evenements' },
    { label: 'Classement', href: '#classement' },
  ],
};

const searchableRoutes = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Matching', href: '#matching' },
  { label: 'Messages', href: '#messages' },
  { label: 'Défis', href: '#defis' },
  { label: 'Événements', href: '#evenements' },
  { label: 'Classement', href: '#classement' },
  { label: 'Mon couple', href: '#couple' },
  { label: 'Abonnement', href: '#abonnement' },
];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.6" />
      <path d="m16 16 4.3 4.3" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </svg>
  );
}

export function HomeHeader() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const filteredRoutes = useMemo(
    () =>
      searchableRoutes.filter((item) =>
        item.label.toLocaleLowerCase('fr').includes(searchTerm.toLocaleLowerCase('fr')),
      ),
    [searchTerm],
  );

  return (
    <header className="bdl-header">
      <div className="bdl-header__mobile-tools">
        <a href="#accueil" className="bdl-icon-button" aria-label="Retour à l’accueil">
          <span aria-hidden="true">‹</span>
        </a>
        <a
          href="#notifications"
          className="bdl-icon-button bdl-notification"
          aria-label="Notifications"
        >
          <BellIcon />
        </a>
      </div>

      <a href="#accueil" className="bdl-header__brand" aria-label="Blind Date Live — Accueil">
        <Logo className="bdl-header__logo" />
      </a>

      <nav aria-label="Navigation principale" className="bdl-header__nav">
        {navigation.map((item) =>
          'dropdown' in item ? (
            <details className="bdl-header__menu" key={item.href}>
              <summary className="bdl-header__link">
                {item.label}
                <span className="bdl-header__chevron" aria-hidden="true">
                  ⌄
                </span>
              </summary>
              <div className="bdl-header__menu-panel">
                {dropdownLinks[item.dropdown].map((link) => (
                  <a href={link.href} key={link.href}>
                    {link.label}
                  </a>
                ))}
              </div>
            </details>
          ) : (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.href === '#accueil' ? 'page' : undefined}
              className={`bdl-header__link${item.href === '#accueil' ? ' is-active' : ''}`}
            >
              {item.label}
            </a>
          ),
        )}
      </nav>

      <div className="bdl-header__actions">
        <div className="bdl-header__search-wrap">
          <button
            type="button"
            className="bdl-icon-button bdl-header__search"
            aria-label="Rechercher"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
          >
            <SearchIcon />
          </button>
          {searchOpen && (
            <div className="bdl-search-panel">
              <label htmlFor="bdl-public-search">Rechercher dans BDL</label>
              <input
                id="bdl-public-search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                autoFocus
              />
              {filteredRoutes.length > 0 ? (
                filteredRoutes.map((item) => (
                  <a href={item.href} key={item.href} onClick={() => setSearchOpen(false)}>
                    {item.label}
                  </a>
                ))
              ) : (
                <p>Aucune page correspondante.</p>
              )}
            </div>
          )}
        </div>
        <a
          href="#notifications"
          className="bdl-icon-button bdl-notification bdl-header__desktop-notification"
          aria-label="Notifications"
        >
          <BellIcon />
        </a>
        <a href="#connexion" className="bdl-header__avatar" aria-label="Se connecter">
          <span aria-hidden="true">P</span>
        </a>
      </div>
    </header>
  );
}
