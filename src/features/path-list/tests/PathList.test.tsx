import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PathList } from '../components/PathList';
import { PathRowItem } from '../model/types';

const PATH_ITEMS: PathRowItem[] = [
  {
    id: 'step-1',
    title: 'Program startup lifecycle',
    levelLabel: 'Explorer',
    minutes: 8,
    status: 'done',
    statusText: 'Completed',
  },
  {
    id: 'step-2',
    title: 'Stack & heap references',
    levelLabel: 'Builder',
    minutes: 10,
    status: 'current',
    statusText: 'In progress',
  },
  {
    id: 'step-3',
    title: 'Concurrent locks',
    levelLabel: 'Architect',
    minutes: 12,
    status: 'locked',
    statusText: 'Locked',
    lockReason: 'Complete step 2 first',
  },
];

describe('PathList', () => {
  it('displays completion tally and triggers selection for unlocked rows only', () => {
    const onSelect = vi.fn();
    render(
      <PathList heading="Foundation path" items={PATH_ITEMS} onSelectItem={onSelect} />
    );

    expect(screen.getByText('1 of 3 done')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /stack & heap references/i }));
    expect(onSelect).toHaveBeenCalledWith(PATH_ITEMS[1]);

    const lockedBtn = screen.getByRole('button', { name: /concurrent locks/i });
    expect(lockedBtn).toBeDisabled();
    expect(screen.getByText(/complete step 2 first/i)).toBeInTheDocument();
  });
});
