declare module 'goey-toast' {
  import { ComponentType, ReactNode } from 'react';

  export interface GoeyToasterProps {
    position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center';
    theme?: 'light' | 'dark' | 'system';
    className?: string;
  }

  export const GoeyToaster: ComponentType<GoeyToasterProps>;

  export interface ToastOptions {
    description?: ReactNode;
    duration?: number;
    className?: string;
  }

  export interface GoeyToast {
    (message: string, options?: ToastOptions): string;
    success: (message: string, options?: ToastOptions) => string;
    error: (message: string, options?: ToastOptions) => string;
    warning: (message: string, options?: ToastOptions) => string;
    info: (message: string, options?: ToastOptions) => string;
    dismiss: (id?: string) => void;
  }

  export const goeyToast: GoeyToast;
}
