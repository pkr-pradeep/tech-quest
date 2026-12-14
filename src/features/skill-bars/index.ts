/**
 * Public API for the SkillBars feature module.
 *
 * Inputs:
 * - title: string
 * - skills: SkillBarItem[] (percentage from assessed mastery)
 * - masteryThreshold?: number (default 80; pairs green bar with check icon and "Mastered" label)
 */
export { SkillBars, type SkillBarsProps } from './components/SkillBars';
export {
  DEFAULT_MASTERY_THRESHOLD,
  isSkillMastered,
  type SkillBarItem,
} from './model/types';
