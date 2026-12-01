import type { ReactNode } from 'react';

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-bouton bg-tag px-4 py-1.5 text-sm font-semibold text-violet">
      {children}
    </span>
  );
}
