import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '../utilities/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'icon';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', fullWidth = false, className, type = 'button', children, ...props },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-sans text-sm font-semibold rounded-[var(--tq-radius-control)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed',
        variant === 'primary' &&
          'min-h-[44px] px-5 py-2.5 bg-[var(--tq-text-primary)] text-[var(--tq-surface)] border-[1.5px] border-[var(--tq-text-primary)] hover:opacity-90',
        variant === 'secondary' &&
          'min-h-[44px] px-4 py-2.5 bg-[var(--tq-surface)] text-[var(--tq-text-primary)] border-[1.5px] border-[var(--tq-outline-control)] hover:bg-[var(--tq-surface-muted)]',
        variant === 'icon' &&
          'min-h-[44px] min-w-[44px] p-2.5 bg-[var(--tq-surface)] text-[var(--tq-text-primary)] border-[1.5px] border-[var(--tq-outline-control)] hover:bg-[var(--tq-surface-muted)]',
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
});
