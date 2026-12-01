import { cx } from '../../lib/cx';
import { COEUR_PATH } from './heartPath';

type GlowHeartsProps = {
  className?: string;
};

export function GlowHearts({ className }: GlowHeartsProps) {
  return (
    <svg
      viewBox="0 0 240 170"
      aria-hidden="true"
      focusable="false"
      className={cx('motion-reduce:animate-none animate-battement overflow-visible', className)}
    >
      <defs>
        <filter id="bdl-lueur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="flou" />
          <feMerge>
            <feMergeNode in="flou" />
            <feMergeNode in="flou" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g filter="url(#bdl-lueur)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="120" cy="124" rx="108" ry="26" strokeWidth="3" className="stroke-white" />
        <ellipse
          cx="120"
          cy="124"
          rx="84"
          ry="18"
          strokeWidth="1.5"
          className="stroke-halo"
          opacity="0.8"
        />
        <g transform="translate(6 -8) rotate(-10 60 60) scale(6.4)" strokeWidth="0.6">
          <path d={COEUR_PATH} className="stroke-white" />
        </g>
        <g transform="translate(68 -8) rotate(10 60 60) scale(6.4)" strokeWidth="0.6">
          <path d={COEUR_PATH} className="stroke-halo" />
        </g>
      </g>
    </svg>
  );
}
