import { SimulatorScenarioSpec } from '../../features/step-simulator';
import { SessionDefinition } from '../schema';

export const HASHMAP_COLLISION_SCENARIO: SimulatorScenarioSpec = {
  id: 'hashmap-collision',
  kicker: 'JAVA · COLLECTIONS',
  title: 'HashMap bucket collisions',
  tabLabel: 'HashMap collisions',
  codeLines: [
    'map.put("ada", 99);   // hash & 7 = 2',
    'map.put("grace", 95); // hash & 7 = 2',
    'map.get("grace");     // walks bucket 2',
  ],
  assumptions:
    'Uses Java 8+ HashMap bucket array rules with capacity 8 so every slot fits cleanly on screen.',
  analogyLimit:
    'Real Java HashMap defaults to capacity 16 and converts a bucket chain into a red-black tree once it hits 8 entries (when table capacity >= 64).',
  steps: [
    {
      id: 'hm-1',
      label: 'STEP 1 · PLACE FIRST KEY',
      caption: '"ada" masks to index 2 and lands as the head node inside Bucket [2].',
      highlightedCodeLine: 0,
      diagram: {
        id: 'hm-diag-1',
        textAlternative: 'Key ada hashes to bucket 2 and stores value 99.',
        nodes: [
          {
            id: 'k1',
            kind: 'chip',
            title: '"ada"',
            subtitle: 'hash & 7 = 2',
            x: 22,
            y: 50,
            width: 24,
            tone: 'position',
            changed: true,
          },
          {
            id: 'b2',
            kind: 'card',
            title: 'Bucket [2]',
            x: 72,
            y: 50,
            width: 40,
            tone: 'success',
            statusLabel: 'placed',
            fields: [{ label: '"ada"', value: '99', changed: true }],
          },
        ],
        edges: [
          { id: 'e1', fromId: 'k1', toId: 'b2', label: 'index 2', tone: 'position' },
        ],
      },
    },
    {
      id: 'hm-2',
      label: 'STEP 2 · COLLISION AT BUCKET 2',
      caption: '"grace" also masks to index 2. HashMap checks equals("ada") -> false and links a second node.',
      highlightedCodeLine: 1,
      diagram: {
        id: 'hm-diag-2',
        textAlternative: 'Key grace hashes to bucket 2, appending next node grace -> 95 after ada -> 99.',
        nodes: [
          {
            id: 'k2',
            kind: 'chip',
            title: '"grace"',
            subtitle: 'hash & 7 = 2',
            x: 22,
            y: 50,
            width: 24,
            tone: 'position',
          },
          {
            id: 'b2',
            kind: 'card',
            title: 'Bucket [2] chain',
            x: 72,
            y: 50,
            width: 42,
            tone: 'position',
            statusLabel: '2 nodes',
            fields: [
              { label: 'node 1: "ada"', value: '99' },
              { label: 'node 2: "grace"', value: '95', changed: true },
            ],
          },
        ],
        edges: [
          { id: 'e1', fromId: 'k2', toId: 'b2', label: 'collision', tone: 'position' },
        ],
      },
    },
    {
      id: 'hm-3',
      label: 'STEP 3 · WALK CHAIN ON GET',
      caption: 'get("grace") jumps straight to Bucket [2], skips "ada", matches "grace", and returns 95.',
      highlightedCodeLine: 2,
      diagram: {
        id: 'hm-diag-3',
        textAlternative: 'get(grace) inspects Bucket 2 and returns 95 after matching node 2.',
        nodes: [
          {
            id: 'q',
            kind: 'chip',
            title: 'get("grace")',
            subtitle: 'index 2',
            x: 22,
            y: 50,
            width: 26,
            tone: 'position',
          },
          {
            id: 'b2',
            kind: 'card',
            title: 'Bucket [2] match',
            x: 72,
            y: 50,
            width: 42,
            tone: 'success',
            statusLabel: 'found 95',
            fields: [
              { label: '1. "ada".equals', value: 'false' },
              { label: '2. "grace".equals', value: 'true -> 95', changed: true },
            ],
          },
        ],
        edges: [
          { id: 'e1', fromId: 'q', toId: 'b2', label: '2 checks', tone: 'success' },
        ],
      },
    },
  ],
};

export const HASHMAP_COLLISION_SESSION: SessionDefinition = {
  id: 'session-hashmap-internals',
  version: '1.0.0',
  technologyId: 'java',
  title: 'How does HashMap actually work?',
  hookLine: 'Two keys land in one bucket. Which one do you get back?',
  level: 'builder',
  levelLabel: 'Builder',
  minutes: 9,
  totalStages: 5,
  skillId: 'skill-hashing',
  prerequisiteSessionIds: [],
  relatedLabScenarioId: 'hashmap-collision',
  previewDiagram: HASHMAP_COLLISION_SCENARIO.steps[1].diagram,
  prediction: {
    id: 'pred-hashmap-collision',
    kicker: 'PREDICT · 3 OF 5',
    promptSegments: [
      { text: 'Both ' },
      { text: '"ada"', isCodeChip: true },
      { text: ' and ' },
      { text: '"grace"', isCodeChip: true },
      { text: ' land in Bucket 2. What happens on ' },
      { text: 'put("grace", 95)', isCodeChip: true },
      { text: '?' },
    ],
    codeLines: [
      'map.put("ada", 99);   // bucket 2',
      'map.put("grace", 95); // also bucket 2!',
      'Integer score = map.get("ada");',
    ],
    highlightedLine: 1,
    questionHeading: 'Predict what map.get("ada") returns',
    options: [
      { id: 'opt-overwritten', label: '95 — the second key overwrites Bucket 2' },
      { id: 'opt-kept', label: '99 — Bucket 2 stores both nodes and matches by equals()' },
      { id: 'opt-error', label: 'Throws DuplicateHashException' },
    ],
    correctOptionId: 'opt-kept',
    reassuranceText: 'No penalty. Guessing first helps it stick.',
  },
  feedback: {
    correctOptionId: 'opt-kept',
    options: [
      { id: 'opt-overwritten', label: '95 — the second key overwrites Bucket 2' },
      { id: 'opt-kept', label: '99 — Bucket 2 stores both nodes and matches by equals()' },
      { id: 'opt-error', label: 'Throws DuplicateHashException' },
    ],
    actualOutcome: 'map.get("ada") returns 99 because HashMap keeps both entries in Bucket 2.',
    rightReason: 'Different keys with matching bucket indices are chained and distinguished via equals().',
    misconceptionLabel: 'Hash collision vs key equality',
    explanation:
      'HashMap only overwrites an entry when key.equals(existingKey) is true. When two unequal keys share a bucket index, HashMap chains them (or treeifies long buckets in Java 8+).',
  },
};
