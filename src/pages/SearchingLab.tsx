import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, Shuffle } from 'lucide-react';
import type { SearchingAlgorithmId } from '../types/execution';
import { LINEAR_SEARCH_JAVA, generateLinearSearchSteps } from '../algorithms/searching/linearSearch';
import { BINARY_SEARCH_JAVA, generateBinarySearchSteps } from '../algorithms/searching/binarySearch';
import { getMetadataById } from '../data/algorithmMetadata';
import { generateRandomArray, isArraySortedAsc, parseNumberArray, parseSingleInteger } from '../utils/validation';
import { useExecution } from '../hooks/useExecution';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { useProgress } from '../hooks/useProgress';
import { JavaCodePanel } from '../components/visualizer/JavaCodePanel';
import { PlaybackControls } from '../components/visualizer/PlaybackControls';
import { VariableInspector } from '../components/visualizer/VariableInspector';

const DEFAULT_SORTED = [4, 11, 19, 27, 35, 42, 56, 68, 74, 89];

export const SearchingLab: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const initialAlgo = (params.get('algo') as SearchingAlgorithmId) || 'binary';
  const validAlgo: SearchingAlgorithmId = initialAlgo === 'linear' ? 'linear' : 'binary';

  const [algo, setAlgo] = useState<SearchingAlgorithmId>(validAlgo);
  const [array, setArray] = useState<number[]>(DEFAULT_SORTED);
  const [rawArray, setRawArray] = useState(DEFAULT_SORTED.join(', '));
  const [target, setTarget] = useState(56);
  const [rawTarget, setRawTarget] = useState('56');
  const [error, setError] = useState<string | null>(null);

  const { progress, recordExploration, recordCompletion } = useProgress();

  useEffect(() => {
    const paramAlgo = params.get('algo') as SearchingAlgorithmId;
    if (paramAlgo === 'linear' || paramAlgo === 'binary') {
      setAlgo(paramAlgo);
    }
  }, [params]);

  const sortedAsc = useMemo(() => isArraySortedAsc(array), [array]);
  const needsSortWarning = algo === 'binary' && !sortedAsc;

  const meta = getMetadataById(algo)!;

  const snapshots = useMemo(() => {
    if (algo === 'linear') {
      return generateLinearSearchSteps(array, target);
    }
    return generateBinarySearchSteps(sortedAsc ? array : [...array].sort((a, b) => a - b), target);
  }, [algo, array, target, sortedAsc]);

  const handleComplete = useCallback(() => {
    recordCompletion(algo);
  }, [algo, recordCompletion]);

  const exec = useExecution({
    totalSteps: snapshots.length,
    initialSpeed: progress.defaultSpeed,
    onComplete: handleComplete,
  });

  useEffect(() => {
    recordExploration(
      algo,
      meta.name,
      'searching',
      `/searching?algo=${algo}`,
      `target=${target} in [${array.slice(0, 6).join(', ')}${array.length > 6 ? '...' : ''}]`
    );
  }, [algo, target, array, meta.name, recordExploration]);

  useKeyboardShortcuts({
    onTogglePlay: exec.togglePlay,
    onNext: exec.stepForward,
    onPrev: exec.stepBackward,
    onRestart: exec.restart,
  });

  const snap = snapshots[Math.min(exec.currentStep, snapshots.length - 1)];

  const handleApply = () => {
    const arrRes = parseNumberArray(rawArray, 1, 16);
    if (arrRes.error) {
      setError(arrRes.error);
      return;
    }
    const tgtRes = parseSingleInteger(rawTarget);
    if (tgtRes.error || tgtRes.value === null) {
      setError(tgtRes.error);
      return;
    }
    setError(null);
    setArray(arrRes.values);
    setTarget(tgtRes.value);
  };

  const handleSortCopy = () => {
    const sorted = [...array].sort((a, b) => a - b);
    setArray(sorted);
    setRawArray(sorted.join(', '));
    setError(null);
  };

  const handleRandomize = () => {
    const arr = generateRandomArray(10, 2, 96);
    const next = algo === 'binary' ? arr.sort((a, b) => a - b) : arr;
    const pickTarget = Math.random() > 0.25 ? next[Math.floor(Math.random() * next.length)] : 99;
    setArray(next);
    setRawArray(next.join(', '));
    setTarget(pickTarget);
    setRawTarget(String(pickTarget));
    setError(null);
  };

  const handleSelectAlgo = (id: SearchingAlgorithmId) => {
    setAlgo(id);
    setParams({ algo: id });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-cyan-600 dark:text-cyan-400 font-medium">Searching Algorithm Lab</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-0.5">{meta.name}</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-2xl">{meta.description}</p>
        </div>
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] shrink-0">
          {(['linear', 'binary'] as SearchingAlgorithmId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSelectAlgo(id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                algo === id
                  ? 'bg-violet-600 text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {id === 'linear' ? 'Linear Search' : 'Binary Search'}
            </button>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="surface-panel rounded-xl p-4 flex flex-col lg:flex-row lg:items-end gap-4">
        <div className="flex-1 min-w-0">
          <label htmlFor="search-arr" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
            Array values
          </label>
          <input
            id="search-arr"
            value={rawArray}
            onChange={(e) => setRawArray(e.target.value)}
            className="w-full h-9 px-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] font-mono text-xs text-[var(--text-primary)] focus:outline-none focus:border-cyan-500"
          />
        </div>
        <div className="w-full lg:w-32">
          <label htmlFor="search-target" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
            Target value
          </label>
          <input
            id="search-target"
            value={rawTarget}
            onChange={(e) => setRawTarget(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleApply()}
            className="w-full h-9 px-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] font-mono text-xs text-[var(--text-primary)] focus:outline-none focus:border-cyan-500"
          />
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleApply}
            className="px-4 h-9 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium cursor-pointer"
          >
            Apply
          </button>
          <button
            type="button"
            onClick={handleRandomize}
            className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" /> Randomize
          </button>
        </div>
      </div>

      {error && <p className="text-xs text-rose-500">{error}</p>}

      {needsSortWarning && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs text-amber-700 dark:text-amber-300">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>Binary Search requires a sorted array. Currently visualizing a sorted copy.</span>
          </div>
          <button
            type="button"
            onClick={handleSortCopy}
            className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0"
          >
            Sort My Input
          </button>
        </div>
      )}

      {/* Split Stage */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-7 space-y-4">
          <div className="surface-panel rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
              <div className="flex flex-wrap items-center gap-4">
                <span>Target: <strong className="font-mono text-[var(--text-primary)]">{snap.target}</strong></span>
                <span>Range: <strong className="font-mono text-[var(--text-primary)]">[{snap.left}..{snap.right}]</strong></span>
                <span>Comparisons: <strong className="font-mono text-amber-500">{snap.stats.comparisons}</strong></span>
              </div>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {snap.phase === 'found'
                  ? `FOUND @ ${snap.foundIndex}`
                  : snap.phase === 'notFound'
                  ? 'NOT FOUND (-1)'
                  : 'SCANNING'}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-10 gap-2 pt-4 pb-2">
              {snap.array.map((val, idx) => {
                const isFound = snap.foundIndex === idx;
                const isMid = algo === 'binary' && snap.mid === idx;
                const isCurrent = snap.currentIndex === idx;
                const isElim = snap.eliminated.includes(idx);
                const isLeft = algo === 'binary' && idx === snap.left && snap.left <= snap.right;
                const isRight = algo === 'binary' && idx === snap.right && snap.left <= snap.right;

                return (
                  <div key={idx} className="flex flex-col items-center gap-1.5">
                    <span className="font-mono text-[10px] h-4 text-cyan-600 dark:text-cyan-400 font-semibold">
                      {[isLeft ? 'L' : '', isMid ? 'M' : '', isRight ? 'R' : ''].filter(Boolean).join('/')}
                    </span>
                    <div
                      className={`w-full rounded-xl border py-3.5 text-center transition-all duration-200 ${
                        isFound
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-600 dark:text-emerald-300 scale-105'
                          : isCurrent || isMid
                          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-700 dark:text-cyan-200 scale-[1.03]'
                          : isElim
                          ? 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] opacity-35 line-through'
                          : 'bg-[var(--bg-secondary)] border-[var(--border-strong)]'
                      }`}
                    >
                      <span className="font-mono text-sm font-semibold tabular-nums">{val}</span>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--text-muted)] tabular-nums">[{idx}]</span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-4 pt-3 border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)]">
              <span>L = Left boundary</span>
              <span>M = Midpoint</span>
              <span>R = Right boundary</span>
              <span>Crossed out = Eliminated range</span>
            </div>
          </div>

          <PlaybackControls
            currentStep={exec.currentStep}
            maxStep={exec.maxStep}
            isPlaying={exec.isPlaying}
            speed={exec.speed}
            onTogglePlay={exec.togglePlay}
            onStepBack={exec.stepBackward}
            onStepForward={exec.stepForward}
            onRestart={exec.restart}
            onSpeedChange={exec.setSpeed}
            onJumpTo={exec.jumpTo}
            explanation={snap.explanation}
          />

          <VariableInspector variables={snap.variables} />
        </div>

        <div className="xl:col-span-5 space-y-4">
          <JavaCodePanel
            title={`${meta.name} (Java)`}
            lines={algo === 'linear' ? LINEAR_SEARCH_JAVA : BINARY_SEARCH_JAVA}
            activeLine={snap.line}
            whyLine={snap.whyLine}
          />
          <div className="surface-panel rounded-xl p-5 space-y-3 text-xs">
            <h2 className="font-display text-sm font-semibold">Complexity Summary</h2>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-2.5 rounded-lg bg-[var(--bg-secondary)]">
                <p className="text-[var(--text-muted)]">Best Case</p>
                <p className="font-mono text-emerald-500 font-semibold mt-0.5">{meta.timeBest}</p>
              </div>
              <div className="p-2.5 rounded-lg bg-[var(--bg-secondary)]">
                <p className="text-[var(--text-muted)]">Worst Case</p>
                <p className="font-mono text-amber-500 font-semibold mt-0.5">{meta.timeWorst}</p>
              </div>
            </div>
            <p className="text-[var(--text-secondary)] leading-relaxed">{meta.keyTakeaway}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
