import { Banner, Card } from '../../../shared/design-system';
import { cn } from '../../../shared/utilities/cn';
import { BarChartDatum, findBusiestIndex } from '../model/types';

export interface BarChartProps {
  title: string;
  data: BarChartDatum[];
  summaryText: string;
  loading?: boolean;
  error?: string | null;
  emptyMessage?: string;
  className?: string;
}

export function BarChart({
  title,
  data,
  summaryText,
  loading = false,
  error = null,
  emptyMessage = 'Run your first lab to see activity here.',
  className,
}: BarChartProps) {
  if (loading) {
    return (
      <Card padding="md" className={className}>
        <p className="text-sm text-[var(--tq-text-secondary)]">Loading chart...</p>
      </Card>
    );
  }

  if (error) {
    return <Banner variant="error" title="Could not load chart" description={error} />;
  }

  const hasAnyValue = data.some((d) => d.value > 0);
  const busiestIdx = findBusiestIndex(data);
  const maxVal = busiestIdx >= 0 ? data[busiestIdx].value : 1;

  return (
    <Card padding="md" className={cn('space-y-4', className)}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-base sm:text-lg font-bold text-[var(--tq-text-primary)]">
          {title}
        </h2>
        <span className="font-mono text-xs text-[var(--tq-text-muted)]">7 days</span>
      </div>

      {!hasAnyValue ? (
        <p className="text-sm text-[var(--tq-text-secondary)] py-6">{emptyMessage}</p>
      ) : (
        <div
          role="img"
          aria-label={`${title}. ${summaryText}`}
          className="grid grid-cols-7 gap-2 items-end h-36 pt-2"
        >
          {data.map((datum, idx) => {
            const isBusiest = idx === busiestIdx && datum.value > 0;
            const heightPct =
              datum.value > 0 ? Math.max(16, Math.round((datum.value / maxVal) * 100)) : 0;

            return (
              <div
                key={datum.label}
                className="flex flex-col items-center justify-end gap-2 h-full"
              >
                <span className="font-mono text-xs tabular-nums text-[var(--tq-text-muted)]">
                  {datum.value}
                </span>
                <div className="w-full max-w-[28px] flex-1 flex items-end justify-center">
                  {datum.value > 0 ? (
                    <div
                      className={cn(
                        'w-full rounded-t-[6px] transition-[height] duration-200',
                        isBusiest ? 'bg-[var(--tq-position)]' : 'bg-[var(--tq-text-primary)]'
                      )}
                      style={{ height: `${heightPct}%` }}
                    />
                  ) : (
                    <div className="w-full h-[2px] rounded-full bg-[var(--tq-divider)]" />
                  )}
                </div>
                <span className="text-xs font-medium text-[var(--tq-text-secondary)]">
                  {datum.label}
                </span>
              </div>
            );
          })}
        </div>
      )}

      <p className="text-xs text-[var(--tq-text-secondary)] pt-2 border-t border-[var(--tq-divider)]">
        {summaryText}
      </p>
    </Card>
  );
}
