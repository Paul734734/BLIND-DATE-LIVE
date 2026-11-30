import logoSombre from '../assets/logo.png';
import logoBlanc from '../assets/logo-blanc.png';

type LogoProps = {
  variante?: 'sombre' | 'blanc';
  className?: string;
};

export function Logo({ variante = 'sombre', className = 'h-12 w-auto' }: LogoProps) {
  return (
    <img
      src={variante === 'blanc' ? logoBlanc : logoSombre}
      alt="Blind Date Live"
      width={640}
      height={370}
      decoding="async"
      className={className}
    />
  );
}
