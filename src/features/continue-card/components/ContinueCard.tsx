import { useMemo } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { Banner, Button, Card, StageProgress } from '../../../shared/design-system';
import { DiagramStage } from '../../diagram-stage';
import { ContinueCardData, validateContinueCardData } from '../model/types';

export interface ContinueCardProps {
  data: ContinueCardData | null;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onPrimaryAction: (sessionId: string, isPathComplete: boolean) => void;
  className?: string;
}

export function ContinueCard({
  data,
  loading = false,
  error = null,
  onRetry,
  onPrimaryAction,
  className,
}: ContinueCardProps) {
  const validation = useMemo(() => {
    if (!data) return null;
    return validateContinueCardData(data);
  }, [data]);

  if (loading) {
    return (
      <Card padding="lg" className={className}>
        <p className="text-sm text-[var(--tq-text-secondary)]">
          Loading your active session...
        </p>
      </Card>
    );
  }

  if (error) {
    return (
      <Banner
        variant="error"
        title="Could not load saved progress"
        description={error}
        action={
          onRetry ? (
            <Button variant="secondary" onClick={onRetry}>
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Retry</span>
            </Button>
          ) : undefined
        }
        className={className}
      />
    );
  }

  if (!data) {
    return (
      <Card padding="lg" className={className}>
        <p className="text-sm text-[var(--tq-text-secondary)]">
          No active session available right now.
        </p>
      </Card>
    );
  }

  if (validation && !validation.ok) {
    return (
      <Banner
        variant="error"
        title="Invalid session summary"
        description={validation.errors[0]}
        className={className}
      />
    );
  }

  const buttonLabel = data.isPathComplete
    ? (data.completeCtaLabel ?? 'Try a challenge')
    : data.isStarted
      ? 'Continue'
      : 'Start';

  const currentStage = data.isPathComplete
    ? data.totalStages
    : Math.max(1, Math.min(data.completedStages + 1, data.totalStages));

  return (
    <Card
      padding="lg"
      className={className ? `flex flex-col justify-between gap-5 ${className}` : 'flex flex-col justify-between gap-5'}
    >
      <div className="space-y-4">
        <div className="space-y-1.5">
          <p className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--tq-text-muted)]">
            {data.kicker}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--tq-text-primary)] leading-tight">
            {data.title}
          </h1>
          <p className="text-sm sm:text-base text-[var(--tq-text-secondary)] leading-relaxed">
            {data.hookLine}
          </p>
        </div>

        {data.visualModel ? (
          <DiagramStage model={data.visualModel} compact />
        ) : null}

        <div className="space-y-2">
          <StageProgress
            total={data.totalStages}
            current={currentStage}
            label={`${data.title} stage progress`}
          />
          <div className="flex items-center justify-between gap-3 text-xs font-mono text-[var(--tq-text-muted)] tabular-nums">
            <span>
              {data.isPathComplete
                ? `${data.totalStages} of ${data.totalStages} complete`
                : `Stage ${currentStage} of ${data.totalStages}`}
            </span>
            <span>
              {data.isPathComplete ? 'Path complete' : `${data.minutesLeft} min left`}
            </span>
          </div>
        </div>
      </div>

      <Button
        variant="primary"
        fullWidth
        onClick={() => onPrimaryAction(data.sessionId, data.isPathComplete)}
      >
        <span>{buttonLabel}</span>
        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </Button>
    </Card>
  );
}
