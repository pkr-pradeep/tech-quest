import { useState } from 'react';
import { X } from 'lucide-react';
import { SessionDefinition } from '../../content/schema';
import { AnswerFeedback } from '../../features/answer-feedback';
import { PredictionStage } from '../../features/prediction-stage';
import { Button, StageProgress } from '../../shared/design-system';

export interface SessionScreenProps {
  session: SessionDefinition;
  onClose: () => void;
  onRecordAttempt: (
    stageId: string,
    selectedOptionId: string,
    isCorrect: boolean,
    skillId: string
  ) => void;
  onCompleteSession: (sessionId: string, totalStages: number) => void;
  onReplayInLab: (scenarioId?: string) => void;
}

export function SessionScreen({
  session,
  onClose,
  onRecordAttempt,
  onCompleteSession,
  onReplayInLab,
}: SessionScreenProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const stageIndex = selectedOptionId ? 3 : 2;

  return (
    <div className="space-y-6">
      {/* Top Close + StageProgress bar */}
      <div className="flex items-center gap-3">
        <Button
          variant="icon"
          onClick={onClose}
          aria-label="Close session"
          title="Close session"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </Button>

        <StageProgress
          total={session.totalStages}
          current={stageIndex}
          label={`${session.title} progress`}
        />
      </div>

      {!selectedOptionId ? (
        <PredictionStage
          data={session.prediction}
          onSubmit={(optionId) => {
            setSelectedOptionId(optionId);
            const isCorrect = optionId === session.prediction.correctOptionId;
            onRecordAttempt(
              session.prediction.id,
              optionId,
              isCorrect,
              session.skillId
            );
          }}
        />
      ) : (
        <AnswerFeedback
          data={{
            ...session.feedback,
            selectedOptionId,
          }}
          onReplayInLab={
            session.relatedLabScenarioId
              ? () => onReplayInLab(session.relatedLabScenarioId)
              : undefined
          }
          onContinue={() => {
            onCompleteSession(session.id, session.totalStages);
            onClose();
          }}
        />
      )}
    </div>
  );
}
