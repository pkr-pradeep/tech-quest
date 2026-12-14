import { FlaskConical, ArrowRight } from 'lucide-react';
import { Banner, Button, Card, StatusIcon } from '../../../shared/design-system';
import { cn } from '../../../shared/utilities/cn';
import {
  AnswerFeedbackData,
  evaluateAnswerFeedback,
} from '../model/types';

export interface AnswerFeedbackProps {
  data: AnswerFeedbackData;
  onReplayInLab?: () => void;
  onContinue: () => void;
  continueLabel?: string;
}

export function AnswerFeedback({
  data,
  onReplayInLab,
  onContinue,
  continueLabel = 'Continue',
}: AnswerFeedbackProps) {
  const evaluation = evaluateAnswerFeedback(data);

  return (
    <section aria-label="Answer feedback" className="space-y-5">
      <Banner
        role="alert"
        variant={evaluation.isCorrect ? 'success' : 'error'}
        title={evaluation.bannerTitle}
        description={evaluation.bannerDescription}
      />

      {/* Option rows in result state */}
      <div className="space-y-2.5">
        {data.options.map((option) => {
          const isSelected = option.id === data.selectedOptionId;
          const isCorrect = option.id === data.correctOptionId;
          const isWrongGuess = isSelected && !isCorrect;

          return (
            <div
              key={option.id}
              className={cn(
                'flex items-center justify-between gap-3 rounded-[var(--tq-radius-row)] border-[1.5px] px-4 py-3 min-h-[56px]',
                isCorrect &&
                  'bg-[var(--tq-success-tint)] border-[var(--tq-success)] text-[var(--tq-success-text)]',
                isWrongGuess &&
                  'bg-[var(--tq-error-tint)] border-[var(--tq-error)] text-[var(--tq-error-text)]',
                !isCorrect &&
                  !isWrongGuess &&
                  'bg-[var(--tq-surface)] border-[var(--tq-outline-card)] text-[var(--tq-text-secondary)]'
              )}
            >
              <div className="flex items-center gap-3 min-w-0">
                {isCorrect ? (
                  <StatusIcon state="done" label="Correct option" />
                ) : isWrongGuess ? (
                  <StatusIcon state="error" label="Your wrong guess" />
                ) : (
                  <span
                    aria-hidden="true"
                    className="h-7 w-7 shrink-0 rounded-full border-[1.5px] border-[var(--tq-divider)] bg-[var(--tq-surface)]"
                  />
                )}
                <span className="text-sm sm:text-base font-medium leading-snug">
                  {option.label}
                </span>
              </div>

              {isCorrect ? (
                <span className="font-mono text-xs font-semibold shrink-0">Correct</span>
              ) : isWrongGuess ? (
                <span className="font-mono text-xs font-semibold shrink-0">Your guess</span>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Why card naming the misconception */}
      <Card padding="md" className="space-y-1.5">
        <p className="font-mono text-xs font-semibold uppercase tracking-wide text-[var(--tq-text-muted)]">
          Why · {data.misconceptionLabel}
        </p>
        <p className="text-sm sm:text-base text-[var(--tq-text-primary)] leading-relaxed">
          {data.explanation}
        </p>
      </Card>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        {onReplayInLab ? (
          <Button variant="secondary" onClick={onReplayInLab} className="sm:flex-1">
            <FlaskConical className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Replay it in the Lab</span>
          </Button>
        ) : null}
        <Button variant="primary" onClick={onContinue} className="sm:flex-1">
          <span>{continueLabel}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}
