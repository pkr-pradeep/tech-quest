import { Check, Lock, X } from 'lucide-react';
import { cn } from '../utilities/cn';

export type StatusIconState = 'done' | 'current' | 'upcoming' | 'locked' | 'error';

export interface StatusIconProps {
  state: StatusIconState;
  number?: number;
  label?: string;
  className?: string;
}

export function StatusIcon({
  state,
  number,
  label,
  className,
}: StatusIconProps) {
  return (
    <span
      aria-label={label}
      className={cn(
        'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-mono font-semibold tabular-nums',
        state === 'done' &&
          'bg-[var(--tq-success-tint)] text-[var(--tq-success-text)] border-[1.5px] border-[var(--tq-success)]',
        state === 'error' &&
          'bg-[var(--tq-error-tint)] text-[var(--tq-error-text)] border-[1.5px] border-[var(--tq-error)]',
        state === 'current' &&
          'bg-[var(--tq-position-tint)] text-[var(--tq-text-primary)] border-2 border-[var(--tq-position)]',
        state === 'upcoming' &&
          'bg-[var(--tq-surface-muted)] text-[var(--tq-text-secondary)] border-[1.5px] border-[var(--tq-outline-card)]',
        state === 'locked' &&
          'bg-[var(--tq-surface-muted)] text-[var(--tq-text-secondary)] border-[1.5px] border-[var(--tq-divider)]',
        className
      )}
    >
      {state === 'done' ? (
        <Check className="w-3.5 h-3.5" aria-hidden="true" />
      ) : state === 'error' ? (
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      ) : state === 'locked' ? (
        <Lock className="w-3.5 h-3.5" aria-hidden="true" />
      ) : (
        <span>{number ?? ''}</span>
      )}
    </span>
  );
}
