import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Eye, Lightbulb } from 'lucide-react';
import { CODING_CHALLENGES, getDailyChallengeIndex } from '../data/challenges';
import { useProgress } from '../hooks/useProgress';

export const ChallengesPage: React.FC = () => {
  const dailyIdx = getDailyChallengeIndex();
  const [selectedIdx, setSelectedIdx] = useState(dailyIdx);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const { progress, markChallengeSolved } = useProgress();

  const challenge = CODING_CHALLENGES[selectedIdx];
  const isSolved = progress.solvedChallenges.includes(challenge.id);

  const selectChallenge = (idx: number) => {
    setSelectedIdx(idx);
    setShowHint(false);
    setShowSolution(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs text-cyan-600 dark:text-cyan-400 font-medium">Built-in Practice Library</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-0.5">
          Daily Coding Challenges
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Curated algorithm prompts with hints, sample inputs, and annotated Java solutions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-4 space-y-2">
          {CODING_CHALLENGES.map((c, idx) => {
            const solved = progress.solvedChallenges.includes(c.id);
            const active = idx === selectedIdx;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => selectChallenge(idx)}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-violet-600/12 border-violet-500/55'
                    : 'surface-panel hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                  <span>
                    {idx === dailyIdx ? 'Today · ' : ''}
                    {c.difficulty} · {c.concept}
                  </span>
                  {solved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                </div>
                <p className="font-display text-sm font-semibold text-[var(--text-primary)] mt-1">{c.title}</p>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 surface-panel rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs text-[var(--text-muted)]">
                {challenge.difficulty} · {challenge.concept}
              </p>
              <h2 className="font-display text-xl font-bold mt-1">{challenge.title}</h2>
            </div>
            <button
              type="button"
              onClick={() => markChallengeSolved(challenge.id)}
              disabled={isSolved}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                isSolved
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/40 cursor-default'
                  : 'bg-violet-600 hover:bg-violet-500 text-white'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isSolved ? 'Marked Reviewed' : 'Mark as Completed'}
            </button>
          </div>

          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{challenge.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
              <p className="text-[11px] font-medium text-[var(--text-muted)] mb-1">Sample Input</p>
              <p className="font-mono text-xs text-[var(--text-primary)]">{challenge.sampleInput}</p>
            </div>
            <div className="p-3.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
              <p className="text-[11px] font-medium text-[var(--text-muted)] mb-1">Expected Output</p>
              <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400">{challenge.expectedOutput}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium cursor-pointer"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              {showHint ? 'Hide Hint' : 'Show Hint'}
            </button>
            <button
              type="button"
              onClick={() => setShowSolution((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-cyan-500" />
              {showSolution ? 'Hide Java Solution' : 'Reveal Java Solution'}
            </button>
            <Link
              to={challenge.relatedRoute}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline ml-auto"
            >
              Open related visualizer <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {showHint && (
            <div className="p-4 rounded-lg border border-amber-500/35 bg-amber-500/10 text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
              <strong>Hint:</strong> {challenge.hint}
            </div>
          )}

          {showSolution && (
            <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
              <pre className="p-4 rounded-xl bg-[#0B101D] border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto leading-6">
                {challenge.javaSolution}
              </pre>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{challenge.explanation}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
