import { Icon } from '../ui/Icon';
import { ButtonLink } from '../ui/ButtonLink';

export type Evenement = { id: string; titre: string; quand: string; href?: string };

type EventCardProps = {
  evenement: Evenement;
};

export function EventCard({ evenement }: EventCardProps) {
  return (
    <article className="flex items-center gap-4 rounded-carte bg-rose p-4 shadow-carte sm:p-5">
      <span className="grid size-16 shrink-0 place-items-center rounded-full bg-white/60 text-or">
        <Icon name="defis" filled size={38} />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-base font-extrabold text-ink">{evenement.titre}</h3>
        <p className="mt-1 text-sm text-ink-doux">{evenement.quand}</p>
      </div>
      <ButtonLink
        href={evenement.href ?? '#evenements'}
        compact
        aria-label={`Participer : ${evenement.titre}`}
      >
        Participer
      </ButtonLink>
    </article>
  );
}
