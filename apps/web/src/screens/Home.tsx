import type { LiveAVenir } from '../lib/demoData';
import { LiveBanner } from '../components/home/LiveBanner';
import { UniverseCards } from '../components/home/UniverseCards';

type HomeProps = {
  live?: LiveAVenir | null;
};

/** Accueil connecté (maquette tablette). Les événements à venir arrivent au sprint 11. */
export function Home({ live = null }: HomeProps) {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8">
      <LiveBanner live={live} />
      <UniverseCards />
    </div>
  );
}
