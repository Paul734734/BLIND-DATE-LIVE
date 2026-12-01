import { useState } from 'react';
import { NeonHeart } from '../ui/NeonHeart';

type HeroVisualProps = {
  /** Photo du couple (PNG détouré de préférence), déposée dans public/images/home/. */
  src?: string;
  alt?: string;
};

export const HERO_IMAGE_PAR_DEFAUT = '/images/home/hero-couple.png';

/**
 * Visuel du hero : cœur néon + photo du couple posée devant.
 * Tant que la photo finale n'est pas déposée, l'espace réservé reste neutre (cœur seul).
 */
export function HeroVisual({
  src = HERO_IMAGE_PAR_DEFAUT,
  alt = 'Un couple complice, souriant, devant un cœur lumineux',
}: HeroVisualProps) {
  const [absente, setAbsente] = useState(false);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-xl lg:max-w-none">
      <div
        className="absolute inset-[8%] rounded-full bg-gradient-to-br from-lavande-claire via-surface to-lavande opacity-80 blur-2xl"
        aria-hidden="true"
      />
      <NeonHeart className="absolute left-[18%] top-[2%] w-[72%] drop-shadow-lg" />

      {absente ? (
        <div
          data-testid="visuel-espace-reserve"
          className="absolute inset-x-[14%] bottom-0 top-[30%] rounded-t-cadre bg-gradient-to-t from-violet/20 to-transparent"
          aria-hidden="true"
        />
      ) : (
        <img
          src={src}
          alt={alt}
          width={900}
          height={900}
          fetchPriority="high"
          decoding="async"
          onError={() => setAbsente(true)}
          className="absolute inset-x-0 bottom-0 h-[96%] w-full object-contain object-bottom"
        />
      )}
    </div>
  );
}
