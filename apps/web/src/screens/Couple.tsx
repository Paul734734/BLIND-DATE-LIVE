import type { CoupleInfo } from '../lib/demoData';
import { HeartFrame } from '../components/ui/HeartFrame';
import { Icon, type IconName } from '../components/ui/Icon';
import { StatTile } from '../components/ui/StatTile';

type CoupleProps = {
  couple: CoupleInfo;
  onRetour?: () => void;
};

const RACCOURCIS: { libelle: string; href: string; icone: IconName }[] = [
  { libelle: 'Messagerie', href: '#messages', icone: 'messages' },
  { libelle: 'Défis', href: '#defis', icone: 'defis' },
  { libelle: 'Cadeaux', href: '#cadeaux', icone: 'cadeau' },
];

const formater = (n: number) => new Intl.NumberFormat('fr-FR').format(n);
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;

export function Couple({ couple, onRetour }: CoupleProps) {
  const xpCouple = couple.xpPartenaires[0] + couple.xpPartenaires[1];

  return (
    <section
      aria-labelledby="titre-couple"
      className="relative mx-auto flex w-full max-w-md flex-col items-center gap-4 rounded-cadre bg-gradient-to-b from-lavande to-surface p-5 pb-6 shadow-doux"
    >
      <div className="flex w-full items-center justify-between">
        <button
          type="button"
          onClick={onRetour}
          aria-label="Retour"
          className="grid size-(--taille-tactile) cursor-pointer place-items-center rounded-full text-ink hover:bg-white/60"
        >
          <Icon name="retour" size={22} />
        </button>
        <button
          type="button"
          aria-label="Plus d’options"
          className="grid size-(--taille-tactile) cursor-pointer place-items-center rounded-full text-ink hover:bg-white/60"
        >
          <Icon name="plus" size={22} />
        </button>
      </div>

      <HeartFrame src={couple.photo} alt="Photo de votre couple" className="-mt-4 w-56" />

      <div className="text-center">
        <h1
          id="titre-couple"
          className="flex items-center justify-center gap-2 text-xl font-extrabold text-ink"
        >
          Notre couple
          <Icon name="coeur" filled size={18} className="text-refus" />
        </h1>
        <p className="mt-1 text-sm text-ink-doux">
          Ensemble depuis {pluriel(couple.jours, 'jour')}
        </p>
      </div>

      <div className="grid w-full grid-cols-2 gap-3">
        <StatTile
          icone={<Icon name="flamme" filled size={30} className="text-flamme" />}
          libelle="Streak"
          valeur={pluriel(couple.streak, 'jour')}
        />
        <StatTile
          icone={<Icon name="etoile" filled size={30} className="text-or" />}
          libelle="XP du couple"
          valeur={formater(xpCouple)}
        />
      </div>

      <ul className="grid w-full grid-cols-3 gap-3">
        {RACCOURCIS.map((raccourci) => (
          <li key={raccourci.libelle}>
            <a
              href={raccourci.href}
              className="flex h-full flex-col items-center gap-2 rounded-carte bg-white/80 px-2 py-4 text-center text-sm font-bold text-ink shadow-carte transition-transform duration-(--duree-base) hover:-translate-y-1"
            >
              <span className="grid size-11 place-items-center rounded-full bg-tag text-violet">
                <Icon name={raccourci.icone} size={24} />
              </span>
              {raccourci.libelle}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
