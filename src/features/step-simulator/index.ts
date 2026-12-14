/**
 * Public API for the StepSimulator feature module.
 *
 * Inputs:
 * - scenarios: SimulatorScenarioSpec[] (validated at runtime)
 * - initialScenarioId?: string
 * - savedScenarioIds?: string[]
 * - loading?: boolean
 * - error?: string | null
 *
 * Events:
 * - onToggleSave(scenarioId)
 * - onScenarioComplete(scenarioId)
 *
 * Behaviour:
 * - Deterministic state machine via simulatorReducer; Reset returns to step 0.
 * - Supports ArrowLeft / ArrowRight keyboard stepping and aria-live announcements.
 * - Fails visibly with a Banner if scenario data fails schema validation.
 */
export { StepSimulator, type StepSimulatorProps } from './components/StepSimulator';
export {
  createInitialSimulatorState,
  simulatorReducer,
  validateSimulatorScenarios,
  type SimulatorAction,
  type SimulatorScenarioSpec,
  type SimulatorState,
  type SimulatorStepSpec,
} from './model/simulatorMachine';
