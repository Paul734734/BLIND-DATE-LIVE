import { useEffect, useRef, useState, type FormEvent } from 'react';
import { NAVIGATION } from '../../lib/navigation';
import { lienNavigationClasses } from '../../lib/navigationStyles';
import { Logo } from '../Logo';
import { Avatar } from '../ui/Avatar';
import { Icon } from '../ui/Icon';
import { NavMenu } from './NavMenu';

export type UtilisateurHeader = {
  nom: string;
  avatar?: string;
  notificationsNonLues?: boolean;
};

type HeaderProps = {
  actif?: string;
  utilisateur?: UtilisateurHeader | null;
  onRecherche?: (terme: string) => void;
};

const BOUTON_ROND =
  'relative grid size-(--taille-tactile) shrink-0 cursor-pointer place-items-center rounded-bouton text-ink transition-colors duration-(--duree-rapide) hover:bg-white/60';

export function Header({ actif = 'accueil', utilisateur = null, onRecherche }: HeaderProps) {
  const [rechercheOuverte, setRechercheOuverte] = useState(false);
  const [terme, setTerme] = useState('');
  const champ = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (rechercheOuverte) champ.current?.focus();
  }, [rechercheOuverte]);

  const soumettre = (evenement: FormEvent) => {
    evenement.preventDefault();
    const valeur = terme.trim();
    if (valeur) onRecherche?.(valeur);
  };

  return (
    <header className="relative z-20 w-full">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <a href="#accueil" aria-label="Blind Date Live, accueil" className="shrink-0">
          <Logo className="h-12 w-auto sm:h-14" />
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {NAVIGATION.map((element) =>
            element.sousMenu ? (
              <NavMenu key={element.cle} element={element} actif={actif === element.cle} />
            ) : (
              <a
                key={element.cle}
                href={element.href}
                aria-current={actif === element.cle ? 'page' : undefined}
                className={lienNavigationClasses(actif === element.cle)}
              >
                {element.libelle}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-1.5">
          {rechercheOuverte ? (
            <form role="search" onSubmit={soumettre} className="flex items-center">
              <input
                ref={champ}
                type="search"
                value={terme}
                onChange={(evenement) => setTerme(evenement.target.value)}
                onKeyDown={(evenement) => {
                  if (evenement.key === 'Escape') setRechercheOuverte(false);
                }}
                placeholder="Rechercher…"
                aria-label="Rechercher"
                className="h-(--taille-tactile) w-40 rounded-bouton border border-lavande bg-white px-4 text-sm text-ink placeholder:text-texte-doux sm:w-56"
              />
            </form>
          ) : null}
          <button
            type="button"
            aria-label={rechercheOuverte ? 'Fermer la recherche' : 'Ouvrir la recherche'}
            aria-expanded={rechercheOuverte}
            onClick={() => setRechercheOuverte((valeur) => !valeur)}
            className={BOUTON_ROND}
          >
            <Icon name={rechercheOuverte ? 'fermer' : 'recherche'} size={22} />
          </button>

          {utilisateur ? (
            <>
              <button type="button" aria-label="Notifications" className={BOUTON_ROND}>
                <Icon name="cloche" size={22} />
                {utilisateur.notificationsNonLues ? (
                  <span
                    data-testid="point-notification"
                    className="absolute right-2 top-2 size-2.5 rounded-full border-2 border-surface bg-refus"
                  />
                ) : null}
              </button>
              <a href="#profil" aria-label="Mon profil" className="ml-1 shrink-0">
                <Avatar nom={utilisateur.nom} src={utilisateur.avatar} taille={44} />
              </a>
            </>
          ) : (
            <div className="ml-1 hidden items-center gap-2 sm:flex">
              <a
                href="#connexion"
                className="inline-flex h-(--taille-pill-nav) items-center rounded-bouton px-4 text-sm font-semibold text-violet transition-colors hover:bg-white/60"
              >
                Connexion
              </a>
              <a
                href="#inscription"
                className="inline-flex h-(--taille-pill-nav) items-center rounded-bouton bg-violet px-5 text-sm font-semibold text-white shadow-bouton transition-colors hover:bg-violet-vif"
              >
                S’inscrire
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
