import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Shuffle } from 'lucide-react';
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { SortOrder, SortingAlgorithmId } from '../types/execution';
import { BUBBLE_SORT_JAVA, generateBubbleSortSteps } from '../algorithms/sorting/bubbleSort';
import { SELECTION_SORT_JAVA, generateSelectionSortSteps } from '../algorithms/sorting/selectionSort';
import { INSERTION_SORT_JAVA, generateInsertionSortSteps } from '../algorithms/sorting/insertionSort';
import { MERGE_SORT_JAVA, generateMergeSortSteps } from '../algorithms/sorting/mergeSort';
import { getMetadataById } from '../data/algorithmMetadata';
import { generateRandomArray, parseNumberArray } from '../utils/validation';
import { useExecution } from '../hooks/useExecution';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { useProgress } from '../hooks/useProgress';
import { JavaCodePanel } from '../components/visualizer/JavaCodePanel';
import { PlaybackControls } from '../components/visualizer/PlaybackControls';
import { VariableInspector } from '../components/visualizer/VariableInspector';

const ALGO_OPTIONS: { id: SortingAlgorithmId; label: string }[] = [
  { id: 'bubble', label: 'Bubble Sort' },
  { id: 'selection', label: 'Selection Sort' },
  { id: 'insertion', label: 'Insertion Sort' },
  { id: 'merge', label: 'Merge Sort' },
];

const JAVA_MAP: Record<SortingAlgorithmId, string[]> = {
  bubble: BUBBLE_SORT_JAVA,
  selection: SELECTION_SORT_JAVA,
  insertion: INSERTION_SORT_JAVA,
  merge: MERGE_SORT_JAVA,
};

const DEFAULT_ARRAY = [42, 17, 68, 9, 55, 29, 81, 34];

function runSort(algo: SortingAlgorithmId, arr: number[], order: SortOrder) {
  switch (algo) {
    case 'bubble':
      return generateBubbleSortSteps(arr, order);
    case 'selection':
      return generateSelectionSortSteps(arr, order);
    case 'insertion':
      return generateInsertionSortSteps(arr, order);
    case 'merge':
      return generateMergeSortSteps(arr, order);
  }
}

export const SortingLab: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const initialAlgo = (params.get('algo') as SortingAlgorithmId) || 'bubble';
  const validAlgo: SortingAlgorithmId = ['bubble', 'selection', 'insertion', 'merge'].includes(initialAlgo)
    ? initialAlgo
    : 'bubble';

  const [algo, setAlgo] = useState<SortingAlgorithmId>(validAlgo);
  const [order, setOrder] = useState<SortOrder>('asc');
  const [size, setSize] = useState(8);
  const [rawInput, setRawInput] = useState(DEFAULT_ARRAY.join(', '));
  const [array, setArray] = useState<number[]>(DEFAULT_ARRAY);
  const [inputError, setInputError] = useState<string | null>(null);

  const { progress, recordExploration, recordCompletion } = useProgress();

  useEffect(() => {
    const paramAlgo = params.get('algo') as SortingAlgorithmId;
    if (paramAlgo && ['bubble', 'selection', 'insertion', 'merge'].includes(paramAlgo)) {
      setAlgo(paramAlgo);
    }
  }, [params]);

  const meta = getMetadataById(algo)!;

  const snapshots = useMemo(() => runSort(algo, array, order), [algo, array, order]);

  const handleComplete = useCallback(() => {
    recordCompletion(algo);
  }, [algo, recordCompletion]);

  const exec = useExecution({
    totalSteps: snapshots.length,
    initialSpeed: progress.defaultSpeed,
    onComplete: handleComplete,
  });

  useEffect(() => {
    recordExploration(algo, meta.name, 'sorting', `/sorting?algo=${algo}`, `[${array.join(', ')}] (${order})`);
  }, [algo, array, order, meta.name, recordExploration]);

  useKeyboardShortcuts({
    onTogglePlay: exec.togglePlay,
    onNext: exec.stepForward,
    onPrev: exec.stepBackward,
    onRestart: exec.restart,
  });

  const snap = snapshots[Math.min(exec.currentStep, snapshots.length - 1)];

  const maxAbsVal = useMemo(() => {
    const m = Math.max(10, ...array.map((v) => Math.abs(v)));
    return m;
  }, [array]);

  const hasNegative = array.some((v) => v < 0);

  const handleApplyInput = () => {
    const parsed = parseNumberArray(rawInput, 1, 20);
    if (parsed.error) {
      setInputError(parsed.error);
      return;
    }
    setInputError(null);
    setArray(parsed.values);
    setSize(parsed.values.length);
  };

  const handleRandomize = () => {
    const next = generateRandomArray(size, 5, 95);
    setArray(next);
    setRawInput(next.join(', '));
    setInputError(null);
  };

  const handleReset = () => {
    setArray(DEFAULT_ARRAY);
    setSize(DEFAULT_ARRAY.length);
    setRawInput(DEFAULT_ARRAY.join(', '));
    setOrder('asc');
    setInputError(null);
  };

  const selectAlgo = (id: SortingAlgorithmId) => {
    setAlgo(id);
    setParams({ algo: id });
  };

  // Real comparison counts for the same array across all 4 sorting algorithms
  const comparisonChartData = useMemo(() => {
    return ALGO_OPTIONS.map((opt) => {
      const steps = runSort(opt.id, array, order);
      const last = steps[steps.length - 1];
      return {
        name: opt.label.replace(' Sort', ''),
        comparisons: last.stats.comparisons,
        swaps: last.stats.swaps,
        id: opt.id,
      };
    });
  }, [array, order]);

  const minVal = Math.min(0, ...array);
  const rangeSpan = Math.max(1, Math.max(...array) - minVal);

  return (
    <div className="space-y-6">
      {/* Header & Algorithm Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-cyan-600 dark:text-cyan-400 font-medium">Sorting Algorithm Lab</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-0.5">{meta.name}</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-2xl">{meta.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] shrink-0">
          {ALGO_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => selectAlgo(opt.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                algo === opt.id
                  ? 'bg-violet-600 text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {opt.label.replace(' Sort', '')}
            </button>
          ))}
        </div>
      </div>

      {/* Input toolbar */}
      <div className="surface-panel rounded-xl p-4 flex flex-col lg:flex-row lg:items-end gap-4">
        <div className="flex-1 min-w-0">
          <label htmlFor="sort-input" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
            Custom array (integers separated by commas, negative values supported)
          </label>
          <div className="flex gap-2">
            <input
              id="sort-input"
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleApplyInput()}
              placeholder="e.g. 42, 17, 68, 9, 55"
              className="flex-1 min-w-0 h-9 px-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] font-mono text-xs text-[var(--text-primary)] focus:outline-none focus:border-cyan-500"
            />
            <button
              type="button"
              onClick={handleApplyInput}
              className="px-4 h-9 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium cursor-pointer whitespace-nowrap shrink-0"
            >
              Apply
            </button>
          </div>
          {inputError && <p className="text-xs text-rose-500 mt-1.5">{inputError}</p>}
        </div>

        <div className="flex flex-wrap items-end gap-3 shrink-0">
          <div>
            <label htmlFor="sort-size" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
              Size: <span className="font-mono tabular-nums">{size}</span>
            </label>
            <input
              id="sort-size"
              type="range"
              min={3}
              max={16}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-28 h-2 accent-violet-500 cursor-pointer"
            />
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] h-9">
            <button
              type="button"
              onClick={() => setOrder('asc')}
              className={`px-2.5 py-1 text-xs rounded-md cursor-pointer transition-colors ${
                order === 'asc' ? 'bg-cyan-600 text-white font-medium' : 'text-[var(--text-secondary)]'
              }`}
            >
              Asc
            </button>
            <button
              type="button"
              onClick={() => setOrder('desc')}
              className={`px-2.5 py-1 text-xs rounded-md cursor-pointer transition-colors ${
                order === 'desc' ? 'bg-cyan-600 text-white font-medium' : 'text-[var(--text-secondary)]'
              }`}
            >
              Desc
            </button>
          </div>

          <button
            type="button"
            onClick={handleRandomize}
            className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer whitespace-nowrap"
          >
            <Shuffle className="w-3.5 h-3.5" /> Randomize
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="px-3 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer whitespace-nowrap"
          >
            Reset Input
          </button>
        </div>
      </div>

      {/* Main Split Stage */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-7 space-y-4">
          {/* Bar Visualization Canvas */}
          <div className="surface-panel rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-secondary)]">
              <div className="flex flex-wrap items-center gap-3.5">
                <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-sky-500/75" /> Default</span>
                <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-amber-400" /> Comparing</span>
                <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-violet-500" /> Swapping / Write</span>
                <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-cyan-400" /> Active</span>
                <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-400" /> Sorted</span>
              </div>
              {snap.mergeRange && (
                <span className="font-mono text-cyan-600 dark:text-cyan-400">
                  Range [{snap.mergeRange[0]}..{snap.mergeRange[1]}]
                </span>
              )}
            </div>

            <div className="h-64 sm:h-72 flex items-end justify-between gap-1.5 sm:gap-2.5 pt-4 pb-1 px-1 bg-[var(--bg-secondary)]/50 rounded-lg border border-[var(--border-subtle)] overflow-x-auto">
              {snap.array.map((val, idx) => {
                const isComparing = snap.comparing.includes(idx);
                const isSwapping = snap.swapping.includes(idx);
                const isActive = snap.active.includes(idx);
                const isSorted = snap.sorted.includes(idx);
                const inMerge = snap.mergeRange
                  ? idx >= snap.mergeRange[0] && idx <= snap.mergeRange[1]
                  : true;

                const heightPct = hasNegative
                  ? 16 + ((val - minVal) / rangeSpan) * 74
                  : Math.max(12, (Math.abs(val) / maxAbsVal) * 86);

                let barColor = 'bg-sky-500/75';
                let stateLabel = 'default';
                if (isSwapping) {
                  barColor = 'bg-violet-500';
                  stateLabel = 'swapping';
                } else if (isComparing) {
                  barColor = 'bg-amber-400';
                  stateLabel = 'comparing';
                } else if (isActive) {
                  barColor = 'bg-cyan-400';
                  stateLabel = 'active';
                } else if (isSorted) {
                  barColor = 'bg-emerald-400';
                  stateLabel = 'sorted';
                }

                return (
                  <div
                    key={idx}
                    className={`flex-1 min-w-[24px] h-full flex flex-col items-center justify-end gap-1.5 transition-opacity duration-200 ${
                      inMerge ? 'opacity-100' : 'opacity-35'
                    }`}
                    title={`Index ${idx}: ${val} (${stateLabel})`}
                  >
                    <span className="font-mono text-[11px] font-medium text-[var(--text-primary)] tabular-nums">
                      {val}
                    </span>
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-t-md transition-all duration-200 ${barColor}`}
                    />
                    <span className="font-mono text-[10px] text-[var(--text-muted)] tabular-nums">
                      {idx}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Playback Controls */}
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

          {/* Live Statistics */}
          <div className="surface-panel rounded-xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-[var(--text-muted)]">Comparisons</p>
              <p className="font-mono text-xl font-semibold tabular-nums text-amber-500 mt-0.5">
                {snap.stats.comparisons}
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--text-muted)]">{algo === 'merge' ? 'Writes' : 'Swaps / Shifts'}</p>
              <p className="font-mono text-xl font-semibold tabular-nums text-violet-500 mt-0.5">
                {snap.stats.swaps}
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--text-muted)]">Array Accesses</p>
              <p className="font-mono text-xl font-semibold tabular-nums text-cyan-500 mt-0.5">
                {snap.stats.accesses}
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--text-muted)]">Progress</p>
              <p className="font-mono text-xl font-semibold tabular-nums text-emerald-500 mt-0.5">
                {exec.maxStep > 0 ? Math.round((exec.currentStep / exec.maxStep) * 100) : 100}%
              </p>
            </div>
          </div>

          <VariableInspector variables={snap.variables} />
        </div>

        {/* Right: Java Code Panel & Metadata */}
        <div className="xl:col-span-5 space-y-4">
          <JavaCodePanel
            title={`${meta.name} (Java)`}
            lines={JAVA_MAP[algo]}
            activeLine={snap.line}
            whyLine={snap.whyLine}
          />

          <div className="surface-panel rounded-xl p-5 space-y-4">
            <h2 className="font-display text-sm font-semibold">Complexity &amp; Key Takeaway</h2>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 rounded-lg bg-[var(--bg-secondary)]">
                <p className="text-[var(--text-muted)]">Best Case</p>
                <p className="font-mono text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">{meta.timeBest}</p>
              </div>
              <div className="p-2.5 rounded-lg bg-[var(--bg-secondary)]">
                <p className="text-[var(--text-muted)]">Average Case</p>
                <p className="font-mono text-amber-600 dark:text-amber-400 font-semibold mt-0.5">{meta.timeAverage}</p>
              </div>
              <div className="p-2.5 rounded-lg bg-[var(--bg-secondary)]">
                <p className="text-[var(--text-muted)]">Worst Case</p>
                <p className="font-mono text-rose-600 dark:text-rose-400 font-semibold mt-0.5">{meta.timeWorst}</p>
              </div>
              <div className="p-2.5 rounded-lg bg-[var(--bg-secondary)]">
                <p className="text-[var(--text-muted)]">Space · Stable</p>
                <p className="font-mono text-cyan-600 dark:text-cyan-400 font-semibold mt-0.5">
                  {meta.space} · {meta.stable}
                </p>
              </div>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{meta.keyTakeaway}</p>
          </div>
        </div>
      </div>

      {/* Live Comparison Chart across all 4 sorts on the current input */}
      <div className="surface-panel rounded-xl p-6 space-y-4">
        <div>
          <h2 className="font-display text-base font-semibold">
            Comparison Count on Current Input ([{array.join(', ')}])
          </h2>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Measured directly by running all four sorting engines on your exact array.
          </p>
        </div>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonChartData} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ fill: 'rgba(139, 92, 246, 0.08)' }}
                contentStyle={{
                  backgroundColor: '#0F172A',
                  border: '1px solid rgba(148,163,184,0.2)',
                  borderRadius: 8,
                  color: '#F8FAFC',
                  fontSize: 12,
                }}
              />
              <Bar dataKey="comparisons" radius={[6, 6, 0, 0]} name="Comparisons">
                {comparisonChartData.map((entry) => (
                  <Cell key={entry.id} fill={entry.id === algo ? '#22D3EE' : '#8B5CF6'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
