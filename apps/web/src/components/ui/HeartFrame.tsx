import { useState } from 'react';
import { COEUR_PATH } from './heartPath';

type HeartFrameProps = {
  src?: string;
  alt: string;
  className?: string;
};

/** Photo découpée en forme de cœur avec liseré blanc (écran Couple). */
export function HeartFrame({ src, alt, className }: HeartFrameProps) {
  const [absente, setAbsente] = useState(false);
  const photo = src && !absente ? src : null;

  return (
    <svg
      viewBox="0 0 24 24"
      role="img"
      aria-label={alt}
      className={`overflow-visible drop-shadow-lg ${className ?? ''}`}
    >
      <defs>
        <clipPath id="bdl-cadre-coeur">
          <path d={COEUR_PATH} />
        </clipPath>
      </defs>
      <path d={COEUR_PATH} className="fill-lavande" />
      {photo ? (
        <image
          href={photo}
          x="0"
          y="1"
          width="24"
          height="22"
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#bdl-cadre-coeur)"
          onError={() => setAbsente(true)}
        />
      ) : (
        <g data-testid="cadre-espace-reserve" className="fill-white" opacity="0.8">
          <circle cx="9.5" cy="9.5" r="2.4" />
          <circle cx="15" cy="9" r="2.4" />
          <path d="M5 17 C5 13 14 13 14 17Z M11 17 C11 12.8 20 12.8 20 17Z" />
        </g>
      )}
      <path
        d={COEUR_PATH}
        fill="none"
        strokeWidth="0.9"
        strokeLinejoin="round"
        className="stroke-white"
      />
    </svg>
  );
}
