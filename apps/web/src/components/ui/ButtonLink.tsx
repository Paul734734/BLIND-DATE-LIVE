import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { linkButtonClasses } from '../../lib/buttonStyles';

export type ButtonLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & {
  variant?: 'primary' | 'outline';
  fullWidth?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  children: ReactNode;
};

/** Lien d'aller-retour de navigation qui reprend exactement l'apparence d'un Button. */
export function ButtonLink({
  variant = 'primary',
  fullWidth = false,
  iconLeft,
  iconRight,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a className={linkButtonClasses(variant, fullWidth, className)} {...rest}>
      {iconLeft}
      <span>{children}</span>
      {iconRight}
    </a>
  );
}
