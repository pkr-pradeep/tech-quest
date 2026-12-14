/**
 * Public API for the PredictionStage feature module.
 *
 * Inputs:
 * - data: PredictionStageData | null
 * - loading?, error?, submitting?
 *
 * Events:
 * - onSubmit(selectedOptionId)
 *
 * Accessibility:
 * - Uses role="radiogroup" and role="radio" with ArrowUp/ArrowDown navigation.
 */
export { PredictionStage, type PredictionStageProps } from './components/PredictionStage';
export {
  validatePredictionData,
  type PredictionOption,
  type PredictionStageData,
  type PredictionTextSegment,
} from './model/types';
