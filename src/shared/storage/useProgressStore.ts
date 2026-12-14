import { useCallback, useEffect, useRef, useState } from 'react';
import { IndexedDbProgressStorage, createDefaultProgressRecord } from './indexedDbStorage';
import {
  AttemptRecord,
  LearnerMode,
  LearnerProgressRecord,
  ProgressStorage,
} from './types';

export type StorageLoadStatus = 'loading' | 'ready' | 'error';

const WEEK_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

function currentDayLabel(): string {
  return WEEK_DAYS[new Date().getDay()] ?? 'Mon';
}

export function useProgressStore(storageOverride?: ProgressStorage) {
  const storageRef = useRef<ProgressStorage>(
    storageOverride ?? new IndexedDbProgressStorage()
  );
  const [status, setStatus] = useState<StorageLoadStatus>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [record, setRecord] = useState<LearnerProgressRecord>(createDefaultProgressRecord);
  const recordRef = useRef<LearnerProgressRecord>(record);
  recordRef.current = record;

  const loadFromStorage = useCallback(async () => {
    setStatus('loading');
    setErrorMessage(null);
    try {
      const loaded = await storageRef.current.load();
      recordRef.current = loaded;
      setRecord(loaded);
      setStatus('ready');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not read local progress saved on this device.'
      );
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    void loadFromStorage();
  }, [loadFromStorage]);

  const persistUpdate = useCallback(
    (updater: (prev: LearnerProgressRecord) => LearnerProgressRecord) => {
      const next = updater(recordRef.current);
      recordRef.current = next;
      setRecord(next);
      void storageRef.current.save(next).catch((err) => {
        setErrorMessage(
          err instanceof Error
            ? err.message
            : 'Could not save progress on this device.'
        );
      });
    },
    []
  );

  const setPreferredMode = useCallback(
    (mode: LearnerMode) => {
      void persistUpdate((prev) => ({
        ...prev,
        preferredMode: mode,
      }));
    },
    [persistUpdate]
  );

  const recordAttempt = useCallback(
    (attempt: Omit<AttemptRecord, 'id' | 'timestamp'>, skillId?: string) => {
      const day = currentDayLabel();
      void persistUpdate((prev) => {
        const entry: AttemptRecord = {
          ...attempt,
          id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          timestamp: new Date().toISOString(),
        };
        const nextMastery = { ...prev.skillMastery };
        if (skillId) {
          const prior = nextMastery[skillId] ?? 0;
          nextMastery[skillId] = attempt.isCorrect
            ? Math.min(100, Math.max(prior, 80))
            : Math.max(prior, 35);
        }
        return {
          ...prev,
          attempts: [...prev.attempts, entry],
          skillMastery: nextMastery,
          weeklyCounts: {
            ...prev.weeklyCounts,
            [day]: (prev.weeklyCounts[day] ?? 0) + 1,
          },
        };
      });
    },
    [persistUpdate]
  );

  const completeSession = useCallback(
    (sessionId: string, totalStages: number) => {
      const day = currentDayLabel();
      void persistUpdate((prev) => {
        const completed = prev.completedSessionIds.includes(sessionId)
          ? prev.completedSessionIds
          : [...prev.completedSessionIds, sessionId];
        return {
          ...prev,
          completedSessionIds: completed,
          sessionStageProgress: {
            ...prev.sessionStageProgress,
            [sessionId]: totalStages,
          },
          weeklyCounts: {
            ...prev.weeklyCounts,
            [day]: (prev.weeklyCounts[day] ?? 0) + 1,
          },
        };
      });
    },
    [persistUpdate]
  );

  const setSessionStage = useCallback(
    (sessionId: string, stageNumber: number) => {
      void persistUpdate((prev) => ({
        ...prev,
        sessionStageProgress: {
          ...prev.sessionStageProgress,
          [sessionId]: Math.max(prev.sessionStageProgress[sessionId] ?? 0, stageNumber),
        },
      }));
    },
    [persistUpdate]
  );

  const markScenarioExplored = useCallback(
    (scenarioId: string, skillId?: string) => {
      const day = currentDayLabel();
      void persistUpdate((prev) => {
        const already = prev.exploredScenarioIds.includes(scenarioId);
        const nextMastery = { ...prev.skillMastery };
        if (skillId) {
          nextMastery[skillId] = Math.max(nextMastery[skillId] ?? 0, 50);
        }
        return {
          ...prev,
          exploredScenarioIds: already
            ? prev.exploredScenarioIds
            : [...prev.exploredScenarioIds, scenarioId],
          skillMastery: nextMastery,
          weeklyCounts: already
            ? prev.weeklyCounts
            : {
                ...prev.weeklyCounts,
                [day]: (prev.weeklyCounts[day] ?? 0) + 1,
              },
        };
      });
    },
    [persistUpdate]
  );

  const toggleSavedScenario = useCallback(
    (scenarioId: string) => {
      void persistUpdate((prev) => {
        const saved = prev.savedScenarioIds.includes(scenarioId);
        return {
          ...prev,
          savedScenarioIds: saved
            ? prev.savedScenarioIds.filter((id) => id !== scenarioId)
            : [...prev.savedScenarioIds, scenarioId],
        };
      });
    },
    [persistUpdate]
  );

  const toggleBookmarkTechnology = useCallback(
    (technologyId: string) => {
      void persistUpdate((prev) => {
        const exists = prev.bookmarkedTechnologyIds.includes(technologyId);
        return {
          ...prev,
          bookmarkedTechnologyIds: exists
            ? prev.bookmarkedTechnologyIds.filter((id) => id !== technologyId)
            : [...prev.bookmarkedTechnologyIds, technologyId],
        };
      });
    },
    [persistUpdate]
  );

  const markChallengeSolved = useCallback(
    (challengeId: string, skillId?: string) => {
      const day = currentDayLabel();
      void persistUpdate((prev) => {
        const already = prev.solvedChallengeIds.includes(challengeId);
        const nextMastery = { ...prev.skillMastery };
        if (skillId) {
          nextMastery[skillId] = Math.max(nextMastery[skillId] ?? 0, 85);
        }
        return {
          ...prev,
          solvedChallengeIds: already
            ? prev.solvedChallengeIds
            : [...prev.solvedChallengeIds, challengeId],
          skillMastery: nextMastery,
          weeklyCounts: already
            ? prev.weeklyCounts
            : {
                ...prev.weeklyCounts,
                [day]: (prev.weeklyCounts[day] ?? 0) + 1,
              },
        };
      });
    },
    [persistUpdate]
  );

  const resetProgress = useCallback(async () => {
    try {
      const fresh = await storageRef.current.reset();
      setRecord(fresh);
      setErrorMessage(null);
      setStatus('ready');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to reset progress on this device.'
      );
      setStatus('error');
    }
  }, []);

  const hasPersonalActivity =
    record.completedSessionIds.length > 0 ||
    record.attempts.length > 0 ||
    record.exploredScenarioIds.length > 0 ||
    record.solvedChallengeIds.length > 0;

  return {
    status,
    errorMessage,
    record,
    hasPersonalActivity,
    retryLoad: loadFromStorage,
    setPreferredMode,
    recordAttempt,
    completeSession,
    setSessionStage,
    markScenarioExplored,
    toggleSavedScenario,
    toggleBookmarkTechnology,
    markChallengeSolved,
    resetProgress,
  };
}
