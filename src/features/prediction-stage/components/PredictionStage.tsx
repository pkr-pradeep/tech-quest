import { KeyboardEvent, useMemo, useState } from 'react';
import { Banner, Button, Card, CodeBlock } from '../../../shared/design-system';
import { cn } from '../../../shared/utilities/cn';
import { PredictionStageData, validatePredictionData } from '../model/types';

export interface PredictionStageProps {
  data: PredictionStageData | null;
  loading?: boolean;
  error?: string | null;
  submitting?: boolean;
  onSubmit: (selectedOptionId: string) => void;
}

export function PredictionStage({
  data,
  loading = false,
  error = null,
  submitting = false,
  onSubmit,
}: PredictionStageProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const validation = useMemo(() => {
    if (!data) return null;
    return validatePredictionData(data);
  }, [data]);

  if (loading) {
    return (
      <Card padding="lg">
        <p className="text-sm text-[var(--tq-text-secondary)]">Loading prediction stage...</p>
      </Card>
    );
  }

  if (error) {
    return <Banner variant="error" title="Could not load prediction stage" description={error} />;
  }

  if (!data) {
    return (
      <Card padding="lg">
        <p className="text-sm text-[var(--tq-text-secondary)]">
          No prediction prompt supplied.
        </p>
      </Card>
    );
  }

  if (validation && !validation.ok) {
    return (
      <Banner
        variant="error"
        title="Invalid prediction stage data"
        description={validation.errors[0]}
      />
    );
  }

  const handleRadioKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      const next = data.options[(index + 1) % data.options.length];
      if (next) setSelectedId(next.id);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = data.options[(index - 1 + data.options.length) % data.options.length];
      if (prev) setSelectedId(prev.id);
    }
  };

  return (
    <section aria-label={data.kicker} className="space-y-6">
      {/* Header Prompt */}
      <div className="space-y-2">
        <p className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--tq-text-secondary)]">
          {data.kicker}
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--tq-text-primary)] leading-snug">
          {data.promptSegments.map((seg, idx) =>
            seg.isCodeChip ? (
              <code
                key={`${idx}-${seg.text}`}
                className="mx-0.5 inline-block rounded-[8px] bg-[var(--tq-position-tint)] px-2 py-0.5 font-mono text-[0.85em] font-semibold text-[var(--tq-text-primary)]"
              >
                {seg.text}
              </code>
            ) : (
              <span key={`${idx}-${seg.text}`}>{seg.text}</span>
            )
          )}
        </h1>
      </div>

      {/* Desktop: code on left, question & options on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6">
          <CodeBlock
            lines={data.codeLines}
            highlightedLine={data.highlightedLine}
            ariaLabel="Scenario code snippet"
          />
        </div>

        <div className="lg:col-span-6 space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-[var(--tq-text-primary)]">
            {data.questionHeading}
          </h2>

          <div
            role="radiogroup"
            aria-label={data.questionHeading}
            className="space-y-2.5"
          >
            {data.options.map((option, idx) => {
              const selected = selectedId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setSelectedId(option.id)}
                  onKeyDown={(e) => handleRadioKeyDown(e, idx)}
                  className={cn(
                    'w-full min-h-[56px] flex items-center gap-3.5 rounded-[var(--tq-radius-row)] px-4 py-3 text-left transition-colors duration-150 cursor-pointer',
                    selected
                      ? 'border-2 border-[var(--tq-position)] bg-[var(--tq-position-tint)]'
                      : 'border-[1.5px] border-[var(--tq-outline-control)] bg-[var(--tq-surface)] hover:bg-[var(--tq-surface-muted)]/60'
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2',
                      selected
                        ? 'border-[var(--tq-position)] bg-[var(--tq-surface)]'
                        : 'border-[var(--tq-outline-control)] bg-[var(--tq-surface)]'
                    )}
                  >
                    {selected ? (
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--tq-position)]" />
                    ) : null}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-[var(--tq-text-primary)] leading-snug">
                    {option.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 space-y-2">
            <Button
              variant="primary"
              fullWidth
              disabled={!selectedId || submitting}
              onClick={() => {
                if (selectedId) onSubmit(selectedId);
              }}
            >
              {submitting ? 'Checking...' : 'Check my guess'}
            </Button>

            <p className="text-xs text-[var(--tq-text-secondary)] text-center">
              {!selectedId
                ? 'Select an option above to enable checking.'
                : data.reassuranceText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
