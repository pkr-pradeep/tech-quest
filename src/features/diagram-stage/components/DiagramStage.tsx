import { useId, useMemo } from 'react';
import { Check, AlertCircle } from 'lucide-react';
import { Banner, Card } from '../../../shared/design-system';
import { cn } from '../../../shared/utilities/cn';
import { DiagramModel, DiagramNode, DiagramStatusTone, validateDiagramModel } from '../model/types';

export interface DiagramStageProps {
  model: DiagramModel | null;
  loading?: boolean;
  error?: string | null;
  compact?: boolean;
  className?: string;
}

const EDGE_COLOR: Record<DiagramStatusTone, string> = {
  neutral: 'var(--tq-outline-control)',
  position: 'var(--tq-position)',
  success: 'var(--tq-success)',
  error: 'var(--tq-error)',
};

function NodeBox({ node, compact }: { node: DiagramNode; compact: boolean }) {
  const tone = node.tone ?? 'neutral';

  if (node.kind === 'chip') {
    return (
      <div
        className={cn(
          'rounded-[var(--tq-radius-control)] border-[1.5px] px-2.5 py-1.5 text-left transition-colors duration-150',
          node.changed
            ? 'bg-[var(--tq-change)] border-[var(--tq-outline-control)]'
            : tone === 'position'
              ? 'bg-[var(--tq-position-tint)] border-[var(--tq-position)]'
              : tone === 'success'
                ? 'bg-[var(--tq-success-tint)] border-[var(--tq-success)]'
                : tone === 'error'
                  ? 'bg-[var(--tq-error-tint)] border-[var(--tq-error)]'
                  : 'bg-[var(--tq-surface)] border-[var(--tq-outline-card)]'
        )}
      >
        <p className="font-mono text-xs font-semibold text-[var(--tq-text-primary)] leading-tight whitespace-nowrap">
          {node.title}
        </p>
        {node.subtitle ? (
          <p className="font-mono text-xs text-[var(--tq-text-secondary)] leading-tight whitespace-nowrap mt-0.5">
            {node.subtitle}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'rounded-[var(--tq-radius-row)] border-[1.5px] bg-[var(--tq-surface)] overflow-hidden text-left',
        tone === 'position' && 'border-[var(--tq-position)]',
        tone === 'success' && 'border-[var(--tq-success)]',
        tone === 'error' && 'border-[var(--tq-error)]',
        tone === 'neutral' && 'border-[var(--tq-outline-card)]'
      )}
    >
      {/* Card Header */}
      <div
        className={cn(
          'px-2.5 py-1.5 border-b border-[var(--tq-divider)] flex items-center justify-between gap-2',
          tone === 'position' && 'bg-[var(--tq-position-tint)]',
          tone === 'success' && 'bg-[var(--tq-success-tint)]',
          tone === 'error' && 'bg-[var(--tq-error-tint)]',
          tone === 'neutral' && 'bg-[var(--tq-surface-muted)]'
        )}
      >
        <span className="font-mono text-xs font-semibold text-[var(--tq-text-primary)] truncate">
          {node.title}
        </span>
        {node.statusLabel ? (
          <span
            className={cn(
              'inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap shrink-0',
              tone === 'success' && 'text-[var(--tq-success-text)]',
              tone === 'error' && 'text-[var(--tq-error-text)]',
              tone === 'position' && 'text-[var(--tq-text-primary)]',
              tone === 'neutral' && 'text-[var(--tq-text-secondary)]'
            )}
          >
            {tone === 'success' ? (
              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : tone === 'error' ? (
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : null}
            <span>{node.statusLabel}</span>
          </span>
        ) : null}
      </div>

      {/* Optional subtitle */}
      {node.subtitle && !compact ? (
        <div className="px-2.5 py-1 text-xs font-mono text-[var(--tq-text-muted)] border-b border-[var(--tq-divider)]">
          {node.subtitle}
        </div>
      ) : null}

      {/* Fields */}
      {node.fields && node.fields.length > 0 ? (
        <dl className="divide-y divide-[var(--tq-divider)]">
          {node.fields.map((field) => (
            <div
              key={field.label}
              className={cn(
                'flex items-center justify-between gap-2 px-2.5 py-1 text-xs font-mono',
                field.changed && 'bg-[var(--tq-change)] font-semibold'
              )}
            >
              <dt className="text-[var(--tq-text-secondary)] truncate">{field.label}</dt>
              <dd className="text-[var(--tq-text-primary)] shrink-0 tabular-nums">
                {field.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
    </div>
  );
}

export function DiagramStage({
  model,
  loading = false,
  error = null,
  compact = false,
  className,
}: DiagramStageProps) {
  const markerPrefix = useId().replace(/:/g, '');

  const validation = useMemo(() => {
    if (!model) return null;
    return validateDiagramModel(model);
  }, [model]);

  if (loading) {
    return (
      <Card padding="md" className={cn('bg-dot-grid', className)}>
        <p className="text-sm text-[var(--tq-text-secondary)]">Loading diagram...</p>
      </Card>
    );
  }

  if (error) {
    return <Banner variant="error" title="Unable to render diagram" description={error} />;
  }

  if (!model) {
    return (
      <Card padding="md" className={className}>
        <p className="text-sm text-[var(--tq-text-secondary)]">
          No diagram configuration supplied.
        </p>
      </Card>
    );
  }

  if (validation && !validation.ok) {
    return (
      <Banner
        variant="error"
        title="Invalid diagram data"
        description={validation.errors[0]}
      />
    );
  }

  const nodeMap = new Map<string, DiagramNode>();
  model.nodes.forEach((n) => nodeMap.set(n.id, n));

  return (
    <div
      className={cn(
        'rounded-[var(--tq-radius-card)] border-[1.5px] border-[var(--tq-outline-card)] bg-dot-grid overflow-hidden',
        className
      )}
    >
      <div
        role="img"
        aria-label={model.textAlternative}
        className={cn(
          'relative w-full',
          compact ? 'min-h-[140px]' : 'min-h-[240px] sm:min-h-[270px]'
        )}
      >
        {/* SVG Edges Layer */}
        <svg
          viewBox="0 0 100 60"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <defs>
            {(['neutral', 'position', 'success', 'error'] as DiagramStatusTone[]).map((tone) => (
              <marker
                key={tone}
                id={`${markerPrefix}-arrow-${tone}`}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill={EDGE_COLOR[tone]} />
              </marker>
            ))}
          </defs>

          {model.edges.map((edge) => {
            const from = nodeMap.get(edge.fromId);
            const to = nodeMap.get(edge.toId);
            if (!from || !to) return null;

            const tone = edge.tone ?? 'position';
            const fromHalfW = (from.width ?? 22) / 2;
            const toHalfW = (to.width ?? 22) / 2;
            const x1 = from.x < to.x ? from.x + fromHalfW - 1 : from.x - fromHalfW + 1;
            const x2 = from.x < to.x ? to.x - toHalfW + 1 : to.x + toHalfW - 1;
            const y1 = from.y;
            const y2 = to.y;
            const midX = (x1 + x2) / 2;
            const midY = (y1 + y2) / 2;

            return (
              <g key={edge.id}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={EDGE_COLOR[tone]}
                  strokeWidth={0.55}
                  markerEnd={`url(#${markerPrefix}-arrow-${tone})`}
                />
                {edge.label ? (
                  <g transform={`translate(${midX}, ${midY - 2.6})`}>
                    <rect
                      x={-11}
                      y={-2.3}
                      width={22}
                      height={4.2}
                      rx={1}
                      fill="#FFFFFF"
                      stroke="#B9B9B1"
                      strokeWidth={0.3}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="middle"
                      y={-0.1}
                      fontSize="2.4"
                      fontFamily="JetBrains Mono, monospace"
                      fill="#12151C"
                    >
                      {edge.label}
                    </text>
                  </g>
                ) : null}
              </g>
            );
          })}
        </svg>

        {/* Positioned Node Cards Layer */}
        {model.nodes.map((node) => (
          <div
            key={node.id}
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              transform: 'translate(-50%, -50%)',
              maxWidth: compact ? '44%' : '46%',
            }}
            className="absolute z-10"
          >
            <NodeBox node={node} compact={compact} />
          </div>
        ))}
      </div>

      <p className="sr-only">{model.textAlternative}</p>
    </div>
  );
}
