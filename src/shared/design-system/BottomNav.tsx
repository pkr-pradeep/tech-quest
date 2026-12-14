import {
  BarChart3,
  Compass,
  FlaskConical,
  Home,
  Puzzle,
  type LucideIcon,
} from 'lucide-react';
import { AppDestination } from '../storage';
import { cn } from '../utilities/cn';

export interface NavItemSpec {
  id: AppDestination;
  label: string;
  icon: LucideIcon;
}

export const APP_NAV_ITEMS: NavItemSpec[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'lab', label: 'Lab', icon: FlaskConical },
  { id: 'challenges', label: 'Challenges', icon: Puzzle },
  { id: 'progress', label: 'Progress', icon: BarChart3 },
];

export interface BottomNavProps {
  activeDestination: AppDestination;
  onNavigate: (destination: AppDestination) => void;
  variant: 'bottom' | 'rail';
  items?: NavItemSpec[];
}

export function BottomNav({
  activeDestination,
  onNavigate,
  variant,
  items = APP_NAV_ITEMS,
}: BottomNavProps) {
  if (variant === 'rail') {
    return (
      <nav aria-label="Primary navigation" className="flex-1 py-4 px-3">
        <ul className="space-y-1">
          {items.map((item) => {
            const Icon = item.icon;
            const active = activeDestination === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative w-full flex items-center gap-3 min-h-[44px] px-3.5 py-2.5 rounded-[var(--tq-radius-control)] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap',
                    active
                      ? 'bg-[var(--tq-surface-muted)] text-[var(--tq-text-primary)]'
                      : 'text-[var(--tq-text-secondary)] hover:bg-[var(--tq-surface-muted)]/60 hover:text-[var(--tq-text-primary)]'
                  )}
                >
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-[var(--tq-position)]"
                    />
                  ) : null}
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  return (
    <nav
      aria-label="Primary mobile navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t-[1.5px] border-[var(--tq-outline-card)] bg-[var(--tq-surface)]"
    >
      <ul className="grid grid-cols-5 h-16 max-w-xl mx-auto px-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activeDestination === item.id;
          return (
            <li key={item.id} className="flex">
              <button
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative flex-1 flex flex-col items-center justify-center gap-1 min-h-[44px] px-1 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap',
                  active
                    ? 'text-[var(--tq-text-primary)]'
                    : 'text-[var(--tq-text-secondary)] hover:text-[var(--tq-text-primary)]'
                )}
              >
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-3 right-3 h-[3px] rounded-b-full bg-[var(--tq-position)]"
                  />
                ) : null}
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate max-w-full">{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
