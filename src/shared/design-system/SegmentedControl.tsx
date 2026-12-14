import { cn } from '../utilities/cn';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

export interface SegmentedControlProps<T extends string> {
  ariaLabel: string;
  options: Array<SegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  size?: 'sm' | 'md';
  className?: string;
}

export function SegmentedControl<T extends string>({
  ariaLabel,
  options,
  value,
  onChange,
  size = 'md',
  className,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-[var(--tq-radius-control)] border-[1.5px] border-[var(--tq-outline-control)] bg-[var(--tq-surface)] p-1',
        className
      )}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={selected}
            className={cn(
              'inline-flex items-center justify-center font-sans font-medium rounded-[9px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]',
              size === 'sm' ? 'px-2.5 py-1.5 text-xs' : 'px-3.5 py-2 text-sm',
              selected
                ? 'bg-[var(--tq-position-tint)] text-[var(--tq-text-primary)] ring-[1.5px] ring-[var(--tq-position)]'
                : 'text-[var(--tq-text-secondary)] hover:text-[var(--tq-text-primary)] hover:bg-[var(--tq-surface-muted)]'
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
