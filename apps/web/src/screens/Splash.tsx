import { cx } from '../lib/cx';
import { GlowHearts } from '../components/ui/GlowHearts';
import { Logo } from '../components/Logo';

type SplashProps = {
  title?: string;
  subtitle?: string;
  className?: string;
};

export function Splash({
  title = 'Préparez-vous…',
  subtitle = 'Une belle surprise vous attend',
  className,
}: SplashProps) {
  return (
    <section
      role="status"
      aria-live="polite"
      aria-label="Chargement de Blind Date Live"
      className={cx(
        'relative isolate flex min-h-dvh flex-col items-center justify-between overflow-hidden bg-(image:--gradient-chargement) px-6 pb-14 pt-12 text-center text-white',
        className,
      )}
    >
      <Logo variante="blanc" className="h-24 w-auto sm:h-28" />

      <GlowHearts className="w-64 max-w-full sm:w-80" />

      <div>
        <p className="text-2xl font-extrabold sm:text-3xl">{title}</p>
        <p className="mt-2 text-sm font-medium text-white/85 sm:text-base">
          {subtitle}{' '}
          <span aria-hidden="true" className="text-refus">
            ♥
          </span>
        </p>
      </div>
    </section>
  );
}
