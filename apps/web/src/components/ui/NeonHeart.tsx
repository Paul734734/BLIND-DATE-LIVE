import { cx } from '../../lib/cx';
import { COEUR_PATH } from './heartPath';

type NeonHeartProps = {
  className?: string;
};

/** Cœur néon du hero : contour blanc lumineux sur halo rose-violet (dessin original). */
export function NeonHeart({ className }: NeonHeartProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      data-testid="coeur-neon"
      className={cx('overflow-visible motion-safe:animate-battement', className)}
    >
      <defs>
        <filter id="bdl-neon" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="0.7" result="flou" />
          <feMerge>
            <feMergeNode in="flou" />
            <feMergeNode in="flou" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#bdl-neon)">
        <path d={COEUR_PATH} strokeWidth="1.6" className="stroke-halo" opacity="0.55" />
        <path d={COEUR_PATH} strokeWidth="0.55" className="stroke-white" />
      </g>
    </svg>
  );
}
