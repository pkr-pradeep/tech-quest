/**
 * Public API for the ContinueCard feature module.
 *
 * Inputs:
 * - data: ContinueCardData | null (validated at runtime)
 * - loading?: boolean
 * - error?: string | null
 *
 * Events:
 * - onPrimaryAction(sessionId, isPathComplete)
 * - onRetry?()
 *
 * States:
 * - No progress -> "Start", Active -> "Continue", Complete -> challenge prompt,
 *   Loading, Empty, Error (with retry banner).
 */
export { ContinueCard, type ContinueCardProps } from './components/ContinueCard';
export {
  validateContinueCardData,
  type ContinueCardData,
} from './model/types';
