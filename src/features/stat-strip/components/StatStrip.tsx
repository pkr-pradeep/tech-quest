import { Banner, Card } from '../../../shared/design-system';
import { cn } from '../../../shared/utilities/cn';
import { StatStripItem } from '../model/types';

export interface StatStripProps {
  items: StatStripItem[];
  loading?: boolean;
  error?: string | null;
  ariaLabel?: string;
  className?: string;
}

export function StatStrip({
  items,
  loading = false,
  error = null,
  ariaLabel = 'Progress summary metrics',
  className,
}: StatStripProps) {
  if (loading) {
    return (
      <Card padding="md" className={className}>
        <p className="text-sm text-[var(--tq-text-secondary)]">Loading metrics...</p>
      </Card>
    );
  }

  if (error) {
    return <Banner variant="error" title="Could not load metrics" description={error} />;
  }

  if (items.length === 0) {
    return (
      <Card padding="md" className={className}>
        <p className="text-sm text-[var(--tq-text-secondary)]">No metrics recorded yet.</p>
      </Card>
    );
  }

  return (
    <Card padding="none" className={cn('overflow-hidden', className)}>
      <dl
        aria-label={ariaLabel}
        className="grid grid-cols-3 divide-x divide-[var(--tq-divider)]"
      >
        {items.map((item) => (
          <div key={item.id} className="px-3 sm:px-5 py-4 space-y-1 min-w-0">
            <dt className="text-xs text-[var(--tq-text-muted)] truncate">{item.label}</dt>
            <dd className="font-mono text-xl sm:text-2xl font-bold tabular-nums text-[var(--tq-text-primary)]">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
