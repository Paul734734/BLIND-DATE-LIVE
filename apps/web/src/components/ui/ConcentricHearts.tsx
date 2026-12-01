import { COEUR_PATH } from './heartPath';

type ConcentricHeartsProps = { className?: string };

const COUCHES = [
  { echelle: 5.4, classe: 'fill-lavande-claire', delai: '0s' },
  { echelle: 4.2, classe: 'fill-surface', delai: '0.3s' },
  { echelle: 3.0, classe: 'fill-lavande', delai: '0.6s' },
  { echelle: 1.8, classe: 'fill-violet-halo', delai: '0.9s' },
];

/** Cœurs concentriques qui pulsent de l'extérieur vers le centre (écran Matching). */
export function ConcentricHearts({ className }: ConcentricHeartsProps) {
  return (
    <svg
      viewBox="0 0 120 110"
      aria-hidden="true"
      focusable="false"
      data-testid="coeurs-concentriques"
      className={className}
    >
      {COUCHES.map((couche) => (
        <g
          key={couche.echelle}
          transform={`translate(${60 - 12 * couche.echelle} ${52 - 12 * couche.echelle}) scale(${couche.echelle})`}
        >
          <path
            d={COEUR_PATH}
            className={`${couche.classe} motion-safe:animate-battement`}
            style={{
              animationDelay: couche.delai,
              transformOrigin: '12px 12px',
              transformBox: 'view-box',
            }}
            opacity="0.9"
          />
        </g>
      ))}
      <g transform="translate(48 40) scale(1)" fill="none" strokeLinejoin="round">
        <path d={COEUR_PATH} strokeWidth="1.6" className="fill-white stroke-white" />
      </g>
    </svg>
  );
}
