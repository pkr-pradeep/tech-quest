import { KeyboardEvent, useEffect, useMemo, useReducer, useRef } from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  Banner,
  Button,
  Card,
  CodeBlock,
  SegmentedControl,
  StageProgress,
} from '../../../shared/design-system';
import { useReducedMotion } from '../../../shared/hooks/useReducedMotion';
import { DiagramStage } from '../../diagram-stage';
import {
  createInitialSimulatorState,
  SimulatorScenarioSpec,
  simulatorReducer,
  validateSimulatorScenarios,
} from '../model/simulatorMachine';

export interface StepSimulatorProps {
  scenarios: SimulatorScenarioSpec[];
  initialScenarioId?: string;
  savedScenarioIds?: string[];
  loading?: boolean;
  error?: string | null;
  onToggleSave?: (scenarioId: string) => void;
  onScenarioComplete?: (scenarioId: string) => void;
}

export function StepSimulator({
  scenarios,
  initialScenarioId,
  savedScenarioIds = [],
  loading = false,
  error = null,
  onToggleSave,
  onScenarioComplete,
}: StepSimulatorProps) {
  const reducedMotion = useReducedMotion();
  const validation = useMemo(() => validateSimulatorScenarios(scenarios), [scenarios]);

  const firstScenarioId = scenarios[0]?.id ?? '';
  const resolvedInitialId =
    initialScenarioId && scenarios.some((s) => s.id === initialScenarioId)
      ? initialScenarioId
      : firstScenarioId;

  const [state, dispatch] = useReducer(
    simulatorReducer,
    resolvedInitialId,
    createInitialSimulatorState
  );

  useEffect(() => {
    if (
      initialScenarioId &&
      scenarios.some((s) => s.id === initialScenarioId) &&
      state.scenarioId !== initialScenarioId
    ) {
      dispatch({ type: 'SELECT_SCENARIO', scenarioId: initialScenarioId });
    }
  }, [initialScenarioId, scenarios, state.scenarioId]);

  const activeScenario = useMemo(
    () => scenarios.find((s) => s.id === state.scenarioId) ?? scenarios[0],
    [scenarios, state.scenarioId]
  );

  const steps = activeScenario?.steps ?? [];
  const currentStep = steps[state.stepIndex] ?? steps[0];
  const isFirst = state.stepIndex === 0;
  const isLast = state.stepIndex >= steps.length - 1;
  const isSaved = activeScenario ? savedScenarioIds.includes(activeScenario.id) : false;

  useEffect(() => {
    if (!state.isPlaying || steps.length <= 1) {
      return;
    }
    if (state.stepIndex >= steps.length - 1) {
      dispatch({ type: 'STOP_PLAY' });
      return;
    }
    const interval = reducedMotion ? 1600 : 1800;
    const timer = window.setTimeout(() => {
      dispatch({ type: 'NEXT_STEP', stepCount: steps.length });
    }, interval);
    return () => window.clearTimeout(timer);
  }, [state.isPlaying, state.stepIndex, steps.length, reducedMotion]);

  const onScenarioCompleteRef = useRef(onScenarioComplete);
  onScenarioCompleteRef.current = onScenarioComplete;
  const completedScenarioRef = useRef<string | null>(null);

  useEffect(() => {
    completedScenarioRef.current = null;
  }, [activeScenario?.id]);

  useEffect(() => {
    if (
      activeScenario &&
      steps.length > 0 &&
      isLast &&
      completedScenarioRef.current !== activeScenario.id
    ) {
      completedScenarioRef.current = activeScenario.id;
      onScenarioCompleteRef.current?.(activeScenario.id);
    }
  }, [activeScenario, steps.length, isLast]);

  if (loading) {
    return (
      <Card padding="lg">
        <p className="text-sm text-[var(--tq-text-secondary)]">Loading interactive lab...</p>
      </Card>
    );
  }

  if (error) {
    return <Banner variant="error" title="Unable to load lab" description={error} />;
  }

  if (!validation.ok || !activeScenario || !currentStep) {
    return (
      <Banner
        variant="error"
        title="Invalid simulation configuration"
        description={validation.errors[0] ?? 'No scenario steps available.'}
      />
    );
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      dispatch({ type: 'NEXT_STEP', stepCount: steps.length });
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      dispatch({ type: 'PREV_STEP' });
    }
  };

  return (
    <section
      aria-label={activeScenario.title}
      onKeyDown={handleKeyDown}
      className="space-y-5"
    >
      {/* Header: mono kicker, H1 scenario name, Save */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--tq-text-secondary)]">
            {activeScenario.kicker}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--tq-text-primary)]">
            {activeScenario.title}
          </h1>
        </div>

        {onToggleSave ? (
          <Button
            variant="secondary"
            onClick={() => onToggleSave(activeScenario.id)}
            aria-pressed={isSaved}
          >
            <Bookmark
              className="w-4 h-4 shrink-0"
              fill={isSaved ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            <span>{isSaved ? 'Saved' : 'Save'}</span>
          </Button>
        ) : null}
      </div>

      {/* Scenario Switcher */}
      {scenarios.length > 1 ? (
        <SegmentedControl
          ariaLabel="Choose lab scenario"
          options={scenarios.map((s) => ({ value: s.id, label: s.tabLabel }))}
          value={activeScenario.id}
          onChange={(scenarioId) => dispatch({ type: 'SELECT_SCENARIO', scenarioId })}
        />
      ) : null}

      {/* Diagram + Code side by side on desktop (ui-design.md section 8) */}
      <div
        className={
          activeScenario.codeLines && activeScenario.codeLines.length > 0
            ? 'grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch'
            : 'grid grid-cols-1 gap-4'
        }
      >
        <div
          className={
            activeScenario.codeLines && activeScenario.codeLines.length > 0
              ? 'lg:col-span-7 flex flex-col'
              : ''
          }
        >
          <DiagramStage model={currentStep.diagram} className="flex-1" />
        </div>

        {activeScenario.codeLines && activeScenario.codeLines.length > 0 ? (
          <div className="lg:col-span-5 flex flex-col">
            <CodeBlock
              lines={activeScenario.codeLines}
              highlightedLine={currentStep.highlightedCodeLine}
              ariaLabel={`${activeScenario.title} code trace`}
              className="flex-1"
            />
          </div>
        ) : null}
      </div>

      {/* Controls + StageProgress */}
      <Card padding="md" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="icon"
              onClick={() => dispatch({ type: 'RESET' })}
              aria-label="Reset simulation"
              title="Reset"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </Button>

            <Button
              variant="icon"
              onClick={() => dispatch({ type: 'PREV_STEP' })}
              disabled={isFirst}
              aria-label="Previous step"
              title="Previous step"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </Button>

            <Button
              variant="primary"
              onClick={() =>
                dispatch({ type: 'TOGGLE_PLAY', stepCount: steps.length })
              }
              className="px-6"
            >
              {state.isPlaying ? (
                <>
                  <Pause className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{isLast ? 'Replay' : 'Play'}</span>
                </>
              )}
            </Button>

            <Button
              variant="icon"
              onClick={() =>
                dispatch({ type: 'NEXT_STEP', stepCount: steps.length })
              }
              disabled={isLast}
              aria-label="Next step"
              title="Next step"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>

          <span className="font-mono text-sm font-semibold tabular-nums text-[var(--tq-text-primary)]">
            {state.stepIndex + 1} / {steps.length}
          </span>
        </div>

        <StageProgress
          total={steps.length}
          current={state.stepIndex + 1}
          label="Simulation step progress"
        />

        {/* Caption Card on surface-muted with aria-live announcements */}
        <div
          aria-live="polite"
          className="rounded-[var(--tq-radius-row)] bg-[var(--tq-surface-muted)] px-4 py-3 space-y-1"
        >
          <p className="font-mono text-xs font-semibold text-[var(--tq-text-secondary)]">
            {currentStep.label}
          </p>
          <p className="text-sm sm:text-base text-[var(--tq-text-primary)] leading-relaxed">
            {currentStep.caption}
          </p>
        </div>
      </Card>

      {/* Honest Simulation Assumptions & Analogy Boundary Footer */}
      <footer className="space-y-1 text-xs text-[var(--tq-text-secondary)] px-1">
        <p>
          <span className="font-semibold text-[var(--tq-text-primary)]">Simulation scope: </span>
          {activeScenario.assumptions}
        </p>
        <p>
          <span className="font-semibold text-[var(--tq-text-primary)]">Where the analogy stops: </span>
          {activeScenario.analogyLimit}
        </p>
      </footer>
    </section>
  );
}
