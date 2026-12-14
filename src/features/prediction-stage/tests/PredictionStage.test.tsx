import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PredictionStage } from '../components/PredictionStage';
import { PredictionStageData } from '../model/types';

const FIXTURE: PredictionStageData = {
  id: 'pred-1',
  kicker: 'PREDICT · 2 OF 5',
  promptSegments: [
    { text: 'What happens to ' },
    { text: 'slotA', isCodeChip: true },
    { text: ' after updating the alias?' },
  ],
  codeLines: ['let a = box(1);', 'let b = a;', 'b.value = 2;'],
  highlightedLine: 2,
  questionHeading: 'Predict the value read from slotA',
  options: [
    { id: 'o1', label: '1' },
    { id: 'o2', label: '2' },
  ],
  correctOptionId: 'o2',
  reassuranceText: 'No penalty. Guessing first helps it stick.',
};

describe('PredictionStage', () => {
  it('disables submit until an option is selected, supports keyboard arrow selection, and submits', () => {
    const onSubmit = vi.fn();
    render(<PredictionStage data={FIXTURE} onSubmit={onSubmit} />);

    const submitBtn = screen.getByRole('button', { name: /check my guess/i });
    expect(submitBtn).toBeDisabled();
    expect(screen.getByText(/select an option above/i)).toBeInTheDocument();

    const radios = screen.getAllByRole('radio');
    fireEvent.keyDown(radios[0], { key: 'ArrowDown' });
    expect(radios[1]).toHaveAttribute('aria-checked', 'true');
    expect(submitBtn).not.toBeDisabled();

    fireEvent.click(submitBtn);
    expect(onSubmit).toHaveBeenCalledWith('o2');
  });
});
