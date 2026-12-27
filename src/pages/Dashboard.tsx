import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Code2, GitBranch, Layers, Search, Target, TrendingUp } from 'lucide-react';
import { useProgress } from '../hooks/useProgress';
import { ALGORITHM_METADATA } from '../data/algorithmMetadata';
import { CODING_CHALLENGES, getDailyChallengeIndex } from '../data/challenges';
import { ProgressRing } from '../components/common/ProgressRing';

export const Dashboard: React.FC = () => {
  const { progress, achievements } = useProgress();
  const dailyChallenge = CODING_CHALLENGES[getDailyChallengeIndex()];
  const latestSession = progress.sessions[0] ?? null;

  const totalModules = ALGORITHM_METADATA.length;
  const completedCount = progress.completedModules.length;
  const exploredCount = progress.exploredModules.length;
  const unlockedAchievements = achievements.filter((a) => a.unlocked).length;

  const featured = ALGORITHM_METADATA.filter((m) =>
    ['merge', 'binary', 'fibonacci', 'ds-tree'].includes(m.id)
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            Welcome to your Visual Lab.
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Explore the mechanics behind every algorithm. All progress is recorded locally in your browser.
          </p>
        </div>
        <Link
          to="/compare"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-panel)] text-xs font-medium text-[var(--text-primary)] hover:border-violet-500/50 transition-colors whitespace-nowrap shrink-0"
        >
          Compare Algorithms <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Top row: Continue Learning + Learning Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 surface-panel rounded-xl p-6 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <p className="text-xs font-medium text-cyan-600 dark:text-cyan-400">Continue Learning</p>
            {latestSession ? (
              <>
                <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  {latestSession.moduleName}
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  Last run: {latestSession.inputSummary} · {latestSession.completed ? 'Completed' : 'In progress'}
                </p>
              </>
            ) : (
              <>
                <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  Start with Bubble Sort or Binary Search
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  You have not completed a visualization trace yet. Launch any lab to begin recording your real progress.
                </p>
              </>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={latestSession ? latestSession.route : '/sorting?algo=bubble'}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium transition-colors"
            >
              {latestSession ? 'Resume Module' : 'Launch Sorting Lab'} <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/progress"
              className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              View full progress →
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 surface-panel rounded-xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold">Learning Progress</h2>
            <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
              {progress.sessions.length} session{progress.sessions.length === 1 ? '' : 's'}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1">
            <ProgressRing value={exploredCount} max={totalModules} label="Explored" color="#22D3EE" />
            <ProgressRing value={completedCount} max={totalModules} label="Completed" color="#8B5CF6" />
            <ProgressRing value={unlockedAchievements} max={achievements.length} label="Badges" color="#34D399" />
          </div>
        </div>
      </div>

      {/* Quick Launch */}
      <section className="space-y-3">
        <h2 className="font-display text-base font-semibold">Quick Launch</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: 'Sorting', to: '/sorting', icon: BarChart3 },
            { label: 'Searching', to: '/searching', icon: Search },
            { label: 'Recursion', to: '/recursion', icon: GitBranch },
            { label: 'Data Structures', to: '/data-structures', icon: Layers },
            { label: 'Playground', to: '/playground', icon: Code2 },
            { label: 'Complexity', to: '/complexity', icon: TrendingUp },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                to={item.to}
                className="surface-panel rounded-xl p-4 flex flex-col items-start gap-3 hover:border-violet-500/45 transition-colors"
              >
                <Icon className="w-4 h-4 text-cyan-500" />
                <span className="text-sm font-medium text-[var(--text-primary)]">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured + Daily Challenge */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <section className="lg:col-span-7 space-y-3">
          <h2 className="font-display text-base font-semibold">Featured Visualizations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {featured.map((item) => (
              <Link
                key={item.id}
                to={item.route}
                className="surface-panel rounded-xl p-5 hover:border-cyan-500/45 transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <p className="text-xs text-[var(--text-muted)] capitalize">
                    {item.category} · <span className="font-mono text-cyan-600 dark:text-cyan-400">{item.timeAverage}</span>
                  </p>
                  <h3 className="font-display font-semibold text-[var(--text-primary)] mt-1">{item.name}</h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">{item.shortDesc}</p>
                </div>
                <span className="text-xs font-medium text-violet-600 dark:text-violet-400">Open tracer →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 space-y-3 flex flex-col">
          <h2 className="font-display text-base font-semibold">Daily Coding Challenge</h2>
          <div className="surface-panel rounded-xl p-6 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <Target className="w-3.5 h-3.5 text-amber-500" />
                <span>{dailyChallenge.difficulty}</span>
                <span>·</span>
                <span>{dailyChallenge.concept}</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                {dailyChallenge.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {dailyChallenge.description}
              </p>
              <div className="px-3 py-2 rounded-lg bg-[var(--bg-secondary)] font-mono text-xs text-[var(--text-primary)] overflow-x-auto">
                {dailyChallenge.sampleInput}
              </div>
            </div>
            <Link
              to="/challenges"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--bg-secondary)] hover:bg-violet-600 hover:text-white border border-[var(--border-subtle)] text-xs font-medium transition-colors"
            >
              Open Challenge &amp; Hint <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      </div>

      {/* Recently Explored */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-semibold">Recently Explored</h2>
          <Link to="/sessions" className="text-xs text-violet-600 dark:text-violet-400 hover:underline">
            All sessions →
          </Link>
        </div>
        {progress.sessions.length === 0 ? (
          <div className="surface-panel rounded-xl px-6 py-8 text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              No sessions recorded yet. Run any algorithm or data structure lab to see your real history here.
            </p>
          </div>
        ) : (
          <div className="surface-panel rounded-xl divide-y divide-[var(--border-subtle)]">
            {progress.sessions.slice(0, 5).map((s) => (
              <Link
                key={s.id}
                to={s.route}
                className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-[var(--bg-secondary)] transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[var(--text-primary)] truncate">{s.moduleName}</p>
                  <p className="text-xs text-[var(--text-muted)] truncate">{s.inputSummary}</p>
                </div>
                <div className="flex items-center gap-4 text-xs shrink-0">
                  <span className={s.completed ? 'text-emerald-600 dark:text-emerald-400 font-medium' : 'text-[var(--text-muted)]'}>
                    {s.completed ? 'Completed' : 'Explored'}
                  </span>
                  <span className="font-mono text-[var(--text-muted)] tabular-nums hidden sm:inline">
                    {new Date(s.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
