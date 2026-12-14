import { AnswerFeedbackData } from '../features/answer-feedback';
import { DiagramModel, validateDiagramModel, ValidationResult } from '../features/diagram-stage';
import {
  PredictionStageData,
  validatePredictionData,
} from '../features/prediction-stage';
import {
  SimulatorScenarioSpec,
  validateSimulatorScenarios,
} from '../features/step-simulator';
import { LearnerMode } from '../shared/storage';

export interface SessionDefinition {
  id: string;
  version: string;
  technologyId: string;
  title: string;
  hookLine: string;
  level: LearnerMode;
  levelLabel: string;
  minutes: number;
  totalStages: number;
  skillId: string;
  prerequisiteSessionIds: string[];
  lockReason?: string;
  previewDiagram: DiagramModel;
  prediction: PredictionStageData;
  feedback: Omit<AnswerFeedbackData, 'selectedOptionId'>;
  relatedLabScenarioId?: string;
}

export interface TechnologyEntry {
  id: string;
  domainName: string;
  name: string;
  oneLiner: string;
  problemHook: string;
  versionNote: string;
  statusLabel: string;
  featured?: boolean;
  sessionIds: string[];
}

export interface SampleProgressBaseline {
  sessionsCompleted: number;
  labsExplored: number;
  correctGuesses: number;
  weeklyCounts: Array<{ label: string; value: number }>;
  skills: Array<{ id: string; label: string; percent: number; context: string }>;
}

export interface ContentBundle {
  schemaVersion: string;
  sessions: SessionDefinition[];
  labScenarios: SimulatorScenarioSpec[];
  technologies: TechnologyEntry[];
  challenges: Array<{
    id: string;
    title: string;
    technologyName: string;
    category: string;
    skillId: string;
    prediction: PredictionStageData;
    feedback: Omit<AnswerFeedbackData, 'selectedOptionId'>;
    relatedLabScenarioId?: string;
  }>;
  sampleBaseline: SampleProgressBaseline;
}

export function validateContentBundle(input: unknown): ValidationResult<ContentBundle> {
  if (!input || typeof input !== 'object') {
    return { ok: false, errors: ['Content bundle must be an object.'] };
  }
  const bundle = input as Partial<ContentBundle>;
  const errors: string[] = [];

  if (typeof bundle.schemaVersion !== 'string' || !bundle.schemaVersion.trim()) {
    errors.push('Content bundle requires a schemaVersion.');
  }

  if (!Array.isArray(bundle.sessions) || bundle.sessions.length === 0) {
    errors.push('Content bundle requires at least one learning session.');
  } else {
    bundle.sessions.forEach((session, idx) => {
      if (!session?.id || !session?.title) {
        errors.push(`Session at index ${idx} requires id and title.`);
      }
      const diagRes = validateDiagramModel(session?.previewDiagram);
      if (!diagRes.ok) {
        errors.push(`Session "${session?.id ?? idx}" previewDiagram: ${diagRes.errors.join(' ')}`);
      }
      const predRes = validatePredictionData(session?.prediction);
      if (!predRes.ok) {
        errors.push(`Session "${session?.id ?? idx}" prediction: ${predRes.errors.join(' ')}`);
      }
      if (!session?.feedback?.explanation || !session?.feedback?.misconceptionLabel) {
        errors.push(`Session "${session?.id ?? idx}" feedback requires misconceptionLabel and explanation.`);
      }
    });
  }

  const labRes = validateSimulatorScenarios(bundle.labScenarios);
  if (!labRes.ok) {
    errors.push(...labRes.errors);
  }

  if (!Array.isArray(bundle.challenges) || bundle.challenges.length === 0) {
    errors.push('Content bundle requires at least one challenge.');
  } else {
    bundle.challenges.forEach((ch, idx) => {
      const predRes = validatePredictionData(ch?.prediction);
      if (!predRes.ok) {
        errors.push(`Challenge "${ch?.id ?? idx}" prediction: ${predRes.errors.join(' ')}`);
      }
    });
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }
  return { ok: true, data: bundle as ContentBundle, errors: [] };
}
