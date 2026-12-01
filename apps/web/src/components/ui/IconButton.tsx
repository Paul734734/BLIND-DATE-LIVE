import type { ButtonHTMLAttributes } from 'react';
import { cx } from '../../lib/cx';
import { Icon, type IconName } from './Icon';

export type IconButtonVariant = 'primary' | 'soft' | 'refus';

export type IconButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'aria-label'
> & {
  icon: IconName;
  label: string;
  variant?: IconButtonVariant;
  filled?: boolean;
  pressed?: boolean;
};

const BASE =
  'inline-grid size-(--taille-bouton-rond) shrink-0 place-items-center rounded-bouton border-2 transition-[transform,box-shadow,background-color] duration-(--duree-base) ease-(--ease-standard) enabled:cursor-pointer enabled:hover:-translate-y-0.5 enabled:hover:shadow-doux enabled:active:translate-y-0 enabled:active:scale-95 disabled:cursor-not-allowed disabled:border-transparent disabled:bg-desactive disabled:text-desactive-texte disabled:shadow-none';

const VARIANTS: Record<IconButtonVariant, string> = {
  primary: 'border-transparent bg-violet text-white shadow-bouton enabled:hover:bg-violet-vif',
  soft: 'border-lavande bg-white text-violet shadow-carte enabled:hover:border-violet',
  refus: 'border-transparent bg-white text-refus shadow-carte enabled:hover:border-refus',
};

export function IconButton({
  icon,
  label,
  variant = 'soft',
  filled = false,
  pressed,
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      aria-pressed={pressed}
      className={cx(BASE, VARIANTS[variant], className)}
      {...rest}
    >
      <Icon name={icon} size={24} filled={filled || pressed === true} />
    </button>
  );
}
