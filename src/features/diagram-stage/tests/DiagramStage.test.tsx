import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DiagramStage } from '../components/DiagramStage';
import { DiagramModel } from '../model/types';

const SAMPLE_MODEL: DiagramModel = {
  id: 'diag-1',
  textAlternative: 'Slot alpha points to container 100, whose value just changed.',
  nodes: [
    {
      id: 'n1',
      kind: 'chip',
      title: 'slotA',
      subtitle: '0x100',
      x: 24,
      y: 50,
      tone: 'position',
    },
    {
      id: 'n2',
      kind: 'card',
      title: 'Container @ 0x100',
      x: 72,
      y: 50,
      tone: 'success',
      statusLabel: 'reachable',
      fields: [{ label: 'state', value: 'updated', changed: true }],
    },
  ],
  edges: [{ id: 'e1', fromId: 'n1', toId: 'n2', label: 'ref', tone: 'position' }],
};

describe('DiagramStage', () => {
  it('renders nodes, status labels, and accessible text alternative', () => {
    render(<DiagramStage model={SAMPLE_MODEL} />);
    expect(screen.getByRole('img', { name: SAMPLE_MODEL.textAlternative })).toBeInTheDocument();
    expect(screen.getByText('slotA')).toBeInTheDocument();
    expect(screen.getByText('reachable')).toBeInTheDocument();
    expect(screen.getByText('updated')).toBeInTheDocument();
  });

  it('fails visibly when supplied an invalid diagram model', () => {
    const broken = { id: '', nodes: [], edges: [], textAlternative: '' } as DiagramModel;
    render(<DiagramStage model={broken} />);
    expect(screen.getByRole('alert')).toHaveTextContent(/invalid diagram data/i);
  });
});
