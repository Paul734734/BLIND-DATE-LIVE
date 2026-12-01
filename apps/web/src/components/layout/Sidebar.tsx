import { cx } from '../../lib/cx';
import { ROUTES } from '../../lib/routes';
import { Logo } from '../Logo';
import { Icon } from '../ui/Icon';

type SidebarProps = {
  actif?: string;
  messagesNonLus?: number;
};

export function Sidebar({ actif = 'accueil', messagesNonLus = 0 }: SidebarProps) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col gap-6 bg-surface-douce/80 p-5 lg:flex">
      <a href="#accueil" aria-label="Blind Date Live, accueil">
        <Logo className="h-14 w-auto" />
      </a>

      <nav aria-label="Navigation de l’espace membre" className="flex-1">
        <ul className="flex flex-col gap-1">
          {ROUTES.map((route) => {
            const estActif = actif === route.cle;
            const badge = route.cle === 'messages' && messagesNonLus > 0;
            return (
              <li key={route.cle}>
                <a
                  href={route.href}
                  aria-current={estActif ? 'page' : undefined}
                  className={cx(
                    'flex min-h-(--taille-tactile) items-center gap-3 rounded-bouton px-4 text-sm font-semibold transition-colors duration-(--duree-rapide)',
                    estActif
                      ? 'bg-lavande text-violet-profond'
                      : 'text-ink-doux hover:bg-white/70 hover:text-violet',
                  )}
                >
                  <Icon name={route.icone} size={20} filled={estActif} />
                  <span className="flex-1">{route.libelle}</span>
                  {badge ? (
                    <span
                      data-testid="badge-messages"
                      className="grid min-w-5 place-items-center rounded-full bg-refus px-1.5 text-[0.6875rem] font-extrabold leading-5 text-white"
                    >
                      {messagesNonLus}
                    </span>
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <a
        href="#abonnement"
        className="flex flex-col gap-1 rounded-carte bg-violet-carte p-4 text-white shadow-carte transition-transform duration-(--duree-rapide) hover:-translate-y-0.5"
      >
        <Icon name="abonnement" filled size={22} className="text-or" />
        <span className="text-sm font-extrabold">VIP</span>
        <span className="text-xs text-white/85">Découvrez l’offre VIP</span>
      </a>
    </aside>
  );
}
