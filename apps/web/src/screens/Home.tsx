import type { LiveAVenir } from '../lib/demoData';
import type { Evenement } from '../components/home/EventCard';
import { UpcomingEvents } from '../components/home/UpcomingEvents';
import { LiveBanner } from '../components/home/LiveBanner';
import { UniverseCards } from '../components/home/UniverseCards';

type HomeProps = {
  live?: LiveAVenir | null;
  evenements?: Evenement[];
};

/** Accueil connecté (maquette tablette). */
export function Home({ live = null, evenements = [] }: HomeProps) {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8">
      <LiveBanner live={live} />
      <UniverseCards />
      <UpcomingEvents evenements={evenements} />
    </div>
  );
}
