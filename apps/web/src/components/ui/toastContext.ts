import { createContext } from 'react';
import type { ReactNode } from 'react';

export type ToastVariant = 'succes' | 'erreur';

export type ToastOptions = {
  variant: ToastVariant;
  message: ReactNode;
  duration?: number;
  onRetry?: () => void;
};

export type ToastApi = {
  notify: (options: ToastOptions) => number;
  dismiss: (id: number) => void;
};

export const ToastContext = createContext<ToastApi | null>(null);
