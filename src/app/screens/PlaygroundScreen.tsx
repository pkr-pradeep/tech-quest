import { ContentBundle } from '../../content/schema';
import { StepSimulator } from '../../features/step-simulator';
import { LearnerProgressRecord, StorageLoadStatus } from '../../shared/storage';

export interface PlaygroundScreenProps {
  bundle: ContentBundle;
  initialScenarioId?: string;
  progress: LearnerProgressRecord;
  storageStatus: StorageLoadStatus;
  storageError: string | null;
  onToggleSave: (scenarioId: string) => void;
  onScenarioComplete: (scenarioId: string) => void;
}

export function PlaygroundScreen({
  bundle,
  initialScenarioId,
  progress,
  storageStatus,
  storageError,
  onToggleSave,
  onScenarioComplete,
}: PlaygroundScreenProps) {
  return (
    <StepSimulator
      scenarios={bundle.labScenarios}
      initialScenarioId={initialScenarioId}
      savedScenarioIds={progress.savedScenarioIds}
      loading={storageStatus === 'loading'}
      error={storageStatus === 'error' ? storageError : null}
      onToggleSave={onToggleSave}
      onScenarioComplete={onScenarioComplete}
    />
  );
}
