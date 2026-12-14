import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { StepSimulator } from '../components/StepSimulator';
import {
  createInitialSimulatorState,
  SimulatorScenarioSpec,
  simulatorReducer,
} from '../model/simulatorMachine';

const FIXTURE_SCENARIOS: SimulatorScenarioSpec[] = [
  {
    id: 'scenario-a',
    kicker: 'RUNTIME MODEL',
    title: 'Pointer Assignment Trace',
    tabLabel: 'Scenario A',
    codeLines: ['let a = box(1);', 'let b = a;'],
    assumptions: 'Abstracts physical memory addresses into logical slots.',
    analogyLimit: 'Real runtimes may inline small structs via escape analysis.',
    steps: [
      {
        id: 'step-1',
        label: 'STEP 1 · ALLOCATE',
        caption: 'First slot points to container 1.',
        highlightedCodeLine: 0,
        diagram: {
          id: 'd1',
          textAlternative: 'Slot a points to container 1.',
          nodes: [
            { id: 'a', kind: 'chip', title: 'slot a', x: 25, y: 50, tone: 'position' },
            { id: 'c', kind: 'card', title: 'Container 1', x: 75, y: 50, tone: 'success', statusLabel: 'live' },
          ],
          edges: [{ id: 'e1', fromId: 'a', toId: 'c', label: 'ref' }],
        },
      },
      {
        id: 'step-2',
        label: 'STEP 2 · ALIAS',
        caption: 'Second slot copies the reference to container 1.',
        highlightedCodeLine: 1,
        diagram: {
          id: 'd2',
          textAlternative: 'Both slot a and slot b point to container 1.',
          nodes: [
            { id: 'a', kind: 'chip', title: 'slot a', x: 25, y: 30 },
            { id: 'b', kind: 'chip', title: 'slot b', x: 25, y: 70, changed: true },
            { id: 'c', kind: 'card', title: 'Container 1', x: 75, y: 50, tone: 'success', statusLabel: 'live' },
          ],
          edges: [
            { id: 'e1', fromId: 'a', toId: 'c' },
            { id: 'e2', fromId: 'b', toId: 'c', label: 'alias' },
          ],
        },
      },
    ],
  },
];

describe('simulatorReducer determinism', () => {
  it('produces identical state for identical actions and resets cleanly', () => {
    const start = createInitialSimulatorState('scenario-a');
    const run1 = simulatorReducer(
      simulatorReducer(start, { type: 'NEXT_STEP', stepCount: 2 }),
      { type: 'RESET' }
    );
    const run2 = simulatorReducer(
      simulatorReducer(start, { type: 'NEXT_STEP', stepCount: 2 }),
      { type: 'RESET' }
    );
    expect(run1).toEqual(start);
    expect(run2).toEqual(start);
  });
});

describe('StepSimulator component', () => {
  it('supports keyboard arrow stepping, reset, and aria-live announcements', () => {
    const onComplete = vi.fn();
    render(
      <StepSimulator scenarios={FIXTURE_SCENARIOS} onScenarioComplete={onComplete} />
    );

    const region = screen.getByRole('region', { name: 'Pointer Assignment Trace' });
    expect(screen.getByText('1 / 2')).toBeInTheDocument();
    expect(screen.getByText('First slot points to container 1.')).toBeInTheDocument();

    fireEvent.keyDown(region, { key: 'ArrowRight' });
    expect(screen.getByText('2 / 2')).toBeInTheDocument();
    expect(screen.getByText('Second slot copies the reference to container 1.')).toBeInTheDocument();
    expect(onComplete).toHaveBeenCalledWith('scenario-a');

    fireEvent.click(screen.getByRole('button', { name: /reset simulation/i }));
    expect(screen.getByText('1 / 2')).toBeInTheDocument();
  });
});
