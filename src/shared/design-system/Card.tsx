import { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../utilities/cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

export function Card({
  children,
  padding = 'md',
  interactive = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-[var(--tq-radius-card)] bg-[var(--tq-surface)] border-[1.5px]',
        interactive
          ? 'border-[var(--tq-outline-control)]'
          : 'border-[var(--tq-outline-card)]',
        padding === 'sm' && 'p-4',
        padding === 'md' && 'p-5',
        padding === 'lg' && 'p-6',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
