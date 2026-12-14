import { cn } from '../utilities/cn';

export interface CodeBlockProps {
  lines: string[];
  /** 0-based index of the line to highlight */
  highlightedLine?: number;
  ariaLabel?: string;
  className?: string;
}

export function CodeBlock({
  lines,
  highlightedLine,
  ariaLabel = 'Code example',
  className,
}: CodeBlockProps) {
  return (
    <pre
      aria-label={ariaLabel}
      className={cn(
        'rounded-[var(--tq-radius-row)] border-[1.5px] border-[var(--tq-outline-card)] bg-[var(--tq-code-surface)] p-4 font-mono text-xs sm:text-sm text-[var(--tq-surface)] overflow-x-auto leading-relaxed',
        className
      )}
    >
      <code>
        {lines.map((line, index) => {
          const isHighlighted = highlightedLine === index;
          return (
            <div
              key={`${index}-${line}`}
              className={cn(
                'flex items-baseline gap-3 px-2 py-0.5 rounded-[6px]',
                isHighlighted && 'bg-[var(--tq-position)]/30 ring-1 ring-[var(--tq-position)]'
              )}
            >
              <span
                aria-hidden="true"
                className="w-5 shrink-0 text-right select-none tabular-nums text-[#9BA1AD]"
              >
                {index + 1}
              </span>
              <span className="whitespace-pre">{line}</span>
            </div>
          );
        })}
      </code>
    </pre>
  );
}
