import { DiagramModel, validateDiagramModel, ValidationResult } from '../../diagram-stage';

export interface ContinueCardData {
  sessionId: string;
  kicker: string;
  title: string;
  hookLine: string;
  completedStages: number;
  totalStages: number;
  minutesLeft: number;
  visualModel?: DiagramModel;
  isStarted: boolean;
  isPathComplete: boolean;
  completeCtaLabel?: string;
}

export function validateContinueCardData(
  input: unknown
): ValidationResult<ContinueCardData> {
  if (!input || typeof input !== 'object') {
    return { ok: false, errors: ['ContinueCard data must be an object.'] };
  }
  const d = input as Partial<ContinueCardData>;
  const errors: string[] = [];
  if (typeof d.sessionId !== 'string' || !d.sessionId.trim()) {
    errors.push('ContinueCard requires sessionId.');
  }
  if (typeof d.title !== 'string' || !d.title.trim()) {
    errors.push('ContinueCard requires title.');
  }
  if (typeof d.totalStages !== 'number' || d.totalStages < 1) {
    errors.push('ContinueCard requires totalStages >= 1.');
  }
  if (d.visualModel) {
    const diag = validateDiagramModel(d.visualModel);
    if (!diag.ok) {
      errors.push(...diag.errors);
    }
  }
  if (errors.length > 0) {
    return { ok: false, errors };
  }
  return { ok: true, data: d as ContinueCardData, errors: [] };
}
