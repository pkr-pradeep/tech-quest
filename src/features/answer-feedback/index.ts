/**
 * Public API for the AnswerFeedback feature module.
 *
 * Inputs:
 * - data: AnswerFeedbackData
 * - continueLabel?: string
 *
 * Events:
 * - onReplayInLab?()
 * - onContinue()
 *
 * Accessibility:
 * - Uses role="alert" on result banner and pairs status icons + text labels.
 */
export { AnswerFeedback, type AnswerFeedbackProps } from './components/AnswerFeedback';
export {
  evaluateAnswerFeedback,
  type AnswerFeedbackData,
  type FeedbackEvaluation,
} from './model/types';
