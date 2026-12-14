import { useMemo } from 'react';
import { ChevronRight } from 'lucide-react';
import { Banner, Card, StatusIcon } from '../../../shared/design-system';
import { cn } from '../../../shared/utilities/cn';
import { PathRowItem, validatePathItems } from '../model/types';

export interface PathListProps {
  heading: string;
  items: PathRowItem[];
  loading?: boolean;
  error?: string | null;
  emptyMessage?: string;
  onSelectItem: (item: PathRowItem) => void;
  className?: string;
}

export function PathList({
  heading,
  items,
  loading = false,
  error = null,
  emptyMessage = 'No items in this learning path yet.',
  onSelectItem,
  className,
}: PathListProps) {
  const validation = useMemo(() => validatePathItems(items), [items]);
  const doneCount = items.filter((item) => item.status === 'done').length;

  return (
    <section aria-label={heading} className={cn('space-y-3', className)}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--tq-text-primary)]">
          {heading}
        </h2>
        <span className="font-mono text-xs font-medium tabular-nums text-[var(--tq-text-secondary)]">
          {doneCount} of {items.length} done
        </span>
      </div>

      {loading ? (
        <Card padding="md">
          <p className="text-sm text-[var(--tq-text-secondary)]">Loading path...</p>
        </Card>
      ) : error ? (
        <Banner variant="error" title="Could not load path" description={error} />
      ) : !validation.ok ? (
        <Banner
          variant="error"
          title="Invalid path configuration"
          description={validation.errors[0]}
        />
      ) : items.length === 0 ? (
        <Card padding="md">
          <p className="text-sm text-[var(--tq-text-secondary)]">{emptyMessage}</p>
        </Card>
      ) : (
        <Card padding="none" className="overflow-hidden">
          <ul className="divide-y divide-[var(--tq-divider)]">
            {items.map((item, idx) => {
              const isLocked = item.status === 'locked';
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    disabled={isLocked}
                    onClick={() => onSelectItem(item)}
                    className={cn(
                      'w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 min-h-[56px] text-left transition-colors duration-150',
                      isLocked
                        ? 'opacity-65 cursor-not-allowed bg-[var(--tq-surface)]'
                        : 'hover:bg-[var(--tq-surface-muted)]/60 cursor-pointer'
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <StatusIcon
                        state={item.status}
                        number={idx + 1}
                        label={`Step ${idx + 1}: ${item.statusText}`}
                      />
                      <div className="min-w-0">
                        <p className="text-sm sm:text-base font-semibold text-[var(--tq-text-primary)] truncate">
                          {item.title}
                        </p>
                        <p className="text-xs text-[var(--tq-text-muted)] truncate">
                          <span>{item.levelLabel}</span>
                          <span aria-hidden="true"> · </span>
                          <span className="tabular-nums">{item.minutes} min</span>
                          <span aria-hidden="true"> · </span>
                          <span>
                            {isLocked && item.lockReason
                              ? item.lockReason
                              : item.statusText}
                          </span>
                        </p>
                      </div>
                    </div>

                    {!isLocked ? (
                      <ChevronRight
                        className="w-4 h-4 shrink-0 text-[var(--tq-text-secondary)]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </Card>
      )}
    </section>
  );
}
