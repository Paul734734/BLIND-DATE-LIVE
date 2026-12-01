import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { useId, type ComponentProps, type MouseEvent } from 'react';
import { cn } from '../../lib/cn';
import { Icon } from './Icon';
import { CircleCheck, CircleDashed, type LucideIcon } from './icons';

const buttonVariants = cva(
  [
    'relative inline-flex items-center justify-center gap-3 rounded-bouton px-8 font-bold whitespace-nowrap select-none',
    'h-(--taille-bouton-mobile) md:h-(--taille-bouton) text-base md:text-lg',
    'transition-[transform,box-shadow,background-color] duration-(--duree-base) ease-(--ease-standard)',
    'data-[state=idle]:cursor-pointer data-[state=idle]:active:translate-y-px',
    'data-[state=loading]:cursor-progress data-[state=loading]:bg-violet-vif data-[state=loading]:text-white',
    'data-[state=disabled]:cursor-not-allowed data-[state=disabled]:border-transparent',
    'data-[state=disabled]:bg-desactive data-[state=disabled]:text-desactive-texte',
    'data-[state=disabled]:shadow-none',
  ],
  {
    variants: {
      variant: {
        primary:
          'bg-violet text-white shadow-bouton data-[state=idle]:hover:bg-violet-vif data-[state=idle]:hover:shadow-doux',
        outline:
          'border-2 border-violet bg-white/55 text-ink data-[state=idle]:hover:bg-surface data-[state=idle]:hover:shadow-carte',
        success: 'border-2 border-succes-bord bg-succes-doux text-ink',
      },
      fullWidth: { true: 'w-full', false: '' },
    },
    defaultVariants: { variant: 'primary', fullWidth: false },
  },
);

export type ButtonProps = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    /** Action en cours : bouton inactif, spinner, `aria-busy`. */
    loading?: boolean;
    /** Raison affichée aux technologies d'assistance quand le bouton est désactivé. */
    disabledReason?: string;
    leadingIcon?: LucideIcon;
    trailingIcon?: LucideIcon;
    /** Rend l'enfant (ex. un lien) avec l'apparence et le comportement du bouton. */
    asChild?: boolean;
  };

/**
 * Bouton de la maquette : primaire, contour, succès, chargement et désactivé.
 * Un bouton désactivé reste focusable (`aria-disabled`) pour que sa raison soit lisible.
 */
export function Button({
  variant,
  fullWidth,
  loading = false,
  disabled = false,
  disabledReason,
  leadingIcon,
  trailingIcon,
  asChild = false,
  className,
  children,
  onClick,
  type,
  ...props
}: ButtonProps) {
  const reasonId = useId();
  const state = loading ? 'loading' : disabled ? 'disabled' : 'idle';
  const inactive = state !== 'idle';
  const Component = asChild ? Slot : 'button';

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (inactive) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  const startIcon: LucideIcon | undefined = loading
    ? CircleDashed
    : (leadingIcon ?? (variant === 'success' ? CircleCheck : undefined));

  const content = asChild ? (
    children
  ) : (
    <>
      {startIcon ? (
        <Icon
          icon={startIcon}
          className={cn(
            loading && 'motion-safe:animate-spin',
            !loading && !leadingIcon && variant === 'success' && 'text-succes-icone',
            fullWidth ? 'absolute left-6 size-6' : 'size-6',
          )}
        />
      ) : null}
      <span>{children}</span>
      {trailingIcon ? <Icon icon={trailingIcon} /> : null}
    </>
  );

  return (
    <>
      <Component
        {...props}
        type={asChild ? undefined : (type ?? 'button')}
        data-state={state}
        data-variant={variant ?? 'primary'}
        aria-busy={loading || undefined}
        aria-disabled={inactive || undefined}
        aria-describedby={state === 'disabled' && disabledReason ? reasonId : undefined}
        onClick={handleClick}
        className={cn(buttonVariants({ variant, fullWidth }), className)}
      >
        {content}
      </Component>
      {state === 'disabled' && disabledReason ? (
        <span id={reasonId} className="sr-only">
          {disabledReason}
        </span>
      ) : null}
    </>
  );
}
