import { cx } from '../../lib/cx';

const COEUR =
  'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z';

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
          <path d={COEUR} className="stroke-white" />
        </g>
        <g transform="translate(68 -8) rotate(10 60 60) scale(6.4)" strokeWidth="0.6">
          <path d={COEUR} className="stroke-halo" />
        </g>
      </g>
    </svg>
  );
}
