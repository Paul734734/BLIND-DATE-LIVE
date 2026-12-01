import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Icon } from './Icon';
import type { ToastVariant } from './toastContext';

type ToastProps = {
  variant: ToastVariant;
  children: ReactNode;
  onClose?: () => void;
  onRetry?: () => void;
  className?: string;
};

const SURFACES: Record<ToastVariant, string> = {
  succes: 'border-white bg-white',
  erreur: 'border-erreur/15 bg-erreur-doux',
};

export function Toast({ variant, children, onClose, onRetry, className }: ToastProps) {
  return (
    <div
      role={variant === 'erreur' ? 'alert' : 'status'}
      className={cx(
        'flex w-full items-center gap-3 rounded-carte border px-4 py-3.5 shadow-carte animate-entree',
        SURFACES[variant],
        className,
      )}
    >
      {variant === 'succes' ? (
        <span
          aria-hidden="true"
          className="grid size-7 shrink-0 place-items-center rounded-full bg-succes text-white"
        >
          <Icon name="coche" size={16} strokeWidth={3} />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="grid size-7 shrink-0 place-items-center rounded-full bg-erreur text-sm font-extrabold text-white"
        >
          !
        </span>
      )}
      <p className="min-w-0 flex-1 text-sm font-semibold leading-snug text-ink">{children}</p>
      {variant === 'erreur' && onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          aria-label="Réessayer"
          className="grid size-(--taille-tactile) shrink-0 cursor-pointer place-items-center rounded-bouton text-ink-doux transition-colors hover:text-violet"
        >
          <Icon name="recharger" size={20} />
        </button>
      ) : null}
      {onClose && (variant === 'succes' || !onRetry) ? (
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la notification"
          className="grid size-(--taille-tactile) shrink-0 cursor-pointer place-items-center rounded-bouton text-ink-doux transition-colors hover:text-violet"
        >
          <Icon name="fermer" size={20} />
        </button>
      ) : null}
    </div>
  );
}
