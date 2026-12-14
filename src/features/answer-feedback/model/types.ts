import { PredictionOption } from '../../prediction-stage';

export interface AnswerFeedbackData {
  selectedOptionId: string;
  correctOptionId: string;
  options: PredictionOption[];
  actualOutcome: string;
  rightReason: string;
  misconceptionLabel: string;
  explanation: string;
}

export interface FeedbackEvaluation {
  isCorrect: boolean;
  bannerTitle: string;
  bannerDescription: string;
}

export function evaluateAnswerFeedback(
  data: AnswerFeedbackData
): FeedbackEvaluation {
  const isCorrect = data.selectedOptionId === data.correctOptionId;
  if (isCorrect) {
    return {
      isCorrect: true,
      bannerTitle: 'Right.',
      bannerDescription: data.rightReason,
    };
  }
  return {
    isCorrect: false,
    bannerTitle: 'Not quite.',
    bannerDescription: data.actualOutcome,
  };
}
