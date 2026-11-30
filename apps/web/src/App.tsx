import { Logo } from './components/Logo';

const palette = [
  { nom: 'prune', classe: 'bg-prune' },
  { nom: 'coeur', classe: 'bg-coeur' },
  { nom: 'violet-profond', classe: 'bg-violet-profond' },
  { nom: 'violet', classe: 'bg-violet' },
  { nom: 'violet-vif', classe: 'bg-violet-vif' },
  { nom: 'magenta', classe: 'bg-magenta' },
  { nom: 'lavande', classe: 'bg-lavande' },
  { nom: 'lavande-claire', classe: 'bg-lavande-claire' },
  { nom: 'rose', classe: 'bg-rose' },
  { nom: 'succes', classe: 'bg-succes' },
  { nom: 'erreur', classe: 'bg-erreur' },
];

export function App() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Logo className="mb-6 h-20 w-auto" />
      <h1 className="text-4xl font-extrabold leading-tight">
        Trouvez l’amour, <span className="text-magenta">vivez l’aventure !</span>
      </h1>
      <p className="mt-3 text-lg">Rencontrez, jouez et gagnez votre place en finale.</p>

      <button
        type="button"
        className="mt-6 min-h-11 rounded-bouton bg-violet px-8 font-semibold text-white shadow-doux transition hover:bg-violet-vif"
      >
        Commencer
      </button>

      <section className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {palette.map((couleur) => (
          <div key={couleur.nom} className="rounded-carte bg-white/70 p-3 shadow-carte">
            <div className={`h-16 rounded-xl ${couleur.classe}`} />
            <p className="mt-2 text-sm font-medium">{couleur.nom}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
