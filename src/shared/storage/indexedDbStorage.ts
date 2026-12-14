import {
  LearnerProgressRecord,
  PROGRESS_SCHEMA_VERSION,
  ProgressStorage,
} from './types';

const DB_NAME = 'techquest_local_db';
const DB_VERSION = 1;
const STORE_NAME = 'learner_progress';
const ACTIVE_KEY = 'active_learner';

function generateDeviceId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `device-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createDefaultProgressRecord(): LearnerProgressRecord {
  return {
    schemaVersion: PROGRESS_SCHEMA_VERSION,
    deviceId: generateDeviceId(),
    preferredMode: 'builder',
    completedSessionIds: [],
    sessionStageProgress: {},
    attempts: [],
    exploredScenarioIds: [],
    savedScenarioIds: [],
    bookmarkedTechnologyIds: ['java'],
    solvedChallengeIds: [],
    skillMastery: {},
    weeklyCounts: {
      Mon: 0,
      Tue: 0,
      Wed: 0,
      Thu: 0,
      Fri: 0,
      Sat: 0,
      Sun: 0,
    },
    updatedAt: new Date().toISOString(),
    syncCursor: null,
  };
}

function normalizeRecord(raw: unknown): LearnerProgressRecord {
  const defaults = createDefaultProgressRecord();
  if (!raw || typeof raw !== 'object') {
    return defaults;
  }
  const candidate = raw as Partial<LearnerProgressRecord>;
  if (candidate.schemaVersion !== PROGRESS_SCHEMA_VERSION) {
    return defaults;
  }
  return {
    ...defaults,
    ...candidate,
    completedSessionIds: Array.isArray(candidate.completedSessionIds)
      ? candidate.completedSessionIds
      : [],
    sessionStageProgress:
      candidate.sessionStageProgress && typeof candidate.sessionStageProgress === 'object'
        ? candidate.sessionStageProgress
        : {},
    attempts: Array.isArray(candidate.attempts) ? candidate.attempts : [],
    exploredScenarioIds: Array.isArray(candidate.exploredScenarioIds)
      ? candidate.exploredScenarioIds
      : [],
    savedScenarioIds: Array.isArray(candidate.savedScenarioIds)
      ? candidate.savedScenarioIds
      : [],
    bookmarkedTechnologyIds: Array.isArray(candidate.bookmarkedTechnologyIds)
      ? candidate.bookmarkedTechnologyIds
      : defaults.bookmarkedTechnologyIds,
    solvedChallengeIds: Array.isArray(candidate.solvedChallengeIds)
      ? candidate.solvedChallengeIds
      : [],
    skillMastery:
      candidate.skillMastery && typeof candidate.skillMastery === 'object'
        ? candidate.skillMastery
        : {},
    weeklyCounts:
      candidate.weeklyCounts && typeof candidate.weeklyCounts === 'object'
        ? { ...defaults.weeklyCounts, ...candidate.weeklyCounts }
        : defaults.weeklyCounts,
  };
}

function openDatabase(factory: IDBFactory): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = factory.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error('Unable to open local IndexedDB database.'));
  });
}

export class IndexedDbProgressStorage implements ProgressStorage {
  private readonly idbFactory: IDBFactory | null;

  constructor(idbFactory?: IDBFactory | null) {
    if (idbFactory !== undefined) {
      this.idbFactory = idbFactory;
    } else if (typeof window !== 'undefined' && 'indexedDB' in window) {
      this.idbFactory = window.indexedDB;
    } else if (typeof indexedDB !== 'undefined') {
      this.idbFactory = indexedDB;
    } else {
      this.idbFactory = null;
    }
  }

  private requireFactory(): IDBFactory {
    if (!this.idbFactory) {
      throw new Error('Local browser storage (IndexedDB) is unavailable in this environment.');
    }
    return this.idbFactory;
  }

  async load(): Promise<LearnerProgressRecord> {
    const factory = this.requireFactory();
    const db = await openDatabase(factory);
    try {
      return await new Promise<LearnerProgressRecord>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(ACTIVE_KEY);
        req.onsuccess = () => {
          resolve(normalizeRecord(req.result));
        };
        req.onerror = () =>
          reject(req.error ?? new Error('Failed to read saved progress from this device.'));
      });
    } finally {
      db.close();
    }
  }

  async save(record: LearnerProgressRecord): Promise<void> {
    const factory = this.requireFactory();
    const db = await openDatabase(factory);
    const nextRecord: LearnerProgressRecord = {
      ...record,
      schemaVersion: PROGRESS_SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
    };
    try {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.put(nextRecord, ACTIVE_KEY);
        req.onsuccess = () => resolve();
        req.onerror = () =>
          reject(req.error ?? new Error('Failed to save progress on this device.'));
      });
    } finally {
      db.close();
    }
  }

  async reset(): Promise<LearnerProgressRecord> {
    const fresh = createDefaultProgressRecord();
    fresh.bookmarkedTechnologyIds = [];
    await this.save(fresh);
    return fresh;
  }
}
