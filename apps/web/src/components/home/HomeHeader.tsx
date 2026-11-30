import { useState } from 'react';
import { Logo } from '../Logo';

const navigation = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Le concept', href: '#concept' },
  { label: 'Comment ça marche', href: '#fonctionnement' },
  { label: 'Événements', href: '#evenements' },
];

export function HomeHeader() {
  const [menuOuvert, setMenuOuvert] = useState(false);

  return (
    <header className="relative z-20 w-full bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <a href="#accueil" aria-label="Blind Date Live - Accueil">
          <Logo className="h-12 w-auto sm:h-14" />
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-prune transition-colors hover:text-violet"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#connexion"
            className="rounded-bouton px-5 py-3 text-sm font-bold text-violet transition hover:bg-lavande-claire"
          >
            Connexion
          </a>
          <a
            href="#inscription"
            className="rounded-bouton bg-violet px-6 py-3 text-sm font-bold text-white shadow-doux transition hover:bg-violet-vif"
          >
            S'inscrire
          </a>
        </div>

        <button
          type="button"
          aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOuvert}
          aria-controls="navigation-mobile"
          onClick={() => setMenuOuvert((ouvert) => !ouvert)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-lavande bg-white text-violet lg:hidden"
        >
          <span className="text-2xl leading-none" aria-hidden="true">
            {menuOuvert ? '×' : '☰'}
          </span>
        </button>
      </div>

      {menuOuvert && (
        <nav
          id="navigation-mobile"
          aria-label="Navigation mobile"
          className="absolute left-0 right-0 top-full border-t border-lavande bg-white px-5 py-5 shadow-carte lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOuvert(false)}
                className="rounded-xl px-4 py-3 font-semibold text-prune transition hover:bg-lavande-claire"
              >
                {item.label}
              </a>
            ))}

            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-lavande pt-4">
              <a
                href="#connexion"
                onClick={() => setMenuOuvert(false)}
                className="rounded-bouton border border-violet px-4 py-3 text-center text-sm font-bold text-violet"
              >
                Connexion
              </a>
              <a
                href="#inscription"
                onClick={() => setMenuOuvert(false)}
                className="rounded-bouton bg-violet px-4 py-3 text-center text-sm font-bold text-white"
              >
                S'inscrire
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
