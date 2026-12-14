import { ValidationResult } from '../../diagram-stage';

export interface PredictionTextSegment {
  text: string;
  isCodeChip?: boolean;
}

export interface PredictionOption {
  id: string;
  label: string;
}

export interface PredictionStageData {
  id: string;
  kicker: string;
  promptSegments: PredictionTextSegment[];
  codeLines: string[];
  highlightedLine?: number;
  questionHeading: string;
  options: PredictionOption[];
  correctOptionId: string;
  reassuranceText: string;
}

export function validatePredictionData(
  input: unknown
): ValidationResult<PredictionStageData> {
  if (!input || typeof input !== 'object') {
    return { ok: false, errors: ['Prediction stage data must be an object.'] };
  }
  const d = input as Partial<PredictionStageData>;
  const errors: string[] = [];
  if (typeof d.id !== 'string' || !d.id.trim()) {
    errors.push('Prediction stage requires an id.');
  }
  if (!Array.isArray(d.promptSegments) || d.promptSegments.length === 0) {
    errors.push('Prediction stage requires promptSegments.');
  }
  if (!Array.isArray(d.codeLines) || d.codeLines.length === 0) {
    errors.push('Prediction stage requires codeLines.');
  }
  if (!Array.isArray(d.options) || d.options.length < 2) {
    errors.push('Prediction stage requires at least two options.');
  }
  if (
    typeof d.correctOptionId !== 'string' ||
    (Array.isArray(d.options) && !d.options.some((o) => o.id === d.correctOptionId))
  ) {
    errors.push('Prediction stage correctOptionId must match one of the options.');
  }
  if (errors.length > 0) {
    return { ok: false, errors };
  }
  return { ok: true, data: d as PredictionStageData, errors: [] };
}
