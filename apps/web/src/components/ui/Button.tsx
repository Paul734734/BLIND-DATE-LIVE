import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../lib/cx';

export type ButtonVariant = 'primary' | 'outline' | 'success';

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  variant?: ButtonVariant;
  loading?: boolean;
  fullWidth?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  children: ReactNode;
};

const BASE =
  'inline-flex select-none items-center justify-center gap-2.5 rounded-bouton border-2 px-7 text-base font-bold leading-none whitespace-nowrap min-h-(--taille-bouton-mobile) sm:min-h-(--taille-bouton) transition-[transform,box-shadow,background-color] duration-(--duree-base) ease-(--ease-standard) enabled:cursor-pointer enabled:active:translate-y-0 enabled:active:scale-[0.98] disabled:cursor-not-allowed';

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-violet text-white shadow-bouton enabled:hover:-translate-y-0.5 enabled:hover:bg-violet-vif enabled:hover:shadow-doux',
  outline:
    'border-violet bg-white/60 text-violet enabled:hover:-translate-y-0.5 enabled:hover:bg-white enabled:hover:shadow-carte',
  success: 'border-succes-bord bg-succes-doux text-ink',
};

const LOADING = 'border-transparent bg-violet-vif text-white shadow-bouton';
const DISABLED =
  'disabled:border-transparent disabled:bg-desactive disabled:text-desactive-texte disabled:shadow-none';

export function Button({
  variant = 'primary',
  loading = false,
  fullWidth = false,
  iconLeft,
  iconRight,
  className,
  disabled,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx(
        BASE,
        loading ? LOADING : VARIANTS[variant],
        !loading && DISABLED,
        fullWidth && 'w-full',
        className,
      )}
      {...rest}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="size-5 shrink-0 animate-spin rounded-full border-2 border-dashed border-white"
        />
      ) : (
        iconLeft
      )}
      <span>{children}</span>
      {loading ? null : iconRight}
    </button>
  );
}
