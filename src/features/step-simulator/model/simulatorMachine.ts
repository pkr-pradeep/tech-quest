import { DiagramModel, validateDiagramModel, ValidationResult } from '../../diagram-stage';

export interface SimulatorStepSpec {
  id: string;
  label: string;
  caption: string;
  diagram: DiagramModel;
  highlightedCodeLine?: number;
}

export interface SimulatorScenarioSpec {
  id: string;
  kicker: string;
  title: string;
  tabLabel: string;
  codeLines?: string[];
  steps: SimulatorStepSpec[];
  assumptions: string;
  analogyLimit: string;
}

export interface SimulatorState {
  scenarioId: string;
  stepIndex: number;
  isPlaying: boolean;
}

export type SimulatorAction =
  | { type: 'SELECT_SCENARIO'; scenarioId: string }
  | { type: 'NEXT_STEP'; stepCount: number }
  | { type: 'PREV_STEP' }
  | { type: 'RESET' }
  | { type: 'TOGGLE_PLAY'; stepCount: number }
  | { type: 'STOP_PLAY' };

export function createInitialSimulatorState(scenarioId: string): SimulatorState {
  return {
    scenarioId,
    stepIndex: 0,
    isPlaying: false,
  };
}

export function simulatorReducer(
  state: SimulatorState,
  action: SimulatorAction
): SimulatorState {
  switch (action.type) {
    case 'SELECT_SCENARIO':
      return {
        scenarioId: action.scenarioId,
        stepIndex: 0,
        isPlaying: false,
      };
    case 'NEXT_STEP': {
      const maxIndex = Math.max(0, action.stepCount - 1);
      const nextIndex = Math.min(state.stepIndex + 1, maxIndex);
      return {
        ...state,
        stepIndex: nextIndex,
        isPlaying: nextIndex >= maxIndex ? false : state.isPlaying,
      };
    }
    case 'PREV_STEP':
      return {
        ...state,
        stepIndex: Math.max(0, state.stepIndex - 1),
        isPlaying: false,
      };
    case 'RESET':
      return {
        ...state,
        stepIndex: 0,
        isPlaying: false,
      };
    case 'TOGGLE_PLAY': {
      const maxIndex = Math.max(0, action.stepCount - 1);
      if (state.stepIndex >= maxIndex) {
        return {
          ...state,
          stepIndex: 0,
          isPlaying: maxIndex > 0,
        };
      }
      return {
        ...state,
        isPlaying: !state.isPlaying,
      };
    }
    case 'STOP_PLAY':
      return {
        ...state,
        isPlaying: false,
      };
    default:
      return state;
  }
}

export function validateSimulatorScenarios(
  input: unknown
): ValidationResult<SimulatorScenarioSpec[]> {
  if (!Array.isArray(input) || input.length === 0) {
    return {
      ok: false,
      errors: ['Simulator requires at least one valid scenario configuration.'],
    };
  }
  const errors: string[] = [];
  input.forEach((raw, sIdx) => {
    if (!raw || typeof raw !== 'object') {
      errors.push(`Scenario at index ${sIdx} must be an object.`);
      return;
    }
    const sc = raw as Partial<SimulatorScenarioSpec>;
    if (typeof sc.id !== 'string' || !sc.id.trim()) {
      errors.push(`Scenario at index ${sIdx} is missing id.`);
    }
    if (typeof sc.title !== 'string' || !sc.title.trim()) {
      errors.push(`Scenario "${sc.id ?? sIdx}" is missing title.`);
    }
    if (typeof sc.assumptions !== 'string' || typeof sc.analogyLimit !== 'string') {
      errors.push(`Scenario "${sc.id ?? sIdx}" must state assumptions and analogyLimit.`);
    }
    if (!Array.isArray(sc.steps) || sc.steps.length === 0) {
      errors.push(`Scenario "${sc.id ?? sIdx}" must include at least one step.`);
    } else {
      sc.steps.forEach((step, stIdx) => {
        const diagCheck = validateDiagramModel(step?.diagram);
        if (!diagCheck.ok) {
          errors.push(
            `Scenario "${sc.id}" step ${stIdx + 1}: ${diagCheck.errors.join(' ')}`
          );
        }
      });
    }
  });

  if (errors.length > 0) {
    return { ok: false, errors };
  }
  return { ok: true, data: input as SimulatorScenarioSpec[], errors: [] };
}
