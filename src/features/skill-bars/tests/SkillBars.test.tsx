import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SkillBars } from '../components/SkillBars';
import { isSkillMastered } from '../model/types';

describe('SkillBars', () => {
  it('marks skills at or above threshold with Mastered label and progressbar semantics', () => {
    expect(isSkillMastered(80)).toBe(true);
    expect(isSkillMastered(79)).toBe(false);

    render(
      <SkillBars
        title="Skills"
        skills={[
          { id: 's1', label: 'Reference tracing', percent: 85 },
          { id: 's2', label: 'Bucket collision analysis', percent: 45 },
        ]}
      />
    );

    expect(screen.getByText('Mastered')).toBeInTheDocument();
    expect(screen.getByText('85%')).toBeInTheDocument();
    expect(screen.getAllByRole('progressbar')).toHaveLength(2);
  });
});
