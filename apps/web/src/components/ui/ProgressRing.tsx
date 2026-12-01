import { cx } from '../../lib/cx';

type ProgressRingProps = {
  /** 0 à 100 ; sans valeur, l'anneau tourne (recherche en cours). */
  valeur?: number;
  libelle: string;
  className?: string;
};

const RAYON = 38;
const CIRCONFERENCE = 2 * Math.PI * RAYON;

export function ProgressRing({ valeur, libelle, className }: ProgressRingProps) {
  const determine = typeof valeur === 'number';
  const part = determine ? Math.min(100, Math.max(0, valeur)) / 100 : 0.3;

  return (
    <svg
      viewBox="0 0 100 100"
      role="progressbar"
      aria-label={libelle}
      aria-valuemin={determine ? 0 : undefined}
      aria-valuemax={determine ? 100 : undefined}
      aria-valuenow={determine ? Math.round(valeur) : undefined}
      className={cx(!determine && 'motion-safe:animate-spin', className)}
    >
      <circle cx="50" cy="50" r={RAYON} fill="none" strokeWidth="9" className="stroke-tag" />
      <circle
        cx="50"
        cy="50"
        r={RAYON}
        fill="none"
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray={`${CIRCONFERENCE * part} ${CIRCONFERENCE}`}
        transform="rotate(-90 50 50)"
        className="stroke-violet"
      />
    </svg>
  );
}
