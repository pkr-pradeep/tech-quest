import { cn } from '../utilities/cn';

export interface StageProgressProps {
  total: number;
  /** 1-based index of the active stage (or step) */
  current: number;
  label?: string;
  className?: string;
}

export function StageProgress({
  total,
  current,
  label = 'Progress',
  className,
}: StageProgressProps) {
  const safeTotal = Math.max(1, total);
  const clampedCurrent = Math.min(Math.max(1, current), safeTotal);

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={1}
      aria-valuemax={safeTotal}
      aria-valuenow={clampedCurrent}
      className={cn('flex items-center gap-1.5 w-full', className)}
    >
      {Array.from({ length: safeTotal }, (_, idx) => {
        const stepNum = idx + 1;
        const isDone = stepNum < clampedCurrent;
        const isCurrent = stepNum === clampedCurrent;

        return (
          <span
            key={stepNum}
            aria-hidden="true"
            className={cn(
              'h-2 flex-1 rounded-full transition-colors duration-150',
              isDone && 'bg-[var(--tq-position)]',
              isCurrent && 'bg-[var(--tq-text-primary)]',
              !isDone && !isCurrent && 'bg-[var(--tq-divider)]'
            )}
          />
        );
      })}
    </div>
  );
}
