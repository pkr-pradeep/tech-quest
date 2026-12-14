import { describe, expect, it } from 'vitest';
import { validateContentBundle } from '../schema';
import { TECHQUEST_CONTENT_BUNDLE } from '../packs/catalogPack';

describe('ContentBundle schema validation', () => {
  it('validates the full TechQuest MVP bundle including both demo packs', () => {
    const res = validateContentBundle(TECHQUEST_CONTENT_BUNDLE);
    expect(res.ok).toBe(true);
    expect(res.errors).toEqual([]);
    expect(res.data?.labScenarios.map((s) => s.id)).toEqual([
      'java-aliasing',
      'hashmap-collision',
    ]);
  });

  it('fails visibly with explicit errors when content is malformed', () => {
    const malformed = {
      schemaVersion: '',
      sessions: [{ id: 'broken' }],
      labScenarios: [],
      challenges: [],
    };
    const res = validateContentBundle(malformed);
    expect(res.ok).toBe(false);
    expect(res.errors.length).toBeGreaterThan(0);
  });
});
