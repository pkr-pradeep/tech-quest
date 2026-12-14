import { ContentBundle, SessionDefinition } from '../../content/schema';
import { ContinueCard, ContinueCardData } from '../../features/continue-card';
import { PathList, PathRowItem, PathRowStatus } from '../../features/path-list';
import { LearnerProgressRecord, StorageLoadStatus } from '../../shared/storage';

export interface HomeScreenProps {
  bundle: ContentBundle;
  progress: LearnerProgressRecord;
  storageStatus: StorageLoadStatus;
  storageError: string | null;
  onRetryStorage: () => void;
  onStartSession: (sessionId: string) => void;
  onOpenChallenges: () => void;
}

function resolveSessionStatus(
  session: SessionDefinition,
  completedIds: string[],
  currentSessionId: string | null
): PathRowStatus {
  if (completedIds.includes(session.id)) {
    return 'done';
  }
  const missingPrereqs = session.prerequisiteSessionIds.some(
    (prereqId) => !completedIds.includes(prereqId)
  );
  if (missingPrereqs) {
    return 'locked';
  }
  if (currentSessionId === session.id) {
    return 'current';
  }
  return 'upcoming';
}

export function HomeScreen({
  bundle,
  progress,
  storageStatus,
  storageError,
  onRetryStorage,
  onStartSession,
  onOpenChallenges,
}: HomeScreenProps) {
  const completed = progress.completedSessionIds;
  const unlockedSessions = bundle.sessions.filter((s) =>
    s.prerequisiteSessionIds.every((id) => completed.includes(id))
  );

  // Choose active session: prefer matching mode among incomplete unlocked sessions, else first incomplete
  const activeSession =
    unlockedSessions.find(
      (s) => !completed.includes(s.id) && s.level === progress.preferredMode
    ) ??
    unlockedSessions.find((s) => !completed.includes(s.id)) ??
    bundle.sessions[0];

  const allCompleted = bundle.sessions.every((s) => completed.includes(s.id));
  const hasAnyStarted =
    completed.length > 0 || Object.keys(progress.sessionStageProgress).length > 0;

  const completedStagesForActive = activeSession
    ? (progress.sessionStageProgress[activeSession.id] ?? 0)
    : 0;

  const continueData: ContinueCardData | null = activeSession
    ? {
        sessionId: activeSession.id,
        kicker: `JAVA PATH · ${activeSession.levelLabel.toUpperCase()}`,
        title: activeSession.title,
        hookLine: activeSession.hookLine,
        completedStages: completedStagesForActive,
        totalStages: activeSession.totalStages,
        minutesLeft: activeSession.minutes,
        visualModel: activeSession.previewDiagram,
        isStarted: hasAnyStarted,
        isPathComplete: allCompleted,
        completeCtaLabel: 'Try a challenge',
      }
    : null;

  const pathItems: PathRowItem[] = bundle.sessions.map((session) => {
    const status = resolveSessionStatus(
      session,
      completed,
      activeSession?.id ?? null
    );
    const statusText =
      status === 'done'
        ? 'Completed'
        : status === 'current'
          ? 'Next up'
          : status === 'locked'
            ? 'Locked'
            : 'Ready';

    return {
      id: session.id,
      title: session.title,
      levelLabel: session.levelLabel,
      minutes: session.minutes,
      status,
      statusText,
      lockReason: session.lockReason,
    };
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-6">
        <ContinueCard
          data={continueData}
          loading={storageStatus === 'loading'}
          error={storageStatus === 'error' ? storageError : null}
          onRetry={onRetryStorage}
          onPrimaryAction={(sessionId, isPathComplete) => {
            if (isPathComplete) {
              onOpenChallenges();
            } else {
              onStartSession(sessionId);
            }
          }}
        />
      </div>

      <div className="lg:col-span-6">
        <PathList
          heading="Java learning path"
          items={pathItems}
          loading={storageStatus === 'loading'}
          error={storageStatus === 'error' ? storageError : null}
          onSelectItem={(item) => onStartSession(item.id)}
        />
      </div>
    </div>
  );
}
