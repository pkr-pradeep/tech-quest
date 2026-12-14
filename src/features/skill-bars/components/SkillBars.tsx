import { Check } from 'lucide-react';
import { Banner, Card } from '../../../shared/design-system';
import { cn } from '../../../shared/utilities/cn';
import {
  DEFAULT_MASTERY_THRESHOLD,
  isSkillMastered,
  SkillBarItem,
} from '../model/types';

export interface SkillBarsProps {
  title: string;
  skills: SkillBarItem[];
  masteryThreshold?: number;
  loading?: boolean;
  error?: string | null;
  emptyMessage?: string;
  className?: string;
}

export function SkillBars({
  title,
  skills,
  masteryThreshold = DEFAULT_MASTERY_THRESHOLD,
  loading = false,
  error = null,
  emptyMessage = 'Complete a prediction or lab to assess skills.',
  className,
}: SkillBarsProps) {
  if (loading) {
    return (
      <Card padding="md" className={className}>
        <p className="text-sm text-[var(--tq-text-secondary)]">Loading skills...</p>
      </Card>
    );
  }

  if (error) {
    return <Banner variant="error" title="Could not load skills" description={error} />;
  }

  return (
    <Card padding="md" className={cn('space-y-4', className)}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-base sm:text-lg font-bold text-[var(--tq-text-primary)]">
          {title}
        </h2>
        <span className="font-mono text-xs text-[var(--tq-text-muted)]">
          Assessed mastery
        </span>
      </div>

      {skills.length === 0 ? (
        <p className="text-sm text-[var(--tq-text-secondary)] py-4">{emptyMessage}</p>
      ) : (
        <ul className="space-y-4">
          {skills.map((skill) => {
            const clamped = Math.min(100, Math.max(0, Math.round(skill.percent)));
            const mastered = isSkillMastered(clamped, masteryThreshold);

            return (
              <li key={skill.id} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-semibold text-[var(--tq-text-primary)]">
                    {skill.label}
                  </span>

                  <span className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums shrink-0">
                    {mastered ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[var(--tq-success-text)]">
                        <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Mastered</span>
                      </span>
                    ) : null}
                    <span className="text-[var(--tq-text-muted)]">{clamped}%</span>
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-label={skill.label}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={clamped}
                  className="h-2 w-full overflow-hidden rounded-full bg-[var(--tq-surface-muted)]"
                >
                  <div
                    className={cn(
                      'h-full rounded-full transition-[width] duration-200',
                      mastered ? 'bg-[var(--tq-success)]' : 'bg-[var(--tq-text-primary)]'
                    )}
                    style={{ width: `${clamped}%` }}
                  />
                </div>

                {skill.context ? (
                  <p className="text-xs text-[var(--tq-text-muted)]">{skill.context}</p>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
