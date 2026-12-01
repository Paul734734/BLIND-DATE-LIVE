import { useState } from 'react';
import type { LiveAVenir } from '../../lib/demoData';
import { ButtonLink } from '../ui/ButtonLink';
import { Icon } from '../ui/Icon';
import { NeonHeart } from '../ui/NeonHeart';

type LiveBannerProps = {
  /** Titre et horaire venus du calendrier de l'API ; absents, la bannière n'est pas affichée. */
  live?: LiveAVenir | null;
  presentateurSrc?: string;
};

export function LiveBanner({
  live = null,
  presentateurSrc = '/images/live/presentateur.png',
}: LiveBannerProps) {
  const [photoAbsente, setPhotoAbsente] = useState(false);
  if (!live) return null;

  return (
    <section
      aria-label="Live hebdomadaire"
      className="relative isolate overflow-hidden rounded-carte bg-(image:--gradient-live) p-6 text-white shadow-doux sm:p-8"
    >
      <NeonHeart className="absolute -right-4 top-2 -z-10 w-40 opacity-60 sm:right-24 sm:w-48" />

      <div className="relative z-10 flex max-w-[60%] flex-col items-start gap-3 sm:max-w-[55%]">
        <p className="flex items-center gap-2 text-lg font-bold sm:text-xl">
          Live Hebdomadaire
          <span className="inline-flex items-center gap-1 rounded-bouton bg-live px-2 py-0.5 text-[0.625rem] font-extrabold tracking-wide">
            <span className="size-1.5 rounded-full bg-white" aria-hidden="true" />
            LIVE
          </span>
        </p>
        <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">{live.titre}</h2>
        <p className="flex items-center gap-2 text-sm text-white/90">
          <span className="size-2 rounded-full bg-or" aria-hidden="true" />
          {live.quand}
        </p>
        <ButtonLink
          href="#lives"
          variant="light"
          compact
          iconRight={<Icon name="fleche" size={16} />}
        >
          Voir le live
        </ButtonLink>
      </div>

      {photoAbsente ? null : (
        <img
          src={presentateurSrc}
          alt="Le présentateur du live"
          width={600}
          height={750}
          loading="lazy"
          onError={() => setPhotoAbsente(true)}
          className="absolute bottom-0 right-2 h-[92%] w-auto object-contain object-bottom sm:right-8"
        />
      )}
    </section>
  );
}
