import { ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { cn } from '../utilities/cn';

export type BannerVariant = 'neutral' | 'success' | 'error';

export interface BannerProps {
  variant?: BannerVariant;
  title: string;
  description?: string;
  action?: ReactNode;
  role?: 'status' | 'alert';
  className?: string;
}

export function Banner({
  variant = 'neutral',
  title,
  description,
  action,
  role,
  className,
}: BannerProps) {
  const Icon =
    variant === 'success'
      ? CheckCircle2
      : variant === 'error'
        ? AlertCircle
        : Info;

  return (
    <div
      role={role ?? (variant === 'error' ? 'alert' : 'status')}
      className={cn(
        'flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-[var(--tq-radius-row)] border-[1.5px] px-4 py-3',
        variant === 'neutral' &&
          'bg-[var(--tq-surface)] border-[var(--tq-outline-card)] text-[var(--tq-text-primary)]',
        variant === 'success' &&
          'bg-[var(--tq-success-tint)] border-[var(--tq-success)] text-[var(--tq-success-text)]',
        variant === 'error' &&
          'bg-[var(--tq-error-tint)] border-[var(--tq-error)] text-[var(--tq-error-text)]',
        className
      )}
    >
      <div className="flex items-start gap-2.5 min-w-0">
        <Icon className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-0.5 min-w-0">
          <p className="text-sm font-semibold leading-snug">{title}</p>
          {description ? (
            <p className="text-sm leading-snug opacity-95">{description}</p>
          ) : null}
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
