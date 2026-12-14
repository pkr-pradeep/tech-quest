import { useMemo, useState } from 'react';
import { ContentBundle } from '../../content/schema';
import { AnswerFeedback } from '../../features/answer-feedback';
import { PredictionStage } from '../../features/prediction-stage';
import { SegmentedControl } from '../../shared/design-system';
import { LearnerProgressRecord } from '../../shared/storage';

export interface ChallengesScreenProps {
  bundle: ContentBundle;
  progress: LearnerProgressRecord;
  onChallengeSolved: (challengeId: string, skillId: string) => void;
  onRecordAttempt: (
    stageId: string,
    selectedOptionId: string,
    isCorrect: boolean,
    skillId: string
  ) => void;
  onOpenLab: (scenarioId?: string) => void;
}

export function ChallengesScreen({
  bundle,
  progress,
  onChallengeSolved,
  onRecordAttempt,
  onOpenLab,
}: ChallengesScreenProps) {
  const [selectedId, setSelectedId] = useState<string>(
    bundle.challenges[0]?.id ?? ''
  );
  const [submittedByChallenge, setSubmittedByChallenge] = useState<
    Record<string, string | null>
  >({});

  const activeChallenge = useMemo(
    () =>
      bundle.challenges.find((c) => c.id === selectedId) ?? bundle.challenges[0],
    [bundle.challenges, selectedId]
  );

  const selectedOptionId = activeChallenge
    ? (submittedByChallenge[activeChallenge.id] ?? null)
    : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div className="space-y-1">
          <p className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--tq-text-secondary)]">
            ENGINEERING SCENARIOS
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--tq-text-primary)]">
            Challenges
          </h1>
        </div>
        <span className="font-mono text-xs text-[var(--tq-text-secondary)] tabular-nums">
          {progress.solvedChallengeIds.length} of {bundle.challenges.length} solved on this device
        </span>
      </div>

      <SegmentedControl
        ariaLabel="Choose engineering challenge"
        options={bundle.challenges.map((c) => ({ value: c.id, label: c.title }))}
        value={activeChallenge?.id ?? ''}
        onChange={setSelectedId}
      />

      {activeChallenge ? (
        !selectedOptionId ? (
          <PredictionStage
            key={activeChallenge.id}
            data={activeChallenge.prediction}
            onSubmit={(optionId) => {
              setSubmittedByChallenge((prev) => ({
                ...prev,
                [activeChallenge.id]: optionId,
              }));
              const isCorrect =
                optionId === activeChallenge.prediction.correctOptionId;
              onRecordAttempt(
                activeChallenge.prediction.id,
                optionId,
                isCorrect,
                activeChallenge.skillId
              );
              if (isCorrect) {
                onChallengeSolved(activeChallenge.id, activeChallenge.skillId);
              }
            }}
          />
        ) : (
          <AnswerFeedback
            data={{
              ...activeChallenge.feedback,
              selectedOptionId,
            }}
            onReplayInLab={
              activeChallenge.relatedLabScenarioId
                ? () => onOpenLab(activeChallenge.relatedLabScenarioId)
                : undefined
            }
            continueLabel="Try again"
            onContinue={() =>
              setSubmittedByChallenge((prev) => ({
                ...prev,
                [activeChallenge.id]: null,
              }))
            }
          />
        )
      ) : null}
    </div>
  );
}
