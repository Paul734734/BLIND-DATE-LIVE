import { Icon, type IconName } from '../ui/Icon';

type CarteUnivers = {
  cle: string;
  titre: string;
  sousTitre: string;
  href: string;
  icone: IconName;
};

const CARTES: CarteUnivers[] = [
  {
    cle: 'matching',
    titre: 'Matching',
    sousTitre: 'Trouvez votre match idéal',
    href: '#matching',
    icone: 'coeur',
  },
  {
    cle: 'defis',
    titre: 'Défis',
    sousTitre: 'Testez votre complicité',
    href: '#defis',
    icone: 'defis',
  },
  {
    cle: 'classement',
    titre: 'Classement',
    sousTitre: 'Grimpez au sommet',
    href: '#classement',
    icone: 'etoile',
  },
];

export function UniverseCards() {
  return (
    <section aria-labelledby="titre-univers">
      <div className="flex items-center justify-between gap-3">
        <h2 id="titre-univers" className="flex items-center gap-2 text-xl font-extrabold text-ink">
          Ton univers BDL
          <Icon name="coeur" filled size={18} className="text-refus" />
        </h2>
        <a
          href="#defis"
          className="inline-flex items-center gap-1 text-sm font-bold text-ink hover:text-violet"
        >
          Voir tout <Icon name="fleche" size={14} />
        </a>
      </div>

      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {CARTES.map((carte) => (
          <li key={carte.cle}>
            <a
              href={carte.href}
              className="flex h-full flex-col items-center gap-2 rounded-carte bg-white/70 p-5 text-center shadow-carte transition-transform duration-(--duree-base) hover:-translate-y-1"
            >
              <span className="grid size-12 place-items-center rounded-full bg-tag text-violet">
                <Icon name={carte.icone} size={26} />
              </span>
              <span className="text-base font-extrabold text-ink">{carte.titre}</span>
              <span className="text-xs text-texte-doux">{carte.sousTitre}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
