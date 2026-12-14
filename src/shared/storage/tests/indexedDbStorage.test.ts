import { describe, expect, it } from 'vitest';
import {
  IndexedDbProgressStorage,
  createDefaultProgressRecord,
} from '../indexedDbStorage';
import { PROGRESS_SCHEMA_VERSION } from '../types';

describe('IndexedDbProgressStorage', () => {
  it('loads default schema-versioned record when empty and persists updates across instances', async () => {
    const storageA = new IndexedDbProgressStorage();
    const initial = await storageA.load();
    expect(initial.schemaVersion).toBe(PROGRESS_SCHEMA_VERSION);
    expect(initial.completedSessionIds).toEqual([]);

    await storageA.save({
      ...initial,
      completedSessionIds: ['java-memory'],
      exploredScenarioIds: ['java-aliasing'],
    });

    const storageB = new IndexedDbProgressStorage();
    const reloaded = await storageB.load();
    expect(reloaded.completedSessionIds).toEqual(['java-memory']);
    expect(reloaded.exploredScenarioIds).toEqual(['java-aliasing']);
  });

  it('resets local learner data cleanly', async () => {
    const storage = new IndexedDbProgressStorage();
    const base = createDefaultProgressRecord();
    await storage.save({ ...base, solvedChallengeIds: ['find-hashmap-bug'] });

    const reset = await storage.reset();
    expect(reset.solvedChallengeIds).toEqual([]);
    const reloaded = await storage.load();
    expect(reloaded.solvedChallengeIds).toEqual([]);
  });

  it('throws a descriptive error when IndexedDB is unavailable', async () => {
    const unavailableStorage = new IndexedDbProgressStorage(null);
    await expect(unavailableStorage.load()).rejects.toThrow(/unavailable/i);
  });
});
