import type { ReactNode } from 'react';
import type { Statistiques } from '../../lib/demoData';
import { Icon } from '../ui/Icon';

type StatsBarProps = {
  statistiques?: Statistiques | null;
};

function Indicateur({
  icone,
  valeur,
  libelle,
}: {
  icone: ReactNode;
  valeur: string;
  libelle: string;
}) {
  return (
    <li className="flex items-center gap-3 px-2 sm:px-4">
      {icone}
      <p className="leading-tight">
        <strong className="block text-xl font-extrabold text-white sm:text-2xl">{valeur}</strong>
        <span className="text-xs font-medium text-white/85">{libelle}</span>
      </p>
    </li>
  );
}

/**
 * Barre de statistiques ancrée en bas du hero. Aucune valeur inventée : sans chiffre réel
 * fourni par l'API, la barre est masquée (étape 0, Q4). « Chaque semaine » est une règle du cahier (§10).
 */
export function StatsBar({ statistiques = null }: StatsBarProps) {
  const { compatibilite, couples } = statistiques ?? {};
  if (!compatibilite && !couples) return null;

  return (
    <div className="mx-auto mt-10 w-fit max-w-full lg:absolute lg:bottom-8 lg:right-8 lg:mt-0 xl:right-[6%]">
      <ul
        aria-label="Blind Date Live en chiffres"
        className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 rounded-bouton bg-(image:--gradient-stats) px-5 py-3 shadow-doux backdrop-blur-md sm:px-6"
      >
        {compatibilite ? (
          <Indicateur
            icone={<Icon name="coeur" filled size={34} className="text-rose" />}
            valeur={compatibilite}
            libelle="Compatibilité"
          />
        ) : null}
        {couples ? (
          <Indicateur
            icone={<Icon name="defis" filled size={32} className="text-or" />}
            valeur={couples}
            libelle="Couples"
          />
        ) : null}
        <Indicateur
          icone={
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-full bg-violet-clair text-[0.6rem] font-extrabold tracking-wide text-white"
            >
              LIVE
            </span>
          }
          valeur="LIVE"
          libelle="Chaque semaine"
        />
      </ul>
    </div>
  );
}
