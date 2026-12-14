import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatStrip } from '../components/StatStrip';

describe('StatStrip', () => {
  it('renders three label-value pairs cleanly', () => {
    render(
      <StatStrip
        items={[
          { id: '1', label: 'Sessions', value: 4 },
          { id: '2', label: 'Labs run', value: 2 },
          { id: '3', label: 'Guesses', value: 7 },
        ]}
      />
    );
    expect(screen.getByText('Sessions')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();
    expect(screen.getByText('7')).toBeInTheDocument();
  });
});
