import type { LucideProps } from 'lucide-react';
import { cn } from '../../lib/cn';
import type { LucideIcon } from './icons';

type IconProps = Omit<LucideProps, 'ref'> & {
  icon: LucideIcon;
  /** Variante pleine (cœur plein, avion en papier plein…). */
  filled?: boolean;
};

/** Icône décorative : masquée aux lecteurs d'écran, le libellé vient du composant parent. */
export function Icon({ icon: Glyph, filled = false, className, ...props }: IconProps) {
  return (
    <Glyph
      aria-hidden="true"
      focusable="false"
      strokeWidth={2}
      fill={filled ? 'currentColor' : 'none'}
      className={cn('size-5 shrink-0', className)}
      {...props}
    />
  );
}
