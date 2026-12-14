import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BarChart } from '../components/BarChart';
import { findBusiestIndex } from '../model/types';

describe('BarChart', () => {
  it('identifies busiest day and renders accessible summary', () => {
    const data = [
      { label: 'Mon', value: 1 },
      { label: 'Tue', value: 0 },
      { label: 'Wed', value: 4 },
      { label: 'Thu', value: 2 },
      { label: 'Fri', value: 0 },
      { label: 'Sat', value: 1 },
      { label: 'Sun', value: 0 },
    ];
    expect(findBusiestIndex(data)).toBe(2);

    render(
      <BarChart
        title="Weekly activity"
        data={data}
        summaryText="8 interactions logged, peaking on Wed."
      />
    );
    expect(screen.getByRole('img', { name: /weekly activity/i })).toBeInTheDocument();
    expect(screen.getByText(/peaking on Wed/i)).toBeInTheDocument();
  });
});
