import { ValidationResult } from '../../diagram-stage';

export type PathRowStatus = 'done' | 'current' | 'upcoming' | 'locked';

export interface PathRowItem {
  id: string;
  title: string;
  levelLabel: string;
  minutes: number;
  status: PathRowStatus;
  statusText: string;
  lockReason?: string;
}

export function validatePathItems(input: unknown): ValidationResult<PathRowItem[]> {
  if (!Array.isArray(input)) {
    return { ok: false, errors: ['Path list requires an array of items.'] };
  }
  const errors: string[] = [];
  input.forEach((item, idx) => {
    if (!item || typeof item !== 'object') {
      errors.push(`Path item at index ${idx} must be an object.`);
      return;
    }
    const row = item as Partial<PathRowItem>;
    if (typeof row.id !== 'string' || typeof row.title !== 'string') {
      errors.push(`Path item at index ${idx} is missing id or title.`);
    }
    if (
      row.status !== 'done' &&
      row.status !== 'current' &&
      row.status !== 'upcoming' &&
      row.status !== 'locked'
    ) {
      errors.push(`Path item "${row.id ?? idx}" has invalid status.`);
    }
  });
  if (errors.length > 0) {
    return { ok: false, errors };
  }
  return { ok: true, data: input as PathRowItem[], errors: [] };
}
