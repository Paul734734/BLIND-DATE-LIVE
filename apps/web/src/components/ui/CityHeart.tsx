import { COEUR_PATH } from './heartPath';

type CityHeartProps = { className?: string };

/** Illustration du hero mobile : couple de dos devant une ville au crépuscule (dessin original). */
export function CityHeart({ className }: CityHeartProps) {
  const fenetres = [24, 58, 96, 140, 214, 252, 292, 328];
  return (
    <svg
      viewBox="0 0 360 230"
      role="img"
      aria-label="Un couple de dos regarde la ville illuminée sous un cœur lumineux"
      className={className}
    >
      <defs>
        <linearGradient id="bdl-ciel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--color-lavande-claire)' }} />
          <stop offset="0.55" style={{ stopColor: 'var(--color-halo)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-violet-carte)' }} />
        </linearGradient>
        <filter id="bdl-lueur-ville" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="0.7" result="flou" />
          <feMerge>
            <feMergeNode in="flou" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="360" height="230" fill="url(#bdl-ciel)" />

      <g transform="translate(110 14) scale(5.6)" fill="none" filter="url(#bdl-lueur-ville)">
        <path d={COEUR_PATH} strokeWidth="0.5" className="stroke-white" />
      </g>

      <g className="fill-violet-profond" opacity="0.85">
        <rect x="0" y="150" width="40" height="80" />
        <rect x="40" y="128" width="36" height="102" />
        <rect x="80" y="158" width="46" height="72" />
        <rect x="130" y="138" width="34" height="92" />
        <rect x="196" y="144" width="44" height="86" />
        <rect x="244" y="120" width="36" height="110" />
        <rect x="284" y="152" width="40" height="78" />
        <rect x="326" y="134" width="34" height="96" />
      </g>
      <g className="fill-or" opacity="0.8">
        {fenetres.map((x, index) => (
          <rect key={x} x={x} y={162 + (index % 3) * 14} width="4" height="5" />
        ))}
      </g>

      <g className="fill-violet-nuit">
        <circle cx="152" cy="158" r="13" />
        <path d="M126 230 C126 186 138 174 152 174 C166 174 178 186 178 230Z" />
        <circle cx="198" cy="152" r="14" />
        <path d="M170 230 C170 180 184 168 198 168 C212 168 226 180 226 230Z" />
      </g>
    </svg>
  );
}
