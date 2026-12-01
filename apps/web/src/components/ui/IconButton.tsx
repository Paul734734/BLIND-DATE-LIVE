import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn';
import { Icon } from './Icon';
import type { LucideIcon } from './icons';

const iconButtonVariants = cva(
  [
    'inline-flex size-(--taille-bouton-rond) shrink-0 items-center justify-center rounded-rond',
    'transition-[transform,box-shadow,background-color] duration-(--duree-base) ease-(--ease-standard)',
    'enabled:cursor-pointer enabled:active:translate-y-px',
    'disabled:cursor-not-allowed disabled:bg-desactive disabled:text-desactive-texte disabled:shadow-none',
  ],
  {
    variants: {
      variant: {
        solid:
          'bg-gradient-to-b from-violet-clair to-violet-vif text-white shadow-bouton enabled:hover:shadow-doux',
        soft: 'bg-surface text-violet-nuit shadow-carte enabled:hover:bg-white enabled:hover:shadow-doux',
      },
    },
    defaultVariants: { variant: 'soft' },
  },
);

export type IconButtonProps = Omit<ComponentProps<'button'>, 'children' | 'aria-label'> &
  VariantProps<typeof iconButtonVariants> & {
    /** Nom accessible obligatoire : le bouton ne contient qu'une icône. */
    label: string;
    icon: LucideIcon;
    filled?: boolean;
  };

/** Bouton rond à icône seule (cœur, envoyer, cadeau…) de la rangée « Boutons & États ». */
export function IconButton({
  label,
  icon,
  filled = false,
  variant,
  className,
  type = 'button',
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      type={type}
      aria-label={label}
      data-variant={variant ?? 'soft'}
      className={cn(iconButtonVariants({ variant }), className)}
    >
      <Icon icon={icon} filled={filled} className="size-7" />
    </button>
  );
}
