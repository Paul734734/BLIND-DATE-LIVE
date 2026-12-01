import { Icon } from '../ui/Icon';
import { EventCard, type Evenement } from './EventCard';

type UpcomingEventsProps = {
  /** Événements du calendrier de l'API ; liste vide : la section n'est pas affichée. */
  evenements?: Evenement[];
};

export function UpcomingEvents({ evenements = [] }: UpcomingEventsProps) {
  if (evenements.length === 0) return null;

  return (
    <section aria-labelledby="titre-evenements">
      <div className="flex items-center justify-between gap-3">
        <h2 id="titre-evenements" className="text-xl font-extrabold text-ink">
          Événements à venir
        </h2>
        <a
          href="#evenements"
          className="inline-flex items-center gap-1 text-sm font-bold text-ink hover:text-violet"
        >
          Voir tout <Icon name="fleche" size={14} />
        </a>
      </div>
      <ul className="mt-4 flex flex-col gap-3">
        {evenements.map((evenement) => (
          <li key={evenement.id}>
            <EventCard evenement={evenement} />
          </li>
        ))}
      </ul>
    </section>
  );
}
