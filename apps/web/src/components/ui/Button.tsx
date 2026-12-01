import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { buttonBase, BUTTON_VARIANTS, type ButtonVariant } from '../../lib/buttonStyles';
import { Spinner } from './Spinner';

export type { ButtonVariant };

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  variant?: ButtonVariant;
  loading?: boolean;
  fullWidth?: boolean;
  compact?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  children: ReactNode;
};

const ACTIONS = `enabled:cursor-pointer enabled:active:translate-y-0 enabled:active:scale-[0.98] disabled:cursor-not-allowed`;

const LOADING = 'border-transparent bg-violet-vif text-white shadow-bouton';
const DISABLED =
  'disabled:border-transparent disabled:bg-desactive disabled:text-desactive-texte disabled:shadow-none';

export function Button({
  variant = 'primary',
  loading = false,
  fullWidth = false,
  compact = false,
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
        buttonBase(compact),
        ACTIONS,
        loading ? LOADING : BUTTON_VARIANTS[variant],
        !loading && DISABLED,
        fullWidth && 'w-full',
        className,
      )}
      {...rest}
    >
      {loading ? <Spinner className="text-white" /> : iconLeft}
      <span>{children}</span>
      {loading ? null : iconRight}
    </button>
  );
}
