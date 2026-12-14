import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ContinueCard } from '../components/ContinueCard';
import { ContinueCardData } from '../model/types';

const BASE_DATA: ContinueCardData = {
  sessionId: 'session-1',
  kicker: 'TRACK · STAGE 2 OF 5',
  title: 'Object References & Aliasing',
  hookLine: 'Two variables appear identical, yet mutating one alters the other.',
  completedStages: 1,
  totalStages: 5,
  minutesLeft: 8,
  isStarted: true,
  isPathComplete: false,
};

describe('ContinueCard', () => {
  it('renders Continue CTA for active progress and triggers callback', () => {
    const onPrimary = vi.fn();
    render(<ContinueCard data={BASE_DATA} onPrimaryAction={onPrimary} />);
    const btn = screen.getByRole('button', { name: /continue/i });
    fireEvent.click(btn);
    expect(onPrimary).toHaveBeenCalledWith('session-1', false);
  });

  it('switches CTA to Start when no progress has been made', () => {
    render(
      <ContinueCard
        data={{ ...BASE_DATA, isStarted: false, completedStages: 0 }}
        onPrimaryAction={vi.fn()}
      />
    );
    expect(screen.getByRole('button', { name: /start/i })).toBeInTheDocument();
  });

  it('displays error banner with retry action when storage fails', () => {
    const onRetry = vi.fn();
    render(
      <ContinueCard
        data={null}
        error="Storage unavailable"
        onRetry={onRetry}
        onPrimaryAction={vi.fn()}
      />
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Storage unavailable');
    fireEvent.click(screen.getByRole('button', { name: /retry/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
