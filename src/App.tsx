/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { TECHQUEST_CONTENT_BUNDLE } from './content/packs/catalogPack';
import { validateContentBundle } from './content/schema';
import { AppShell, Banner } from './shared/design-system';
import { AppDestination, useProgressStore } from './shared/storage';
import { ChallengesScreen } from './app/screens/ChallengesScreen';
import { ExploreScreen } from './app/screens/ExploreScreen';
import { HomeScreen } from './app/screens/HomeScreen';
import { PlaygroundScreen } from './app/screens/PlaygroundScreen';
import { ProgressScreen } from './app/screens/ProgressScreen';
import { SessionScreen } from './app/screens/SessionScreen';

export default function App() {
  const [destination, setDestination] = useState<AppDestination>('home');
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [labScenarioId, setLabScenarioId] = useState<string | undefined>(undefined);

  const {
    status,
    errorMessage,
    record,
    hasPersonalActivity,
    retryLoad,
    setPreferredMode,
    recordAttempt,
    completeSession,
    markScenarioExplored,
    toggleSavedScenario,
    toggleBookmarkTechnology,
    markChallengeSolved,
    resetProgress,
  } = useProgressStore();

  const bundleValidation = useMemo(
    () => validateContentBundle(TECHQUEST_CONTENT_BUNDLE),
    []
  );

  if (!bundleValidation.ok || !bundleValidation.data) {
    return (
      <main className="min-h-dvh bg-[var(--tq-bg)] p-6">
        <div className="max-w-2xl mx-auto">
          <Banner
            variant="error"
            title="Content schema validation failed"
            description={bundleValidation.errors.join(' ')}
          />
        </div>
      </main>
    );
  }

  const bundle = bundleValidation.data;
  const activeSession = activeSessionId
    ? bundle.sessions.find((s) => s.id === activeSessionId) ?? null
    : null;

  const handleNavigate = (next: AppDestination) => {
    setActiveSessionId(null);
    setDestination(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openLabScenario = (scenarioId?: string) => {
    setActiveSessionId(null);
    setLabScenarioId(scenarioId);
    setDestination('lab');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <AppShell
      activeDestination={destination}
      onNavigate={handleNavigate}
      preferredMode={record.preferredMode}
      onChangeMode={setPreferredMode}
      hideBottomNav={Boolean(activeSession)}
    >
      {activeSession ? (
        <SessionScreen
          key={activeSession.id}
          session={activeSession}
          onClose={() => setActiveSessionId(null)}
          onRecordAttempt={(stageId, optionId, isCorrect, skillId) =>
            recordAttempt({ stageId, selectedOptionId: optionId, isCorrect }, skillId)
          }
          onCompleteSession={completeSession}
          onReplayInLab={openLabScenario}
        />
      ) : null}

      {!activeSession && destination === 'home' ? (
        <HomeScreen
          bundle={bundle}
          progress={record}
          storageStatus={status}
          storageError={errorMessage}
          onRetryStorage={retryLoad}
          onStartSession={(sessionId) => setActiveSessionId(sessionId)}
          onOpenChallenges={() => handleNavigate('challenges')}
        />
      ) : null}

      {!activeSession && destination === 'explore' ? (
        <ExploreScreen
          bundle={bundle}
          progress={record}
          onToggleBookmark={toggleBookmarkTechnology}
          onStartSession={(sessionId) => setActiveSessionId(sessionId)}
          onOpenLab={openLabScenario}
        />
      ) : null}

      {!activeSession && destination === 'lab' ? (
        <PlaygroundScreen
          bundle={bundle}
          initialScenarioId={labScenarioId}
          progress={record}
          storageStatus={status}
          storageError={errorMessage}
          onToggleSave={toggleSavedScenario}
          onScenarioComplete={(scenarioId) =>
            markScenarioExplored(
              scenarioId,
              scenarioId === 'java-aliasing' ? 'skill-memory-refs' : 'skill-hashing'
            )
          }
        />
      ) : null}

      {!activeSession && destination === 'challenges' ? (
        <ChallengesScreen
          bundle={bundle}
          progress={record}
          onChallengeSolved={markChallengeSolved}
          onRecordAttempt={(stageId, optionId, isCorrect, skillId) =>
            recordAttempt({ stageId, selectedOptionId: optionId, isCorrect }, skillId)
          }
          onOpenLab={openLabScenario}
        />
      ) : null}

      {!activeSession && destination === 'progress' ? (
        <ProgressScreen
          bundle={bundle}
          progress={record}
          hasPersonalActivity={hasPersonalActivity}
          storageStatus={status}
          storageError={errorMessage}
          onRetryStorage={retryLoad}
          onResetProgress={() => {
            void resetProgress();
          }}
          onOpenLab={() => openLabScenario('java-aliasing')}
        />
      ) : null}
    </AppShell>
  );
}
