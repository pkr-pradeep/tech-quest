export type AppDestination = 'home' | 'explore' | 'lab' | 'challenges' | 'progress';

export type LearnerMode = 'explorer' | 'builder' | 'architect';

export const PROGRESS_SCHEMA_VERSION = 1 as const;

export interface AttemptRecord {
  id: string;
  stageId: string;
  selectedOptionId: string;
  isCorrect: boolean;
  timestamp: string;
}

export interface DailyActivityCount {
  day: string;
  count: number;
}

export interface LearnerProgressRecord {
  schemaVersion: typeof PROGRESS_SCHEMA_VERSION;
  deviceId: string;
  preferredMode: LearnerMode;
  completedSessionIds: string[];
  /** Map of sessionId -> highest completed stage index (1-based) */
  sessionStageProgress: Record<string, number>;
  attempts: AttemptRecord[];
  exploredScenarioIds: string[];
  savedScenarioIds: string[];
  bookmarkedTechnologyIds: string[];
  solvedChallengeIds: string[];
  /** Assessed mastery percentages (0-100) keyed by skill id */
  skillMastery: Record<string, number>;
  /** Recorded interactions on this device across Mon-Sun */
  weeklyCounts: Record<string, number>;
  updatedAt: string;
  /** Reserved cursor for optional future cloud synchronization */
  syncCursor: string | null;
}

export interface ProgressStorage {
  load(): Promise<LearnerProgressRecord>;
  save(record: LearnerProgressRecord): Promise<void>;
  reset(): Promise<LearnerProgressRecord>;
}
