import { useState, type FormEvent } from 'react';
import { Logo } from '../Logo';
import { Avatar } from '../ui/Avatar';
import { Icon } from '../ui/Icon';

type TopbarProps = {
  nom: string;
  avatar?: string;
  notificationsNonLues?: boolean;
  onRecherche?: (terme: string) => void;
};

export function Topbar({ nom, avatar, notificationsNonLues = false, onRecherche }: TopbarProps) {
  const [terme, setTerme] = useState('');

  const soumettre = (evenement: FormEvent) => {
    evenement.preventDefault();
    const valeur = terme.trim();
    if (valeur) onRecherche?.(valeur);
  };

  return (
    <header className="flex items-center gap-3 px-5 py-4 lg:px-8">
      <a href="#accueil" aria-label="Blind Date Live, accueil" className="shrink-0 lg:hidden">
        <Logo className="h-11 w-auto" />
      </a>

      <form role="search" onSubmit={soumettre} className="relative hidden flex-1 sm:block">
        <Icon
          name="recherche"
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-texte-doux"
        />
        <input
          type="search"
          value={terme}
          onChange={(evenement) => setTerme(evenement.target.value)}
          placeholder="Rechercher…"
          aria-label="Rechercher"
          className="h-12 w-full rounded-bouton border border-lavande bg-white/80 pl-11 pr-4 text-sm text-ink shadow-carte placeholder:text-texte-doux"
        />
      </form>

      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          aria-label="Notifications"
          onClick={() => {
            window.location.hash = '#notifications';
          }}
          className="relative grid size-(--taille-tactile) cursor-pointer place-items-center rounded-bouton text-ink transition-colors duration-(--duree-rapide) hover:bg-white/60"
        >
          <Icon name="cloche" size={22} />
          {notificationsNonLues ? (
            <span
              data-testid="point-notification"
              className="absolute right-2 top-2 size-2.5 rounded-full border-2 border-surface bg-refus"
            />
          ) : null}
        </button>
        <a href="#profil" aria-label="Mon profil">
          <Avatar nom={nom} src={avatar} taille={44} />
        </a>
      </div>
    </header>
  );
}
