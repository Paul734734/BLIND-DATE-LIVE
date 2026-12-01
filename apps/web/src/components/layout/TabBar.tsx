import { cx } from '../../lib/cx';
import { Icon, type IconName } from '../ui/Icon';

type Onglet = { cle: string; libelle: string; href: string; icone: IconName; membre: boolean };

const ONGLETS: Onglet[] = [
  { cle: 'accueil', libelle: 'Accueil', href: '#accueil', icone: 'accueil', membre: false },
  { cle: 'matching', libelle: 'Matching', href: '#matching', icone: 'coeur', membre: true },
  { cle: 'messages', libelle: 'Messages', href: '#messages', icone: 'messages', membre: true },
  { cle: 'defis', libelle: 'Défis', href: '#defis', icone: 'defis', membre: true },
  { cle: 'profil', libelle: 'Profil', href: '#profil', icone: 'profil', membre: true },
];

type TabBarProps = {
  actif?: string;
  /** Visiteur : les onglets réservés aux membres mènent à l'inscription (cahier §2, §7). */
  connecte?: boolean;
  messagesNonLus?: number;
};

export function TabBar({ actif = 'accueil', connecte = false, messagesNonLus = 0 }: TabBarProps) {
  return (
    <nav
      aria-label="Navigation mobile"
      className="fixed inset-x-0 bottom-0 z-30 rounded-t-carte bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-carte backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-between px-2 pt-2 pb-2">
        {ONGLETS.map((onglet) => {
          const verrouille = onglet.membre && !connecte;
          const estActif = actif === onglet.cle;
          const badge = onglet.cle === 'messages' && connecte && messagesNonLus > 0;
          return (
            <li key={onglet.cle} className="flex-1">
              <a
                href={verrouille ? '#inscription' : onglet.href}
                aria-current={estActif ? 'page' : undefined}
                aria-label={
                  verrouille
                    ? `${onglet.libelle} (réservé aux membres, mène à l’inscription)`
                    : undefined
                }
                className={cx(
                  'relative flex min-h-(--taille-tactile) flex-col items-center justify-center gap-0.5 rounded-carte px-1 py-1 text-xs font-semibold transition-colors duration-(--duree-rapide)',
                  estActif ? 'text-violet' : 'text-ink-doux hover:text-violet',
                )}
              >
                <span className="relative">
                  <Icon name={onglet.icone} size={24} filled={estActif} />
                  {badge ? (
                    <span
                      data-testid="badge-messages"
                      className="absolute -right-2.5 -top-1.5 grid min-w-4 place-items-center rounded-full bg-refus px-1 text-[0.625rem] font-extrabold leading-4 text-white"
                    >
                      {messagesNonLus}
                    </span>
                  ) : null}
                </span>
                {onglet.libelle}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
