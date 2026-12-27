import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, Lock } from 'lucide-react';
import { useProgress } from '../hooks/useProgress';
import { ALGORITHM_METADATA } from '../data/algorithmMetadata';
import { ProgressRing } from '../components/common/ProgressRing';

export const MyProgress: React.FC = () => {
  const { progress, achievements } = useProgress();

  const total = ALGORITHM_METADATA.length;
  const explored = progress.exploredModules.length;
  const completed = progress.completedModules.length;
  const unlocked = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">My Progress</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Achievements unlock strictly when you complete the corresponding visualizations.
        </p>
      </div>

      {/* Summary Rings */}
      <div className="surface-panel rounded-xl p-6 grid grid-cols-2 sm:grid-cols-4 gap-6 place-items-center">
        <ProgressRing value={explored} max={total} label="Modules Explored" color="#22D3EE" size={96} />
        <ProgressRing value={completed} max={total} label="Completed Traces" color="#8B5CF6" size={96} />
        <ProgressRing value={unlocked} max={achievements.length} label="Achievements" color="#34D399" size={96} />
        <ProgressRing value={progress.solvedChallenges.length} max={5} label="Challenges Solved" color="#FBBF24" size={96} />
      </div>

      {/* Achievements */}
      <section className="space-y-3">
        <h2 className="font-display text-base font-semibold">Achievements</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((a) => (
            <div
              key={a.id}
              className={`surface-panel rounded-xl p-5 space-y-2 ${
                a.unlocked ? 'border-emerald-500/40' : 'opacity-75'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-display font-semibold text-sm text-[var(--text-primary)]">{a.title}</p>
                {a.unlocked ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                ) : (
                  <Lock className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                )}
              </div>
              <p className="text-xs text-[var(--text-secondary)]">{a.description}</p>
              <p className="text-[11px] font-medium text-[var(--text-muted)]">
                {a.unlocked ? 'Unlocked' : 'Locked'}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Module checklist */}
      <section className="space-y-3">
        <h2 className="font-display text-base font-semibold">Module Checklist</h2>
        <div className="surface-panel rounded-xl divide-y divide-[var(--border-subtle)]">
          {ALGORITHM_METADATA.map((item) => {
            const isCompleted = progress.completedModules.includes(item.id);
            const isExplored = progress.exploredModules.includes(item.id);
            return (
              <Link
                key={item.id}
                to={item.route}
                className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-[var(--bg-secondary)] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  ) : (
                    <Circle className={`w-4 h-4 shrink-0 ${isExplored ? 'text-cyan-500' : 'text-[var(--text-muted)]'}`} />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">{item.name}</p>
                    <p className="text-xs text-[var(--text-muted)] capitalize">{item.category}</p>
                  </div>
                </div>
                <span className="text-xs text-[var(--text-muted)] whitespace-nowrap">
                  {isCompleted ? 'Completed' : isExplored ? 'Explored' : 'Not started'}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};
