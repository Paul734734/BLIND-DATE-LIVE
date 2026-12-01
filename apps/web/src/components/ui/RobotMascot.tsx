import { COEUR_PATH } from './heartPath';

type RobotMascotProps = { className?: string };

/** Mascotte robot tenant un cœur lumineux (dessin SVG original, aucune image externe). */
export function RobotMascot({ className }: RobotMascotProps) {
  return (
    <svg
      viewBox="0 0 160 190"
      role="img"
      aria-label="La mascotte robot de Blind Date Live tient un cœur lumineux"
      className={className}
    >
      <defs>
        <filter id="bdl-lueur-robot" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3" result="flou" />
          <feMerge>
            <feMergeNode in="flou" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <line
        x1="70"
        y1="14"
        x2="70"
        y2="30"
        strokeWidth="4"
        strokeLinecap="round"
        className="stroke-violet"
      />
      <circle cx="70" cy="12" r="6" className="fill-magenta" />

      <rect x="14" y="62" width="14" height="34" rx="7" className="fill-violet" />
      <rect x="112" y="62" width="14" height="34" rx="7" className="fill-violet" />
      <rect x="24" y="28" width="92" height="76" rx="34" className="fill-white" />
      <rect x="36" y="46" width="68" height="42" rx="21" className="fill-violet-nuit" />
      <ellipse cx="57" cy="67" rx="8" ry="10" className="fill-violet-halo" />
      <ellipse cx="83" cy="67" rx="8" ry="10" className="fill-violet-halo" />
      <circle cx="60" cy="63" r="2.5" className="fill-white" />
      <circle cx="86" cy="63" r="2.5" className="fill-white" />

      <path d="M40 110 C40 104 100 104 100 110 L108 176 L32 176Z" className="fill-white" />
      <rect x="52" y="124" width="36" height="14" rx="7" className="fill-tag" />

      <g transform="translate(86 112) scale(3.2)" filter="url(#bdl-lueur-robot)">
        <path d={COEUR_PATH} className="fill-halo stroke-white" strokeWidth="0.8" />
      </g>
    </svg>
  );
}
