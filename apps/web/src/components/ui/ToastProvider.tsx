import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Toast } from './Toast';
import { ToastContext, type ToastApi, type ToastOptions } from './toastContext';

type ToastEntry = ToastOptions & { id: number };

const DUREE_SUCCES = 5000;

type ToastItemProps = {
  entry: ToastEntry;
  onDismiss: (id: number) => void;
};

function ToastItem({ entry, onDismiss }: ToastItemProps) {
  const { id, variant, message, duration, onRetry } = entry;
  const delai = duration ?? (variant === 'succes' ? DUREE_SUCCES : 0);

  useEffect(() => {
    if (delai <= 0) return undefined;
    const timer = window.setTimeout(() => onDismiss(id), delai);
    return () => window.clearTimeout(timer);
  }, [delai, id, onDismiss]);

  return (
    <div className="pointer-events-auto w-full max-w-md">
      <Toast
        variant={variant}
        onClose={() => onDismiss(id)}
        onRetry={
          onRetry
            ? () => {
                onDismiss(id);
                onRetry();
              }
            : undefined
        }
      >
        {message}
      </Toast>
    </div>
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<ToastEntry[]>([]);
  const compteur = useRef(0);

  const dismiss = useCallback((id: number) => {
    setEntries((courantes) => courantes.filter((entry) => entry.id !== id));
  }, []);

  const notify = useCallback((options: ToastOptions) => {
    compteur.current += 1;
    const id = compteur.current;
    setEntries((courantes) => [...courantes, { ...options, id }]);
    return id;
  }, []);

  const api = useMemo<ToastApi>(() => ({ notify, dismiss }), [notify, dismiss]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div
        role="region"
        aria-label="Notifications"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center gap-3 px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))]"
      >
        {entries.map((entry) => (
          <ToastItem key={entry.id} entry={entry} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}
