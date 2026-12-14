import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AnswerFeedback } from '../components/AnswerFeedback';
import { AnswerFeedbackData } from '../model/types';

const BASE: AnswerFeedbackData = {
  selectedOptionId: 'o1',
  correctOptionId: 'o2',
  options: [
    { id: 'o1', label: 'Keeps the old value' },
    { id: 'o2', label: 'Shows the updated value' },
  ],
  actualOutcome: 'Both aliases point to the same heap container, so reading either returns 2.',
  rightReason: 'Both variables share the exact same target reference.',
  misconceptionLabel: 'Value copy vs reference copy',
  explanation: 'Assigning an object reference copies the pointer, not a fresh duplicate.',
};

describe('AnswerFeedback', () => {
  it('shows error banner, Your guess, Correct row, misconception card, and Replay action on wrong guess', () => {
    const onReplay = vi.fn();
    const onContinue = vi.fn();

    render(
      <AnswerFeedback
        data={BASE}
        onReplayInLab={onReplay}
        onContinue={onContinue}
      />
    );

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Not quite.');
    expect(screen.getByText('Your guess')).toBeInTheDocument();
    expect(screen.getByText('Correct')).toBeInTheDocument();
    expect(screen.getByText(/value copy vs reference copy/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /replay it in the lab/i }));
    expect(onReplay).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /continue/i }));
    expect(onContinue).toHaveBeenCalledTimes(1);
  });

  it('shows success banner when selected option matches correctOptionId', () => {
    render(
      <AnswerFeedback
        data={{ ...BASE, selectedOptionId: 'o2' }}
        onContinue={vi.fn()}
      />
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Right.');
  });
});
