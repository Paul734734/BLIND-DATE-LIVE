import { cx } from '../../lib/cx';

type AvatarProps = {
  nom: string;
  src?: string;
  taille?: number;
  className?: string;
};

function initiales(nom: string): string {
  return nom
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((mot) => mot.charAt(0).toUpperCase())
    .join('');
}

export function Avatar({ nom, src, taille = 40, className }: AvatarProps) {
  const style = { width: taille, height: taille };

  if (src) {
    return (
      <img
        src={src}
        alt={nom}
        style={style}
        className={cx('shrink-0 rounded-full border-2 border-white object-cover', className)}
      />
    );
  }

  return (
    <span
      role="img"
      aria-label={nom}
      style={{ ...style, fontSize: taille * 0.38 }}
      className={cx(
        'inline-grid shrink-0 place-items-center rounded-full border-2 border-white bg-tag font-extrabold text-violet',
        className,
      )}
    >
      {initiales(nom)}
    </span>
  );
}
