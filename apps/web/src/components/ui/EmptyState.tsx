import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Icon, type IconName } from './Icon';

type EmptyStateProps = {
  icon: IconName;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <section
      className={cx(
        'flex flex-col items-center gap-3 rounded-carte bg-white/60 px-6 py-10 text-center shadow-carte',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="grid size-16 place-items-center rounded-full bg-tag text-violet"
      >
        <Icon name={icon} size={28} />
      </span>
      <h2 className="text-lg font-extrabold text-ink">{title}</h2>
      {description ? <p className="max-w-xs text-sm text-texte-doux">{description}</p> : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </section>
  );
}
