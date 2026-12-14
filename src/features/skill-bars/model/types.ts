export interface SkillBarItem {
  id: string;
  label: string;
  /** Assessed mastery percentage (0..100), not time spent */
  percent: number;
  context?: string;
}

export const DEFAULT_MASTERY_THRESHOLD = 80;

export function isSkillMastered(
  percent: number,
  threshold: number = DEFAULT_MASTERY_THRESHOLD
): boolean {
  return percent >= threshold;
}
