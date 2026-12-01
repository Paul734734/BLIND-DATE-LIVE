import { Button } from '../components/ui/Button';
import { ConcentricHearts } from '../components/ui/ConcentricHearts';
import { Icon } from '../components/ui/Icon';
import { ProgressRing } from '../components/ui/ProgressRing';
import { RobotMascot } from '../components/ui/RobotMascot';

export type EtatMatching = 'recherche' | 'erreur' | 'vide';

type MatchingProps = {
  etat?: EtatMatching;
  /** 0 à 100 quand l'avancement est connu ; sinon l'anneau tourne. */
  progression?: number;
  onReessayer?: () => void;
};

const TEXTES: Record<EtatMatching, { titre: string; soustitre: string }> = {
  recherche: { titre: 'On cherche votre match…', soustitre: 'Laissez la magie opérer' },
  erreur: {
    titre: 'La recherche n’a pas abouti',
    soustitre: 'Vérifiez votre réseau, puis réessayez.',
  },
  vide: {
    titre: 'Aucun match pour le moment',
    soustitre: 'Revenez bientôt, de nouveaux profils arrivent.',
  },
};

/** Écran Matching (maquette « Écran Matching »). Les états erreur et vide sont dérivés des tokens. */
export function Matching({ etat = 'recherche', progression, onReessayer }: MatchingProps) {
  const texte = TEXTES[etat];

  return (
    <section
      aria-labelledby="titre-matching"
      className="relative isolate mx-auto flex min-h-[32rem] w-full max-w-md flex-col items-center overflow-hidden rounded-cadre bg-gradient-to-b from-violet-halo/40 via-lavande to-surface px-6 pb-8 pt-8 text-center shadow-doux"
    >
      <ConcentricHearts className="w-64 max-w-full" />

      <h1 id="titre-matching" className="mt-2 text-xl font-extrabold text-ink">
        {texte.titre}
      </h1>
      <p
        role={etat === 'erreur' ? 'alert' : undefined}
        className="mt-1 flex items-center gap-1 text-sm text-ink-doux"
      >
        {texte.soustitre}
        {etat === 'recherche' ? <Icon name="etincelle" size={16} className="text-or" /> : null}
      </p>

      {etat === 'recherche' ? (
        <ProgressRing valeur={progression} libelle="Recherche en cours" className="mt-6 size-24" />
      ) : (
        <Button
          onClick={onReessayer}
          iconLeft={<Icon name="recharger" size={18} />}
          className="mt-6"
        >
          Réessayer
        </Button>
      )}

      <div className="mt-auto flex w-full items-end justify-between gap-2 pt-6">
        <RobotMascot className="w-28 shrink-0" />
        {etat === 'recherche' ? (
          <p className="mb-16 flex items-center gap-1 rounded-carte bg-white px-4 py-3 text-left text-xs font-semibold text-ink shadow-carte">
            Un match parfait se rapproche…
            <Icon name="coeur" filled size={14} className="shrink-0 text-violet" />
          </p>
        ) : null}
      </div>
    </section>
  );
}
