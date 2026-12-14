import { ReactNode } from 'react';
import { AppDestination, LearnerMode } from '../storage';
import { BottomNav } from './BottomNav';
import { SegmentedControl } from './SegmentedControl';

export interface AppShellProps {
  activeDestination: AppDestination;
  onNavigate: (destination: AppDestination) => void;
  preferredMode: LearnerMode;
  onChangeMode: (mode: LearnerMode) => void;
  hideBottomNav?: boolean;
  children: ReactNode;
}

const MODE_OPTIONS: Array<{ value: LearnerMode; label: string }> = [
  { value: 'explorer', label: 'Explorer' },
  { value: 'builder', label: 'Builder' },
  { value: 'architect', label: 'Architect' },
];

export function AppShell({
  activeDestination,
  onNavigate,
  preferredMode,
  onChangeMode,
  hideBottomNav = false,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-dvh flex flex-col lg:flex-row bg-[var(--tq-bg)] text-[var(--tq-text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[var(--tq-radius-control)] focus:bg-[var(--tq-text-primary)] focus:text-[var(--tq-surface)] focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Desktop Left Rail (1024px+) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-60 lg:shrink-0 lg:sticky lg:top-0 lg:h-dvh border-r-[1.5px] border-[var(--tq-outline-card)] bg-[var(--tq-surface)]">
        <div className="px-5 py-4 border-b-[1.5px] border-[var(--tq-divider)]">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2.5 min-h-[44px] cursor-pointer"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] bg-[var(--tq-position)] text-[var(--tq-surface)] font-mono text-xs font-semibold">
              TQ
            </span>
            <span className="font-display text-xl font-bold tracking-tight text-[var(--tq-text-primary)] whitespace-nowrap">
              TechQuest
            </span>
          </button>
        </div>

        <BottomNav
          activeDestination={activeDestination}
          onNavigate={onNavigate}
          variant="rail"
        />

        <div className="p-4 border-t-[1.5px] border-[var(--tq-divider)] space-y-2">
          <p className="text-xs font-mono text-[var(--tq-text-muted)]">LEARNING MODE</p>
          <SegmentedControl
            ariaLabel="Learning mode"
            options={MODE_OPTIONS}
            value={preferredMode}
            onChange={onChangeMode}
            size="sm"
            className="w-full justify-between"
          />
        </div>
      </aside>

      {/* Mobile / Tablet Top Bar (scrolls naturally to preserve mobile sticky cap) */}
      <header className="lg:hidden flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3 border-b-[1.5px] border-[var(--tq-outline-card)] bg-[var(--tq-surface)]">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 min-h-[44px] cursor-pointer shrink-0"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] bg-[var(--tq-position)] text-[var(--tq-surface)] font-mono text-xs font-semibold">
            TQ
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[var(--tq-text-primary)] whitespace-nowrap">
            TechQuest
          </span>
        </button>

        <SegmentedControl
          ariaLabel="Learning mode"
          options={MODE_OPTIONS}
          value={preferredMode}
          onChange={onChangeMode}
          size="sm"
        />
      </header>

      {/* Main Content */}
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 min-w-0 px-4 sm:px-6 lg:px-10 py-6 sm:py-8 pb-24 lg:pb-10"
      >
        <div className="max-w-5xl mx-auto">{children}</div>
      </main>

      {/* Mobile Bottom Navigation */}
      {!hideBottomNav ? (
        <BottomNav
          activeDestination={activeDestination}
          onNavigate={onNavigate}
          variant="bottom"
        />
      ) : null}
    </div>
  );
}
