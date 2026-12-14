import { useMemo, useState } from 'react';
import { Bookmark, ArrowRight } from 'lucide-react';
import { ContentBundle } from '../../content/schema';
import { PathList, PathRowItem } from '../../features/path-list';
import { Button, Card, SegmentedControl } from '../../shared/design-system';
import { LearnerProgressRecord } from '../../shared/storage';

export interface ExploreScreenProps {
  bundle: ContentBundle;
  progress: LearnerProgressRecord;
  onToggleBookmark: (technologyId: string) => void;
  onStartSession: (sessionId: string) => void;
  onOpenLab: (scenarioId?: string) => void;
}

export function ExploreScreen({
  bundle,
  progress,
  onToggleBookmark,
  onStartSession,
  onOpenLab,
}: ExploreScreenProps) {
  const [selectedTechId, setSelectedTechId] = useState<string>(
    bundle.technologies[0]?.id ?? 'java'
  );

  const selectedTech = useMemo(
    () =>
      bundle.technologies.find((t) => t.id === selectedTechId) ??
      bundle.technologies[0],
    [bundle.technologies, selectedTechId]
  );

  const pathItems: PathRowItem[] = useMemo(() => {
    if (!selectedTech) return [];
    return bundle.sessions
      .filter((s) => selectedTech.sessionIds.includes(s.id))
      .map((s) => {
        const isDone = progress.completedSessionIds.includes(s.id);
        const missingPrereqs = s.prerequisiteSessionIds.some(
          (id) => !progress.completedSessionIds.includes(id)
        );
        return {
          id: s.id,
          title: s.title,
          levelLabel: s.levelLabel,
          minutes: s.minutes,
          status: isDone ? 'done' : missingPrereqs ? 'locked' : 'upcoming',
          statusText: isDone ? 'Completed' : missingPrereqs ? 'Locked' : 'Ready',
          lockReason: s.lockReason,
        };
      });
  }, [bundle.sessions, selectedTech, progress.completedSessionIds]);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--tq-text-secondary)]">
          TECHNOLOGY CATALOGUE
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--tq-text-primary)]">
          Explore technologies
        </h1>
      </div>

      <SegmentedControl
        ariaLabel="Filter by technology"
        options={bundle.technologies.map((t) => ({ value: t.id, label: t.name }))}
        value={selectedTech?.id ?? 'java'}
        onChange={setSelectedTechId}
      />

      {selectedTech ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <Card padding="lg" className="lg:col-span-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="font-mono text-xs text-[var(--tq-text-muted)]">
                  {selectedTech.domainName} · {selectedTech.versionNote}
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-[var(--tq-text-primary)]">
                  {selectedTech.name}
                </h2>
              </div>

              <Button
                variant="icon"
                aria-label={
                  progress.bookmarkedTechnologyIds.includes(selectedTech.id)
                    ? `Remove ${selectedTech.name} bookmark`
                    : `Bookmark ${selectedTech.name}`
                }
                aria-pressed={progress.bookmarkedTechnologyIds.includes(selectedTech.id)}
                onClick={() => onToggleBookmark(selectedTech.id)}
              >
                <Bookmark
                  className="w-4 h-4"
                  fill={
                    progress.bookmarkedTechnologyIds.includes(selectedTech.id)
                      ? 'currentColor'
                      : 'none'
                  }
                  aria-hidden="true"
                />
              </Button>
            </div>

            <p className="text-sm sm:text-base text-[var(--tq-text-secondary)] leading-relaxed">
              {selectedTech.oneLiner}
            </p>

            <div className="rounded-[var(--tq-radius-row)] bg-[var(--tq-surface-muted)] px-4 py-3 text-sm text-[var(--tq-text-primary)]">
              {selectedTech.problemHook}
            </div>

            {selectedTech.id === 'java' ? (
              <Button variant="primary" onClick={() => onOpenLab('java-aliasing')}>
                <span>Open Java in Lab</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Button>
            ) : null}
          </Card>

          <div className="lg:col-span-6">
            <PathList
              heading={`${selectedTech.name} sessions`}
              items={pathItems}
              emptyMessage={`${selectedTech.name} sessions are queued for the next curriculum release.`}
              onSelectItem={(item) => onStartSession(item.id)}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
