import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ContentBundle } from '../../content/schema';
import { BarChart } from '../../features/bar-chart';
import { SkillBars, SkillBarItem } from '../../features/skill-bars';
import { StatStrip } from '../../features/stat-strip';
import {
  Banner,
  Button,
  Card,
  SegmentedControl,
} from '../../shared/design-system';
import { LearnerProgressRecord, StorageLoadStatus } from '../../shared/storage';

export interface ProgressScreenProps {
  bundle: ContentBundle;
  progress: LearnerProgressRecord;
  hasPersonalActivity: boolean;
  storageStatus: StorageLoadStatus;
  storageError: string | null;
  onRetryStorage: () => void;
  onResetProgress: () => void;
  onOpenLab: () => void;
}

const WEEK_ORDER = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;

export function ProgressScreen({
  bundle,
  progress,
  hasPersonalActivity,
  storageStatus,
  storageError,
  onRetryStorage,
  onResetProgress,
  onOpenLab,
}: ProgressScreenProps) {
  const [source, setSource] = useState<'device' | 'sample'>('device');
  const showingSample = source === 'sample';

  const correctGuessesCount = progress.attempts.filter((a) => a.isCorrect).length;

  const statItems = showingSample
    ? [
        { id: 'sessions', label: 'Sessions', value: bundle.sampleBaseline.sessionsCompleted },
        { id: 'labs', label: 'Labs run', value: bundle.sampleBaseline.labsExplored },
        { id: 'correct', label: 'Correct', value: bundle.sampleBaseline.correctGuesses },
      ]
    : [
        { id: 'sessions', label: 'Sessions', value: progress.completedSessionIds.length },
        { id: 'labs', label: 'Labs run', value: progress.exploredScenarioIds.length },
        { id: 'correct', label: 'Correct', value: correctGuessesCount },
      ];

  const chartData = showingSample
    ? bundle.sampleBaseline.weeklyCounts
    : WEEK_ORDER.map((day) => ({
        label: day,
        value: progress.weeklyCounts[day] ?? 0,
      }));

  const totalWeekly = chartData.reduce((acc, d) => acc + d.value, 0);
  const busiest = chartData.reduce(
    (best, curr) => (curr.value > best.value ? curr : best),
    chartData[0] ?? { label: 'Mon', value: 0 }
  );

  const chartSummary =
    totalWeekly === 0
      ? 'No interactions recorded yet this week.'
      : showingSample
        ? `Sample data: ${totalWeekly} interactions across 7 days, peaking on ${busiest.label}.`
        : `${totalWeekly} interactions saved on this device, peaking on ${busiest.label}.`;

  const skills: SkillBarItem[] = bundle.sampleBaseline.skills.map((skill) => ({
    id: skill.id,
    label: skill.label,
    context: skill.context,
    percent: showingSample ? skill.percent : (progress.skillMastery[skill.id] ?? 0),
  }));

  return (
    <div className="space-y-6">
      {/* Header: mono kicker SAVED ON THIS DEVICE + H1 + source SegmentedControl */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--tq-text-secondary)]">
            {showingSample ? 'SAMPLE BASELINE (NOT YOUR DATA)' : 'SAVED ON THIS DEVICE'}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--tq-text-primary)]">
            Learning progress
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl
            ariaLabel="Progress data source"
            options={[
              { value: 'device', label: 'Your device' },
              { value: 'sample', label: 'Sample data' },
            ]}
            value={source}
            onChange={setSource}
          />
          {!showingSample && hasPersonalActivity ? (
            <Button variant="secondary" onClick={onResetProgress}>
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Reset</span>
            </Button>
          ) : null}
        </div>
      </div>

      {storageStatus === 'error' && storageError ? (
        <Banner
          variant="error"
          title="Local storage unavailable"
          description={storageError}
          action={
            <Button variant="secondary" onClick={onRetryStorage}>
              Retry
            </Button>
          }
        />
      ) : null}

      {showingSample ? (
        <Banner
          variant="neutral"
          title="Sample baseline preview"
          description="This view illustrates what a populated week looks like. Switch back to Your device to inspect your own saved runs."
        />
      ) : !hasPersonalActivity ? (
        <Card padding="lg" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-bold text-[var(--tq-text-primary)]">
              Run your first lab to see progress here
            </h2>
            <p className="text-sm text-[var(--tq-text-secondary)]">
              Every prediction check and completed simulation is saved locally on this device.
            </p>
          </div>
          <Button variant="primary" onClick={onOpenLab}>
            Open Lab
          </Button>
        </Card>
      ) : null}

      {/* Stats on top */}
      <StatStrip
        items={statItems}
        loading={storageStatus === 'loading'}
      />

      {/* Chart and Skills in two columns on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6">
          <BarChart
            title="This week"
            data={chartData}
            summaryText={chartSummary}
            loading={storageStatus === 'loading'}
            emptyMessage="Run your first lab to see progress here."
          />
        </div>

        <div className="lg:col-span-6">
          <SkillBars
            title="Skills"
            skills={skills}
            loading={storageStatus === 'loading'}
          />
        </div>
      </div>
    </div>
  );
}
